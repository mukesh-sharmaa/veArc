import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

interface JsonTestResult {
  title: string;
  status: string;
  duration: number;
  error?: string;
  retries: number;
  startTime: string;
  endTime: string;
}

interface JsonSuiteResult {
  title: string;
  file: string;
  tests: JsonTestResult[];
}

interface JsonReport {
  config: {
    workers: number;
    retries: number;
    timeout: number;
  };
  suites: JsonSuiteResult[];
  stats: {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    flaky: number;
    duration: number;
  };
  startTime: string;
  endTime: string;
}

class JsonReporter implements Reporter {
  private suites: JsonSuiteResult[] = [];
  private startTime: Date = new Date();
  private config: FullConfig | undefined;
  private stats = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    flaky: 0,
  };

  onBegin(config: FullConfig, suite: Suite) {
    this.config = config;
    this.startTime = new Date();
    console.log(`Starting test run with ${suite.allTests().length} tests`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    this.stats.total++;

    if (result.status === 'passed') {
      this.stats.passed++;
    } else if (result.status === 'failed') {
      this.stats.failed++;
    } else if (result.status === 'skipped') {
      this.stats.skipped++;
    } else if (result.status === 'timedOut') {
      this.stats.failed++;
    }

    // Check if test is flaky (passed after retry)
    if (test.results.length > 1 && result.status === 'passed') {
      this.stats.flaky++;
    }

    const suite = test.parent;
    const file = suite.location?.file || 'unknown';

    let suiteResult = this.suites.find((s) => s.file === file);
    if (!suiteResult) {
      suiteResult = {
        title: suite.title || 'Root Suite',
        file: file,
        tests: [],
      };
      this.suites.push(suiteResult);
    }

    const testResult: JsonTestResult = {
      title: test.title,
      status: result.status,
      duration: result.duration,
      error: result.error?.message,
      retries: test.results.length - 1,
      startTime: result.startTime.toISOString(),
      endTime: new Date(result.startTime.getTime() + result.duration).toISOString(),
    };

    suiteResult.tests.push(testResult);
  }

  async onEnd(result: FullResult) {
    const endTime = new Date();
    const duration = endTime.getTime() - this.startTime.getTime();

    const report: JsonReport = {
      config: {
        workers: this.config?.workers || 1,
        retries: this.config?.projects[0]?.retries || 0,
        timeout: this.config?.projects[0]?.timeout || 30000,
      },
      suites: this.suites,
      stats: {
        ...this.stats,
        duration,
      },
      startTime: this.startTime.toISOString(),
      endTime: endTime.toISOString(),
    };

    // Create test-results directory if it doesn't exist
    const outputDir = path.join(process.cwd(), 'test-results');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write JSON report
    const outputPath = path.join(outputDir, 'test-results.json');
    fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));

    console.log(`\n✅ JSON report generated at: ${outputPath}`);
    console.log(`\nTest Results Summary:`);
    console.log(`  Total: ${this.stats.total}`);
    console.log(`  Passed: ${this.stats.passed}`);
    console.log(`  Failed: ${this.stats.failed}`);
    console.log(`  Skipped: ${this.stats.skipped}`);
    console.log(`  Flaky: ${this.stats.flaky}`);
    console.log(`  Duration: ${(duration / 1000).toFixed(2)}s`);
  }
}

export default JsonReporter;
