import { Project, ProjectCategory, PortfolioConfig } from '@/types/portfolio';

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Alex Rodriguez",
    title: "Full Stack Developer",
    bio: "Passionate developer with 5+ years of experience building modern web applications. I love creating user-friendly interfaces and scalable backend systems.",
    email: "alex@example.com",
    location: "San Francisco, CA",
    avatar: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8aaa984c-289e-475e-8ed3-f6986e15342e.png"
  },
  social: {
    github: "https://github.com/alexdev",
    linkedin: "https://linkedin.com/in/alexrodriguez",
    twitter: "https://twitter.com/alexdev",
    website: "https://alexrodriguez.dev"
  },
  skills: [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", 
    "MongoDB", "Docker", "AWS", "Tailwind CSS", "GraphQL", "REST APIs"
  ],
  experience: [
    {
      company: "TechCorp Inc.",
      position: "Senior Full Stack Developer",
      period: "2022 - Present",
      description: "Leading development of enterprise web applications using React and Node.js",
      technologies: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"]
    },
    {
      company: "StartupXYZ",
      position: "Frontend Developer",
      period: "2020 - 2022",
      description: "Built responsive web applications and mobile-first interfaces",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js"]
    }
  ]
};

export const projectCategories: ProjectCategory[] = [
  {
    id: "web-apps",
    name: "Web Applications",
    description: "Full-stack web applications and dashboards"
  },
  {
    id: "mobile",
    name: "Mobile Apps",
    description: "Mobile applications and progressive web apps"
  },
  {
    id: "tools",
    name: "Developer Tools",
    description: "CLI tools, libraries, and developer utilities"
  },
  {
    id: "design",
    name: "UI/UX Design",
    description: "Design systems and user interface prototypes"
  }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Dashboard",
    description: "A comprehensive e-commerce dashboard built with Next.js and TypeScript. Features real-time analytics, order management, inventory tracking, and customer insights. Includes advanced filtering, search functionality, and responsive design for mobile and desktop use.",
    shortDescription: "Modern e-commerce dashboard with real-time analytics and order management",
    slug: "ecommerce-dashboard",
    category: "web-apps",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Chart.js"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d115aa54-eb7f-4cfc-93fb-11a2810e3ba7.png",
        alt: "E-commerce dashboard analytics interface",
        isPrimary: true,
        caption: "Main dashboard with sales analytics"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d699173d-d656-4ba5-ac3a-9b05dcf78a9d.png",
        alt: "Order management interface",
        caption: "Order management system"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2004161a-4fd5-4953-a830-fe2900243d53.png",
        alt: "Mobile responsive dashboard",
        caption: "Mobile-optimized design"
      }
    ],
    links: [
      {
        type: "demo",
        url: "https://ecommerce-dashboard-demo.vercel.app",
        label: "Live Demo"
      },
      {
        type: "github",
        url: "https://github.com/alexdev/ecommerce-dashboard",
        label: "Source Code"
      }
    ],
    featured: true,
    completedAt: "2024-01-15",
    status: "completed"
  },
  {
    id: "2", 
    title: "Task Management App",
    description: "A collaborative task management application inspired by modern productivity tools. Features drag-and-drop kanban boards, real-time collaboration, team management, and advanced project tracking. Built with React and Node.js with WebSocket integration for live updates.",
    shortDescription: "Collaborative task management with real-time updates and kanban boards",
    slug: "task-management-app",
    category: "web-apps",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Material-UI"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/47edc89e-bb89-4459-9ef5-c95f8daa9bc4.png",
        alt: "Kanban board interface",
        isPrimary: true,
        caption: "Drag-and-drop kanban board"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0e8ec0af-e6dc-4c98-8a17-1661e112755a.png",
        alt: "Team collaboration workspace",
        caption: "Team collaboration features"
      }
    ],
    links: [
      {
        type: "demo",
        url: "https://taskmanager-demo.vercel.app",
        label: "Live Demo"
      },
      {
        type: "github",
        url: "https://github.com/alexdev/task-manager",
        label: "Source Code"
      }
    ],
    featured: true,
    completedAt: "2023-11-20",
    status: "completed"
  },
  {
    id: "3",
    title: "Weather Forecast Mobile App",
    description: "A beautiful weather application with detailed forecasts, interactive maps, and location-based services. Features include hourly and weekly forecasts, weather alerts, and a clean, intuitive interface optimized for mobile devices.",
    shortDescription: "Beautiful weather app with detailed forecasts and interactive maps",
    slug: "weather-forecast-app",
    category: "mobile",
    technologies: ["React Native", "TypeScript", "Redux", "OpenWeather API", "Maps API"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5e6a421c-8c5a-4b4b-8adf-518f32e1642b.png",
        alt: "Weather app mobile interface",
        isPrimary: true,
        caption: "Main weather interface"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/952fa02b-c5d3-4d1b-8692-085033db01ff.png",
        alt: "Weather map view",
        caption: "Interactive weather map"
      }
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/alexdev/weather-app",
        label: "Source Code"
      },
      {
        type: "design",
        url: "https://figma.com/weather-app-design",
        label: "Design Files"
      }
    ],
    featured: false,
    completedAt: "2023-09-10",
    status: "completed"
  },
  {
    id: "4",
    title: "Code Snippet Manager",
    description: "A developer tool for organizing and sharing code snippets. Features syntax highlighting, tagging system, search functionality, and team collaboration. Built as both a web application and VS Code extension.",
    shortDescription: "Developer tool for organizing and sharing code snippets",
    slug: "code-snippet-manager",
    category: "tools",
    technologies: ["Vue.js", "Node.js", "Elasticsearch", "Monaco Editor", "VS Code API"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/227a3fb3-45d0-4e4c-9227-e7b98477d676.png",
        alt: "Code editor interface",
        isPrimary: true,
        caption: "Code editor with syntax highlighting"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4fcab545-7bc3-4dce-8b4f-f1a30184c5cb.png",
        alt: "Snippet library interface",
        caption: "Snippet organization system"
      }
    ],
    links: [
      {
        type: "demo",
        url: "https://snippets-manager.vercel.app",
        label: "Live Demo"
      },
      {
        type: "github",
        url: "https://github.com/alexdev/snippet-manager",
        label: "Source Code"
      }
    ],
    featured: true,
    completedAt: "2023-07-05",
    status: "completed"
  },
  {
    id: "5",
    title: "Design System Library",
    description: "A comprehensive design system and component library built with React and TypeScript. Features reusable components, design tokens, documentation site, and automated testing. Used across multiple projects for consistent UI/UX.",
    shortDescription: "Comprehensive design system with reusable React components",
    slug: "design-system-library",
    category: "design",
    technologies: ["React", "TypeScript", "Storybook", "Figma", "Jest", "Chromatic"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a4490ac2-8371-4da8-80b8-0ca0f3a8b568.png",
        alt: "Component library showcase",
        isPrimary: true,
        caption: "Component library overview"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/40c02b0f-207a-4a63-a4fc-2514aa455507.png",
        alt: "Storybook documentation",
        caption: "Interactive component documentation"
      }
    ],
    links: [
      {
        type: "demo",
        url: "https://design-system-docs.vercel.app",
        label: "Documentation"
      },
      {
        type: "github",
        url: "https://github.com/alexdev/design-system",
        label: "Source Code"
      },
      {
        type: "design",
        url: "https://figma.com/design-system",
        label: "Figma Library"
      }
    ],
    featured: false,
    completedAt: "2023-12-01",
    status: "completed"
  },
  {
    id: "6",
    title: "AI Chat Application",
    description: "An intelligent chat application powered by modern AI models. Features real-time conversations, message history, file sharing, and customizable AI personalities. Built with modern web technologies and integrated with multiple AI providers.",
    shortDescription: "AI-powered chat application with real-time conversations",
    slug: "ai-chat-application",
    category: "web-apps",
    technologies: ["Next.js", "TypeScript", "OpenAI API", "WebSockets", "Prisma", "PostgreSQL"],
    images: [
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dadd3328-50be-45fd-b3c4-655545fd33dd.png",
        alt: "AI chat interface",
        isPrimary: true,
        caption: "Real-time chat interface"
      },
      {
        url: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/da9c263f-8dd6-4078-80a4-d2859f9154c6.png",
        alt: "Chat settings interface",
        caption: "AI personality customization"
      }
    ],
    links: [
      {
        type: "demo",
        url: "https://ai-chat-demo.vercel.app",
        label: "Live Demo"
      },
      {
        type: "github",
        url: "https://github.com/alexdev/ai-chat",
        label: "Source Code"
      }
    ],
    featured: true,
    completedAt: "2024-02-10",
    status: "completed"
  }
];

// Utility functions
export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter(project => project.category === category);
}

export function getAllProjectSlugs(): string[] {
  return projects.map(project => project.slug);
}

export function searchProjects(query: string): Project[] {
  const lowercaseQuery = query.toLowerCase();
  return projects.filter(project => 
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.technologies.some(tech => tech.toLowerCase().includes(lowercaseQuery))
  );
}