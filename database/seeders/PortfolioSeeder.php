<?php

namespace Database\Seeders;

use App\Models\Certificate;
use App\Models\Education;
use App\Models\PortfolioProfile;
use App\Models\PortfolioSection;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Seed Sodavin's portfolio data idempotently.
     */
    public function run(): void
    {
        PortfolioProfile::query()->updateOrCreate(
            ['email' => 'sodavinpreap@gmail.com'],
            [
                'full_name' => 'Preap Sodavin',
                'handle' => 'Sodavin',
                'headline' => 'Computer Science Student & Full-Stack Developer',
                'availability_badge' => 'Open to Software Engineering Internships',
                'bio' => 'Computer Science student with hands-on experience developing full-stack web applications using React, Django, Laravel, Python, and PostgreSQL, alongside Cisco networking fundamentals and Linux server deployment on aaPanel & Vercel. Seeking an internship opportunity to apply technical skills and contribute to real-world software engineering and infrastructure projects.',
                'about_heading' => 'Building full-stack systems from database schema to cloud & VPS deployment',
                'about_text' => "Based in Phnom Penh and currently pursuing a Bachelor's Degree in Computer Science at Western University, I bridge reliable backend APIs and databases with responsive, polished web interfaces.\n\nBeyond full-stack development with React, Django, Laravel, and PostgreSQL, I configure and deploy production web applications on both Vercel serverless platforms and Linux VPS servers managed via aaPanel (Nginx, SSL, custom domains/subdomains, and Neon DB), and design segmented enterprise networks in Cisco Packet Tracer (VLANs, OSPF, DHCP, SSH, and Port Security).",
                'about_image_url' => '/images/sodavin-profile.jpg',
                'about_highlights' => [
                    ['label' => 'Shipped Projects', 'value' => '11+'],
                    ['label' => 'Core Stack', 'value' => 'React · Django · Laravel'],
                    ['label' => 'Infra & Network', 'value' => 'aaPanel · Cisco · Neon'],
                    ['label' => 'Location', 'value' => 'Phnom Penh, KH'],
                ],
                'avatar_url' => '/images/sodavin-profile.jpg',
                'cv_url' => '/cv/Preap_Sodavin_CV.pdf',
                'phone' => '092745025',
                'location' => '#53, Street 11, Phnom Penh Tmey, Khan SenSok, 12450 Phnom Penh',
                'birth_date' => 'May 20, 2004',
                'github_url' => 'https://github.com/Sodavin',
                'linkedin_url' => 'https://www.linkedin.com/in/preap-sodavin-412110341',
                'website_url' => null,
                'section_meta' => [
                    'about' => [
                        'title' => 'About & Engineering Focus',
                        'subtitle' => 'Full-stack development, Linux server deployment on aaPanel, and Cisco networking.',
                        'visible' => true,
                    ],
                    'skills' => [
                        'title' => 'Technical Arsenal & Soft Skills',
                        'subtitle' => 'Programming, full-stack frameworks, databases, aaPanel deployment, Cisco networking, and soft skills.',
                        'visible' => true,
                    ],
                    'projects' => [
                        'title' => 'Featured Projects & Live Previews',
                        'subtitle' => 'Interactive previews of deployed applications, network designs, and source repositories.',
                        'visible' => true,
                    ],
                    'experience' => [
                        'title' => 'Work Experience',
                        'subtitle' => 'Professional employment background and internship readiness.',
                        'visible' => true,
                    ],
                    'education' => [
                        'title' => 'Education & Academic Journey',
                        'subtitle' => 'Computer Science foundation and English proficiency.',
                        'visible' => true,
                    ],
                    'certificates' => [
                        'title' => 'Certificates & Credentials',
                        'subtitle' => 'Verified academic and language achievements.',
                        'visible' => true,
                    ],
                    'contact' => [
                        'title' => "Let's Build Together",
                        'subtitle' => 'Reach out for internships, collaborations, or software engineering opportunities.',
                        'visible' => true,
                    ],
                ],
            ],
        );

        $projects = [
            [
                'slug' => 'grandstay-hotel-management',
                'title' => 'GrandStay Hotel Management System',
                'category' => 'Full-Stack',
                'summary' => 'Modern hotel reservation and hospitality web platform configured for dual deployment on Vercel and aaPanel with Neon PostgreSQL.',
                'description' => 'Developed a clean, responsive hotel management web application enabling guests to explore rooms, check availability, and manage reservations. Configured for production deployment across both Vercel and aaPanel Linux web servers (domain & subdomain routing, Nginx, SSL, and Neon PostgreSQL integration).',
                'tech_stack' => ['JavaScript', 'React', 'Vercel', 'aaPanel', 'Neon DB'],
                'case_study' => [
                    'problem' => 'Hotels needed a fast, mobile-friendly booking and room showcase web app that could deploy reliably across both serverless Vercel and traditional aaPanel Linux hosting.',
                    'solution' => 'Built modular React room browsing, reservation flow, and responsive UI backed by Neon PostgreSQL with dual-environment routing & SSL readiness.',
                    'outcome' => 'Live in production on aaPanel (sodavin.developerkh.tech) and Vercel (grandstay-hotel-kh.vercel.app) with SSL and custom domain routing.',
                ],
                'live_url' => 'https://sodavin.developerkh.tech',
                'repo_url' => 'https://github.com/Sodavin/Hotel_Management_System',
                'github_repo_full_name' => 'Sodavin/Hotel_Management_System',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'unix-car-marketplace',
                'title' => 'UNIX — Car Marketplace & Rental Platform',
                'category' => 'Frontend',
                'summary' => 'Automotive marketplace React web app for buying and renting vehicles with Buy/Rent pages, wishlist, checkout, and user dashboard.',
                'description' => 'Built a multi-page React car marketplace & rental application featuring dedicated Buy and Rent vehicle catalogs, product detail pages, search & filtering, persistent localStorage wishlist & cart/checkout flow, and user/admin dashboards.',
                'tech_stack' => ['React', 'React Router', 'JavaScript', 'Responsive UI'],
                'case_study' => [
                    'problem' => 'Vehicle buyers and renters needed separate Buy and Rent browsing flows, vehicle detail specs, wishlist tracking, and checkout without page reloads.',
                    'solution' => 'Engineered a React Router SPA with dedicated BuyPage, RentPage, ProductPage, Checkout, WishlistContext, and User/Admin dashboards.',
                    'outcome' => 'Complete interactive frontend car marketplace & rental experience published on GitHub (UNIX-Car_Marketplace).',
                ],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin/UNIX-Car_Marketplace',
                'github_repo_full_name' => 'Sodavin/UNIX-Car_Marketplace',
                'is_featured' => false,
                'sort_order' => 3,
            ],
            [
                'slug' => 'vic-modern-hotel-cisco-network',
                'title' => 'Enterprise Hotel Network Design (Cisco Packet Tracer)',
                'category' => 'Networking',
                'summary' => 'Multi-floor enterprise hotel network topology featuring 8 department VLANs, Router-on-a-Stick, OSPF dynamic routing, DHCP, SSH, and Port Security.',
                'description' => 'Designed and simulated a 3-floor enterprise network for Vic Modern Hotel in Cisco Packet Tracer covering 8 segmented departments (VLAN 10–80 across 192.168.1.0/24–192.168.8.0/24). Configured Layer 2 switch VLANs & trunks, Router-on-a-Stick inter-VLAN routing, OSPF Area 0 multi-router serial links (10.10.10.x/30), per-floor DHCP pools, SSH remote administration, wireless Access Points, and sticky MAC Port Security in the IT server room.',
                'tech_stack' => ['Cisco Packet Tracer', 'VLANs', 'OSPF', 'Router-on-a-Stick', 'DHCP', 'SSH', 'Port Security'],
                'case_study' => [
                    'problem' => 'A 3-floor hotel needed strict broadcast/department isolation across 8 teams while maintaining seamless inter-floor routing, wireless access, and switch port security.',
                    'solution' => 'Segmented each department into dedicated /24 VLANs, connected per-floor switches via Router-on-a-Stick, linked 3 floor routers in OSPF Area 0 over /30 serial links, and enforced sticky MAC Port Security + SSH.',
                    'outcome' => '100% end-to-end reachability across all 8 VLANs verified via ICMP ping, OSPF neighbor FULL adjacencies, and automated DHCP lease assignment.',
                    'network_topology' => [
                        'vlans' => [
                            ['vlan_id' => 10, 'name' => 'IT', 'floor' => '3rd Floor', 'subnet' => '192.168.1.0/24', 'gateway' => '192.168.1.1'],
                            ['vlan_id' => 20, 'name' => 'Admin', 'floor' => '3rd Floor', 'subnet' => '192.168.2.0/24', 'gateway' => '192.168.2.1'],
                            ['vlan_id' => 30, 'name' => 'Sales / Marketing', 'floor' => '2nd Floor', 'subnet' => '192.168.3.0/24', 'gateway' => '192.168.3.1'],
                            ['vlan_id' => 40, 'name' => 'HR', 'floor' => '2nd Floor', 'subnet' => '192.168.4.0/24', 'gateway' => '192.168.4.1'],
                            ['vlan_id' => 50, 'name' => 'Finance', 'floor' => '2nd Floor', 'subnet' => '192.168.5.0/24', 'gateway' => '192.168.5.1'],
                            ['vlan_id' => 60, 'name' => 'Logistics', 'floor' => '1st Floor', 'subnet' => '192.168.6.0/24', 'gateway' => '192.168.6.1'],
                            ['vlan_id' => 70, 'name' => 'Store', 'floor' => '1st Floor', 'subnet' => '192.168.7.0/24', 'gateway' => '192.168.7.1'],
                            ['vlan_id' => 80, 'name' => 'Reception', 'floor' => '1st Floor', 'subnet' => '192.168.8.0/24', 'gateway' => '192.168.8.1'],
                        ],
                        'serial_links' => [
                            ['link' => 'F3-Router <-> F2-Router', 'subnet' => '10.10.10.0/30', 'endpoints' => '10.10.10.1 <-> 10.10.10.2'],
                            ['link' => 'F3-Router <-> F1-Router', 'subnet' => '10.10.10.4/30', 'endpoints' => '10.10.10.5 <-> 10.10.10.6'],
                            ['link' => 'F2-Router <-> F1-Router', 'subnet' => '10.10.10.8/30', 'endpoints' => '10.10.10.9 <-> 10.10.10.10'],
                        ],
                        'cli_snippets' => [
                            [
                                'title' => 'Router-on-a-Stick (F3-Router Subinterfaces)',
                                'commands' => "interface GigabitEthernet0/0\n no shutdown\n!\ninterface GigabitEthernet0/0.10\n encapsulation dot1Q 10\n ip address 192.168.1.1 255.255.255.0\n!\ninterface GigabitEthernet0/0.20\n encapsulation dot1Q 20\n ip address 192.168.2.1 255.255.255.0",
                            ],
                            [
                                'title' => 'OSPF Area 0 Dynamic Routing',
                                'commands' => "router ospf 10\n router-id 3.3.3.3\n network 10.10.10.0 0.0.0.3 area 0\n network 10.10.10.4 0.0.0.3 area 0\n network 192.168.1.0 0.0.0.255 area 0\n network 192.168.2.0 0.0.0.255 area 0",
                            ],
                            [
                                'title' => 'IT Switch Port Security (Sticky MAC)',
                                'commands' => "interface FastEthernet0/1\n switchport mode access\n switchport access vlan 10\n switchport port-security\n switchport port-security maximum 1\n switchport port-security mac-address sticky\n switchport port-security violation shutdown",
                            ],
                        ],
                    ],
                ],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin',
                'is_featured' => false,
                'sort_order' => 4,
            ],
            [
                'slug' => 'fullstack-django-react-ecommerce',
                'title' => 'UNIX — Full-Stack Fashion Ecommerce (React + Django)',
                'category' => 'Full-Stack',
                'summary' => 'End-to-end ecommerce store (Men & Women collections, cart drawer, wishlist, checkout, chat widget, and admin dashboard) powered by React + Django REST.',
                'description' => 'Architected and developed the UNIX full-stack fashion ecommerce platform separating a React + React Router storefront (Men, Women, Wishlist, CartDrawer, Checkout, ChatWidget, Admin Dashboard) from a Django REST Framework + PostgreSQL API backend with JWT authentication, deployed on Vercel.',
                'tech_stack' => ['React', 'Django', 'Python', 'PostgreSQL', 'REST API', 'Vercel'],
                'case_study' => [
                    'problem' => 'Needed a decoupled full-stack ecommerce platform with persistent relational inventory, user carts, wishlist, and admin management.',
                    'solution' => 'Built RESTful API endpoints in Django + DRF with JWT auth and PostgreSQL, paired with a React storefront deployed live at unix-project.vercel.app.',
                    'outcome' => 'Live in production on Vercel (unix-project.vercel.app) with full product browsing, cart drawer, checkout, and admin dashboard flows.',
                ],
                'live_url' => 'https://unix-project.vercel.app',
                'repo_url' => 'https://github.com/Sodavin/UNIX-Project',
                'github_repo_full_name' => 'Sodavin/UNIX-Project',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'techstore-ecommerce',
                'title' => 'TechStore — Electronics Ecommerce UI',
                'category' => 'Frontend',
                'summary' => 'Responsive HTML5 & CSS3 electronics storefront showcasing curated tech products and clean shopping layouts.',
                'description' => 'Designed and implemented a responsive ecommerce storefront for tech hardware and accessories using semantic HTML and modern CSS layout techniques, hosted on GitHub Pages.',
                'tech_stack' => ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
                'live_url' => 'https://sodavin.github.io/TechStore/',
                'repo_url' => 'https://github.com/Sodavin/TechStore',
                'github_repo_full_name' => 'Sodavin/TechStore',
                'is_featured' => true,
                'sort_order' => 5,
            ],
            [
                'slug' => 'quiz-app-laravel-aapanel',
                'title' => 'QuizHub — Interactive Quiz Application',
                'category' => 'Full-Stack',
                'summary' => 'Interactive quiz platform featuring dynamic question flows, instant scoring, and live production Linux hosting on aaPanel.',
                'description' => 'Created QuizHub, an interactive quiz application supporting sequential question progression, instant answer feedback, and score summaries. Deployed in production on a Linux VPS via aaPanel with Nginx virtual host routing, SSL certificate, custom subdomain DNS, and database persistence.',
                'tech_stack' => ['JavaScript', 'Laravel', 'aaPanel', 'Nginx', 'SSL', 'SQLite'],
                'case_study' => [
                    'problem' => 'Learners needed a fast, self-hosted interactive quiz platform with persistent scoring and reliable custom subdomain delivery.',
                    'solution' => 'Built a full-stack web quiz flow and deployed it via aaPanel Linux VPS with Nginx routing, SSL/HTTPS, and subdomain DNS (quiz-app-sodavin.developerkh.tech).',
                    'outcome' => 'Live in production at quiz-app-sodavin.developerkh.tech with HTTPS enabled.',
                ],
                'live_url' => 'https://quiz-app-sodavin.developerkh.tech',
                'repo_url' => 'https://github.com/Sodavin/quizz_app',
                'github_repo_full_name' => 'Sodavin/quizz_app',
                'is_featured' => true,
                'sort_order' => 6,
            ],
            [
                'slug' => 'grandstay-hotel-booking-desktop',
                'title' => 'GrandStay Luxury Hotel Booking (Desktop)',
                'category' => 'Backend & Desktop',
                'summary' => 'C# WinForms (.NET 10) desktop reservation and payment management system with automated MySQL/MariaDB bootstrapping.',
                'description' => 'Created a luxury hotel reservation and management desktop application in C# WinForms (.NET 10.0) backed by MySQL/MariaDB. Features automatic database port detection (3307/3306), self-bootstrapping schemas for users, rooms, bookings, and payments.',
                'tech_stack' => ['C#', '.NET 10', 'WinForms', 'MySQL', 'MariaDB'],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin/Hotel_Booking_System',
                'github_repo_full_name' => 'Sodavin/Hotel_Booking_System',
                'is_featured' => false,
                'sort_order' => 7,
            ],
            [
                'slug' => 'crud-product-typescript',
                'title' => 'CRUD Product Inventory App',
                'category' => 'Frontend',
                'summary' => 'Type-safe TypeScript product management interface implementing full create, read, update, and delete workflows.',
                'description' => 'Built a TypeScript-first product inventory management application emphasizing strict typing, clean form validation, and responsive CRUD state management.',
                'tech_stack' => ['TypeScript', 'React', 'CRUD'],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin/CRUD-Product',
                'github_repo_full_name' => 'Sodavin/CRUD-Product',
                'is_featured' => false,
                'sort_order' => 8,
            ],
            [
                'slug' => 'medical-tracker-v2',
                'title' => 'Medical Tracker V2',
                'category' => 'Frontend',
                'summary' => 'Web-based health and medical record tracking utility for organizing patient logs and schedules.',
                'description' => 'Developed a clean web interface for tracking medical schedules and health entries with accessible, straightforward navigation.',
                'tech_stack' => ['HTML5', 'CSS3', 'JavaScript'],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin/Medical-Tracker-V2',
                'github_repo_full_name' => 'Sodavin/Medical-Tracker-V2',
                'is_featured' => false,
                'sort_order' => 9,
            ],
            [
                'slug' => 'dsa-music-player',
                'title' => 'DSA — Music Player',
                'category' => 'Algorithms',
                'summary' => 'Data Structures & Algorithms powered music playlist player demonstrating linked lists and queue playback.',
                'description' => 'Implemented a music player built around core data structures (doubly linked lists and playback queues) to handle track navigation, shuffling, and playlist management efficiently.',
                'tech_stack' => ['Data Structures', 'Algorithms', 'Python'],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin',
                'is_featured' => false,
                'sort_order' => 10,
            ],
            [
                'slug' => 'python-student-management-system',
                'title' => 'Python — Student Management System',
                'category' => 'Backend & Desktop',
                'summary' => 'Structured Python application for managing student records, enrollment data, and academic lookups.',
                'description' => 'Built a Python-based Student Management System supporting student registration, record search, updates, and structured data persistence.',
                'tech_stack' => ['Python', 'OOP', 'CLI / Data Management'],
                'live_url' => null,
                'repo_url' => 'https://github.com/Sodavin',
                'is_featured' => false,
                'sort_order' => 11,
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->updateOrCreate(
                ['slug' => $project['slug']],
                [...$project, 'is_visible' => true],
            );
        }

        $skills = [
            ['name' => 'Python', 'category' => 'Programming', 'proficiency' => 90, 'sort_order' => 1],
            ['name' => 'JavaScript', 'category' => 'Programming', 'proficiency' => 90, 'sort_order' => 2],
            ['name' => 'TypeScript', 'category' => 'Programming', 'proficiency' => 82, 'sort_order' => 3],
            ['name' => 'SQL', 'category' => 'Programming', 'proficiency' => 86, 'sort_order' => 4],
            ['name' => 'C#', 'category' => 'Programming', 'proficiency' => 75, 'sort_order' => 5],

            ['name' => 'React', 'category' => 'Frontend', 'proficiency' => 92, 'sort_order' => 6],
            ['name' => 'HTML5', 'category' => 'Frontend', 'proficiency' => 95, 'sort_order' => 7],
            ['name' => 'CSS3 / Tailwind', 'category' => 'Frontend', 'proficiency' => 90, 'sort_order' => 8],
            ['name' => 'Responsive Design', 'category' => 'Frontend', 'proficiency' => 90, 'sort_order' => 9],

            ['name' => 'Django', 'category' => 'Backend', 'proficiency' => 86, 'sort_order' => 10],
            ['name' => 'REST API', 'category' => 'Backend', 'proficiency' => 88, 'sort_order' => 11],
            ['name' => 'Laravel / PHP', 'category' => 'Backend', 'proficiency' => 82, 'sort_order' => 12],

            ['name' => 'PostgreSQL', 'category' => 'Database', 'proficiency' => 86, 'sort_order' => 13],
            ['name' => 'MySQL / MariaDB', 'category' => 'Database', 'proficiency' => 82, 'sort_order' => 14],

            ['name' => 'Cisco Packet Tracer', 'category' => 'Networking & Cisco', 'proficiency' => 86, 'sort_order' => 15],
            ['name' => 'VLANs & Inter-VLAN Routing', 'category' => 'Networking & Cisco', 'proficiency' => 85, 'sort_order' => 16],
            ['name' => 'OSPF & Subnetting (/24, /30)', 'category' => 'Networking & Cisco', 'proficiency' => 84, 'sort_order' => 17],
            ['name' => 'DHCP, SSH & Port Security', 'category' => 'Networking & Cisco', 'proficiency' => 84, 'sort_order' => 18],

            ['name' => 'Git & GitHub', 'category' => 'Server & Cloud Deploy', 'proficiency' => 90, 'sort_order' => 19],
            ['name' => 'aaPanel (Nginx, SSL, DNS)', 'category' => 'Server & Cloud Deploy', 'proficiency' => 86, 'sort_order' => 20],
            ['name' => 'Vercel & Neon DB', 'category' => 'Server & Cloud Deploy', 'proficiency' => 86, 'sort_order' => 21],
            ['name' => 'Render', 'category' => 'Server & Cloud Deploy', 'proficiency' => 82, 'sort_order' => 22],

            ['name' => 'Problem Solving', 'category' => 'Soft Skills', 'proficiency' => 92, 'sort_order' => 23],
            ['name' => 'Teamwork', 'category' => 'Soft Skills', 'proficiency' => 90, 'sort_order' => 24],
            ['name' => 'Adaptability', 'category' => 'Soft Skills', 'proficiency' => 90, 'sort_order' => 25],
            ['name' => 'Time Management', 'category' => 'Soft Skills', 'proficiency' => 88, 'sort_order' => 26],
        ];

        // Remove superseded legacy skill category names so categories stay unified.
        Skill::query()->where('category', 'Tools & Cloud')->delete();

        foreach ($skills as $skill) {
            Skill::query()->updateOrCreate(
                ['name' => $skill['name'], 'category' => $skill['category']],
                $skill,
            );
        }

        $educations = [
            [
                'degree' => "Bachelor's Degree in Computer Science",
                'institution' => 'Western University',
                'location' => 'Phnom Penh',
                'period' => 'Dec 2024 - Present',
                'grade' => 'In Progress',
                'description' => 'Focusing on software engineering, data structures & algorithms, database systems, computer networking (Cisco), and full-stack web application development.',
                'sort_order' => 1,
            ],
            [
                'degree' => 'General English Program (GEP 12)',
                'institution' => 'Australian Center of Education (ACE)',
                'location' => 'Phnom Penh',
                'period' => 'Dec 2019 - Dec 2021',
                'grade' => 'IELTS 6.5',
                'description' => 'Completed GEP Level 12 at ACE and achieved an overall band score of 6.5 on the IELTS examination.',
                'sort_order' => 2,
            ],
            [
                'degree' => 'High School Diploma',
                'institution' => 'Beltei International School',
                'location' => 'Phnom Penh',
                'period' => 'Sep 2010 - Sep 2022',
                'grade' => 'BacII Grade C',
                'description' => 'Completed secondary education and passed the Cambodian National Baccalaureate Examination (BacII) with Grade C.',
                'sort_order' => 3,
            ],
        ];

        foreach ($educations as $education) {
            Education::query()->updateOrCreate(
                ['degree' => $education['degree'], 'institution' => $education['institution']],
                $education,
            );
        }

        $certificates = [
            [
                'title' => 'IELTS Academic / General Certification',
                'issuer' => 'Australian Center of Education / IELTS',
                'issued_date' => 'Dec 2021',
                'credential_summary' => 'Overall Band Score: 6.5 — demonstrating strong proficiency in English technical communication, reading, and writing.',
                'credential_url' => null,
                'image_url' => null,
                'sort_order' => 1,
            ],
            [
                'title' => 'Cambodian National Baccalaureate (BacII)',
                'issuer' => 'Ministry of Education, Youth and Sport',
                'issued_date' => 'Dec 2022',
                'credential_summary' => 'Graduated with Grade C from Beltei International School, Phnom Penh.',
                'credential_url' => null,
                'image_url' => null,
                'sort_order' => 2,
            ],
        ];

        foreach ($certificates as $certificate) {
            Certificate::query()->updateOrCreate(
                ['title' => $certificate['title']],
                $certificate,
            );
        }

        PortfolioSection::query()->updateOrCreate(
            ['title' => 'Engineering Approach & Infrastructure Readiness'],
            [
                'subtitle' => 'Full-stack software engineering combined with VPS hosting on aaPanel and Cisco networking.',
                'badge' => 'INFRA & WORKFLOW',
                'layout_type' => 'cards_grid',
                'content' => 'I build modular full-stack applications and manage their real-world deployment pipelines—from database modeling and Nginx/aaPanel server configuration to Cisco-based network segmentation.',
                'items' => [
                    [
                        'title' => 'Frontend & Backend Architecture',
                        'subtitle' => 'React · Django · Laravel · REST',
                        'description' => 'Component-driven UIs with skeleton loading states, validated REST/Inertia endpoints, and relational PostgreSQL/MySQL modeling.',
                        'tag' => 'FULL-STACK',
                    ],
                    [
                        'title' => 'aaPanel & Cloud Deployment',
                        'subtitle' => 'aaPanel · Nginx · Vercel · Neon DB',
                        'description' => 'Deploying Laravel and React apps to Linux VPS servers with aaPanel (site/running directory setup, Nginx rules, domain & subdomain DNS, SSL, and Neon PostgreSQL) as well as serverless Vercel.',
                        'tag' => 'AAPANEL & CLOUD',
                    ],
                    [
                        'title' => 'Cisco Enterprise Networking',
                        'subtitle' => 'VLANs · OSPF · DHCP · SSH · Security',
                        'description' => 'Designing multi-floor topologies in Cisco Packet Tracer with Router-on-a-Stick inter-VLAN routing, OSPF Area 0, IP subnetting (/24 & /30), DHCP pools, SSH access, and switch Port Security.',
                        'tag' => 'CISCO',
                    ],
                ],
                'cta_label' => 'Explore My GitHub',
                'cta_url' => 'https://github.com/Sodavin',
                'is_visible' => true,
                'sort_order' => 1,
            ],
        );

        PortfolioSection::query()
            ->where('title', 'Engineering Approach & Internship Readiness')
            ->delete();
    }
}
