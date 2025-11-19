
import React, { useRef, useEffect } from 'react';

interface CodeEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
}

const highlightSyntax = (code: string) => {
  // Tokenize the code into parts that need highlighting and plain text.
  // Order matters: Strings/Comments first to consume content that might look like keywords.
  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\/\/.*|\/\*[\s\S]*?\*\/)|(\b\d+\b)|(\b(?:function|return|let|const|var|if|else|for|while|of|in|new|try|catch|switch|case|break|continue|default|throw|typeof|instanceof|void|delete|async|await)\b)|(\b(?:true|false|null|undefined|NaN|Infinity)\b)|(=>|===|!==|\.\.\.)|([a-zA-Z0-9_$]+)(?=\()/g;

  let lastIndex = 0;
  let result = "";
  let match;

  const escape = (str: string) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  while ((match = tokenRegex.exec(code)) !== null) {
    const [fullMatch, string, comment, number, keyword, literal, operator, func] = match;
    const index = match.index;
    
    // Append text before the match (plain text, symbols, whitespace)
    result += escape(code.slice(lastIndex, index));
    
    if (string) {
      result += `<span class="text-amber-400">${escape(string)}</span>`;
    } else if (comment) {
      result += `<span class="text-slate-500">${escape(comment)}</span>`;
    } else if (number) {
      result += `<span class="text-emerald-400">${escape(number)}</span>`;
    } else if (keyword) {
      result += `<span class="text-sky-400">${escape(keyword)}</span>`;
    } else if (literal) {
      result += `<span class="text-purple-400">${escape(literal)}</span>`;
    } else if (operator) {
       result += `<span class="text-pink-400">${escape(operator)}</span>`;
    } else if (func) {
      result += `<span class="text-blue-400">${escape(func)}</span>`;
    } else {
      result += escape(fullMatch);
    }
    
    lastIndex = index + fullMatch.length;
  }
  
  // Append remaining text
  result += escape(code.slice(lastIndex));
  
  return result;
};


const CodeEditor: React.FC<CodeEditorProps> = ({ code, onCodeChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  const syncScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };
  
  useEffect(syncScroll, [code]);

  return (
    <div className="relative h-full w-full font-mono text-sm">
      <textarea
        ref={textareaRef}
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        onScroll={syncScroll}
        spellCheck="false"
        className="absolute inset-0 z-10 h-full w-full resize-none overflow-auto border-none bg-transparent p-4 caret-white outline-none"
        style={{
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        }}
      />
      <pre
        ref={preRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-auto whitespace-pre-wrap break-words bg-[#0f172a] p-4"
      >
        <code dangerouslySetInnerHTML={{ __html: highlightSyntax(code) + '\n' }} />
      </pre>
    </div>
  );
};

export default CodeEditor;
