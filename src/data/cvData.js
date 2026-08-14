import React from 'react';
import { Globe, Database, Cpu, Layers, MonitorSmartphone, Code2 } from 'lucide-react';

export const CV_DATA = {
    name: "REDIET BERHANU TADESSE",
    title: "SOFTWARE ENGINEER | BACKEND & DEVOPS",
    about: "Software Engineer focused on backend development and distributed systems, with experience building scalable APIs and enterprise applications using Spring Boot and Go. Experienced with PostgreSQL, Docker, and CI/CD, with hands-on experience learning Kubernetes and containerized microservice deployment.\n\nProficient in Spring Boot, Go, and Flutter, with a solid understanding of system design, performance optimization, and clean architecture. Passionate about solving real-world problems through reliable and efficient software solutions.",
    contact: {
        phone: "+251 955 3360000",
        email: "redietberhanu2@gmail.com",
        location: "Addis Ababa, Ethiopia",
        github: "https://github.com/RedietBT",
        linkedin: "https://linkedin.com/in/rediet-tadesse-432185309"
    },
    education: [
        {
            institution: "Bahir Dar University",
            period: "2022 - 2026",
            degree: "BACHELOR OF SCIENCE IN SOFTWARE ENGINEERING",
            details: "GPA: 3.81 / 4.0"
        }
    ],
    projects: [
        {
            title: "Incubation & Innovation Management System (IIMS)",
            link: "https://iimshub.com/",
            image: "/images/iims.png",
            imagePlaceholder: "Add IIMS screenshot here",
            bullets: [
                "Designed system architecture for managing innovation workflows",
                "Developed backend logic and database structure",
                "Implemented CI/CD workflows using GitHub Actions and used Docker to containerize and ship the application."
            ]
        },
        {
            title: "Core Banking learning project",
            githubLink: "https://github.com/RedietBT/qershi-link",
            image: "/images/core-banking.png",
            imagePlaceholder: "Add Core Banking screenshot here",
            bullets: [
                "Designed a multi-tenant backend using a schema-per-tenant approach for data isolation and security, with Hexagonal Architecture.",
                "Built a microservices-based system using gRPC for inter-service communication and Docker for containerization.",
                "Practicing Kubernetes deployment locally using Docker Desktop."
            ]
        },
        {
            title: "GATO ERP System and BDA ERP System",
            githubLink: "https://github.com/RedietBT/Gato",
            image: "/images/erp.png",
            imagePlaceholder: "Add ERP screenshot here",
            bullets: [
                "Contributed to the design and development of an ERP system for managing business operations",
                "Developed backend components and APIs for handling core modules (e.g., users, data management, workflows)"
            ]
        },
        {
            title: "Web Platform (React + Supabase)",
            link: "https://etnerd.com/",
            links: [
                "https://www.ipv6et.org/",
                "https://etwic.org/"
            ],
            image: "/images/web-platform.png",
            imagePlaceholder: "Add Web Platform screenshots here",
            bullets: [
                "Built a dynamic full-stack web platform with admin dashboard",
                "Implemented content management (events, news, resources)",
                "Applied SEO optimization and structured frontend architecture"
            ]
        }
    ],
    skills: [
        { category: "Backend", text: "Spring Boot, Go", iconIcon: Database },
        { category: "Frontend", text: "React, Tailwind CSS", iconIcon: MonitorSmartphone },
        { category: "Mobile", text: "Flutter", iconIcon: MonitorSmartphone },
        { category: "Databases", text: "PostgreSQL, Supabase", iconIcon: Database },
        { category: "APIs", text: "RESTful API Design & Integration", iconIcon: Globe },
        { category: "Tools", text: "Git, GitHub, Docker, Swagger / OpenAPI", iconIcon: Cpu },
        { category: "DevOps & Infrastructure", text: "Docker, Kubernetes, CI/CD, Containerization", iconIcon: Layers },
        { category: "Concepts", text: "Clean Architecture, System Design, Hexagonal Architecture", iconIcon: Code2 }
    ],
    experience: [
        {
            role: "Software Engineering Intern",
            company: "Egil Lion & Cooperative Bank of Oromia (Coop) | Ethiopia",
            image: "/images/coop-certificate.png",
            imagePlaceholder: "Add Coop certificate/photo here",
            bullets: [
                "Gained hands-on experience working in real-world software development environments",
                "Observed and contributed to financial systems and enterprise-level applications",
                "Developed understanding of financial software systems and workflows",
                "Strengthened knowledge of secure and reliable system design in financial contexts"
            ]
        },
        {
            role: "Member & Developer – Bahir Dar Makerspace (BiTec)",
            company: "Bahir Dar University",
            image: "/images/bitec-certificate.png",
            imagePlaceholder: "Add BiTec certificate/photo here",
            bullets: [
                "Actively participated in innovation and development projects within the makerspace",
                "Collaborated with peers to design and build practical software solutions",
                "Engaged in continuous learning, experimentation, and technical skill development"
            ]
        },
        {
            role: "Software Developer",
            company: "Academic & Personal Projects | 2022 – 2025",
            image: "/images/academic-projects.png",
            imagePlaceholder: "Add Academic certificate/photo here",
            bullets: [
                "Built multiple real-world projects including web, backend, and mobile applications",
                "Designed and developed scalable backend systems using Spring Boot and Go",
                "Applied best practices in clean architecture, Hexagonal Architecture, system design"
            ]
        }
    ],
    certificates: [
        { title: "Certificate 1", image: "/images/cert1.png", imagePlaceholder: "Add Cert 1 here" },
        { title: "Certificate 2", image: "/images/cert2.png", imagePlaceholder: "Add Cert 2 here" },
        { title: "Certificate 3", image: "/images/cert3.png", imagePlaceholder: "Add Cert 3 here" },
        { title: "Certificate 4", image: "/images/cert4.png", imagePlaceholder: "Add Cert 4 here" },
        { title: "Certificate 5", image: "/images/cert5.png", imagePlaceholder: "Add Cert 5 here" },
        { title: "Certificate 6", image: "/images/cert6.png", imagePlaceholder: "Add Cert 6 here" },
        { title: "Certificate 7", image: "/images/cert7.png", imagePlaceholder: "Add Cert 7 here" },
        { title: "Certificate 8", image: "/images/cert8.png", imagePlaceholder: "Add Cert 8 here" },
    ],
    languages: [
        "English – Fluent",
        "Amharic – Native"
    ],
    repos: [
        { name: "qershi-link", link: "https://github.com/RedietBT/qershi-link" },
        { name: "Gato", link: "https://github.com/RedietBT/Gato" },
        { name: "GreenLoop", link: "https://github.com/RedietBT/GreenLoop" }
    ]
};
