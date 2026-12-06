import WelcomeSection from "../components/WelcomeSection";
import ContentStats from "../components/ContentStats";
import PublicationActivity from "../components/PublicationActivity";
import RecentAdminActivity from "../components/RecentAdminActivity";
import OverviewFooter from "../components/OverviewFooter";

export default function OverviewPage({ admin }) {
  return (
    <>
      <WelcomeSection admin={admin} />
      <ContentStats />

      <section className="mt-8 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <PublicationActivity />
        <RecentAdminActivity />
      </section>

      <OverviewFooter />
    </>
  );
}
