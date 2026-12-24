import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import { CollegeProjects, PersonalProjects } from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import CareerSection from "@/components/CareerSection";
import Stacks from "@/components/Stacks";
import EducationSection from "@/components/EducationSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CareerSection />
      <PersonalProjects />
      <Stacks />
      <CollegeProjects />
      <EducationSection />
      <ContactSection />
    </div>
  );
};

export default Index;
