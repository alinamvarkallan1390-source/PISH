"use client";

import { useState, useCallback } from "react";
import type { ExerciseFile } from "@/lib/types";
import { LANGUAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CodeViewerProps {
  files: ExerciseFile[];
}

function highlightCode(code: string, language: string): string {
  // Simple syntax highlighting
  let html = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Comments
  html = html.replace(/(\/\/[^\n]*)/g, '<span class="syntax-comment">$1</span>');
  html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="syntax-comment">$1</span>');
  html = html.replace(/(#[^\n]*)/g, '<span class="syntax-comment">$1</span>');

  // Strings
  html = html.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="syntax-string">$1</span>');
  html = html.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="syntax-string">$1</span>');
  html = html.replace(/(`(?:[^`\\]|\\.)*`)/g, '<span class="syntax-string">$1</span>');

  // Numbers
  html = html.replace(/\b(\d+\.?\d*)\b/g, '<span class="syntax-number">$1</span>');

  // Keywords
  const keywords = [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "class", "extends", "import", "export", "from", "default", "async", "await",
    "new", "this", "typeof", "interface", "type", "void", "null", "undefined",
    "true", "false", "def", "elif", "except", "finally", "lambda", "None",
    "True", "False", "and", "or", "not", "in", "is", "print", "int", "str",
    "list", "dict", "set", "tuple", "public", "private", "static", "void",
    "main", "include", "using", "namespace", "cout", "endl", "printf",
    "SELECT", "FROM", "WHERE", "ORDER", "BY", "GROUP", "HAVING", "JOIN",
  ];
  const keywordRegex = new RegExp(`\\b(${keywords.join("|")})\\b`, "g");
  html = html.replace(keywordRegex, '<span class="syntax-keyword">$1</span>');

  // Functions
  html = html.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, '<span class="syntax-function">$1</span>(');

  return html;
}

// Removed unused highlightLine function

export default function CodeViewer({ files }: CodeViewerProps) {
  const [activeFileId, setActiveFileId] = useState(files[0]?.id || "");
  const [copied, setCopied] = useState(false);

  const activeFile = files.find((f) => f.id === activeFileId) || files[0];
  const lang = LANGUAGES.find((l) => l.id === activeFile?.language);

  const handleCopy = useCallback(() => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [activeFile]);

  if (!activeFile) {
    return (
      <div className="text-[#71717a] text-sm p-4">فایلی موجود نیست.</div>
    );
  }

  const lines = activeFile.content.split("\n");

  return (
    <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-xl overflow-hidden">
      {/* File Tabs */}
      <div className="flex items-center border-b border-[#2a2a2a] bg-[#141414] overflow-x-auto">
        {files.map((file) => (
          <button
            key={file.id}
            onClick={() => setActiveFileId(file.id)}
            className={cn(
              "px-4 py-2.5 text-sm border-b-2 transition-all flex items-center gap-2 flex-shrink-0",
              file.id === activeFileId
                ? "border-[#2563eb] text-white bg-[#1a1a1a]"
                : "border-transparent text-[#71717a] hover:text-[#a1a1aa]"
            )}
          >
            <span className="font-mono text-xs">{file.name}</span>
            {file.isMain && (
              <span className="text-[10px] bg-[#2563eb] text-white px-1.5 py-0.5 rounded">اصلی</span>
            )}
          </button>
        ))}
      </div>

      {/* Code Content */}
      <div className="relative">
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <span
            className="text-xs px-2 py-1 rounded bg-[#1a1a1a] border border-[#2a2a2a] font-mono"
            style={{ color: lang?.color || "#a1a1aa" }}
          >
            {lang?.name || activeFile.language}
          </span>
          <button
            onClick={handleCopy}
            className="text-xs px-2 py-1 rounded bg-[#1a1a1a] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white hover:bg-[#222222] transition-all"
          >
            {copied ? "✓ کپی شد" : "کپی"}
          </button>
        </div>

        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
          <div className="code-editor p-4 pt-12 min-w-fit" dir="ltr">
            {lines.map((line, i) => {
              const highlighted = highlightCode(line, activeFile.language);
              return (
                <div key={i} className="flex">
                  <span className="w-12 text-right pr-4 text-[#3a3a3a] select-none flex-shrink-0 text-xs">
                    {i + 1}
                  </span>
                  <span
                    className="flex-1 text-[#d4d4d8] whitespace-pre-wrap break-all"
                    dangerouslySetInnerHTML={{ __html: highlighted || "&nbsp;" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#2a2a2a] bg-[#141414] px-4 py-2 flex items-center justify-between text-xs text-[#52525b]">
        <span>{lines.length} خط</span>
        <span>{activeFile.name}</span>
      </div>
    </div>
  );
}