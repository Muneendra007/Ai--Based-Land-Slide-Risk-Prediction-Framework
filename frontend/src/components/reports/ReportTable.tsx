import React from 'react';
import type { ReportTableData } from '../../data/reportData';

interface ReportTableProps {
  tables: ReportTableData[];
}

export const ReportTable: React.FC<ReportTableProps> = ({ tables }) => {
  if (tables.length === 0) return null;

  return (
    <div className="space-y-4">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Structured Data Tables (Demonstration)
      </h4>

      {tables.map((table) => (
        <div
          key={table.id}
          className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
        >
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/60">
            <h5 className="text-sm font-semibold text-slate-900">{table.title}</h5>
            {table.subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{table.subtitle}</p>
            )}
          </div>

          {table.rows.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 italic">
              {table.emptyMessage}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold">
                    {table.columns.map((col) => (
                      <th key={col} className="py-2.5 px-3 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {table.rows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-slate-50/70">
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`py-2.5 px-3 ${
                            cellIdx === 0
                              ? 'font-semibold text-slate-900'
                              : String(cell) === 'Unavailable'
                              ? 'italic text-slate-400'
                              : 'text-slate-700'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
