import Title from "./Title";
import { MdWork } from "react-icons/md";
import { SiReactivex, SiToptal, SiFreelancer, SiFiverr } from "react-icons/si";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
  return (
    <div className="wrapper">
      <Title text="Experiences" icon={<MdWork />} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <ExperienceCard
          title="Nexisol IT Solutions Addis Ababa, ET"
          subTitle="Fullstack Developer | Fulltime Aug 2025 – Present"
          icon={<SiReactivex />}
        />
        <ExperienceCard
          title="Belight Software Remote"
          subTitle="Lead Fullstack Developer May 2024 – July 2025"
          description="Architected and implemented key features across multiple team and individual projects using Nextjs and MERN stack and streamlined development and deployment workflows by leveraging Vercel, cPanel, and VPS, integrating continuous integration/continuous delivery (CI/CD) through GitHub Workflows"
          icon={<SiReactivex />}
        />
        <ExperienceCard
          title="DafTECH Social Addis Ababa, ET"
          subTitle="Frontend Developer Intern June 2024– July 2024"
          description="Developed UI and participated in bug fixes and UI modification using Angular for frontend"
          icon={<SiReactivex />}
        />
        <ExperienceCard
          title="Perago Information Systems Addis Ababa, ET"
          subTitle="Frontend Developer Intern July 2023 – Sep 2023"
          description="Built employee hierarchy and management module using Angular and consumed APIs built by backend interns.Focused on dynamic component rendering and REST API integration"
          icon={<SiToptal />}
        />
      </div>
    </div>
  );
};

export default Experience;
