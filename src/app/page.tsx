import JobCategories from "@/components/sections/JobCategories";
import FeaturedJobs from "@/components/sections/FeaturedJobs";
import LatestJobs from "@/components/sections/LatestJobs";
import StartPostingCTA from "@/components/sections/StartPostingCTA";
import Footer from "@/components/layout/Footer";
import FeaturedCompanies from "@/components/sections/FeaturedCompanies";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <FeaturedCompanies />
      <JobCategories />
      <StartPostingCTA />
      <FeaturedJobs />
      <LatestJobs />
      <Footer />
    </main>
  );
}
