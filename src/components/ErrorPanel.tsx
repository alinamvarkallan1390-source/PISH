"use client";

interface ErrorPanelProps {
  errors: { message: string; file?: string; line?: number }[];
  warnings?: string[];
  status: "success" | "error" | "warning";
}

export default function ErrorPanel({ errors, warnings = [], status }: ErrorPanelProps) {
  if (status === "success" && errors.length === 0 && warnings.length === 0) {
    return (
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center">
            <span className="text-[#22c55e] text-sm">✓</span>
          </div>
          <div>
            <h4 className="text-[#22c55e] font-medium text-sm">بدون خطا</h4>
            <p className="text-[#71717a] text-xs">کد با موفقیت اجرا شد.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
      <div
        className={`px-4 py-3 border-b border-[#2a2a2a] flex items-center gap-2 ${
          status === "error" ? "bg-[#ef4444]/5" : "bg-[#f59e0b]/5"
        }`}
      >
        <span className={status === "error" ? "text-[#ef4444]" : "text-[#f59e0b]"}>
          {status === "error" ? "⚠" : "⚡"}
        </span>
        <span className={`text-sm font-medium ${status === "error" ? "text-[#ef4444]" : "text-[#f59e0b]"}`}>
          {status === "error" ? "خطا" : "هشدار"}
        </span>
        <span className="text-[#52525b] text-xs mr-auto">
          {errors.length} خطا، {warnings.length} هشدار
        </span>
      </div>

      <div className="divide-y divide-[#2a2a2a]">
        {errors.map((error, i) => (
          <div key={`e-${i}`} className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-[#ef4444]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#ef4444] text-xs">✕</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#d4d4d8] text-sm">{error.message}</p>
                {(error.file || error.line) && (
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#52525b]">
                    {error.file && <span className="font-mono">{error.file}</span>}
                    {error.line && <span>خط {error.line}</span>}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {warnings.map((warning, i) => (
          <div key={`w-${i}`} className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-[#f59e0b]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#f59e0b] text-xs">!</span>
              </div>
              <p className="text-[#d4d4d8] text-sm">{warning}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}