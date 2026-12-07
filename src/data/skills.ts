
import { SkillCategory } from '../types/skill';

import {
  FiCode,
  FiServer,
  FiDatabase,
  FiGlobe,
  FiCpu,
  FiTerminal,
} from 'react-icons/fi';

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Programming languages I work with",
    icon: FiCode,
    skills: [
      { name: "JavaScript", level: "advanced" },
      { name: "TypeScript", level: "intermediate" },
      { name: "C#", level: "intermediate" },
      { name: "SQL", level: "intermediate" },
      { name: "C++", level: "intermediate" },
    ],
  },

  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive web applications",
    icon: FiGlobe,
    skills: [
      { name: "React.js", level: "advanced" },
      { name: "Next.js", level: "intermediate" },
      { name: "TypeScript / TSX", level: "intermediate" },
      { name: "Tailwind CSS", level: "advanced" },
      { name: "Redux Toolkit", level: "intermediate" },
      { name: "RTK Query", level: "intermediate" },
      { name: "HTML5 / CSS3", level: "advanced" },
    ],
  },

  {
    id: "backend",
    title: "Backend Development",
    description: "Building APIs and backend services with .NET",
    icon: FiServer,
    skills: [
      { name: "C# / .NET", level: "intermediate" },
      { name: "ASP.NET Core Web API", level: "intermediate" },
      { name: "ABP.io Framework", level: "beginner" },
      { name: "Entity Framework Core", level: "intermediate" },
      { name: "REST API Development", level: "intermediate" },
      { name: "ASP.NET Core Identity", level: "intermediate" },
      { name: "JWT Authentication", level: "intermediate" },
      { name: "MediatR / CQRS", level: "intermediate" },
      { name: "SignalR", level: "beginner" },
      { name: "OpenIddict", level: "beginner" },
    ],
  },

  {
    id: "databases",
    title: "Databases",
    description: "Relational databases and data access",
    icon: FiDatabase,
    skills: [
      { name: "SQL Server", level: "intermediate" },
      { name: "Entity Framework Core", level: "intermediate" },
      { name: "LINQ", level: "intermediate" },
      { name: "Database Design", level: "intermediate" },
      { name: "Repository Pattern", level: "intermediate" },
      { name: "Specification Pattern", level: "intermediate" },
    ],
  },

  {
    id: "architecture",
    title: "Architecture & Engineering",
    description: "Software design principles and architectural patterns",
    icon: FiCpu,
    skills: [
      { name: "Object-Oriented Programming", level: "intermediate" },
      { name: "SOLID Principles", level: "intermediate" },
      { name: "Clean Architecture", level: "intermediate" },
      { name: "Domain-Driven Design (DDD)", level: "beginner" },
      { name: "Dependency Injection", level: "intermediate" },
      { name: "Generic Repository Pattern", level: "intermediate" },
    ],
  },

  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Development tools and workflows",
    icon: FiTerminal,
    skills: [
      { name: "Git & GitHub", level: "advanced" },
      { name: "Visual Studio", level: "intermediate" },
      { name: "VS Code", level: "advanced" },
      { name: "Postman", level: "advanced" },
      { name: "SQL Server Management Studio", level: "intermediate" },
      { name: "GitHub Copilot", level: "intermediate" },
    ],
  },
];
