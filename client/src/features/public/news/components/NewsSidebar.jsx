import { Card } from "../../../../components/ui";
import RelatedNewsCard from "./RelatedNewsCard";
import RelatedProgramCard from "./RelatedProgramCard";
import ShareArticleButton from "./ShareArticleButton";

export default function NewsSidebar({ article }) {
  const relatedArticles = article.related_articles || [];
  const programs = article.programs || [];

  return (
    <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
      <Card className="rounded-2xl border-slate-200/80 p-4">
        {article.category_name && (
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Topik
              </p>
              <p className="mt-1 truncate text-sm font-bold text-hmif-navy">
                {article.category_name}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <p className="text-xs font-bold text-slate-500">Bagikan Berita</p>
          <ShareArticleButton />
        </div>
      </Card>

      {relatedArticles.length > 0 && (
        <Card className="rounded-2xl border-slate-200/80 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-base font-extrabold text-hmif-navy">
              Berita terkait
            </h2>

            <span className="text-xs font-semibold text-slate-400">
              {relatedArticles.length} artikel
            </span>
          </div>

          <div className="space-y-3">
            {relatedArticles.map((relatedArticle) => (
              <RelatedNewsCard
                key={relatedArticle.id}
                article={relatedArticle}
              />
            ))}
          </div>

          <a
            href="/berita"
            className="mt-5 inline-flex text-sm font-bold text-hmif-teal hover:underline"
          >
            Lihat semua berita →
          </a>
        </Card>
      )}

      {programs.length > 0 && (
        <Card className="rounded-2xl border-slate-200/80 p-4">
          <h2 className="mb-4 font-heading text-base font-extrabold text-hmif-navy">
            Program terkait
          </h2>

          <div className="space-y-3">
            {programs.map((program) => (
              <RelatedProgramCard key={program.id} program={program} />
            ))}
          </div>
        </Card>
      )}
    </aside>
  );
}
