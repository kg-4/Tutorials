
import faceLiveness from './assets/face-liveness.jpg'
import attendance from './assets/attendance.jpg'
import idCard from './assets/id-card.jpg'
import smartHabit from './assets/smart-habit.webp'
import autoInsight from './assets/autoinsight.jpg'

// PERSONAL INFORMATION

export const personalInfo = {
    name: "Komal Gajbhiye",
    role: "Computer Science Engineering Student",
    designation: "Web Developer",
    status: "Fresher",
    location: "Pune, Maharashtra, India",

    about: "I am a Computer Science Engineering student interested in web development and emerging technologies. I enjoy learning new skills and building practical projects using modern technologies.",

    email: "your.email@gmail.com",

    github: "https://github.com/kg-4",
    linkedin: "https://linkedin.com/in/komal-gajbhiye/",

    roles: [
        "Computer Science Student",
        "Web Developer",
        "Java Programmer"
    ],

    education: [
        {
            degree: "B.Tech - Computer Science Engineering (IoT)",
            institution: "Yeshwantrao Chavan College of Engineering",
            location: "Nagpur, Maharashtra"
        },
        {
            degree: "Diploma in Computer Engineering",
            institution: "Government Polytechnic Yavatmal",
            location: "Yavatmal, Maharashtra"
        }
    ],

    interests: [
        "Web Development",
        "Java Programming",
        "Artificial Intelligence",
        "Generative AI",
        "DevOps"
    ],

    goal: "To grow as a software developer by learning new technologies and building practical applications."
}

// SKILLS

export const skills = [
    {
        category: "Programming Languages",
        items: ["JavaScript", "Python", "Java"]
    },
    {
        category: "Frontend Development",
        items: ["HTML5", "CSS3", "Bootstrap", "React.js"]
    },
    {
        category: "Backend Development",
        items: ["Python", "Flask"]
    },
    {
        category: "Database",
        items: ["MySQL"]
    },
    {
        category: "Tools and Technologies",
        items: ["Git", "GitHub", "VS Code"]
    }
]

// PROJECTS

export const projectsList = [

    {
        id: 1,
        title: "Browser-Based Face Liveness Detection",
        image: faceLiveness,
        category: "Machine Learning",

        shortDescription:
            "A browser-based face liveness detection system for Aadhaar authentication.",

        description:
            "A face liveness detection project designed to help distinguish genuine users from spoofing attempts during authentication.",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python",
            "Flask",
            "Machine Learning"
        ],

        githubLink: "",
        liveLink: ""
    },

    {
        id: 2,
        title: "Smart Attendance System",
        image: attendance,
        category: "Web Development",

        shortDescription:
            "A smart attendance system using face recognition technology.",

        description:
            "A project that uses face recognition to support attendance management.",

        technologies: [
            "Python",
            "MySQL",
            "OpenCV",
            "HTML",
            "CSS",
            "JavaScript"
        ],

        githubLink: "",
        liveLink: ""
    },

    {
        id: 3,
        title: "ID Card Generator",
        image: idCard,
        category: "Java Development",

        shortDescription:
            "A Java-based application for generating ID cards.",

        description:
            "A Java application developed to generate ID cards.",

        technologies: ["Java"],

        githubLink: "",
        liveLink: ""
    },

    {
        id: 4,
        title: "Smart Habit Developer",
        image: smartHabit,
        category: "Artificial Intelligence",

        shortDescription:
            "An AI-based project focused on helping users develop smart habits.",

        description:
            "An internship project focused on using AI concepts to support habit development.",

        technologies: [
            "Python",
            "AI",
            "Machine Learning"
        ],

        githubLink: "",
        liveLink: ""
    },

    {
        id: 5,
        title: "AutoInsight",
        image: autoInsight,
        category: "Artificial Intelligence",

        shortDescription:
            "An AI-based project developed as part of an internship.",

        description:
            "A project involving data analysis and visualization using Python libraries.",

        technologies: [
            "Python",
            "NumPy",
            "Pandas",
            "Matplotlib"
        ],

        githubLink: "",
        liveLink: ""
    }
]

// CERTIFICATES

// Add your actual certificate information here.
// Each certificate can have an image and a verification link.

export const certificates = []

// CONTACT INFORMATION

export const contactInfo = {
    email: personalInfo.email,
    github: personalInfo.github,
    linkedin: personalInfo.linkedin
}
