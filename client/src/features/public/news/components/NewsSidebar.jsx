import { Card } from "../../../../components/ui";
import RelatedNewsCard from "./RelatedNewsCard";
import RelatedProgramCard from "./RelatedProgramCard";
import ShareArticleButton from "./ShareArticleButton";

export default function NewsSidebar({ article }) {
  const relatedArticles = article.related_articles || [];
  const programs = article.programs || [];

  return (
    <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
      <Card className="rounded-2xl border-slate-200/80 p-5">
        <h2 className="font-heading text-base font-extrabold text-hmif-navy">
          Bagikan berita
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Bagikan informasi ini kepada teman dan komunitasmu.
        </p>

        <div className="mt-4">
          <ShareArticleButton title={article.title} />
        </div>
      </Card>

      {article.category_name && (
        <Card className="rounded-2xl border-slate-200/80 p-5">
          <h2 className="font-heading text-base font-extrabold text-hmif-navy">
            Topik berita
          </h2>

          <span className="mt-4 inline-flex rounded-full bg-hmif-surface px-4 py-2 text-xs font-bold text-hmif-teal">
            {article.category_name}
          </span>
        </Card>
      )}

      {relatedArticles.length > 0 && (
        <Card className="rounded-2xl border-slate-200/80 p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-heading text-base font-extrabold text-hmif-navy">
              Berita terkait
            </h2>

            <span className="text-xs font-semibold text-slate-400">
              {relatedArticles.length} artikel
            </span>
          </div>

          <div className="space-y-4">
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
        <Card className="rounded-2xl border-slate-200/80 p-5">
          <h2 className="mb-5 font-heading text-base font-extrabold text-hmif-navy">
            Program terkait
          </h2>

          <div className="space-y-4">
            {programs.map((program) => (
              <RelatedProgramCard key={program.id} program={program} />
            ))}
          </div>
        </Card>
      )}
    </aside>
  );
}
