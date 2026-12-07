import React from 'react';
import { AlertCircle, Info, ShieldAlert } from 'lucide-react';
import type { GeneratedReport } from '../../data/reportData';
import { ReportStatistics } from './ReportStatistics';
import { ReportCharts } from './ReportCharts';
import { ReportTable } from './ReportTable';

interface ReportPreviewProps {
  report: GeneratedReport;
  previewContainerRef: React.RefObject<HTMLDivElement | null>;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({
  report,
  previewContainerRef,
}) => {
  return (
    <div
      ref={previewContainerRef}
      className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      {/* Document Banner Header */}
      <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              {report.projectTitle}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {report.reportTitle}
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-semibold shrink-0 self-start">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Demonstration Data Only</span>
          </span>
        </div>

        {/* Metadata Strip */}
        <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">Selected State</span>
            <span className="font-semibold text-white">{report.selectedState}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Region / District Filter</span>
            <span className="font-semibold text-white">{report.selectedRegion}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Reporting Period</span>
            <span className="font-semibold text-white">{report.reportingPeriod}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Generated Timestamp</span>
            <span className="font-semibold text-white">{report.generatedAt}</span>
          </div>
        </div>
      </div>

      {/* Document Body */}
      <div className="p-6 space-y-6">
        {/* Executive Summary */}
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Report Summary
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">{report.summary}</p>
        </div>

        {/* Statistics */}
        <ReportStatistics statistics={report.statistics} />

        {/* Charts */}
        <ReportCharts charts={report.charts} />

        {/* Data Tables */}
        <ReportTable tables={report.tables} />

        {/* Unavailable Information Callout */}
        {report.unavailableNotes.length > 0 && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>Unavailable Information &amp; Scope Notes</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
              {report.unavailableNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Provenance & Demonstration Disclaimer */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
          <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Data Provenance &amp; Disclaimer</span>
            <span>{report.provenanceDisclaimer}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
