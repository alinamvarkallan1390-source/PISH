"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { Exercise, ExerciseFile } from "@/lib/types";
import { LANGUAGES } from "@/lib/constants";

interface PreviewPanelProps {
  exercise: Exercise;
}

type ViewportSize = "desktop" | "tablet" | "mobile";

const VIEWPORT_SIZES: Record<ViewportSize, { width: string; height: string; label: string }> = {
  desktop: { width: "100%", height: "100%", label: "دسکتاپ" },
  tablet: { width: "768px", height: "1024px", label: "تبلت" },
  mobile: { width: "375px", height: "667px", label: "موبایل" },
};

interface ConsoleEntry {
  type: "log" | "error" | "warn" | "info";
  message: string;
  timestamp: number;
}

interface RuntimeError {
  message: string;
  file?: string;
  line?: number;
}

function getMainFile(exercise: Exercise): ExerciseFile | undefined {
  return exercise.files.find((f) => f.isMain) || exercise.files[0];
}

function buildPreviewDocument(exercise: Exercise): string {
  const mainFile = getMainFile(exercise);
  if (!mainFile) return "";

  const htmlFile = exercise.files.find((f) => f.language === "html");
  const cssFiles = exercise.files.filter((f) => f.language === "css");
  const jsFiles = exercise.files.filter((f) => f.language === "javascript");

  if (htmlFile) {
    let html = htmlFile.content;
    
    // Inject CSS
    if (cssFiles.length > 0) {
      const css = cssFiles.map((f) => f.content).join("\n");
      html = html.replace("</head>", `<style>${css}</style></head>`);
    }
    
    // Inject JS with error handling
    if (jsFiles.length > 0) {
      const js = jsFiles.map((f) => f.content).join("\n");
      const wrappedJs = `
        <script>
          (function() {
            const originalError = console.error;
            const errors = [];
            window.__consoleErrors = errors;
            
            console.error = function(...args) {
              errors.push(args.map(a => String(a)).join(' '));
              originalError.apply(console, args);
            };
            
            window.onerror = function(msg, url, line, col, error) {
              errors.push(msg + ' (line ' + line + ')');
              window.parent.postMessage({ type: 'error', message: msg, line: line }, '*');
            };
            
            try {
              ${js}
            } catch(e) {
              errors.push(e.message);
              window.parent.postMessage({ type: 'error', message: e.message }, '*');
            }
            
            window.parent.postMessage({ type: 'ready', errors: errors }, '*');
          })();
        </script>`;
      html = html.replace("</body>", `${wrappedJs}</body>`);
    }
    
    return html;
  }

  // For non-HTML exercises, create a simple display
  return `<!DOCTYPE html>
<html>
<head><style>body { background: #0d0d0d; color: #d4d4d8; font-family: monospace; padding: 20px; }</style></head>
<body>
<pre>${mainFile.content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>
</body>
</html>`;
}

export default function PreviewPanel({ exercise }: PreviewPanelProps) {
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<RuntimeError[]>([]);
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);
  const [showErrors, setShowErrors] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeKey, setIframeKey] = useState(0);

  const lang = LANGUAGES.find((l) => l.id === exercise.language);

  const handleRefresh = useCallback(() => {
    setLoading(true);
    setErrors([]);
    setConsoleEntries([]);
    setIframeKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (exercise.previewMode === "live") {
      handleRefresh();
    }
  }, [exercise.id, exercise.previewMode, handleRefresh]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "error") {
        setErrors((prev) => [...prev, { message: event.data.message, line: event.data.line }]);
        setShowErrors(true);
      }
      if (event.data?.type === "ready") {
        setLoading(false);
        if (event.data.errors?.length > 0) {
          setErrors(event.data.errors.map((m: string) => ({ message: m })));
          setShowErrors(true);
        }
      }
      if (event.data?.type === "console") {
        setConsoleEntries((prev) => [...prev, event.data.entry]);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Preview unavailable state
  if (exercise.previewMode === "unavailable") {
    return (
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-8">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center">
            <span className="text-2xl">⚠️</span>
          </div>
          <h3 className="text-white font-medium mb-2">پیش‌نمایش در دسترس نیست</h3>
          <p className="text-[#71717a] text-sm max-w-md mx-auto">
            زبان {lang?.name} در مرورگر قابل اجرا نیست. برای مشاهده خروجی، کد را در محیط توسعه محلی خود اجرا کنید.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#a1a1aa] text-sm">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b]"></span>
            حالت: {exercise.previewMode}
          </div>
        </div>
      </div>
    );
  }

  // Static preview
  if (exercise.previewMode === "static") {
    return (
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a] bg-[#0d0d0d]">
          <span className="text-[#a1a1aa] text-sm">خروجی مورد انتظار</span>
          <span className="text-[#52525b] text-xs">حالت ایستا</span>
        </div>
        <div className="p-6">
          <pre className="text-[#d4d4d8] text-sm font-mono whitespace-pre-wrap" dir="ltr">
            {exercise.expectedOutput}
          </pre>
        </div>
      </div>
    );
  }

  // Live preview
  const mainFile = getMainFile(exercise);
  const previewDoc = mainFile ? buildPreviewDocument(exercise) : "";
  const size = VIEWPORT_SIZES[viewport];

  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a] bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ef4444]"></span>
          <span className="w-3 h-3 rounded-full bg-[#f59e0b]"></span>
          <span className="w-3 h-3 rounded-full bg-[#22c55e]"></span>
          <span className="text-[#71717a] text-sm mr-3">پیش‌نمایش زنده</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Viewport Selector */}
          <div className="flex items-center gap-1 bg-[#1a1a1a] rounded-lg p-1">
            {(Object.keys(VIEWPORT_SIZES) as ViewportSize[]).map((size) => (
              <button
                key={size}
                onClick={() => setViewport(size)}
                className={`px-3 py-1 text-xs rounded transition-all ${
                  viewport === size
                    ? "bg-[#2a2a2a] text-white"
                    : "text-[#71717a] hover:text-[#a1a1aa]"
                }`}
              >
                {VIEWPORT_SIZES[size].label}
              </button>
            ))}
          </div>

          {/* Refresh */}
          <button
            onClick={handleRefresh}
            className="p-2 text-[#71717a] hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-all"
            title="بازخوانی"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          {/* Errors Toggle */}
          {errors.length > 0 && (
            <button
              onClick={() => setShowErrors(!showErrors)}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#ef4444]/10 border border-[#ef4444]/20 text-[#ef4444] text-xs rounded-lg hover:bg-[#ef4444]/20 transition-all"
            >
              <span>⚠ {errors.length} خطا</span>
            </button>
          )}
        </div>
      </div>

      {/* Preview Area */}
      <div className="relative bg-[#0a0a0a] p-4">
        {loading && (
          <div className="absolute inset-0 bg-[#0a0a0a]/90 flex items-center justify-center z-10">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-[#2563eb] border-t-transparent rounded-full animate-spin-slow mx-auto mb-3"></div>
              <span className="text-[#71717a] text-sm">در حال بارگذاری...</span>
            </div>
          </div>
        )}

        <div
          className="mx-auto bg-white rounded-lg overflow-hidden shadow-2xl transition-all"
          style={{
            width: viewport === "desktop" ? "100%" : size.width,
            maxWidth: "100%",
            height: viewport === "desktop" ? "500px" : size.height,
            maxHeight: "600px",
          }}
        >
          <iframe
            key={iframeKey}
            ref={iframeRef}
            srcDoc={previewDoc}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-modals"
            title="پیش‌نمایش"
            onLoad={() => setLoading(false)}
          />
        </div>
      </div>

      {/* Error Panel */}
      {showErrors && errors.length > 0 && (
        <div className="border-t border-[#2a2a2a] bg-[#0d0d0d]">
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#2a2a2a]">
            <span className="text-[#ef4444] text-sm font-medium">خطاهای اجرا</span>
            <button
              onClick={() => setShowErrors(false)}
              className="text-[#71717a] hover:text-white text-sm"
            >
              ✕
            </button>
          </div>
          <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
            {errors.map((error, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <span className="text-[#ef4444] flex-shrink-0">●</span>
                <div>
                  <span className="text-[#d4d4d8]">{error.message}</span>
                  {error.line && (
                    <span className="text-[#52525b] text-xs mr-2">خط {error.line}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Console */}
      {consoleEntries.length > 0 && (
        <div className="border-t border-[#2a2a2a] bg-[#0d0d0d]">
          <div className="px-4 py-2 border-b border-[#2a2a2a]">
            <span className="text-[#a1a1aa] text-sm">کنسول</span>
          </div>
          <div className="p-4 space-y-1 max-h-32 overflow-y-auto font-mono text-xs" dir="ltr">
            {consoleEntries.map((entry, i) => (
              <div
                key={i}
                className={
                  entry.type === "error"
                    ? "text-[#ef4444]"
                    : entry.type === "warn"
                    ? "text-[#f59e0b]"
                    : "text-[#a1a1aa]"
                }
              >
                {entry.message}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}