import React from 'react';
import { Download, RefreshCw, CheckCircle2 } from 'lucide-react';

interface ReportExportProps {
  isExporting: boolean;
  lastExportedFile: string | null;
  onExportPdf: () => void;
  onRefreshTimestamp: () => void;
}

export const ReportExport: React.FC<ReportExportProps> = ({
  isExporting,
  lastExportedFile,
  onExportPdf,
  onRefreshTimestamp,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={onRefreshTimestamp}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900 transition-colors"
      >
        <RefreshCw className="h-3.5 w-3.5 text-slate-500" />
        <span>Refresh Timestamp</span>
      </button>

      <button
        type="button"
        onClick={onExportPdf}
        disabled={isExporting}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold shadow-xs hover:bg-rose-700 disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Download className={`h-4 w-4 ${isExporting ? 'animate-bounce' : ''}`} />
        <span>{isExporting ? 'Generating PDF...' : 'Download PDF Report'}</span>
      </button>

      {lastExportedFile && (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          <span>Downloaded: {lastExportedFile}</span>
        </span>
      )}
    </div>
  );
};
