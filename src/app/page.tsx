import { CurriculumHome } from "@/widgets/home/curriculum";
import { MainProjectsHome } from "@/widgets/home/main-projects";
import { ProjectsHome } from "@/widgets/home/projects";
import { SummaryHome } from "@/widgets/home/summary";

export default function Home() {
  return (
    <div className="w-full relative pt-30 max-lg:pt-20">
      <SummaryHome />
      <MainProjectsHome />
      <ProjectsHome />
      <CurriculumHome />
    </div>
  );
}
