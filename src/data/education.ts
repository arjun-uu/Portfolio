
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
      "Studied core computer science subjects including Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, and Operating Systems.",
      "Learned programming and software development using C, C++, JavaScript, and C#.",
      "Explored web development concepts, including frontend development, backend programming, REST APIs, and database integration.",
      "Applied academic concepts through practical assignments, programming exercises, and full-stack development projects.",
      "Developed problem-solving, analytical thinking, and teamwork skills through coursework and collaborative learning."
    ]
  },
  {
    type: '12th',
    institution: "Gulab Memorial College, Bettiah",
    degree: "Class XII (BSEB - Science)",
    duration: "2019 - 2021",
    grade: "85.2%",
    details: [
      "Studied Physics, Chemistry, Mathematics, English, and Hindi.",
      "Strengthened mathematical reasoning, analytical thinking, and problem-solving skills."
    ]
  },
  {
    type: '10th',
    institution: "Delhi Public School",
    degree: "Class X (CBSE)",
    duration: "2018 - 2019",
    grade: "86.6%",
    details: [
      "Studied Mathematics, Science, Social Science, English, and Hindi.",
      "Built a foundation in mathematics, science, logical reasoning, and communication."
    ]
  }
];
