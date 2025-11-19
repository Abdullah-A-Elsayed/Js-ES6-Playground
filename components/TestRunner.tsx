
import React from 'react';
import type { TestResult } from '../types';

interface TestRunnerProps {
  results: TestResult[];
}

const formatValue = (value: any) => {
    if (value === undefined) return 'undefined';
    if (typeof value === 'function') return 'Function';
    return JSON.stringify(value, null, 2);
};

const TestRunner: React.FC<TestRunnerProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-4 text-slate-500">
        Run tests to see the results here.
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4">
      {results.map((result, index) => (
        <div key={index} className="rounded-lg bg-slate-800/70 p-3">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold">Test Case #{index + 1}</h3>
            {result.passed ? (
              <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold text-green-400">
                PASS
              </span>
            ) : (
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400">
                FAIL
              </span>
            )}
          </div>
          <div className="font-mono text-xs">
            <p className="text-slate-500">Input:</p>
            <pre className="mt-1 rounded bg-slate-900/50 p-2">{formatValue(result.input)}</pre>
            
            <p className="mt-2 text-slate-500">Expected:</p>
            <pre className="mt-1 rounded bg-slate-900/50 p-2">{formatValue(result.expected)}</pre>
            
            <p className={`mt-2 ${result.passed ? 'text-slate-500' : 'text-red-400'}`}>Actual:</p>
            <pre className={`mt-1 rounded p-2 ${result.passed ? 'bg-slate-900/50' : 'bg-red-900/30'}`}>
                {result.error ? `Error: ${result.error}` : formatValue(result.actual)}
            </pre>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TestRunner;
