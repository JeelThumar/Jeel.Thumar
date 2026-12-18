export const caseStudies = [
    {
        id: "guestpostlinks-admin",
        badge: "Featured Case Study",
        title: "GuestPostLinks Admin Panel Redesign",
        subtitle: "Streamlining daily operations for 50+ internal team members across 65,000+ publishers.",
        client: "GuestPostLinks (via Amrytt Media LLC)",
        role: "Product Designer (Sole designer collaborating with CEO & engineering)",
        period: "April 2026 – October 2026",
        scale: "50+ internal team members · 65,000+ publishers",
        liveReference: "https://guestpostlinks.net/about-us/",
        summary:
            "As GuestPostLinks scaled its publisher catalog and operational modules, the internal console grew organically without centralized design governance. I partnered directly with the CEO, engineering, and daily operators to restructure workflows, unify table and action patterns, and eliminate cognitive friction.",
        metrics: [
            {
                value: "50+",
                label: "Internal Team Users",
                detail: "Actively relying on the panel across shift rotations."
            },
            {
                value: "65,000+",
                label: "Publishers Supported",
                detail: "Comprehensive catalog of domains, pricing, and placement metrics."
            },
            {
                value: "100%",
                label: "Pattern Consistency",
                detail: "Unified table layouts, filter mechanisms, and primary action patterns across all modules."
            },
            {
                value: "Zero",
                label: "Adoption Friction",
                detail: "Rapid team transition achieved through participatory co-design."
            }
        ],
        problems: [
            {
                title: "Crowded Interfaces",
                description:
                    "Screens were heavily congested with redundant input fields, disorganized filters, and competing action buttons lacking visual priority."
            },
            {
                title: "Fragmented Task Flows",
                description:
                    "Workflows strictly mirrored the backend database schema rather than the operator's mental model, forcing team members to jump across tabs to process a single publisher order."
            },
            {
                title: "High Cognitive Load",
                description:
                    "Operators had to memorize where specific data lived and determine their next operational step through trial and error."
            }
        ],
        researchMethodology: [
            {
                step: "01",
                title: "Initial Discovery",
                description:
                    "Conducted open-ended contextual interviews with daily operators across publisher onboarding, order fulfillment, content verification, and financial payouts."
            },
            {
                step: "02",
                title: "Workflow Mapping",
                description:
                    "Deconstructed end-to-end task sequences to prioritize tasks by frequency and operator intent."
            },
            {
                step: "03",
                title: "Iterative Co-Design Reviews",
                description:
                    "Presented interactive prototypes back to the operators in weekly review cycles to validate assumptions and uncover edge cases."
            }
        ],
        designDecisions: [
            {
                number: "01",
                title: "Bring Related Steps Together",
                description:
                    "Restructured fragmented task stages into logical, linear sequences, cutting down context-switching."
            },
            {
                number: "02",
                title: "Make the Next Action Easier to Find",
                description:
                    "Established a definitive visual hierarchy—elevating primary workflow triggers while tucking away secondary configurations."
            },
            {
                number: "03",
                title: "Create Familiar Patterns Across Modules",
                description:
                    "Standardized tables, bulk selection toolbars, filter chips, and status badges so operators learn once and navigate anywhere."
            },
            {
                number: "04",
                title: "Make Busy Screens Easier to Scan",
                description:
                    "Introduced generous whitespace, clear grouping cards, and high-contrast alert indicators for pending items."
            }
        ],
        outcomes: [
            {
                title: "Faster Order Turnaround",
                description:
                    "Substantial reduction in daily task completion time across order management and publisher approvals."
            },
            {
                title: "Frictionless Onboarding",
                description:
                    "Drastically reduced training time for incoming team members."
            }
        ],
        keyTakeaway:
            "The first discussion revealed the obvious pain points; later reviews uncovered subtle dependencies that truly influenced everyday work. Simplification requires deep judgment—deciding what to group, move, or hide matters just as much as designing screens."
    },
    {
        id: "adani-saksham",
        badge: "End-to-End LMS Case Study",
        title: "Adani Saksham",
        subtitle: "Designing an End-to-End Digital Learning Management System",
        client: "Adani Saksham · Learning Management System (LMS)",
        role: "Independent Product Designer (UX/UI)",
        period: "3–6 Months",
        scale: "Web App · Admin Panel · Trainer Dashboard · Learner Dashboard",
        liveReference: "https://adanisaksham.com/",
        summary:
            "Adani Saksham is a learning and skill-development platform designed to bring learners, trainers, and administrators together within one structured digital ecosystem. I independently owned the complete UX/UI design—translating business requirements and stakeholder discussions into clear information architecture, role-based workflows, and responsive interfaces.",
        overview: [
            "Adani Saksham is a learning and skill-development platform designed to support structured digital learning and training experiences.",
            "The platform brings together learners, trainers and administrators within a unified digital ecosystem. Each user group has different responsibilities and requirements, making it important to create a clear, organised and easy-to-use experience for everyone.",
            "I independently handled the complete UX/UI design of the platform, translating business requirements and stakeholder discussions into user experiences, structured workflows and final interface designs."
        ],
        metrics: [
            {
                value: "3 Roles",
                label: "Unified Ecosystem",
                detail: "Dedicated workflows for learners, trainers, and administrators."
            },
            {
                value: "4 Surfaces",
                label: "Platform Experiences",
                detail: "Web Application, Learner, Trainer, and Admin Dashboards."
            },
            {
                value: "3–6 Mos",
                label: "Independent Ownership",
                detail: "Complete UX/UI from discovery to interactive prototypes."
            },
            {
                value: "SDG 4",
                label: "Quality Education",
                detail: "Supporting inclusive, structured skill-development access."
            }
        ],
        responsibilities: [
            "Understanding business requirements and stakeholder expectations.",
            "Analysing platform requirements and identifying user needs.",
            "Planning information architecture and user journeys.",
            "Creating user flows for different platform roles.",
            "Developing wireframes and interface structures.",
            "Designing the complete web application experience.",
            "Designing separate dashboards for learners, trainers and administrators.",
            "Creating consistent UI patterns and reusable design components.",
            "Developing interactive prototypes and refining design solutions.",
            "Maintaining consistency across different user roles and platform modules."
        ],
        platformArchitecture: [
            {
                number: "01",
                title: "Web Application",
                description:
                    "The main digital learning experience, bringing the platform's learning-related functionality together through a structured interface.",
                accent: "bg-purple-200"
            },
            {
                number: "02",
                title: "Learner Dashboard",
                description:
                    "Designed to give learners an organised environment to explore courses, access learning experiences and understand their learning activities.",
                accent: "bg-yellow-200"
            },
            {
                number: "03",
                title: "Trainer Dashboard",
                description:
                    "Designed to support trainers with course-related activities, course management and course-launch workflows.",
                accent: "bg-pink-200"
            },
            {
                number: "04",
                title: "Admin Panel",
                description:
                    "Designed to support administrative operations, course management, reporting and platform monitoring.",
                accent: "bg-cyan-200"
            }
        ],
        uxArchitecture: {
            intro:
                "To prevent role confusion while avoiding visual fragmentation, the information architecture separates access and task flows by role while anchoring every surface on a single shared component and navigation system.",
            entryLayer: {
                title: "Public & Unified Entry Layer — Web Application",
                description:
                    "Structured course discovery, program context, and role-aware authentication routing learners, trainers, and administrators into their dedicated workspaces.",
                nodes: ["Course Catalogue", "Program Discovery", "Role-Based Entry", "Structured Navigation"]
            },
            roleTracks: [
                {
                    role: "Learner Experience",
                    badge: "Track 01 · Consume & Track",
                    color: "bg-yellow-100",
                    flow: ["Explore Courses", "Access Learning Modules", "Track Activities", "Continue Progress"],
                    focus: "Zero-friction learning navigation with clear hierarchy and distraction-free course access."
                },
                {
                    role: "Trainer Experience",
                    badge: "Track 02 · Manage & Launch",
                    color: "bg-purple-100",
                    flow: ["Course Setup", "Manage Materials", "Course-Launch Workflow", "Training Activities"],
                    focus: "Step-by-step course management and launch flows that organize trainer responsibilities."
                },
                {
                    role: "Admin Experience",
                    badge: "Track 03 · Govern & Report",
                    color: "bg-cyan-100",
                    flow: ["Course Governance", "Operational Controls", "Reporting Modules", "Platform Monitoring"],
                    focus: "Structured administrative oversight across courses, cohorts, reporting, and platform health."
                }
            ],
            foundationLayer: {
                title: "Shared UI Patterns & Component Foundation",
                items: [
                    "Consistent Role Navigation & Layout Grid",
                    "Reusable Course Cards, Tables & Status Patterns",
                    "Unified Typography & Action Hierarchy",
                    "Responsive Desktop & Web Surface Standards"
                ]
            }
        },
        designProcess: [
            {
                step: "01",
                title: "Understanding Requirements",
                description:
                    "Started by understanding business objectives, stakeholder expectations and the functional requirements of the platform."
            },
            {
                step: "02",
                title: "Information Architecture & User Flows",
                description:
                    "Structured the platform around different user roles, responsibilities and navigation requirements."
            },
            {
                step: "03",
                title: "Wireframing",
                description:
                    "Established page structures, content hierarchy and interaction patterns before moving into visual design."
            },
            {
                step: "04",
                title: "UI Design",
                description:
                    "Created the complete visual interface, focusing on usability, consistency, clarity and responsive digital experiences."
            },
            {
                step: "05",
                title: "Prototyping & Refinement",
                description:
                    "Developed interactive prototypes and refined the design based on project requirements and stakeholder feedback."
            }
        ],
        challenges: [
            {
                title: "Unified Ecosystem for Three Distinct Roles",
                description:
                    "Learners needed a straightforward learning experience, trainers needed course-related management and launch tools, and administrators needed structured operational and reporting interfaces. I solved this by designing role-specific workflows on top of a consistent visual language and shared interaction patterns."
            },
            {
                title: "Turning Complex Requirements into Simple Interfaces",
                description:
                    "Translating dense business and functional requirements into page structures and user journeys that felt clear, logical, and effortless to navigate across every module."
            }
        ],
        outcomes: [
            {
                title: "Complete Multi-Role LMS Delivery",
                description:
                    "Delivered the complete UX/UI design for the Adani Saksham learning platform across its web application, learner dashboard, trainer dashboard, and admin panel."
            },
            {
                title: "Independent End-to-End Product Ownership",
                description:
                    "Strengthened my ability to independently own complex product design assignments—aligning business requirements, structured multi-role workflows, and goal-oriented user experiences."
            }
        ],
        sdgConnection: {
            goal: "SDG 4 – Quality Education",
            description:
                "Adani Saksham connects with the goal of promoting inclusive and equitable quality education and lifelong learning opportunities. My contribution focused on designing the digital experience that supports the platform's learning and skill-development activities, making educational journeys more organised, accessible, and easier to navigate."
        },
        keyTakeaway:
            "This project represents an important part of my journey as a Product Designer. It gave me the opportunity to take independent ownership of an entire product's UX/UI design rather than focusing on individual screens—shaping how I approach design today: understand the people, understand the problem, simplify the experience and create something meaningful."
    }
];

export const upcomingCaseStudies = [
    {
        id: "dkc-designer-kids-club",
        title: "Designer Kids Club",
        category: "Fashion-Tech & Multi-Role Commerce",
        scope:
            "Fashion-tech ecosystem for buying, selling, renting and repairing clothing, including customer-facing experiences, admin panel, virtual try-on, digital wardrobe, and image-based search."
    },
    {
        id: "group-landmark",
        title: "Group Landmark",
        category: "Automotive & Dealer Operations",
        scope:
            "Product detail pages and admin experiences for Honda and Mercedes-Benz dealership operations, including inventory, booking, and service-scheduling workflows."
    },
    {
        id: "foodboss",
        title: "FoodBoss",
        category: "Quick Commerce & Multi-Role Operations",
        scope:
            "Multi-role commerce experience spanning food delivery and instant commerce, with user applications and role-based operational panels."
    }
];
