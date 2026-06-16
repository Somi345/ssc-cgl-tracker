import React from 'react';
import { ExternalLink, Link as LinkIcon } from 'lucide-react';
import { mockWebsites, officialLinks } from '../../data/practiceData';
import { cn } from '../../lib/utils';

export function MockLinks() {
  return (
    <div className="space-y-8">
      {/* Free Mock Websites */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-indigo-500" />
          Free Mock Test Websites
        </h3>
        <div className="flex flex-wrap gap-3">
          {mockWebsites.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex-auto flex flex-col sm:flex-row items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl border transition-all duration-300 hover:shadow-md min-w-[130px] text-center",
                site.color, site.borderColor
              )}
            >
              <span className={cn("font-bold text-sm sm:text-base break-words line-clamp-2 w-full", site.textColor)}>
                {site.name}
              </span>
              <ExternalLink className={cn("w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity hidden sm:block", site.textColor)} />
            </a>
          ))}
        </div>
      </div>

      {/* SSC Official */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-indigo-500" />
          Official Resources
        </h3>
        <div className="flex flex-wrap gap-3">
          {officialLinks.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex-auto flex flex-col sm:flex-row items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl border transition-all duration-300 hover:shadow-md min-w-[130px] text-center",
                site.color, site.borderColor
              )}
            >
              <span className={cn("font-bold text-sm sm:text-base break-words line-clamp-2 w-full", site.textColor)}>
                {site.name}
              </span>
              <ExternalLink className={cn("w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity hidden sm:block", site.textColor)} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
