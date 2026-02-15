// ============================================================
// ✏️  EDIT YOUR PORTFOLIO CONTENT HERE — no HTML needed!
// ============================================================
const CONFIG = {
    meta: {
        pageTitle: "Kushal Kumar H G | Automation Test Engineer",
        pageDescription: "Portfolio of Kushal Kumar H G — Automation Test Engineer with 3+ years of experience in Selenium, Java, REST Assured, and CI/CD automation."
    },

    logo: {
        name: "Kushal",
        suffix: "Kumar H G"
    },

    hero: {
        greeting: "Hello, I'm",
        firstName: "Kushal",
        lastName: "",
        role: "Automation Test Engineer",
        description: "Welcome to my page! I'm glad you stopped by.",
        descriptionSub: "I created this page to provide you with a clear understanding of my contributions to past projects. Feel free to navigate through the different sections to get a deeper look at my expertise.",
        photo: "./assets/pro-pic.png",
        resumeLink: "./assets/Kushal-Kumar-H-G.pdf",
        githubLink: "https://github.com/kushalhg01",
        typingTitles: [
            "Automation Test Engineer"
        ]
    },

    about: {
        sectionSubtitle: "Get To Know",
        sectionTitle: "About Me",
        photo: "./assets/about-pic.jpeg",
        cards: [
            {
                icon: "fas fa-briefcase",
                title: "Experience",
                line1: "3.10+ Years",
                line2: "Automation Test Engineer"
            },
            {
                icon: "fas fa-building",
                title: "Company",
                line1: "Capgemini",
                line2: "Bengaluru, India"
            },
            {
                icon: "fas fa-trophy",
                title: "Highlights",
                line1: "Paris Olympics",
                line2: "Super Bowl Support"
            }
        ],
        paragraphs: [
            "I'm an Automation Test Engineer with <strong>3.10 years</strong> of experience building scalable UI and API test automation using <strong>Selenium, Java, and REST Assured</strong>. I focus on accelerating releases, improving reliability, and increasing automation depth through framework optimisation, CI/CD integration, and data-driven testing.",
            "I have supported <strong>mission-critical live events</strong> including the Paris Olympics and Super Bowl with real-time validation under high-availability conditions. Beyond testing, I bring secondary skills in <strong>Product Management</strong> including roadmap prioritization, user stories, and stakeholder alignment.",
            "When I'm not breaking software, you'll find me watching <strong>Formula 1</strong>, following <strong>space missions</strong>, doing <strong>creative photography</strong>, or <strong>volunteering</strong> in my community. 🏎️ 🚀 📷"
        ]
    },

    skills: {
        sectionSubtitle: "What I Work With",
        sectionTitle: "Skills & Tools",
        categories: [
            {
                icon: "fas fa-robot",
                title: "Automation Testing",
                skills: [
                    { icon: "fas fa-globe", name: "Selenium WebDriver" },
                    { icon: "fab fa-java", name: "Java" },
                    { icon: "fas fa-plug", name: "REST Assured" },
                    { icon: "fas fa-paper-plane", name: "Postman" },
                    { icon: "fas fa-vial", name: "TestNG" },
                    { icon: "fas fa-check-circle", name: "JUnit" },
                    { icon: "fas fa-cubes", name: "Maven" },
                    { icon: "fas fa-leaf", name: "Cucumber (BDD)" },
                    { icon: "fas fa-layer-group", name: "POM Framework" },
                    { icon: "fas fa-project-diagram", name: "Hybrid Frameworks" },
                    { icon: "fas fa-database", name: "Data-Driven Testing" },
                    { icon: "fas fa-database", name: "SQL" }
                ]
            },
            {
                icon: "fas fa-infinity",
                title: "DevOps & CI/CD",
                skills: [
                    { icon: "fab fa-jenkins", name: "Jenkins" },
                    { icon: "fab fa-git-alt", name: "Git" },
                    { icon: "fab fa-github", name: "GitHub" },
                    { icon: "fab fa-docker", name: "Docker" },
                    { icon: "fas fa-rocket", name: "CI Pipeline Execution" },
                    { icon: "fas fa-cogs", name: "Build & Deployment" }
                ]
            },
            {
                icon: "fas fa-clipboard-check",
                title: "Testing Expertise",
                skills: [
                    { icon: "fas fa-desktop", name: "UI Automation" },
                    { icon: "fas fa-code", name: "API Automation" },
                    { icon: "fas fa-sync", name: "Regression Testing" },
                    { icon: "fas fa-fire", name: "Smoke & Sanity" },
                    { icon: "fab fa-chrome", name: "Cross-browser Testing" },
                    { icon: "fas fa-hand-pointer", name: "Functional Testing" },
                    { icon: "fas fa-bug", name: "Defect Lifecycle" },
                    { icon: "fas fa-exchange-alt", name: "ETL Testing" },
                    { icon: "fas fa-users", name: "Agile / Scrum" },
                    { icon: "fas fa-wand-magic-sparkles", name: "GitHub Copilot" }
                ]
            },
            {
                icon: "fas fa-lightbulb",
                title: "Product Management",
                skills: [
                    { icon: "fas fa-map", name: "Product Roadmap" },
                    { icon: "fas fa-list-check", name: "User Stories & AC" },
                    { icon: "fas fa-handshake", name: "Stakeholder Alignment" },
                    { icon: "fas fa-magnifying-glass", name: "Customer Discovery" },
                    { icon: "fas fa-chart-line", name: "Product Metrics & OKRs" }
                ]
            }
        ]
    },

    experience: {
        sectionSubtitle: "Where I've Worked",
        sectionTitle: "Experience",
        jobs: [
            {
                title: "Automation Test Engineer",
                company: "Capgemini Technology Services India Limited",
                date: "Apr 2022 – Present",
                location: "Bengaluru, India",
                achievements: [
                    {
                        emoji: "📈",
                        text: "Increased regression automation coverage from <strong>45% to 82%</strong> by building scalable Selenium + TestNG frameworks using POM and reusable utilities"
                    },
                    {
                        emoji: "🔍",
                        text: "Improved defect discovery rate by <strong>25%</strong> by adding REST Assured API validation and automated schema assertions"
                    },
                    {
                        emoji: "🏆",
                        text: "Supported live global events, including the <strong>Paris Olympics</strong> and <strong>Super Bowl</strong>, performing real-time validation and defect triage during peak traffic"
                    },
                    {
                        emoji: "🤝",
                        text: "Collaborated with product owners and developers to identify test scenarios, prioritise automation items and ensure quality delivery across releases"
                    }
                ]
            }
        ]
    },

    certifications: {
        sectionSubtitle: "Always Learning",
        sectionTitle: "Certifications",
        certs: [
            {
                icon: "fas fa-award",
                title: "Product Manager Fellowship",
                issuer: "NextLeap",
                badge: "Top Fellow",
                tech: "Product Management"
            },
            {
                icon: "fas fa-plug",
                title: "REST API Testing Automation",
                issuer: "Udemy",
                badge: "",
                tech: "REST Assured + Java"
            },
            {
                icon: "fas fa-robot",
                title: "Building Test Automation Framework",
                issuer: "Coursera",
                badge: "",
                tech: "Selenium + TestNG"
            },
            {
                icon: "fas fa-brain",
                title: "Prompt Engineer for ChatGPT",
                issuer: "Udemy",
                badge: "",
                tech: "AI / Prompt Engineering"
            },
            {
                icon: "fas fa-tasks",
                title: "Jira",
                issuer: "Coursera",
                badge: "",
                tech: "Project Management"
            },
            {
                icon: "fas fa-rocket",
                title: "Jenkins: Automating Delivery Pipeline",
                issuer: "Coursera",
                badge: "",
                tech: "CI/CD Automation"
            }
        ]
    },

    projects: {
        sectionSubtitle: "My Work",
        sectionTitle: "Projects",
        categories: [
            {
                id: "manual",
                title: "Manual Testing Projects",
                icon: "fas fa-clipboard-check",
                projects: [
                    {
                        title: "E-Commerce Platform Testing",
                        description: "Comprehensive manual testing of a large-scale e-commerce platform, covering functional, usability, and exploratory testing across web and mobile.",
                        tech: ["Manual Testing", "Test Cases", "Bug Reporting", "Jira"],
                        image: "./assets/project-1.png"
                    },
                    {
                        title: "Mobile App QA",
                        description: "End-to-end manual testing for iOS and Android applications, including regression, smoke, and sanity testing.",
                        tech: ["Mobile Testing", "TestRail", "Cross-platform"],
                        image: "./assets/project-2.png"
                    }
                ]
            },
            {
                id: "automation",
                title: "Automation & Coding Projects",
                icon: "fas fa-code",
                projects: [
                    {
                        title: "UI Test Automation Framework",
                        description: "Built a scalable Selenium WebDriver framework with POM design pattern, achieving 82% automation coverage for regression suites.",
                        tech: ["Selenium", "Java", "TestNG", "Maven", "Jenkins"],
                        link: "https://github.com/kushalhg01",
                        image: "./assets/project-3.png"
                    },
                    {
                        title: "API Test Automation Suite",
                        description: "Developed comprehensive REST API testing framework using REST Assured with data-driven approach and CI/CD integration.",
                        tech: ["REST Assured", "Java", "JSON", "Postman"],
                        link: "https://github.com/kushalhg01",
                        image: "./assets/project-4.png"
                    },
                    {
                        title: "CI/CD Pipeline Automation",
                        description: "Designed and implemented automated test execution pipeline in Jenkins with parallel execution and detailed reporting.",
                        tech: ["Jenkins", "Docker", "Git", "CI/CD"],
                        link: "https://github.com/kushalhg01",
                        image: "./assets/project-5.png"
                    }
                ]
            },
            {
                id: "product",
                title: "Product Management Projects",
                icon: "fas fa-lightbulb",
                projects: [
                    {
                        title: "WhatsApp Memory Feature",
                        description: "Designed an AI-powered discovery hub for WhatsApp to help users search and organize important memories with smart collections.",
                        tech: ["Product Strategy", "User Research", "Prototyping", "Figma"],
                        image: "./assets/project-6.png"
                    },
                    {
                        title: "Test Automation ROI Dashboard",
                        description: "Created product roadmap and feature specifications for internal dashboard to track automation metrics and calculate ROI.",
                        tech: ["Product Roadmap", "Requirements", "Stakeholder Management"],
                        image: "./assets/project-7.png"
                    }
                ]
            }
        ]
    },

    contact: {
        sectionSubtitle: "Let's Connect",
        sectionTitle: "Get In Touch",
        text: "I'm always open to discussing new opportunities, automation challenges, or just having a chat about testing, Formula 1, or space missions! Feel free to reach out.",
        channels: [
            {
                icon: "fas fa-envelope",
                title: "Email",
                value: "kushalhg01@gmail.com",
                link: "mailto:kushalhg01@gmail.com"
            },
            {
                icon: "fab fa-linkedin",
                title: "LinkedIn",
                value: "linkedin.com/in/kushal01",
                link: "https://www.linkedin.com/in/kushal01"
            },
            {
                icon: "fab fa-github",
                title: "GitHub",
                value: "github.com/kushalhg01",
                link: "https://github.com/kushalhg01"
            }
        ]
    },

    footer: {
        copyright: "© 2026 Kushal Kumar H G. Built with passion and lots of Curiosity"
    }
};
