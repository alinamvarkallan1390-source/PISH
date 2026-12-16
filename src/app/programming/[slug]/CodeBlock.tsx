"use client";

import { useState } from "react";

export default function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split("\n");

  return (
    <div className="rounded-2xl border border-gray-200 overflow-hidden bg-gray-900">
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800">
        <span className="text-xs text-gray-300">{language}</span>
        <button
          onClick={copy}
          type="button"
          className="text-xs px-3 py-1.5 rounded-lg bg-gray-700 text-gray-100 hover:bg-blue-600 transition-colors"
        >
          {copied ? "کپی شد ✓" : "کپی کد"}
        </button>
      </div>
      <pre className="overflow-x-auto text-left" dir="ltr">
        <code className="block text-[13px] leading-6 text-gray-100 py-3">
          {lines.map((line, index) => (
            <span key={index} className="flex">
              <span className="select-none w-10 flex-shrink-0 text-gray-600 text-right pl-3">
                {index + 1}
              </span>
              <span className="whitespace-pre">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
