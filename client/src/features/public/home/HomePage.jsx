import { useEffect, useState } from "react";
import { getPublicNews } from "../news/publicNewsService";
import { getPublicPrograms } from "../programs/programsService";
import { getPublicOrganization } from "../organization/organizationService";
import usePublicSettings from "../settings/usePublicSettings";
import HeroSection from "./components/HeroSection";
import StatisticsSection from "./components/StatisticsSection";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import NewsSection from "./components/NewsSection";
import ContactSection from "./components/ContactSection";

export default function HomePage() {
  const { settings } = usePublicSettings();

  const [articles, setArticles] = useState([]);
  const [articleCount, setArticleCount] = useState(null);
  const [loadingNews, setLoadingNews] = useState(true);
  const [newsError, setNewsError] = useState("");

  const [statistics, setStatistics] = useState({
    memberCount: null,
    programCount: null,
  });

  const [featuredMembers, setFeaturedMembers] = useState([]);

  useEffect(() => {
    let active = true;

    getPublicNews(1, 3, null, false, true)
      .then((result) => {
        if (!active) return;

        setArticles(result.articles || []);
        setArticleCount(result.pagination?.total ?? null);
      })
      .catch(() => {
        if (active) setNewsError("Berita terbaru belum dapat dimuat.");
      })
      .finally(() => {
        if (active) setLoadingNews(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    Promise.allSettled([getPublicOrganization(), getPublicPrograms(1, 1)]).then(
      ([organizationResult, programResult]) => {
        if (!active) return;

        const members =
          organizationResult.status === "fulfilled"
            ? organizationResult.value.members || []
            : [];

        setStatistics({
          memberCount:
            organizationResult.status === "fulfilled" ? members.length : null,
          programCount:
            programResult.status === "fulfilled"
              ? (programResult.value.pagination?.total ?? null)
              : null,
        });

        setFeaturedMembers(
          members.filter((member) => member.photo_url).slice(0, 4),
        );
      },
    );

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <HeroSection
        memberCount={statistics.memberCount}
        settings={settings?.homepage}
        members={featuredMembers}
      />

      <StatisticsSection
        memberCount={statistics.memberCount}
        programCount={statistics.programCount}
        articleCount={articleCount}
        articleLoading={loadingNews}
      />

      <AboutSection
        settings={settings?.about}
        shortProfile={settings?.homepage?.short_profile}
      />

      <ProgramsSection homepage />

      <NewsSection
        articles={articles}
        loading={loadingNews}
        error={newsError}
      />

      <ContactSection />
    </>
  );
}
