import { IProjectItem, ProjectType, RepoType } from "@/interfaces";
import Strings from "@/constants/strings";

const projects: IProjectItem[] = [
  {
    id: "Distributed AI Code Generation Platform",
    title: "Distributed AI Code Generation Platform",
    description:
      "A distributed, AI-powered coding workspace that integrates Spring AI and LLMs for automated code generation and project scaffolding. Includes end-to-end project management, file-system handling and user authentication, all exposed through RESTful APIs.",
    icon: "/skills/spring.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: Strings.githubLink,
    isCurrent: true,
    tags: ["Spring Boot", "Spring AI", "LLM", "PostgreSQL", "MySQL", "REST APIs", "Java"],
    about:
      "My current project — exploring how LLMs can be wired into a Java backend to generate, scaffold and manage real codebases.",
  },
  {
    id: "FoodieHub",
    title: "FoodieHub — Online Food Delivery Web App",
    description:
      "An online food ordering application built on an MVC + DAO architecture with JSP and Servlets. Users can register and log in, browse restaurants and menus, manage a cart and place orders. DAO interfaces handle all database operations, and HTTP sessions manage authentication and cart state.",
    icon: "/skills/java.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: Strings.githubLink,
    tags: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "Spring Boot Backend Apps",
    title: "Spring Boot Backend Applications (Internship)",
    description:
      "Backend applications built during my Java Full Stack internship at Destination Technology, using Spring Boot, JDBC and PostgreSQL with clean, layered REST APIs.",
    icon: "/skills/postgresql.svg",
    repoType: RepoType.Private,
    projectType: ProjectType.JobWork,
    tags: ["Spring Boot", "JDBC", "PostgreSQL", "REST APIs"],
  },
  {
    id: "Portfolio Website",
    title: "Personal Portfolio Website",
    description:
      "This portfolio — a dark-themed, responsive Next.js site showcasing my projects, skills, education and experience, with a contact form and smooth animations.",
    icon: "/skills/nextjs.webp",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: Strings.githubLink,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];
export default projects;
