// Shared by the 3D rooms, screen reader navigation and texture preloader.
export const PROFILE = {
    firstName: 'HEMANT',
    displayName: 'HEMANT SHARMA',
    fullName: 'Hemant Sharma',
    role: 'Software Developer',
    tagline: ['<', 'software', 'developer', '/>'],
    roleTag: '(iOS, Mobile & AI)',
    motto: ['Turning complex problems', 'into working prototypes'],
    location: 'Vadodara, India',
    summary: 'I build iOS, mobile and AI applications. I’m a second-year Computer Science and Engineering student at Parul University in Vadodara. I’ve taken part in 15+ hackathons, including Smart India Hackathon 2026 Nationals.',
};

export const LINKS = {
    email: 'hemantsharmabhardwaj123@gmail.com',
    phone: 'tel:+919737029763',
    github: 'https://github.com/hemantshrmagithb',
    linkedin: 'https://www.linkedin.com/in/hemant-s-854710376',
    leetcode: 'https://leetcode.com/u/hemantbhardwajj/',
};

export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Mobile apps, AI and backend systems' },
    studio: { sign: 'HIGHLIGHTS', menu: 'Highlights', subtitle: 'Experience, projects, certifications, honors and clubs' },
    about: { sign: 'ABOUT ME', menu: 'About Me', subtitle: 'Education, work, community and skills' },
    contact: { sign: 'CONTACT', menu: 'Contact', subtitle: 'Email, phone and profiles' },
};

const gallery = name => `/textures/gallery/${name}.webp`;
const about = name => `/textures/about/${name}.webp`;

// The paper cards use a short note. The studio screens open the full project details.
export const PROJECTS = [
    {
        id: 'core', title: 'C.O.R.E.', date: 'Aug 2026',
        name: 'C.O.R.E. — Centralised Online Redressal Engine',
        url: 'https://github.com/hemantshrmagithb/CORE-Centralised-Online-Redressal-Engine',
        note: 'A multilingual grievance system that detects duplicate reports and routes cases to officers.',
        description: 'I built a multilingual grievance system with Citizen, Officer and Admin portals, a 3NF PostgreSQL schema and JWT access controls. Qdrant RAG checks for duplicates, NVIDIA NIM routes cases and Sarvam AI voice agents verify them by phone. C.O.R.E. was an SIH internal finalist.',
        logos: ['qdrant', 'nim', 'jwt', 'postgresql'],
    },
    {
        id: 'manthan', title: 'Manthan', date: 'Sep 2026',
        name: 'Manthan — National Innovation Lifecycle Platform',
        url: 'https://github.com/xdbhavik/Manthan-Churning-Ideas-into-Solutions.git',
        note: 'Five Spring Boot services, a repository auditor and an AI router for Smart India Hackathon Nationals.',
        description: 'I built five Java 21 and Spring Boot services, each with its own PostgreSQL database. I used Docker, Netflix Eureka for discovery and Caddy as the API gateway. CodeJudge audits repositories across seven dimensions. The AI router falls back to deterministic rules when needed. Smart India Hackathon 2026 Nationals.',
        logos: ['java', 'spring', 'postgresql', 'docker'],
    },
    {
        id: 'healthrecall', title: 'Health Recall', date: 'Mar 2026',
        name: 'Health Recall',
        url: 'https://github.com/hemantshrmagithb/Healthrecall',
        note: 'Record health observations and recall patterns on iOS. All summaries stay on the device.',
        description: 'For the Apple Swift Student Challenge, I built a SwiftUI app to record structured health observations. Deterministic logic summarizes patterns without AI or cloud services. The interface supports Dynamic Type and system colors.',
        logos: ['swift', 'swiftui', 'ios', 'dynamictype'],
    },
    {
        id: 'blinkzo', title: 'BlinkZo', date: 'Jul 2026',
        name: 'BlinkZo — The Occasion Operating System',
        url: 'https://github.com/hemantshrmagithb/BLINKZO',
        note: 'An iOS shopping app that plans events, suggests menus, restocks supplies and splits bills.',
        description: 'I built BlinkZo at SwiftDidLoad 2026 (Eternal/Zomato), a 24-hour invite-only hackathon in Delhi. The SwiftUI app uses MVVM and on-device Apple Foundation Models for event timelines, menus, monthly household restocks and group bill splitting.',
        logos: ['swift', 'swiftui', 'mvvm', 'foundation'],
    },
    {
        id: 'voteguide', title: 'VoteGuide AI', date: 'Apr 2026',
        name: 'VoteGuide AI',
        url: 'https://github.com/hemantshrmagithb/VoteHelperAI',
        note: 'A bilingual election assistant built with FastAPI and Gemini. Winner at Google PromptWars.',
        description: 'I built a bilingual election assistant in a single file using Python, FastAPI, Flask, Pydantic, vanilla JavaScript and the Gemini 2.0 API. It scored 99 for performance in Google Lighthouse and won at Google PromptWars.',
        logos: ['python', 'fastapi', 'js', 'gemini'],
    },
].map(project => ({
    ...project,
    front: gallery(`${project.id}przod`),
    painted: gallery(`${project.id}przod_painted`),
    techStack: project.logos.map(id => gallery(`${id}logo`)),
}));

export const TECH_LOGOS = [...new Set(PROJECTS.flatMap(p => p.logos.map(id => id + 'logo')))];

export const EDUCATION = {
    title: 'B.Tech in Computer Science and Engineering',
    school: 'Parul University, Vadodara, Gujarat',
    date: '2025–2029',
    grade: 'CGPA 7.78 / 10.0',
    coursework: 'Data Structures and Algorithms, Object-Oriented Programming (C++, Java), Operating Systems, Artificial Intelligence, Calculus and Linear Algebra',
};

export const EXPERIENCE = {
    title: 'Mobile Application Developer Intern',
    company: 'Cracktier Technologies',
    date: 'May 2026 – Oct 2026',
    url: 'https://cracktier.com/',
    description: 'At Cracktier Technologies in Vadodara, I developed cross-platform mobile apps using SwiftUI. I improved app load speed by 20% and achieved 99% crash-free sessions across iOS and Android. I used MVVM to separate interface and application logic and keep features consistent.',
};

export const SKILLS = {
    'Languages': 'Swift, Java, C, C++, Python, JavaScript, Kotlin, SQL, HTML, CSS',
    'Mobile and spatial': 'SwiftUI, ARKit, RealityKit, SpriteKit, Jetpack Compose, Flutter, MVVM Architecture, Apple Foundation Models',
    'Backend and architecture': 'Spring Boot, Microservices, REST APIs, Netflix Eureka, API Gateway (Caddy), JWT Authentication, FastAPI, Flask, Pydantic',
    'AI and data': 'RAG, LLM Integration, Qdrant, Gemini API, NVIDIA NIM, Sarvam AI, PostgreSQL, MySQL, Firebase, Supabase',
    'Cloud and DevOps': 'AWS, Oracle Cloud (OCI), Docker, Red Hat Linux, Git, GitHub',
};

export const SKILLS_SUBTITLE = 'Swift • Kotlin • Java • Python • SQL';
export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: PROFILE.role },
    awards: { title: 'MILESTONES', subtitle: 'Certifications, honors and community', heading: 'MILESTONES' },
    journey: { title: 'JOURNEY', subtitle: 'Parul University and Cracktier Technologies', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: SKILLS_SUBTITLE, heading: 'SKILLS' },
};

function collection(id, cardLabel, title, prefix, entries) {
    return {
        id: 'award-' + id, cardLabel, title, layout: 'certificate_grid',
        platformConfig: { label: cardLabel, color: '#1a1a1a' },
        items: entries.map(([label, detail, date], index) => ({
            label, detail, date, image: about('a4_' + prefix + index),
            paintedImage: about('a4_' + prefix + index + '_painted'), url: '',
        })),
    };
}

export const AWARDS = {
    certs: collection('certs', 'CERTS', 'Certifications', 'cert', [
        ['Red Hat System Administration I (RH124)', 'Red Hat', 'Sep 2026'],
        ['AWS Academy Graduate', 'Amazon Web Services', 'Apr 2026'],
        ['Oracle Certified AI Foundations Associate', 'Oracle', 'Oct 2025'],
        ['C++ Essentials 1', 'Cisco Networking Academy', 'Oct 2026'],
        ['IT Specialist: JavaScript and HTML/CSS', 'Certiport', 'Mar 2026'],
    ]),
    honors: collection('honors', 'HONORS', 'Honors and Awards', 'win', [
        ['Smart India Hackathon 2026', 'Nationals participant · Ministry of Education and AICTE', 'Sep 2026'],
        ['Google PromptWars Virtual Challenge 2', 'Winner · Verified GenAI Solution · Hack2skill', 'Aug 2026'],
        ['Google The Big Code 2026', 'Round 1 qualifier · Top 15,000 nationally', 'Mar 2026'],
    ]),
    community: collection('community', 'CLUBS', 'Leadership and Community', 'prof', [
        ['Lead · Swift Coding Club', 'At Parul University, I lead Xcode, SwiftUI and ARKit workshops at the Apple Authorized Training Centre and mentor Swift Student Challenge applicants.', 'Nov 2025 – Present'],
        ['Member · GSoC Club', 'I was shortlisted for and attended an in-person university session on open-source development and GSoC opportunities.', 'Mar 2026 – Present'],
    ]),
};

export const JOURNEY = {
    subtitle: 'B.Tech in Computer Science and Engineering · CGPA 7.78',
    leftIsland: { texture: about('uowyspa'), plaque: EDUCATION.date },
    rightIsland: { texture: about('freelancewyspa'), plaque: 'May–Oct 2026' },
};

export const SKILL_BALLOONS = [
    ['swiftduzybalon', 'Swift', 'large', -2.5, 2, 0.3, 0],
    ['kotlinduzybalon', 'Kotlin', 'large', 2.5, 2.5, 0.2, 1.5],
    ['pythonduzybalon', 'Python', 'large', 0, 3, 0.5, 3],
    ['JSSREDNIBALON', 'JavaScript', 'medium', -4, 1, -0.3, 0.8],
    ['springsrednibalon', 'Spring Boot', 'medium', 4, 1.5, -0.2, 2.2],
    ['javasrednibalon', 'Java', 'medium', 0, 0.5, -0.4, 4],
    ['arkitmalybalon', 'ARKit', 'small', -5.5, 2.5, -0.8, 1.2],
    ['gitmalybalon', 'Git', 'small', 5.5, 3, -0.7, 2.8],
    ['dockermalybalon', 'Docker', 'small', -3, 4.5, -0.5, 3.5],
    ['sqlmalybalon', 'SQL', 'small', 3.5, 4, -0.6, 4.5],
].map(([id, label, size, x, y, z, phase]) => ({
    texture: about(id), paintedTexture: about(id + '_painted'), label, size, x, y, z, phase,
}));

export const CONTACT_BARRELS = [
    { label: 'LinkedIn', url: LINKS.linkedin },
    { label: 'GitHub', url: LINKS.github },
    { label: 'LeetCode', url: LINKS.leetcode },
    { label: 'Phone', url: LINKS.phone },
].filter(b => b.url);

