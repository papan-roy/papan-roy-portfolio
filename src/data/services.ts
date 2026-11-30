import { IServiceItem } from "@/interfaces";

const services: IServiceItem[] = [
  {
    id: 1,
    title: "Backend Development",
    icons: [
      "/skills/java.svg",
      "/skills/spring.svg",
      "/skills/hibernate.svg",
      "/skills/maven.svg",
      "/skills/tomcat.svg",
    ],
    shortDescription: "Robust Java & Spring Boot backends that scale.",
    description:
      "I build backend applications with Java and Spring Boot using a clean, layered architecture. That includes Spring MVC controllers, service layers, Spring Data JPA / Hibernate repositories, validation, exception handling and authentication — code that is easy to read, test and extend.",
  },
  {
    id: 2,
    title: "REST API Development",
    icons: [
      "/skills/spring.svg",
      "/skills/postman.svg",
      "/skills/java.svg",
      "/skills/git.svg",
      "/skills/github-white.webp",
    ],
    shortDescription: "Clean, well-structured RESTful APIs.",
    description:
      "I design and implement RESTful APIs with proper resource modelling, HTTP status codes, DTOs and error handling. I test every endpoint with Postman and keep the API contract consistent so frontend and mobile teams can integrate without surprises.",
  },
  {
    id: 3,
    title: "AI / LLM Integration",
    icons: [
      "/skills/ai.svg",
      "/skills/spring.svg",
      "/skills/java.svg",
      "/skills/postgresql.svg",
      "/skills/dsa.svg",
    ],
    shortDescription: "Adding LLM-powered features with Spring AI.",
    description:
      "Using Spring AI, I integrate Large Language Models into Java applications — for example AI-powered code generation and project scaffolding. I focus on prompt design, structured outputs and wiring AI features cleanly into an existing backend.",
  },
  {
    id: 4,
    title: "Database Design",
    icons: [
      "/skills/postgresql.svg",
      "/skills/mysql.svg",
      "/skills/hibernate.svg",
      "/skills/java.svg",
      "/skills/spring.svg",
    ],
    shortDescription: "Relational schemas with PostgreSQL & MySQL.",
    description:
      "I design normalized relational schemas, write efficient SQL and map entities with JPA / Hibernate. I work with both PostgreSQL and MySQL, and use JDBC directly when fine-grained control is needed.",
  },
  {
    id: 5,
    title: "Full Stack Web Apps",
    icons: [
      "/skills/java.svg",
      "/skills/tomcat.svg",
      "/skills/html.svg",
      "/skills/css.svg",
      "/skills/javascript.svg",
    ],
    shortDescription: "End-to-end web apps with Java, JSP & Servlets.",
    description:
      "I can build complete web applications — from the database and DAO layer, through Servlets and business logic, to JSP / HTML / CSS / JavaScript views — as I did with FoodieHub, an online food delivery platform.",
  },
  {
    id: 6,
    title: "Problem Solving",
    icons: [
      "/skills/dsa.svg",
      "/skills/java.svg",
      "/images/problem-solving.webp",
      "/images/analytical-skills.webp",
      "/images/collaboration.webp",
    ],
    shortDescription: "Strong DSA fundamentals in Java.",
    description:
      "I regularly practise Data Structures and Algorithms in Java, which helps me write efficient code, reason about complexity and break down real-world problems into clean solutions.",
  },
];

export default services;
