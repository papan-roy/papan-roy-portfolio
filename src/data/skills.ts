import { ISkillListItem, SkillLevel } from "@/interfaces";

const skills: ISkillListItem[] = [
  {
    title: "Programming Language",
    items: [
      { title: "Java", level: SkillLevel.Expert, icon: "/skills/java.svg" },
      { title: "SQL", level: SkillLevel.Intermediate, icon: "/skills/postgresql.svg" },
    ],
  },
  {
    title: "Core Java",
    items: [
      { title: "OOP", level: SkillLevel.Expert, icon: "/skills/java.svg" },
      { title: "Collections", level: SkillLevel.Expert, icon: "/skills/java.svg" },
      { title: "Exception Handling", level: SkillLevel.Expert, icon: "/skills/java.svg" },
      { title: "Multithreading", level: SkillLevel.Intermediate, icon: "/skills/java.svg" },
      { title: "JDBC", level: SkillLevel.Expert, icon: "/skills/java.svg" },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { title: "Spring Boot", level: SkillLevel.Expert, icon: "/skills/spring.svg" },
      { title: "Spring AI", level: SkillLevel.Intermediate, icon: "/skills/spring.svg" },
      { title: "Spring MVC", level: SkillLevel.Expert, icon: "/skills/spring.svg" },
      { title: "Spring Data JPA", level: SkillLevel.Intermediate, icon: "/skills/spring.svg" },
      { title: "Hibernate", level: SkillLevel.Intermediate, icon: "/skills/hibernate.svg" },
    ],
  },
  {
    title: "Backend & Web",
    items: [
      { title: "REST APIs", level: SkillLevel.Expert, icon: "/skills/postman.svg" },
      { title: "JSP / Servlets", level: SkillLevel.Intermediate, icon: "/skills/tomcat.svg" },
      { title: "HTML", level: SkillLevel.Intermediate, icon: "/skills/html.svg" },
      { title: "CSS", level: SkillLevel.Intermediate, icon: "/skills/css.svg" },
      { title: "JavaScript", level: SkillLevel.Beginner, icon: "/skills/javascript.svg" },
    ],
  },
  {
    title: "Database",
    items: [
      { title: "PostgreSQL", level: SkillLevel.Intermediate, icon: "/skills/postgresql.svg" },
      { title: "MySQL", level: SkillLevel.Intermediate, icon: "/skills/mysql.svg" },
    ],
  },
  {
    title: "AI",
    items: [
      { title: "LLM Integration", level: SkillLevel.Intermediate, icon: "/skills/ai.svg" },
      { title: "AI Code Generation", level: SkillLevel.Intermediate, icon: "/skills/ai.svg" },
    ],
  },
  {
    title: "Tools",
    items: [
      { title: "Git", level: SkillLevel.Intermediate, icon: "/skills/git.svg" },
      { title: "GitHub", level: SkillLevel.Intermediate, icon: "/skills/github-white.webp" },
      { title: "Maven", level: SkillLevel.Intermediate, icon: "/skills/maven.svg" },
      { title: "Postman", level: SkillLevel.Intermediate, icon: "/skills/postman.svg" },
      { title: "IntelliJ IDEA", level: SkillLevel.Intermediate, icon: "/skills/intellij.svg" },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { title: "Problem Solving (DSA)", level: SkillLevel.Expert, icon: "/images/problem-solving.webp" },
      { title: "Collaboration", level: SkillLevel.Expert, icon: "/images/collaboration.webp" },
      { title: "Analytical Skills", level: SkillLevel.Expert, icon: "/images/analytical-skills.webp" },
    ],
  },
];

export default skills;
