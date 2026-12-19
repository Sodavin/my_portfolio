export type HighlightStat = {
    label: string;
    value: string;
};

export type TranslationsMap = {
    km?: Record<string, string | undefined>;
};

export type SectionMetaEntry = {
    title?: string;
    subtitle?: string;
    visible?: boolean;
};

export type SectionMetaMap = {
    about?: SectionMetaEntry;
    skills?: SectionMetaEntry;
    projects?: SectionMetaEntry;
    experience?: SectionMetaEntry;
    education?: SectionMetaEntry;
    certificates?: SectionMetaEntry;
    contact?: SectionMetaEntry;
    [key: string]: SectionMetaEntry | undefined;
};

export type PortfolioProfile = {
    id: number;
    full_name: string;
    handle: string;
    headline: string;
    availability_badge: string | null;
    bio: string;
    about_heading: string | null;
    about_text: string | null;
    about_image_url: string | null;
    about_highlights: HighlightStat[] | null;
    avatar_url: string | null;
    cv_url: string | null;
    email: string;
    phone: string | null;
    location: string | null;
    birth_date: string | null;
    github_url: string | null;
    linkedin_url: string | null;
    website_url: string | null;
    section_meta: SectionMetaMap | null;
    translations: TranslationsMap | null;
};

export type CiscoVlanEntry = {
    vlan_id: number;
    name: string;
    floor: string;
    subnet: string;
    gateway: string;
};

export type CiscoSerialLink = {
    link: string;
    subnet: string;
    endpoints: string;
};

export type CiscoCliSnippet = {
    title: string;
    commands: string;
};

export type CiscoNetworkTopology = {
    vlans?: CiscoVlanEntry[];
    serial_links?: CiscoSerialLink[];
    cli_snippets?: CiscoCliSnippet[];
};

export type ProjectCaseStudy = {
    problem?: string;
    solution?: string;
    outcome?: string;
    gallery?: string[];
    network_topology?: CiscoNetworkTopology;
};

export type Project = {
    id: number;
    title: string;
    slug: string;
    category: string;
    summary: string;
    description: string;
    tech_stack: string[];
    case_study: ProjectCaseStudy | null;
    translations: TranslationsMap | null;
    image_url: string | null;
    live_url: string | null;
    repo_url: string | null;
    github_repo_full_name: string | null;
    github_stars: number | null;
    github_language: string | null;
    github_pushed_at: string | null;
    last_status_code: number | null;
    last_latency_ms: number | null;
    last_checked_at: string | null;
    is_featured: boolean;
    is_visible: boolean;
    sort_order: number;
};

export type Skill = {
    id: number;
    name: string;
    category: string;
    proficiency: number;
    translations: TranslationsMap | null;
    sort_order: number;
};

export type Education = {
    id: number;
    degree: string;
    institution: string;
    location: string | null;
    period: string;
    grade: string | null;
    description: string | null;
    translations: TranslationsMap | null;
    sort_order: number;
};

export type WorkExperience = {
    id: number;
    role: string;
    company: string;
    employment_type: string | null;
    location: string | null;
    period: string;
    description: string | null;
    translations: TranslationsMap | null;
    sort_order: number;
};

export type Certificate = {
    id: number;
    title: string;
    issuer: string | null;
    issued_date: string | null;
    credential_summary: string | null;
    translations: TranslationsMap | null;
    credential_url: string | null;
    image_url: string | null;
    sort_order: number;
};

export type CustomSectionItem = {
    title: string;
    subtitle?: string;
    description?: string;
    tag?: string;
};

export type PortfolioSectionLayout = 'text_image' | 'cards_grid' | 'rich_text';

export type PortfolioSection = {
    id: number;
    title: string;
    subtitle: string | null;
    badge: string | null;
    layout_type: PortfolioSectionLayout;
    content: string | null;
    image_url: string | null;
    items: CustomSectionItem[] | null;
    translations: TranslationsMap | null;
    cta_label: string | null;
    cta_url: string | null;
    is_visible: boolean;
    sort_order: number;
};

export type ContactMessage = {
    id: number;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
};

export type AnalyticsSummary = {
    totalViews: number;
    viewsLast7Days: number;
    totalPreviews: number;
    totalCvDownloads: number;
    topProjects: { label: string; count: number }[];
};
