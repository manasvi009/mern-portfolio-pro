import { useEffect, useState } from "react";
import Loader from "../components/common/Loader.jsx";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import HeroSection from "../components/sections/HeroSection.jsx";
import AboutSection from "../components/sections/AboutSection.jsx";
import SkillsSection from "../components/sections/SkillsSection.jsx";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";
import AchievementCountersSection from "../components/sections/AchievementCountersSection.jsx";
import GithubStatsSection from "../components/sections/GithubStatsSection.jsx";
import CodingProfilesSection from "../components/sections/CodingProfilesSection.jsx";
import CurrentlyLearningSection from "../components/sections/CurrentlyLearningSection.jsx";
import ResumeSection from "../components/sections/ResumeSection.jsx";
import TimelineSection from "../components/sections/TimelineSection.jsx";
import CertificationsSection from "../components/sections/CertificationsSection.jsx";
import TestimonialsSection from "../components/sections/TestimonialsSection.jsx";
import BlogSection from "../components/sections/BlogSection.jsx";
import ServicesSection from "../components/sections/ServicesSection.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";
import SocialSection from "../components/sections/SocialSection.jsx";
import { fetchPortfolio } from "../services/api.js";
import { useScrollSpy } from "../hooks/useScrollSpy.js";

export default function HomePage() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPortfolio = async () => {
      try { setPortfolio(await fetchPortfolio()); } finally { setLoading(false); }
    };
    loadPortfolio();
  }, []);

  const activeId = useScrollSpy(["hero", "about", "skills", "projects", "github-stats", "testimonials", "blog", "contact"]);
  if (loading) return <Loader />;
  if (!portfolio) return <Loader label="Portfolio data unavailable" />;

  return (
    <div>
      <Navbar activeId={activeId} />
      <main>
        <HeroSection profile={portfolio.profile} />
        <AchievementCountersSection profile={portfolio.profile} />
        <SocialSection profile={portfolio.profile} />
        <AboutSection profile={portfolio.profile} />
        <SkillsSection skills={portfolio.skills} />
        <ProjectsSection projects={portfolio.projects} categories={portfolio.projectCategories} />
        <GithubStatsSection profile={portfolio.profile} />
        <CodingProfilesSection profile={portfolio.profile} />
        <CurrentlyLearningSection profile={portfolio.profile} />
        <ResumeSection profile={portfolio.profile} />
        <TimelineSection timeline={portfolio.timeline} />
        <CertificationsSection certificates={portfolio.certificates} />
        <TestimonialsSection testimonials={portfolio.testimonials} />
        <BlogSection blogPosts={portfolio.blogPosts} />
        <ServicesSection profile={portfolio.profile} />
        <ContactSection profile={portfolio.profile} />
      </main>
      <Footer profile={portfolio.profile} />
    </div>
  );
}
