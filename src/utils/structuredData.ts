import experience from "@/data/experience";
import educations from "@/data/education";
import projects from "@/data/projects";
import services from "@/data/services";
import Strings from "@/constants/strings";
import { baseURL } from "@/utils/api";

const baseUrl = baseURL;

/**
 * Helpers
 */
function makeImageObject(url: string, width = 1200, height = 630, alt = "Papan Roy") {
  return {
    "@type": "ImageObject",
    url,
    width,
    height,
    caption: alt,
  };
}

function ensureArray<T>(val: T | T[] | undefined): T[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

/**
 * PERSON SCHEMA
 */
export function getPersonSchema() {
  const currentJob = experience.find(exp => exp.endDate?.toLowerCase() === "present");

  const worksFor = currentJob
    ? {
      "@type": "Organization",
      "@id": `${currentJob.companyLink}#org`,
      name: currentJob.company,
      url: currentJob.companyLink,
      address: {
        "@type": "PostalAddress",
        addressLocality: currentJob.location?.split(",")[0]?.trim() || "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
        postalCode: "560001"
      },
    }
    : undefined;

  const alumniOf = educations.map((edu, idx) => ({
    "@type": "EducationalOrganization",
    "@id": `${baseUrl}#edu-${idx}`,
    name: edu.educations?.[0]?.institute || "",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
      streetAddress: "",
      postalCode: "560001"
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}#person`,
    name: "Papan Roy",
    alternateName: ["Papan", "P.R."],
    url: baseUrl,
    image: makeImageObject(
      `${baseUrl}/PapanRoy.webp`,
      800,
      800,
      "Papan Roy"
    ),
    jobTitle: "Java Backend Developer",
    description:
      "Papan Roy is a Java Backend Developer specializing in Java, Spring Boot, and Spring AI — building REST APIs and AI-powered backends from Bengaluru, India.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
      streetAddress: "",
      postalCode: "560001"
    },

    ...(worksFor && { worksFor }),
    alumniOf,
    hasOccupation: {
      "@type": "Occupation",
      "@id": `${baseUrl}#occupation`,
      name: "Java Backend Developer",
      occupationLocation: {
        "@type": "City",
        name: "Bengaluru",
      },
      skills: [
        "Java",
        "Spring Boot",
        "Spring AI",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate",
        "REST APIs",
        "PostgreSQL",
        "MySQL",
        "JDBC",
      ],
    },
    knowsAbout: [
      "Backend Development",
      "Java",
      "Spring Boot",
      "Spring AI",
      "LLM Integration",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Hibernate",
      "Data Structures and Algorithms",
    ],
    // Other profiles of the same person (not this site itself) — helps Google
    // tell this Papan Roy apart from others with the same name.
    sameAs: [
      Strings.githubLink,
      Strings.linkedInLink,
    ].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "technical",
      email: "papanroy641@gmail.com",
      availableLanguage: ["en", "hi"],
    },
    nationality: {
      "@type": "Country",
      name: "India",
    },
    gender: "Male",
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}#website`,
    name: "Papan Roy",
    alternateName: ["Papan", "Papan Roy Portfolio", "Papan Portfolio"],
    url: baseUrl,
    description:
      "Portfolio of Papan Roy, a Java Backend Developer specializing in Java, Spring Boot, and Spring AI.",
    publisher: {
      "@type": "Organization",
      "@id": `${baseUrl}#publisher`,
      name: "Papan Roy",
      url: baseUrl,
      logo: makeImageObject(
        `${baseUrl}/PapanRoy.webp`,
        1200,
        630,
        "Papan Roy Portfolio Logo"
      ),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560001",
        addressCountry: "IN"
      },
    },
    inLanguage: "en-US",
  };
}

/**
 * SITE NAVIGATION SCHEMA (For Sitelinks like in your image)
 */
export function getSiteNavigationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "About Me",
        "url": `${baseUrl}/#about`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "Projects",
        "url": `${baseUrl}/#projects`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "Blogs",
        "url": `${baseUrl}/blogs`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Experience",
        "url": `${baseUrl}/#experience`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "Skills",
        "url": `${baseUrl}/#skills`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 6,
        "name": "Contact",
        "url": `${baseUrl}/#contact`
      }
    ]
  };
}



/**
 * ARTICLE SCHEMA
 *
 * imageUrl can be a string or array of strings or ImageObject-like items.
 */
export function getArticleSchema(
  title: string,
  description: string,
  imageUrl: string | string[] | any,
  publishedDate: string,
  modifiedDate: string,
  slug: string,
  bodyText?: string // optional: used to compute wordCount if available
) {
  const articleId = `${baseUrl}/blogs/${slug}#article`;
  const pageId = `${baseUrl}/blogs/${slug}#webpage`;

  const images = ensureArray(imageUrl).map((img: any) =>
    typeof img === "string" ? makeImageObject(img, 1200, 630, title) : img
  );

  const wordCount =
    (bodyText && typeof bodyText === "string" && bodyText.trim().length)
      ? bodyText.trim().split(/\s+/).length
      : undefined;

  // estimate reading time (200 wpm)
  const readingMinutes = wordCount ? Math.max(1, Math.round(wordCount / 200)) : undefined;
  const timeRequired = readingMinutes ? `PT${readingMinutes}M` : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": articleId,
    headline: title,
    description,
    image: images,
    thumbnailUrl: images[0]?.url || `${baseUrl}/PapanRoy.webp`,
    datePublished: publishedDate,
    dateModified: modifiedDate,
    author: {
      "@type": "Person",
      name: "Papan Roy",
      url: baseUrl,
      image: `${baseUrl}/PapanRoy.webp`,
      sameAs: [
        Strings.githubLink,
        Strings.linkedInLink,
        ].filter(Boolean),
      "@id": `${baseUrl}#person`,
    },
    publisher: {
      "@type": "Organization",
      name: "Papan Roy Portfolio",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/PapanRoy.webp`,
        width: 1200,
        height: 630,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560001",
        addressCountry: "IN"
      },
      "@id": `${baseUrl}#publisher`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageId,
    },
    url: `${baseUrl}/blogs/${slug}`,
    inLanguage: "en-US",
    articleSection: "Technology",
    keywords: [
      "web development",
      "programming",
      "technology",
      "react",
      "nextjs",
      "javascript",
      "typescript",
    ],
    isAccessibleForFree: true,
    copyrightYear: new Date().getFullYear(),
    ...(wordCount && { wordCount }),
    ...(timeRequired && { timeRequired }),
  };
}

/**
 * BREADCRUMB SCHEMA
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${baseUrl}#breadcrumbs`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * BLOG LISTING / COLLECTION PAGE SCHEMA
 * Optionally pass `posts` (array of { title, url, datePublished, image }) to include `blogPost` array
 */
export function getBlogListingSchema(posts?: { title: string; url: string; datePublished?: string; image?: string }[]) {
  const schema: any = {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "Blog"],
    "@id": `${baseUrl}/blogs#blog`,
    name: "Blog | Papan Roy",
    description: "Practical tutorials and insights on Next.js, React, and full-stack development — drawn from real production work.",
    url: `${baseUrl}/blogs`,
    author: {
      "@type": "Person",
      name: "Papan Roy",
      "@id": `${baseUrl}#person`,
    },
    publisher: {
      "@type": "Organization",
      name: "Papan Roy Portfolio",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/PapanRoy.webp`,
        width: 1200,
        height: 630,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560001",
        addressCountry: "IN"
      },
      "@id": `${baseUrl}#publisher`,
    },
    inLanguage: "en-US",
  };

  if (posts && posts.length > 0) {
    schema.blogPost = posts.slice(0, 10).map(p => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: p.url,
      datePublished: p.datePublished,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${p.url}#webpage`,
      },
      ...(p.image ? { image: [makeImageObject(p.image, 1200, 630, p.title)] } : {}),
    }));
  }

  return schema;
}

/**
 * ADDITIVE SCHEMAS FOR ENHANCED PERFORMANCE
 */

export function getProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Papan",
      "alternateName": "Papan Roy",
      "identifier": "Papan",
      "description": "Papan Roy is a Java Backend Developer specializing in Java, Spring Boot, and Spring AI.",
      "image": `${baseUrl}/PapanRoy.webp`,
      "sameAs": [
        Strings.githubLink,
        Strings.linkedInLink,
      ].filter(Boolean)
    }
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who is Papan Roy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Papan Roy is a Java Backend Developer specializing in Java, Spring Boot, and REST APIs, based in Bengaluru, India. He is a Computer Science graduate who completed a Java Full Stack internship at Destination Technology and is building an AI-powered code generation platform with Spring AI."
        }
      },
      {
        "@type": "Question",
        "name": "What technologies does Papan specialize in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Papan specializes in Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, Spring AI, REST APIs, PostgreSQL and MySQL."
        }
      },
      {
        "@type": "Question",
        "name": "Is Papan Roy open to new opportunities?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Papan is looking for Software Engineer / Java Backend Developer roles. He can be reached via the contact form, LinkedIn or email."
        }
      }
    ]
  };
}

export function getCompleteBlogSchema(posts: any[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${baseUrl}/blogs#fullblog`,
    "name": "Papan's Complete Blog Collection",
    "blogPost": posts.map(p => ({
      "@type": "BlogPosting",
      "headline": p.title,
      "url": `${baseUrl}/blogs/${p.slug.current}`,
      "datePublished": p.publishedAt,
      "image": p.image?.asset?.url || `${baseUrl}/PapanRoy.webp`,
      "author": {
         "@type": "Person",
         "name": "Papan",
         "url": baseUrl
      }
    }))
  };
}

/**
 * PROFESSIONAL SERVICE SCHEMA (For the "Business" look in search results)
 */
export function getProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${baseUrl}#service`,
    "name": "Papan Roy - Full Stack Web Development",
    "image": `${baseUrl}/PapanRoy.webp`,
    "url": baseUrl,
    "priceRange": "$$",

    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Bengaluru, Karnataka, India",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "395002",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 21.1702,
      "longitude": 72.8311
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${baseUrl}/PapanRoy.webp`,
      "width": 1200,
      "height": 630
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "sameAs": [
        Strings.githubLink,
        Strings.linkedInLink,
    ].filter(Boolean)
  };
}

/**
 * SERVICE SCHEMA (To highlight specific professional services)
 */
export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Professional Services by Papan Roy",
    "itemListElement": services.map((service, index) => ({
      "@type": "Service",
      "position": index + 1,
      "name": service.title,
      "serviceType": service.title,
      "provider": { "@id": `${baseUrl}#person` },
      "description": service.shortDescription
    }))
  };
}

/**
 * PROJECT / CREATIVE WORK SCHEMA (To highlight portfolio projects)
 */
export function getProjectSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Portfolio Projects by Papan Roy",
    "itemListElement": projects.map((project, index) => ({
      "@type": "CreativeWork",
      "position": index + 1,
      "name": project.title,
      "url": project.url || `${baseUrl}/#projects`,
      "author": { "@id": `${baseUrl}#person` },
      "description": project.description,
      "image": project.icon.startsWith("http") ? project.icon : `${baseUrl}${project.icon}`
    }))
  };
}
