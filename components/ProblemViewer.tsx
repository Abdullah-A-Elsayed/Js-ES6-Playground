import React from 'react';
import type { Problem } from '../types';

interface ProblemViewerProps {
  problem: Problem;
}

const ProblemViewer: React.FC<ProblemViewerProps> = ({ problem }) => {
  // Split the description into the main text and the example section if it exists.
  const [desc, example] = problem.description.split('\n\nExample:');

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <h1 className="mb-4 text-2xl font-bold text-slate-100">{problem.title}</h1>
      <div className="text-slate-400 text-lg leading-relaxed whitespace-pre-wrap">
        {desc}
      </div>
      
      {example && (
        <div className="mt-6 rounded-lg bg-slate-800/80 p-4 border border-slate-700/50">
          <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider mb-2">Example</h3>
          <pre className="font-mono text-sm text-slate-300 whitespace-pre-wrap bg-slate-900/50 p-3 rounded border border-slate-800">
            {example.trim()}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ProblemViewer;