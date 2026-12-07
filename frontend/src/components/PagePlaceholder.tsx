import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
  actions?: React.ReactNode;
}

export const PagePlaceholder: React.FC<PageHeaderProps> = ({
  title,
  description,
  badge = 'Module Initialized',
  actions,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            {badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                {badge}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>

      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12 shadow-xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-600 mb-4">
          <span className="text-xl font-bold">ℹ</span>
        </div>
        <h3 className="text-base font-semibold text-slate-900">{title} Workspace</h3>
        <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
          {description} Full interactive capability will be activated in upcoming development phases.
        </p>
      </div>
    </div>
  );
};
