import Hero from "@/components/Hero";
import LatestVideo from "@/components/LatestVideo";
import LegacyAnchorRedirect from "@/components/LegacyAnchorRedirect";
import {
  ProfileTeaser,
  MissionVisionSection,
  CompetenciesTeaser,
  EcosystemOverview,
  AcademyTeaser,
  CaseStudiesTeaser,
  RoadmapTeaser,
  ContactTeaser,
} from "@/components/home/HomeSections";
import { getAllCoursesWithStats } from "@/lib/academy";

export default function Home() {
  const courses = getAllCoursesWithStats();

  return (
    <>
      <LegacyAnchorRedirect />
      <Hero />
      <ProfileTeaser />
      <MissionVisionSection />
      <CompetenciesTeaser />
      <EcosystemOverview />
      <AcademyTeaser courses={courses} />
      <CaseStudiesTeaser />
      <RoadmapTeaser />
      <LatestVideo />
      <ContactTeaser />
    </>
  );
}
