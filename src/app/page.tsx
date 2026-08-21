import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Highlights from "@/components/Highlights";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import CaseStudies from "@/components/CaseStudies";
import AIProjects from "@/components/AIProjects";
import Strengths from "@/components/Strengths";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import CareerDirection from "@/components/CareerDirection";
import LatestVideo from "@/components/LatestVideo";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Highlights />
        <Experience />
        <Skills />
        <CaseStudies />
        <AIProjects />
        <Strengths />
        <Education />
        <Languages />
        <CareerDirection />
        <LatestVideo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
