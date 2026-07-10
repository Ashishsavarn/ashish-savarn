/**
 * Portfolio Data
 * Single source of truth for all portfolio content
 */

import type {
  PersonalInfo,
  Experience,
  Education,
  Language,
  SkillCategory,
} from "@/types/portfolio";
import avatarAsset from "@/assets/me.png.asset.json";

// ===== Portfolio Data =====

export const personalInfo: PersonalInfo = {
  name: "Ashish Savarn",
  title: "DEVELOPER",
  location: { city: "Bangalore, India", country: "India" },
  website: "ashish-portfolio-sooty-seven.vercel.app",
  email: "ashishkumarsavarn@gmail.com",
  phone: "+91 85810 22860",
  avatar: "/me.png",
  bio: "I'm a Computer Science undergraduate and full-stack developer who loves turning ideas into scalable, AI-powered products. From diabetes management platforms to real-time network monitors and mock interview tools, I build across the stack with Python, React, FastAPI, and modern ML — always chasing cleaner code and better problem-solving.",
  skills: "Python, Java, JavaScript, React.js, Next.js, FastAPI, REST APIs, PostgreSQL, MongoDB, TensorFlow, Scikit-learn, XGBoost, SHAP, NLP, Docker, Git, AWS",
};

export const experience: Experience[] = [
  {
    id: "proj-1",
    company: "Personal Project",
    role: "Personalized Diabetes Management Platform",
    location: "Flutter · FastAPI · TensorFlow · PostgreSQL",
    startDate: "2025-01",
    endDate: null,
    description: "Built an AI-powered diabetes management platform with Flutter and FastAPI. Designed REST APIs for authentication, glucose prediction, and food image recognition. Integrated TensorFlow, Scikit-learn, and XGBoost models, and layered SHAP-based Explainable AI for transparent predictions. Modeled a secure PostgreSQL schema for patient records.",
    current: true,
  },
  {
    id: "proj-2",
    company: "Personal Project",
    role: "AI Wireless Network Monitor",
    location: "React.js · FastAPI · SQLite · Scikit-learn",
    startDate: "2024-06",
    endDate: "2024-12",
    description: "Developed a wireless network monitoring app that captures and analyzes real-time packets. Implemented ML-based anomaly detection with Scikit-learn and built interactive dashboards using Recharts. Optimized the FastAPI + SQLite backend for efficient packet storage and protocol monitoring.",
    current: false,
  },
  {
    id: "proj-3",
    company: "Personal Project",
    role: "AI Mock Interview Web Application",
    location: "Next.js · Tailwind · Gemini AI · PostgreSQL",
    startDate: "2024-01",
    endDate: "2024-05",
    description: "Built an AI-powered mock interview platform using Next.js and FastAPI. Integrated the Gemini API for dynamic interview generation and NLP-based answer evaluation with personalized feedback. Designed a PostgreSQL schema for interview history and delivered a responsive UI across multiple interview domains.",
    current: false,
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    institution: "Acharya Institute of Technology (VTU)",
    degree: "Bachelor of Engineering",
    field: "Computer Science (CGPA 7.8/10)",
    startYear: "2023",
    endYear: "Present",
    location: "Bangalore, India",
  },
  {
    id: "edu-2",
    institution: "SGVP International School",
    degree: "Class XII",
    field: "Science (76%)",
    startYear: "2021",
    endYear: "2023",
    location: "Ahmedabad, India",
  },
  {
    id: "edu-3",
    institution: "St. Paul Sr. Sec International School",
    degree: "Class X",
    field: "CBSE (70%)",
    startYear: "2020",
    endYear: "2021",
    location: "India",
  },
];

export const languages: Language[] = [
  { language: "English", proficiency: "Fluent" },
  { language: "Hindi", proficiency: "Native" },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: "Python, Java, JavaScript, SQL",
  },
  {
    category: "Frontend",
    skills: "HTML5, CSS3, React.js, Next.js, Tailwind CSS",
  },
  {
    category: "Backend",
    skills: "FastAPI, REST APIs, Microservices",
  },
  {
    category: "Databases",
    skills: "MySQL, PostgreSQL, MongoDB, SQLite",
  },
  {
    category: "AI / ML",
    skills: "TensorFlow, Scikit-learn, XGBoost, SHAP, NLP, Prompt Engineering, Generative AI",
  },
  {
    category: "Tools & Cloud",
    skills: "Git, GitHub, Docker, VS Code, Jupyter Notebook, AWS (Basics)",
  },
  {
    category: "CS Foundations",
    skills: "DSA (150+ LeetCode), OOP, DBMS, Operating Systems, Computer Networks, Software Engineering",
  },
];
