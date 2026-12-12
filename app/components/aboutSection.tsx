import Summary from "./sections/Summary";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import EducationAchievements from "./sections/EducationAchievements";

/** About page body — every section reads from app/lib/data.ts */
export default function AboutSection() {
  return (
    <div className="space-y-16 pb-24">
      <Summary />
      <Experience />
      <Projects />
      <Skills />
      <EducationAchievements />
    </div>
  );
}
