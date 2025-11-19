import React from 'react';
import type { Problem } from '../types';
import { CheckIcon } from './icons';

interface ProblemSelectorProps {
  problems: Problem[];
  currentProblemId: string;
  onSelectProblem: (index: number) => void;
  solvedProblems: Record<string, boolean>;
}

const ProblemSelector: React.FC<ProblemSelectorProps> = ({ problems, currentProblemId, onSelectProblem, solvedProblems }) => {
  return (
    <div className="flex-shrink-0 border-r-2 border-b-2 border-slate-700 bg-slate-800/50 p-4 max-h-[40vh] overflow-y-auto custom-scrollbar">
      <h2 className="mb-4 text-xl font-bold text-sky-400 sticky top-0 bg-slate-900/95 p-2 -mx-2 -mt-2 rounded-md backdrop-blur-sm z-10 shadow-lg shadow-slate-900/20">Problems</h2>
      <ul className="space-y-2">
        {problems.map((problem, index) => (
          <li key={problem.id}>
            <button
              onClick={() => onSelectProblem(index)}
              className={`flex w-full items-center justify-between rounded-md p-2 text-left transition-colors ${
                currentProblemId === problem.id
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span className="flex-grow text-sm truncate mr-2">{problem.title}</span>
              {solvedProblems[problem.id] && (
                <CheckIcon className="h-4 w-4 flex-shrink-0 text-green-400" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProblemSelector;