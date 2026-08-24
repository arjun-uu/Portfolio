export interface EducationItem {
  type: 'college' | '12th' | '10th';
  institution: string;
  degree: string;
  duration: string;
  grade: string;
  details: string[];
}

export const educationData: EducationItem[] = [
  {
    type: 'college',
    institution: "Uttaranchal University",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    duration: "2022 - 2026",
    grade: "8.75 CGPA",
    details: [
      "Focused on software engineering, full-stack development, database systems, and distributed systems.",
      "Built full-stack applications using React, TypeScript, ASP.NET Core, Entity Framework Core, and SQL Server.",
      "Developed projects involving REST APIs, authentication, role-based authorization, real-time communication, and database design.",
      "Worked with Clean Architecture, Git, GitHub, CI/CD, and modern software development practices.",
      "Explored SignalR, ABP.io, Redux Toolkit, RTK Query, and AI development tools."
    ]
  },
  {
    type: '12th',
    institution: "Gulab Memorial College, Bettiah",
    degree: "Class XII (BSEB - Science)",
    duration: "2019 - 2021",
    grade: "85.2%",
    details: [
      "Subjects: Physics, Chemistry, Mathematics, English, and Hindi.",
      "Developed a strong foundation in mathematics, problem-solving, and computer science."
    ]
  },
  {
    type: '10th',
    institution: "Delhi Public School",
    degree: "Class X (CBSE)",
    duration: "2018 - 2019",
    grade: "86.6%",
    details: [
      "Subjects: Mathematics, Science, Social Science, English, and Hindi.",
      "Built a strong foundation in mathematics, science, and analytical reasoning."
    ]
  }
];