import React, { useState, useMemo, useRef, useCallback } from 'react';
import { FileText } from 'lucide-react';
import type { ReportFilterCriteria } from '../data/reportData';
import { generateReport, exportReportToPdf } from '../services/reportService';
import { ReportOverview } from '../components/reports/ReportOverview';
import { ReportTypeSelector } from '../components/reports/ReportTypeSelector';
import { ReportFilters } from '../components/reports/ReportFilters';
import { ReportExport } from '../components/reports/ReportExport';
import { ReportPreview } from '../components/reports/ReportPreview';

function formatGenerationTimestamp(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())} Local`;
}

const INITIAL_FILTERS: ReportFilterCriteria = {
  state: 'All',
  region: 'All',
  reportType: 'regional-risk',
  fromDate: '',
  toDate: '',
};

export const ReportsPage: React.FC = () => {
  const [filters, setFilters] = useState<ReportFilterCriteria>(INITIAL_FILTERS);
  const [generatedAt, setGeneratedAt] = useState<string>(() => formatGenerationTimestamp());
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [lastExportedFile, setLastExportedFile] = useState<string | null>(null);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  const report = useMemo(() => {
    return generateReport(filters, generatedAt);
  }, [filters, generatedAt]);

  const handleResetFilters = useCallback(() => {
    setFilters((prev) => ({
      ...INITIAL_FILTERS,
      reportType: prev.reportType,
    }));
    setLastExportedFile(null);
  }, []);

  const handleRefreshTimestamp = useCallback(() => {
    setGeneratedAt(formatGenerationTimestamp());
  }, []);

  const handleExportPdf = useCallback(async () => {
    setIsExporting(true);
    setLastExportedFile(null);
    try {
      const container = previewContainerRef.current;
      const chartElements = container
        ? Array.from(container.querySelectorAll<HTMLElement>('[data-report-chart="true"]'))
        : [];
      const filename = await exportReportToPdf(report, chartElements);
      setLastExportedFile(filename);
    } finally {
      setIsExporting(false);
    }
  }, [report]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Reports &amp; PDF Generation
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
              Demonstration Data
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Generate structured landslide risk, meteorological, historical, NDVI, alert, and comprehensive regional reports with multi-page PDF export.
          </p>
        </div>

        <ReportExport
          isExporting={isExporting}
          lastExportedFile={lastExportedFile}
          onExportPdf={handleExportPdf}
          onRefreshTimestamp={handleRefreshTimestamp}
        />
      </div>

      {/* 1. Reports Dashboard Overview */}
      <ReportOverview report={report} />

      {/* 2. Report Category Selector */}
      <ReportTypeSelector
        selectedType={filters.reportType}
        onSelectType={(type) => {
          setFilters((prev) => ({ ...prev, reportType: type }));
          setLastExportedFile(null);
        }}
      />

      {/* 3. Report Scope & Date Filters */}
      <ReportFilters
        filters={filters}
        onChangeFilters={(next) => {
          setFilters(next);
          setLastExportedFile(null);
        }}
        onResetFilters={handleResetFilters}
      />

      {/* 4. Formal Report Preview */}
      <ReportPreview report={report} previewContainerRef={previewContainerRef} />

      {/* Footer Note */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-800 flex items-start sm:items-center gap-2">
        <FileText className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong>Reporting Engine Scope:</strong> Reports reuse active demonstration datasets across all six modules locally in the browser and prepare the schema for future FastAPI report generation endpoints.
        </span>
      </div>
    </div>
  );
};

export default ReportsPage;
