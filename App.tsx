
import React, { useState, useEffect, useCallback } from 'react';
import { problems } from './data/problems';
import ProblemSelector from './components/ProblemSelector';
import ProblemViewer from './components/ProblemViewer';
import CodeEditor from './components/CodeEditor';
import TestRunner from './components/TestRunner';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Problem, TestResult } from './types';
import { CompressIcon, ExpandIcon, ChevronLeftIcon, ChevronRightIcon } from './components/icons';


const App: React.FC = () => {
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [solvedProblems, setSolvedProblems] = useLocalStorage<Record<string, boolean>>('solvedProblems', {});
  const [userCode, setUserCode] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isPanelVisible, setIsPanelVisible] = useState(true);

  const currentProblem: Problem = problems[currentProblemIndex];

  useEffect(() => {
    setUserCode(currentProblem.starterCode);
    setTestResults([]);
  }, [currentProblemIndex, currentProblem.starterCode]);
  
  const runTests = useCallback(() => {
    const results: TestResult[] = [];
    let allPassed = true;
  
    try {
      // Isolate the user's code and extract the function they are supposed to write.
      // We expect the user to define a function, typically named 'solve'.
      // We append 'return solve;' to get a handle on that function.
      const functionBody = `
        ${userCode};
        if (typeof solve !== 'function') {
            throw new Error('The function "solve" is not defined.');
        }
        return solve;
      `;
  
      const solveFunc = new Function(functionBody)();
  
      currentProblem.testCases.forEach((testCase, index) => {
        let actual: any;
        let error: string | null = null;
        let passed = false;
  
        try {
          // Deep copy input to prevent user code from mutating it accidentally before we run
          // For reference checks, we need to compare results against what was passed in.
          const inputClone = JSON.parse(JSON.stringify(testCase.input));
          
          // Run the function
          actual = solveFunc(...inputClone);

          // Check if specific requirement for new reference (immutability) exists
          if (currentProblem.requireNewReference && typeof actual === 'object' && actual !== null) {
             // For array problems, if the returned array is the exact same reference as the argument, fail.
             // inputClone is [arg1, arg2...]. Usually the first arg is the state.
             if (actual === inputClone[0]) {
                throw new Error("Immutability check failed: You returned the original object/array. You must return a new copy.");
             }
          }

        } catch (e: any) {
          error = e.message || 'Runtime error';
          allPassed = false;
        }
  
        if (!error) {
           // Simple equality check for JSON serializable data
           passed = JSON.stringify(actual) === JSON.stringify(testCase.expected);
        }
        
        if (!passed) allPassed = false;
  
        results.push({
          ...testCase,
          actual,
          passed,
          error
        });
      });
    } catch (e: any) {
        allPassed = false;
        // This catches errors in the Function constructor, e.g., syntax errors
        currentProblem.testCases.forEach(testCase => {
            results.push({
                ...testCase,
                actual: null,
                passed: false,
                error: e.message || 'Compilation/Syntax error'
            });
        });
    }
  
    setTestResults(results);
  
    if (allPassed) {
      setSolvedProblems(prev => ({ ...prev, [currentProblem.id]: true }));
    }
  }, [userCode, currentProblem, setSolvedProblems]);
  

  const handleSelectProblem = (index: number) => {
    setCurrentProblemIndex(index);
  };
  
  const handleNext = () => {
    if (currentProblemIndex < problems.length - 1) {
      setCurrentProblemIndex(currentProblemIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentProblemIndex > 0) {
      setCurrentProblemIndex(currentProblemIndex - 1);
    }
  };

  return (
    <div className={`flex h-screen w-screen bg-slate-900 transition-all duration-300 ${isFullScreen ? 'overflow-hidden' : ''}`}>
        <div className={`transition-all duration-300 ${isPanelVisible && !isFullScreen ? 'w-full md:w-1/2' : 'w-0'} overflow-hidden`}>
           <div className="flex h-full flex-col">
              <ProblemSelector
                problems={problems}
                currentProblemId={currentProblem.id}
                onSelectProblem={handleSelectProblem}
                solvedProblems={solvedProblems}
              />
              <ProblemViewer problem={currentProblem} />
           </div>
        </div>
        
        <div className={`relative flex h-full flex-col transition-all duration-300 ${isFullScreen ? 'w-screen' : (isPanelVisible ? 'w-full md:w-1/2' : 'w-full')}`}>
            <button 
              onClick={() => setIsPanelVisible(!isPanelVisible)}
              className="absolute top-1/2 -left-4 z-10 hidden md:block rounded-full bg-slate-700 p-1 text-slate-300 hover:bg-slate-600"
              title={isPanelVisible ? 'Hide Panel' : 'Show Panel'}
            >
              <ChevronLeftIcon className={`h-6 w-6 transform transition-transform ${isPanelVisible ? '' : 'rotate-180'}`} />
            </button>
            
            <div className="flex items-center justify-between bg-slate-800 p-2">
                <h2 className="text-lg font-semibold text-sky-400">Code Editor</h2>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handlePrev}
                    disabled={currentProblemIndex === 0}
                    className="flex items-center space-x-2 rounded-md bg-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={currentProblemIndex === problems.length - 1}
                    className="flex items-center space-x-2 rounded-md bg-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>Next</span>
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setIsFullScreen(!isFullScreen)} 
                    className="rounded-md bg-slate-700 p-2 text-slate-300 hover:bg-slate-600"
                    title={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
                  >
                    {isFullScreen ? <CompressIcon className="h-5 w-5" /> : <ExpandIcon className="h-5 w-5" />}
                  </button>
                </div>
            </div>
            
            <div className="flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 overflow-auto">
                    <CodeEditor code={userCode} onCodeChange={setUserCode} />
                </div>
                
                <div className="border-t-2 border-slate-700">
                    <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between bg-slate-800 p-2">
                            <h2 className="text-lg font-semibold text-green-400">Test Cases</h2>
                            <button 
                                onClick={runTests} 
                                className="rounded-md bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-500"
                            >
                                Run Tests
                            </button>
                        </div>
                        <div className={`overflow-auto ${isFullScreen ? 'h-64' : 'h-56'}`}>
                            <TestRunner results={testResults} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default App;
