import { useEffect, useState } from "react";
import usePublicSettings from "../settings/usePublicSettings";
import { getPublicOrganization } from "../organization/organizationService";
import AboutHero from "./components/AboutHero";
import ProfileSection from "./components/ProfileSection";
import VisionMissionSection from "./components/VisionMissionSection";
import OrganizationStructure from "./components/OrganizationStructure";
import AboutContactSection from "./components/AboutContactSection";

export default function AboutPage() {
  const { settings } = usePublicSettings();

  const [organization, setOrganization] = useState({
    divisions: [],
    members: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getPublicOrganization()
      .then((result) => {
        if (!active) return;

        setOrganization({
          divisions: result.divisions || [],
          members: result.members || [],
        });
      })
      .catch(() => {
        if (active) {
          setError("Struktur organisasi belum dapat dimuat.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen">
      <AboutHero />

      <ProfileSection settings={settings?.about} />

      <VisionMissionSection settings={settings?.about} />

      <OrganizationStructure
        divisions={organization.divisions}
        members={organization.members}
        loading={loading}
        error={error}
      />

      <AboutContactSection />
    </main>
  );
}
