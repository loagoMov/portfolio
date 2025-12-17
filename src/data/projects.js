import profileImage from '../assets/LoagoMov.jpeg';
import ywLogo from '../assets/New-YW-BG.png';
import kayaLogo from '../assets/Kaya.png';

export const projects = [
    {
        id: 1,
        title: "Bank Marketing Dataset Analysis",
        description: "Full data cleaning, modeling, dashboards, and insights using the UCI dataset.",
        tools: ["Power BI", "Data Modeling", "DAX"],
        image: null, // Placeholder or add path later
        link: "#", // Placeholder
    },
    {
        id: 2,
        title: "YourWear Clothing Brand",
        description: "Clothing store website with Firestore product storage and dynamic product page integration.",
        tools: ["React", "Firestore", "Tailwind CSS"], // Assuming tools based on description
        image: ywLogo,
        link: "/projects/yourwear",
    },
    {
        id: 6,
        title: "Kaya SaaS Prototype",
        description: "Multi-page authentication-driven web application designed as the front-end structure for a future SaaS-style platform.",
        tools: ["HTML5", "CSS3", "JavaScript"],
        image: kayaLogo,
        link: "/projects/kaya",
    },
    {
        id: 3,
        title: "Microsoft Access Login System",
        description: "Functional login interface with activity logs for business process management.",
        tools: ["MS Access", "VBA", "SQL"],
        image: null,
        link: "#",
    },
    {
        id: 4,
        title: "AI-Powered Content SaaS (WIP)",
        description: "Light MVP of an AI content optimization platform using Firestore for data persistence.",
        tools: ["React", "Firestore", "OpenAI API"],
        image: null,
        link: "#",
    },
    {
        id: 5,
        title: "Flutter + Astro Multi-LLM Chatbot",
        description: "Experimental chatbot interface with a modern dark UI, integrating multiple LLMs.",
        tools: ["Flutter", "Astro", "API Integration"],
        image: null,
        link: "#",
    },
];
