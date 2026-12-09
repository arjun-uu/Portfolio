import { FiFileText, FiClock, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { articlesData } from '../../data/articles';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export function ArticlesPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Articles"
        subtitle="Engineering essays, architecture walkthroughs, and technical writeups."
        icon={FiFileText}
        badge={`${articlesData.length} Articles`}
      />

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 select-text">
        {articlesData.map((article) => (
          <Card
            key={article.id}
            hoverGlow={true}
            glowColor="primary"
            className="flex flex-col p-3.5 sm:p-5 group"
          >
            {/* Top Meta Details */}
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 mb-2.5 select-none">
              <span className="text-brand-accent-secondary font-semibold uppercase tracking-wider">
                {article.category}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <span className="flex items-center gap-1">
                  <FiCalendar aria-hidden="true" />
                  <span>{article.publishedAt}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <FiClock aria-hidden="true" />
                  <span>{article.readingTime}</span>
                </span>
              </div>
            </div>

            {/* Title & Body */}
            <div className="flex-1">
              <h2 className="text-sm md:text-base font-bold text-white font-mono leading-snug group-hover:text-brand-accent-primary transition-colors">
                {article.title}
              </h2>
              <p className="text-slate-400 text-xs mt-2.5 leading-relaxed font-sans line-clamp-3">
                {article.description}
              </p>
            </div>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-1.5 mt-4 select-none">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="gray" size="sm">
                  #{tag}
                </Badge>
              ))}
            </div>

            {/* CTA Link */}
            <div className="mt-5 pt-3 border-t border-brand-border-dark select-none">
              {article.externalUrl ? (
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-accent-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded px-1 py-0.5 -ml-1"
                >
                  <span>Read Article</span>
                  <FiArrowRight
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-slate-500 italic">
                  Coming Soon
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default ArticlesPage;
