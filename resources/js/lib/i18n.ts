import { useSyncExternalStore } from 'react';
import type { TranslationsMap } from '@/types';

export type Language = 'en' | 'km';

const listeners = new Set<() => void>();
let currentLanguage: Language =
    typeof window !== 'undefined' &&
    localStorage.getItem('portfolio_lang') === 'en'
        ? 'en'
        : 'km';

const subscribe = (callback: () => void) => {
    listeners.add(callback);
    return () => listeners.delete(callback);
};

export function useLanguage(): {
    lang: Language;
    setLanguage: (next: Language) => void;
    toggleLanguage: () => void;
    t: (key: TranslationKey) => string;
    tx: (englishText: string | null | undefined) => string;
    localized: (
        item: { translations?: TranslationsMap | null } | null | undefined,
        field: string,
        fallbackValue: string | null | undefined,
    ) => string;
} {
    const lang = useSyncExternalStore<Language>(
        subscribe,
        () => currentLanguage,
        () => 'km',
    );

    const setLanguage = (next: Language) => {
        currentLanguage = next;
        if (typeof window !== 'undefined') {
            localStorage.setItem('portfolio_lang', next);
            document.documentElement.lang = next;
        }
        listeners.forEach((listener) => listener());
    };

    const toggleLanguage = () => {
        setLanguage(lang === 'en' ? 'km' : 'en');
    };

    const t = (key: TranslationKey): string => TRANSLATIONS[lang][key];

    const tx = (englishText: string | null | undefined): string => {
        if (!englishText) {
            return '';
        }
        if (lang === 'en') {
            return englishText;
        }
        return DYNAMIC_KM_MAP[englishText] ?? englishText;
    };

    const localized = (
        item: { translations?: TranslationsMap | null } | null | undefined,
        field: string,
        fallbackValue: string | null | undefined,
    ): string => {
        if (lang === 'km') {
            const customKm = item?.translations?.km?.[field];
            if (customKm && customKm.trim() !== '') {
                return customKm;
            }
        }
        return tx(fallbackValue);
    };

    return { lang, setLanguage, toggleLanguage, t, tx, localized };
}

const TRANSLATIONS = {
    en: {
        navAbout: 'About',
        navSkills: 'Skills',
        navProjects: 'Projects',
        navExperience: 'Experience',
        navBackground: 'Background',
        navContact: 'Contact',
        adminBtn: 'Admin',
        cvBtn: 'CV',
        loading: 'Loading...',
        heroRoleTag: '// Full-Stack Software Engineer',
        exploreProjects: 'Explore Projects',
        contactMe: 'Contact Me',
        resumeBtn: 'Resume',
        emailCopied: 'Email copied!',
        csUndergraduate: 'CS Undergraduate',
        locationCity: 'Phnom Penh, Cambodia',
        editHeroPhoto: 'Edit Hero & Photo',
        editAboutPhoto: 'Edit About & Photo',
        editSection: 'Edit Section',
        hiddenFromVisitors: 'Hidden from visitors',
        aboutEyebrow: '01 // About',
        skillsEyebrow: '02 // Skills',
        projectsEyebrow: '03 // Selected Work & Case Studies',
        experienceEyebrow: '04 // Work Experience',
        educationEyebrow: '05 // Education',
        certificatesEyebrow: '06 // Certificates',
        contactEyebrow: '07 // Contact',
        addSkill: 'Add Skill',
        addProject: 'Add Project',
        addExperience: 'Add Experience',
        addEducation: 'Add Education',
        addCertificate: 'Add Certificate',
        noWorkExperienceTitle:
            'No Formal Employment History Yet (Undergraduate Track)',
        noWorkExperienceBadge: 'Open to Internships',
        noWorkExperienceBody:
            'Currently have no formal full-time or institutional work experience. Actively designing and delivering practical projects across Full-Stack Web Applications, REST APIs, Database Management, Linux VPS hosting (aaPanel), and Cisco Networking, and prepared to contribute in an internship or entry-level engineering role.',
        addNewSection: 'Add New Section to Portfolio',
        deleteSection: 'Delete Section',
        edit: 'Edit',
        delete: 'Delete',
        all: 'All',
        featured: 'Featured',
        filterPlaceholder: 'Filter by tech or title...',
        noMatchingProjects: 'No matching projects found for this filter.',
        featuredCaseStudy: 'Featured Case Study',
        liveDeployment: 'Live Deployment',
        live: 'Live',
        hidden: 'Hidden',
        livePreview: 'Live Preview',
        preview: 'Preview',
        visitDeploy: 'Visit Deploy',
        deploy: 'Deploy',
        openLiveSite: 'Open Live Site',
        sourceCode: 'Source Code',
        clickToPreview: 'Click to open interactive preview',
        focusTrack: 'Focus & Track',
        deployment: 'Deployment',
        primaryTech: 'Primary Tech',
        productionLiveUrl: 'Production Live URL',
        sourceRepository: 'Source Repository',
        problemArchitecture: 'Problem Solving & Architecture',
        techStack: 'Tech Stack',
        loadingPreview: 'Loading live deployment preview...',
        desktop: 'Desktop',
        mobile: 'Mobile',
        verifyCredential: 'Verify Credential',
        emailLabel: 'Email',
        phoneLabel: 'Phone',
        locationLabel: 'Location',
        copy: 'Copy',
        copied: 'Copied',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        subjectOptional: 'Subject (optional)',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me about the role or project...',
        subjectPlaceholder: 'Internship / Software Developer Role',
        sendMessage: 'Send Message',
        messageDelivered: 'Message delivered successfully. Thank you!',
        editContactDetails: 'Edit Contact Details',
        footerBuiltWith: 'Built with Laravel, Inertia & React',
        backToTop: 'Back to top',
        adminSignIn: 'Admin Sign In',
        adminStudio: 'Admin Studio',
        visitorPreview: 'Visitor Preview',
        resumeEditMode: 'Resume Edit Mode',
        testSkeletons: 'Test Skeletons',
        exitSkeletons: 'Exit Skeletons',
        addSectionShort: '+ Section',
        addProjectShort: '+ Project',
        editProfile: 'Edit Profile',
        inbox: 'Inbox',
        account: 'Account',
        logOut: 'Log out',
        loginHeading: 'Welcome back, Sodavin',
        loginDescription:
            'Sign in to manage sections, projects, skills, and media inline',
        loginBadge: 'Portfolio Admin Access',
        backToPortfolio: 'Back to Portfolio',
        emailOrUsername: 'Email or Username',
        password: 'Password',
        forgotPassword: 'Forgot password?',
        keepSignedIn: 'Keep me signed in',
        signInButton: 'Sign in to Portfolio Studio',
        commandPaletteHint: 'Search...',
        commandPaletteTitle: 'Command Palette',
        commandPalettePlaceholder:
            'Type a command, section, project, or tech stack...',
        syncGithub: 'Sync GitHub',
        checkStatus: 'Check Live URLs',
        analyticsBtn: 'Analytics',
        analyticsTitle: 'Portfolio Analytics',
        analyticsSubtitle:
            'Lightweight privacy-friendly metrics without external tracking cookies.',
        tabPreview: 'Live Preview',
        tabCaseStudy: 'Case Study & Gallery',
        tabCiscoTopology: 'Cisco Topology & CLI',
        caseStudyProblem: 'Challenge / Problem',
        caseStudySolution: 'Engineering Solution',
        caseStudyOutcome: 'Verified Outcome',
        screenshotGallery: 'Screenshot Gallery',
        recruiterSnapshot: 'Recruiter Snapshot',
        snapshotShort: 'Snapshot',
        recruiterSnapshotSub:
            '5-second candidate summary for hiring managers & tech leads.',
        copyRecruiterSummary: 'Copy Recruiter Summary',
        saveVcard: 'Save Contact (.vcf)',
        shareQrBtn: 'Share & QR',
        shareQrTitle: 'Share Portfolio & Save Contact',
        shareQrSubtitle:
            'Scan with a phone camera to open this portfolio or download a .vcf contact card.',
        copyProjectLink: 'Copy Direct Link',
        tabArchitecture: 'Architecture',
        filteredBySkill: 'Filtered by skill',
        clearFilter: 'Clear filter',
        openMenu: 'Menu',
    },
    km: {
        navAbout: 'អំពីខ្ញុំ',
        navSkills: 'ជំនាញ',
        navProjects: 'គម្រោង',
        navExperience: 'បទពិសោធន៍',
        navBackground: 'ប្រវត្តិ',
        navContact: 'ទំនាក់ទំនង',
        adminBtn: 'Admin',
        cvBtn: 'CV',
        loading: 'កំពុងផ្ទុក...',
        heroRoleTag: '// Full-Stack Software Engineer',
        exploreProjects: 'មើលគម្រោងស្នាដៃ',
        contactMe: 'ទំនាក់ទំនងខ្ញុំ',
        resumeBtn: 'ប្រវត្តិរូប (CV)',
        emailCopied: 'បានចម្លង Email!',
        csUndergraduate: 'និស្សិត Computer Science',
        locationCity: 'ភ្នំពេញ, កម្ពុជា',
        editHeroPhoto: 'កែប្រែ Hero និងរូបភាព',
        editAboutPhoto: 'កែប្រែអំពីខ្ញុំ និងរូបភាព',
        editSection: 'កែប្រែផ្នែកនេះ',
        hiddenFromVisitors: 'លាក់ពីភ្ញៀវទស្សនា',
        aboutEyebrow: '01 // អំពីខ្ញុំ',
        skillsEyebrow: '02 // ជំនាញ',
        projectsEyebrow: '03 // គម្រោងស្នាដៃ និង Case Studies',
        experienceEyebrow: '04 // បទពិសោធន៍ការងារ',
        educationEyebrow: '05 // ការសិក្សា',
        certificatesEyebrow: '06 // វិញ្ញាបនបត្រ',
        contactEyebrow: '07 // ទំនាក់ទំនង',
        addSkill: 'បន្ថែមជំនាញ',
        addProject: 'បន្ថែមគម្រោង',
        addExperience: 'បន្ថែមបទពិសោធន៍',
        addEducation: 'បន្ថែមការសិក្សា',
        addCertificate: 'បន្ថែមវិញ្ញាបនបត្រ',
        noWorkExperienceTitle:
            'មិនទាន់មានបទពិសោធន៍ការងារផ្លូវការនៅឡើយទេ (និស្សិតកំពុងសិក្សា)',
        noWorkExperienceBadge: 'ត្រៀមខ្លួនសម្រាប់ Internship',
        noWorkExperienceBody:
            'បច្ចុប្បន្នមិនទាន់មានបទពិសោធន៍ការងារផ្លូវការនៅក្នុងក្រុមហ៊ុន ឬស្ថាប័នណាមួយនៅឡើយទេ។ ទោះជាយ៉ាងណាក៏ដោយ បានសិក្សាស្រាវជ្រាវ និងអនុវត្តផ្ទាល់លើគម្រោង Full-Stack Web Development, REST API, Database Management, Linux VPS (aaPanel) និង Cisco Networking ក្នុងក្របខ័ណ្ឌការសិក្សា និងគម្រោងផ្ទាល់ខ្លួន ព្រមទាំងត្រៀមខ្លួនរួចជាស្រេចសម្រាប់ឱកាស Internship ឬមុខតំណែងកម្រិតដំបូង។',
        addNewSection: 'បន្ថែមផ្នែកថ្មីទៅក្នុង Portfolio',
        deleteSection: 'លុបផ្នែកនេះ',
        edit: 'កែប្រែ',
        delete: 'លុប',
        all: 'ទាំងអស់',
        featured: 'ពិសេស',
        filterPlaceholder: 'ស្វែងរកតាម Tech ឬឈ្មោះ...',
        noMatchingProjects: 'មិនមានគម្រោងដែលត្រូវនឹងការស្វែងរកនេះទេ។',
        featuredCaseStudy: 'Featured Case Study',
        liveDeployment: 'Live Deployment',
        live: 'Live',
        hidden: 'លាក់',
        livePreview: 'Live Preview',
        preview: 'Preview',
        visitDeploy: 'បើកគេហទំព័រ',
        deploy: 'Deploy',
        openLiveSite: 'បើក Live Site',
        sourceCode: 'Source Code',
        clickToPreview: 'ចុចដើម្បីបើកមើល Live Preview',
        focusTrack: 'ប្រភេទការងារ',
        deployment: 'Deployment',
        primaryTech: 'Tech ស្នូល',
        productionLiveUrl: 'Production Live URL',
        sourceRepository: 'Source Repository',
        problemArchitecture: 'ការដោះស្រាយបញ្ហា និង Architecture',
        techStack: 'Tech Stack',
        loadingPreview: 'កំពុងផ្ទុក Live Deployment Preview...',
        desktop: 'Desktop',
        mobile: 'Mobile',
        verifyCredential: 'ផ្ទៀងផ្ទាត់ Credential',
        emailLabel: 'Email',
        phoneLabel: 'លេខទូរស័ព្ទ',
        locationLabel: 'ទីតាំង',
        copy: 'ចម្លង',
        copied: 'បានចម្លង',
        yourName: 'ឈ្មោះរបស់អ្នក',
        yourEmail: 'Email របស់អ្នក',
        subjectOptional: 'ប្រធានបទ (ជាជម្រើស)',
        messageLabel: 'សារ',
        messagePlaceholder: 'សូមសរសេរអំពីការងារ ឬគម្រោងរបស់អ្នក...',
        subjectPlaceholder: 'Internship / Software Developer Role',
        sendMessage: 'ផ្ញើសារ',
        messageDelivered: 'សារត្រូវបានផ្ញើដោយជោគជ័យ។ សូមអរគុណ!',
        editContactDetails: 'កែប្រែព័ត៌មានទំនាក់ទំនង',
        footerBuiltWith: 'បង្កើតដោយ Laravel, Inertia & React',
        backToTop: 'ទៅខាងលើ',
        adminSignIn: 'ចូលគណនី Admin',
        adminStudio: 'Admin Studio',
        visitorPreview: 'មើលជាភ្ញៀវ',
        resumeEditMode: 'ត្រឡប់ទៅកែប្រែ',
        testSkeletons: 'សាកល្បង Skeletons',
        exitSkeletons: 'បិទ Skeletons',
        addSectionShort: '+ ផ្នែកថ្មី',
        addProjectShort: '+ គម្រោង',
        editProfile: 'កែប្រែ Profile',
        inbox: 'ប្រអប់សារ',
        account: 'គណនី',
        logOut: 'ចាកចេញ',
        loginHeading: 'សូមស្វាគមន៍ Sodavin',
        loginDescription: 'ចូលគណនីដើម្បីគ្រប់គ្រងផ្នែក គម្រោង ជំនាញ និងរូបភាពដោយផ្ទាល់លើគេហទំព័រ',
        loginBadge: 'Portfolio Admin Access',
        backToPortfolio: 'ត្រឡប់ទៅ Portfolio',
        emailOrUsername: 'Email ឬ Username',
        password: 'Password',
        forgotPassword: 'ភ្លេច Password?',
        keepSignedIn: 'រក្សាការចូលប្រើ',
        signInButton: 'ចូលទៅកាន់ Portfolio Studio',
        commandPaletteHint: 'ស្វែងរក...',
        commandPaletteTitle: 'Command Palette',
        commandPalettePlaceholder: 'វាយពាក្យស្វែងរកផ្នែក គម្រោង ឬ Tech Stack...',
        syncGithub: 'Sync GitHub',
        checkStatus: 'ពិនិត្យ Live URLs',
        analyticsBtn: 'ស្ថិតិ',
        analyticsTitle: 'ស្ថិតិអ្នកទស្សនា Portfolio',
        analyticsSubtitle: 'ទិន្នន័យសង្ខេបដោយមិនប្រើ Tracking Cookies ពីខាងក្រៅ។',
        tabPreview: 'Live Preview',
        tabCaseStudy: 'Case Study & រូបភាព',
        tabCiscoTopology: 'Cisco Topology & CLI',
        caseStudyProblem: 'បញ្ហាដែលត្រូវដោះស្រាយ (Problem)',
        caseStudySolution: 'ដំណោះស្រាយបច្ចេកទេស (Solution)',
        caseStudyOutcome: 'លទ្ធផលសម្រេចបាន (Outcome)',
        screenshotGallery: 'រូបភាពគម្រោង (Gallery)',
        recruiterSnapshot: 'សង្ខេបសម្រាប់ Recruiter',
        snapshotShort: 'សង្ខេប',
        recruiterSnapshotSub: 'ព័ត៌មានសង្ខេបរហ័សសម្រាប់អ្នកជ្រើសរើសបុគ្គលិក និង Tech Leads។',
        copyRecruiterSummary: 'ចម្លងព័ត៌មានសង្ខេប',
        saveVcard: 'រក្សាទុកទំនាក់ទំនង (.vcf)',
        shareQrBtn: 'ចែករំលែក & QR',
        shareQrTitle: 'ចែករំលែក Portfolio & ទំនាក់ទំនង',
        shareQrSubtitle:
            'Scan QR ដោយកាមេរ៉ាទូរស័ព្ទ ឬទាញយកឯកសារ .vcf ដើម្បីរក្សាទុកទំនាក់ទំនង។',
        copyProjectLink: 'ចម្លងតំណភ្ជាប់គម្រោង',
        tabArchitecture: 'Architecture',
        filteredBySkill: 'តម្រងតាមជំនាញ',
        clearFilter: 'សម្អាតតម្រង',
        openMenu: 'ម៉ឺនុយ',
    },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.en;

const DYNAMIC_KM_MAP: Record<string, string> = {
    'Computer Science Student & Full-Stack Developer':
        'និស្សិត Computer Science និង Full-Stack Developer',
    'Open to Software Engineering Internships':
        'បើកទទួលឱកាស Internship ផ្នែក Software Engineering',
    'Computer Science student with hands-on experience developing full-stack web applications using React, Django, Laravel, Python, and PostgreSQL, alongside Cisco networking fundamentals and Linux server deployment on aaPanel & Vercel. Seeking an internship opportunity to apply technical skills and contribute to real-world software engineering and infrastructure projects.':
        'និស្សិត Computer Science ដែលមានបទពិសោធន៍ផ្ទាល់ក្នុងការអភិវឌ្ឍ Full-Stack Web Applications ដោយប្រើ React, Django, Laravel, Python និង PostgreSQL រួមជាមួយចំណេះដឹងផ្នែក Cisco Networking និងការ Deploy លើ Linux Server ដោយ aaPanel & Vercel។ កំពុងស្វែងរកឱកាស Internship ដើម្បីអនុវត្តជំនាញបច្ចេកទេស និងចូលរួមចំណែកក្នុងគម្រោង Software Engineering និង Infrastructure ពិតប្រាកដ។',
    'About & Engineering Focus': 'អំពីខ្ញុំ និងការផ្តោតលើផ្នែក Engineering',
    'Full-stack development, Linux server deployment on aaPanel, and Cisco networking.':
        'ការអភិវឌ្ឍ Full-Stack ការ Deploy លើ Linux Server ដោយ aaPanel និង Cisco Networking។',
    'Building full-stack systems from database schema to cloud & VPS deployment':
        'ការបង្កើតប្រព័ន្ធ Full-Stack ចាប់ពី Database Schema រហូតដល់ Cloud & VPS Deployment',
    "Based in Phnom Penh and currently pursuing a Bachelor's Degree in Computer Science at Western University, I bridge reliable backend APIs and databases with responsive, polished web interfaces.\n\nBeyond full-stack development with React, Django, Laravel, and PostgreSQL, I configure and deploy production web applications on both Vercel serverless platforms and Linux VPS servers managed via aaPanel (Nginx, SSL, custom domains/subdomains, and Neon DB), and design segmented enterprise networks in Cisco Packet Tracer (VLANs, OSPF, DHCP, SSH, and Port Security).":
        'រស់នៅទីក្រុងភ្នំពេញ និងកំពុងសិក្សាថ្នាក់បរិញ្ញាបត្រ Computer Science នៅ Western University ខ្ញុំផ្តោតលើការភ្ជាប់ Backend APIs និង Databases ដែលមានស្ថិរភាព ជាមួយនឹង Web Interfaces ដែលរលូន និងទាក់ទាញ។\n\nក្រៅពីការអភិវឌ្ឍ Full-Stack ដោយ React, Django, Laravel និង PostgreSQL ខ្ញុំមានបទពិសោធន៍ក្នុងការកំណត់រចនាសម្ព័ន្ធ និង Deploy គម្រោងពិតប្រាកដលើទាំង Vercel Serverless និង Linux VPS Server តាមរយៈ aaPanel (Nginx, SSL, Domain/Subdomain DNS និង Neon DB) ព្រមទាំងការរចនាប្រព័ន្ធ Network ក្នុង Cisco Packet Tracer (VLANs, OSPF, DHCP, SSH និង Port Security)។',
    'Shipped Projects': 'គម្រោងបានបញ្ចប់',
    'Core Stack': 'Core Stack',
    'Infra & Network': 'Infra & Network',
    'English Proficiency': 'កម្រិតភាសាអង់គ្លេស',
    Location: 'ទីតាំង',
    'Phnom Penh, KH': 'ភ្នំពេញ, កម្ពុជា',
    'Technical Arsenal & Soft Skills': 'ជំនាញបច្ចេកទេស និង Soft Skills',
    'Programming, full-stack frameworks, databases, aaPanel deployment, Cisco networking, and soft skills.':
        'Programming, Full-Stack Frameworks, Databases, ការ Deploy លើ aaPanel, Cisco Networking និង Soft Skills។',
    'Featured Projects & Live Previews': 'គម្រោងស្នាដៃ និង Live Previews',
    'Interactive previews of deployed applications, network designs, and source repositories.':
        'មើលសាកល្បង Interactive Previews នៃគេហទំព័រដែលបាន Deploy ការរចនា Network និង Source Repositories។',
    'Work Experience': 'បទពិសោធន៍ការងារ',
    'Professional employment background and internship readiness.':
        'ប្រវត្តិការងារផ្លូវការ និងការត្រៀមខ្លួនសម្រាប់ឱកាស Internship។',
    'Education & Academic Journey': 'ការសិក្សា និងដំណើរសិក្សា',
    'Computer Science foundation and English proficiency.':
        'មូលដ្ឋានគ្រឹះ Computer Science និងកម្រិតភាសាអង់គ្លេស។',
    'Certificates & Credentials': 'វិញ្ញាបនបត្រ និងសមិទ្ធផល',
    'Verified academic and language achievements.':
        'សមិទ្ធផលសិក្សា និងភាសាដែលបានបញ្ជាក់។',
    "Let's Build Together": 'តោះសហការបង្កើតគម្រោងជាមួយគ្នា',
    'Reach out for internships, collaborations, or software engineering opportunities.':
        'សូមទំនាក់ទំនងសម្រាប់ឱកាស Internship ការសហការ ឬការងារផ្នែក Software Engineering។',
    'Engineering Approach & Infrastructure Readiness':
        'វិធីសាស្ត្រ Engineering និងការត្រៀមខ្លួនផ្នែក Infrastructure',
    'Full-stack software engineering combined with VPS hosting on aaPanel and Cisco networking.':
        'ជំនាញ Full-Stack Software Engineering រួមផ្សំជាមួយ VPS Hosting លើ aaPanel និង Cisco Networking។',
    'I build modular full-stack applications and manage their real-world deployment pipelines—from database modeling and Nginx/aaPanel server configuration to Cisco-based network segmentation.':
        'ខ្ញុំបង្កើត Full-Stack Applications ដែលមានរចនាសម្ព័ន្ធច្បាស់ និងគ្រប់គ្រងដំណើរការ Deploy ពិតប្រាកដ ចាប់ពី Database Modeling និងការកំណត់ Nginx/aaPanel Server រហូតដល់ Network Segmentation ដោយ Cisco។',
    'Explore My GitHub': 'ចូលមើល GitHub របស់ខ្ញុំ',
    'Soft Skills': 'Soft Skills (ជំនាញទន់)',
    'Problem Solving': 'ការដោះស្រាយបញ្ហា (Problem Solving)',
    Teamwork: 'ការធ្វើការជាក្រុម (Teamwork)',
    Adaptability: 'ការសម្របខ្លួន (Adaptability)',
    'Time Management': 'ការគ្រប់គ្រងពេលវេលា (Time Management)',
    'In Progress': 'កំពុងសិក្សា',
};
