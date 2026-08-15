import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import rmtdevImg from "@/public/rmtdev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
{
  
    title: "DevOps Engineer",
    location: "Pakistan",
    description:
      "Working with Linux, Docker, Git, AWS, CI/CD pipelines, and cloud technologies.",
    icon: React.createElement(CgWorkAlt),
    date: "2025 - Present",}
  
] as const;

export const projectsData = [
  
  {
    title: "Dockerized Node.js Application",
    description:
      "Containerized a Node.js application using Docker and managed deployments.",
    tags: ["Docker", "Node.js", "Linux"],
    imageUrl: corpcommentImg,
  },

  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing DevOps skills and projects.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    imageUrl: rmtdevImg,
  },

  {
    title: "Next.js S3 Upload",
    description:
      "Implemented file uploads using AWS S3 and Next.js.",
    tags: ["AWS", "S3", "Next.js"],
    imageUrl: wordanalyticsImg,
  },
] as const;

export const skillsData = [
  
  "Linux",
  "Git",
  "GitHub",
  "Docker",
  "AWS",
  "Jenkins",
  "CI/CD",
  "Shell Scripting",
  "Kubernetes",
  "Terraform",
  "Nginx",
  "Monitoring",
  "DevOps",

] as const;
