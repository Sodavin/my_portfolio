<?php

use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\PortfolioEvent;
use App\Models\PortfolioProfile;
use App\Models\PortfolioSection;
use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use App\Models\WorkExperience;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('public portfolio renders profile and deferred portfolio sections', function () {
    $profile = PortfolioProfile::factory()->create([
        'full_name' => 'Preap Sodavin',
        'handle' => 'Sodavin',
    ]);
    $visibleProject = Project::factory()->create([
        'title' => 'GrandStay Hotel',
        'is_visible' => true,
    ]);
    $hiddenProject = Project::factory()->create([
        'title' => 'Secret Draft',
        'is_visible' => false,
    ]);
    $skill = Skill::factory()->create(['name' => 'React']);
    $experience = WorkExperience::factory()->create(['company' => 'Tech Studio']);
    $education = Education::factory()->create(['institution' => 'Western University']);
    $certificate = Certificate::factory()->create(['title' => 'IELTS 6.5']);
    $visibleSection = PortfolioSection::factory()->create([
        'title' => 'Engineering Focus',
        'is_visible' => true,
    ]);
    $hiddenSection = PortfolioSection::factory()->create([
        'title' => 'Hidden Section',
        'is_visible' => false,
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio')
            ->where('canManage', false)
            ->where('profile.id', $profile->id)
            ->loadDeferredProps(fn (Assert $reload) => $reload
                ->has('projects', 1)
                ->where('projects.0.id', $visibleProject->id)
                ->has('skills', 1)
                ->where('skills.0.id', $skill->id)
                ->has('experiences', 1)
                ->where('experiences.0.id', $experience->id)
                ->has('educations', 1)
                ->where('educations.0.id', $education->id)
                ->has('certificates', 1)
                ->where('certificates.0.id', $certificate->id)
                ->has('customSections', 1)
                ->where('customSections.0.id', $visibleSection->id)
                ->where('messages', []),
            ),
        );

    expect($hiddenProject->is_visible)->toBeFalse();
    expect($hiddenSection->is_visible)->toBeFalse();
});

test('authenticated admin sees hidden projects and sections on the same portfolio page', function () {
    $user = User::factory()->create();
    PortfolioProfile::factory()->create();
    Project::factory()->create(['is_visible' => false]);
    PortfolioSection::factory()->create(['is_visible' => false]);
    ContactMessage::factory()->create();

    $this->actingAs($user)
        ->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio')
            ->where('canManage', true)
            ->loadDeferredProps(fn (Assert $reload) => $reload
                ->has('projects', 1)
                ->has('customSections', 1)
                ->has('messages', 1),
            ),
        );
});

test('guests cannot access portfolio management endpoints', function () {
    $project = Project::factory()->create();
    $skill = Skill::factory()->create();
    $experience = WorkExperience::factory()->create();
    $education = Education::factory()->create();
    $certificate = Certificate::factory()->create();
    $section = PortfolioSection::factory()->create();

    $this->patch(route('portfolio.profile.update'), ['full_name' => 'Hacker'])->assertRedirect(route('login'));
    $this->post(route('portfolio.projects.store'), ['title' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.projects.destroy', $project))->assertRedirect(route('login'));
    $this->post(route('portfolio.skills.store'), ['name' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.skills.destroy', $skill))->assertRedirect(route('login'));
    $this->post(route('portfolio.educations.store'), ['degree' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.educations.destroy', $education))->assertRedirect(route('login'));
    $this->post(route('portfolio.experiences.store'), ['role' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.experiences.destroy', $experience))->assertRedirect(route('login'));
    $this->post(route('portfolio.certificates.store'), ['title' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.certificates.destroy', $certificate))->assertRedirect(route('login'));
    $this->post(route('portfolio.sections.store'), ['title' => 'Hack'])->assertRedirect(route('login'));
    $this->delete(route('portfolio.sections.destroy', $section))->assertRedirect(route('login'));
});

test('visitors can submit contact messages with validation', function () {
    $this->post(route('portfolio.contact.store'), [
        'name' => 'Recruiter',
        'email' => 'recruiter@company.com',
        'subject' => 'Internship Opportunity',
        'message' => 'We would love to interview you for a full-stack internship.',
    ])->assertRedirect();

    $this->assertDatabaseHas('contact_messages', [
        'email' => 'recruiter@company.com',
        'subject' => 'Internship Opportunity',
        'is_read' => false,
    ]);

    $this->post(route('portfolio.contact.store'), [
        'name' => '',
        'email' => 'not-an-email',
        'message' => 'short',
    ])->assertSessionHasErrors(['name', 'email', 'message']);
});

test('authenticated admin can update portfolio profile, section meta, and upload avatar', function () {
    Storage::fake('public');

    $user = User::factory()->create();
    $profile = PortfolioProfile::factory()->create();

    $tinyPng = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=');

    $this->actingAs($user)
        ->patch(route('portfolio.profile.update'), [
            'full_name' => 'Preap Sodavin Updated',
            'headline' => 'Full-Stack Software Engineer',
            'avatar_file' => UploadedFile::fake()->createWithContent('avatar.png', $tinyPng),
            'section_meta' => [
                'projects' => [
                    'title' => 'Shipped Products',
                    'subtitle' => 'Live apps on Vercel',
                    'visible' => true,
                ],
            ],
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    $profile->refresh();

    expect($profile->full_name)->toBe('Preap Sodavin Updated');
    expect($profile->headline)->toBe('Full-Stack Software Engineer');
    expect($profile->avatar_url)->toStartWith('/storage/portfolio/avatars/');
    expect($profile->section_meta['projects']['title'] ?? null)->toBe('Shipped Products');
});

test('authenticated admin can CRUD projects, skills, educations, certificates, custom sections, and messages', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    // Project CRUD
    $this->post(route('portfolio.projects.store'), [
        'title' => 'Cloud Portfolio',
        'category' => 'Full-Stack',
        'summary' => 'Laravel and React portfolio on Vercel.',
        'description' => 'Full CRUD inline portfolio.',
        'tech_stack' => ['Laravel', 'React', 'PostgreSQL'],
        'live_url' => 'https://sodavin.vercel.app',
        'repo_url' => 'https://github.com/Sodavin/my_portfolio',
        'is_featured' => true,
        'is_visible' => true,
    ])->assertSessionHasNoErrors();

    $project = Project::query()->where('title', 'Cloud Portfolio')->firstOrFail();

    $this->patch(route('portfolio.projects.update', $project), [
        'title' => 'Cloud Portfolio v2',
    ])->assertSessionHasNoErrors();

    expect($project->refresh()->title)->toBe('Cloud Portfolio v2');

    $this->delete(route('portfolio.projects.destroy', $project))->assertRedirect();
    expect(Project::query()->find($project->id))->toBeNull();

    // Skill CRUD
    $this->post(route('portfolio.skills.store'), [
        'name' => 'TypeScript',
        'category' => 'Programming',
        'proficiency' => 90,
    ])->assertSessionHasNoErrors();

    $skill = Skill::query()->where('name', 'TypeScript')->firstOrFail();
    $this->patch(route('portfolio.skills.update', $skill), ['proficiency' => 95])->assertSessionHasNoErrors();
    expect($skill->refresh()->proficiency)->toBe(95);
    $this->delete(route('portfolio.skills.destroy', $skill))->assertRedirect();
    expect(Skill::query()->find($skill->id))->toBeNull();

    // Education CRUD
    $this->post(route('portfolio.educations.store'), [
        'degree' => 'BSc Computer Science',
        'institution' => 'Western University',
        'period' => '2024 - Present',
    ])->assertSessionHasNoErrors();

    $education = Education::query()->where('degree', 'BSc Computer Science')->firstOrFail();
    $this->patch(route('portfolio.educations.update', $education), ['grade' => 'GPA 3.9'])->assertSessionHasNoErrors();
    expect($education->refresh()->grade)->toBe('GPA 3.9');
    $this->delete(route('portfolio.educations.destroy', $education))->assertRedirect();
    expect(Education::query()->find($education->id))->toBeNull();

    // Work Experience CRUD
    $this->post(route('portfolio.experiences.store'), [
        'role' => 'Full-Stack Developer Intern',
        'company' => 'Phnom Penh Labs',
        'employment_type' => 'Internship',
        'period' => '2027 - Present',
    ])->assertSessionHasNoErrors();

    $experience = WorkExperience::query()->where('role', 'Full-Stack Developer Intern')->firstOrFail();
    $this->patch(route('portfolio.experiences.update', $experience), ['employment_type' => 'Full-Time'])->assertSessionHasNoErrors();
    expect($experience->refresh()->employment_type)->toBe('Full-Time');
    $this->delete(route('portfolio.experiences.destroy', $experience))->assertRedirect();
    expect(WorkExperience::query()->find($experience->id))->toBeNull();

    // Certificate CRUD
    $this->post(route('portfolio.certificates.store'), [
        'title' => 'AWS Cloud Practitioner',
        'issuer' => 'Amazon Web Services',
        'issued_date' => '2026',
    ])->assertSessionHasNoErrors();

    $certificate = Certificate::query()->where('title', 'AWS Cloud Practitioner')->firstOrFail();
    $this->patch(route('portfolio.certificates.update', $certificate), ['issued_date' => 'Jan 2026'])->assertSessionHasNoErrors();
    expect($certificate->refresh()->issued_date)->toBe('Jan 2026');
    $this->delete(route('portfolio.certificates.destroy', $certificate))->assertRedirect();
    expect(Certificate::query()->find($certificate->id))->toBeNull();

    // Custom Section CRUD
    $this->post(route('portfolio.sections.store'), [
        'title' => 'Experience',
        'subtitle' => 'Internships and freelance work',
        'badge' => 'CAREER',
        'layout_type' => 'cards_grid',
        'content' => 'Selected engineering roles.',
        'items' => [
            ['title' => 'Frontend Intern', 'subtitle' => '2026', 'description' => 'Built React UIs', 'tag' => 'REACT'],
        ],
    ])->assertSessionHasNoErrors();

    $section = PortfolioSection::query()->where('title', 'Experience')->firstOrFail();
    $this->patch(route('portfolio.sections.update', $section), ['title' => 'Work Experience'])->assertSessionHasNoErrors();
    expect($section->refresh()->title)->toBe('Work Experience');
    $this->delete(route('portfolio.sections.destroy', $section))->assertRedirect();
    expect(PortfolioSection::query()->find($section->id))->toBeNull();

    // Contact Message management
    $message = ContactMessage::factory()->create(['is_read' => false]);
    $this->patch(route('portfolio.messages.toggle-read', $message))->assertRedirect();
    expect($message->refresh()->is_read)->toBeTrue();
    $this->delete(route('portfolio.messages.destroy', $message))->assertRedirect();
    expect(ContactMessage::query()->find($message->id))->toBeNull();
});

test('authenticated admin can sync github repos and check live deployment statuses', function () {
    $this->post(route('portfolio.github.sync'))->assertRedirect(route('login'));
    $this->post(route('portfolio.projects.check-status'))->assertRedirect(route('login'));

    PortfolioProfile::factory()->create([
        'github_url' => 'https://github.com/Sodavin',
    ]);

    $existing = Project::factory()->create([
        'title' => 'Existing App',
        'repo_url' => 'https://github.com/Sodavin/existing-app',
        'github_repo_full_name' => 'Sodavin/existing-app',
        'live_url' => 'https://example.com',
        'github_stars' => 0,
    ]);

    Http::fake([
        'https://api.github.com/*' => Http::response([
            [
                'name' => 'Sodavin',
                'full_name' => 'Sodavin/Sodavin',
                'html_url' => 'https://github.com/Sodavin/Sodavin',
                'fork' => false,
            ],
            [
                'name' => 'existing-app',
                'full_name' => 'Sodavin/existing-app',
                'html_url' => 'https://github.com/Sodavin/existing-app',
                'fork' => false,
                'language' => 'TypeScript',
                'stargazers_count' => 14,
                'pushed_at' => '2026-12-10T10:00:00Z',
            ],
            [
                'name' => 'new-cli-tool',
                'full_name' => 'Sodavin/new-cli-tool',
                'html_url' => 'https://github.com/Sodavin/new-cli-tool',
                'description' => 'Network diagnostic CLI.',
                'fork' => false,
                'language' => 'Python',
                'topics' => ['python', 'cisco'],
                'stargazers_count' => 7,
                'pushed_at' => '2026-12-12T10:00:00Z',
            ],
        ], 200),
        'https://example.com*' => Http::response('OK', 200),
    ]);

    $user = User::factory()->create();
    $this->actingAs($user);

    $this->post(route('portfolio.github.sync'))->assertRedirect();

    $existing->refresh();
    expect($existing->github_stars)->toBe(14);
    expect($existing->github_language)->toBe('TypeScript');

    $imported = Project::query()->where('github_repo_full_name', 'Sodavin/new-cli-tool')->first();
    expect($imported)->not->toBeNull();
    expect($imported?->github_stars)->toBe(7);

    $this->post(route('portfolio.projects.check-status'))->assertRedirect();

    $existing->refresh();
    expect($existing->last_status_code)->toBe(200);
    expect($existing->last_latency_ms)->not->toBeNull();
    expect($existing->last_checked_at)->not->toBeNull();
});

test('authenticated admin can visually reorder items', function () {
    $first = Skill::factory()->create(['name' => 'First', 'sort_order' => 1]);
    $second = Skill::factory()->create(['name' => 'Second', 'sort_order' => 2]);

    $this->actingAs(User::factory()->create());

    $this->post(route('portfolio.reorder'), [
        'model' => 'skills',
        'ids' => [$second->id, $first->id],
    ])->assertSessionHasNoErrors()->assertRedirect();

    expect($second->refresh()->sort_order)->toBe(1);
    expect($first->refresh()->sort_order)->toBe(2);

    $this->post(route('portfolio.reorder'), [
        'model' => 'invalid_model',
        'ids' => [$first->id],
    ])->assertSessionHasErrors('model');
});

test('privacy friendly analytics tracks guest views and interactions and exposes summary to admin', function () {
    PortfolioProfile::factory()->create();
    $project = Project::factory()->create(['title' => 'Hotel Network']);

    $this->get(route('home'))->assertOk();
    expect(PortfolioEvent::query()->where('event_type', 'page_view')->count())->toBe(1);

    $this->postJson(route('portfolio.analytics.track'), [
        'event_type' => 'project_preview',
        'target_id' => $project->id,
        'target_label' => 'Hotel Network',
    ])->assertOk()->assertJson(['ok' => true]);

    $this->postJson(route('portfolio.analytics.track'), [
        'event_type' => 'cv_download',
        'target_label' => 'Hero CV PDF',
    ])->assertOk();

    $this->actingAs(User::factory()->create());

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->loadDeferredProps(fn (Assert $deferred) => $deferred
                ->where('analytics.totalViews', 1)
                ->where('analytics.totalPreviews', 1)
                ->where('analytics.totalCvDownloads', 1)
                ->where('analytics.topProjects.0.label', 'Hotel Network')));
});

test('admin can save project case study, gallery uploads, and khmer translations', function () {
    Storage::fake('public');
    $this->actingAs(User::factory()->create());

    $tinyPng = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=');
    $galleryFile = UploadedFile::fake()->createWithContent('topology.png', $tinyPng);

    $this->post(route('portfolio.projects.store'), [
        'title' => 'Enterprise Campus LAN',
        'category' => 'Cisco & Networking',
        'summary' => 'Multi-VLAN segmented architecture.',
        'description' => 'Full VLAN segmentation and OSPF routing setup.',
        'tech_stack' => ['Cisco IOS', 'VLAN', 'OSPF'],
        'case_study' => [
            'problem' => 'Broadcast storms across flat hotel subnet.',
            'solution' => 'Segmented 8 VLANs with OSPF routing.',
            'outcome' => 'Isolated guest traffic and zero downtime.',
            'gallery' => [],
        ],
        'gallery_files' => [$galleryFile],
        'translations' => [
            'km' => [
                'title' => 'ប្រព័ន្ធបណ្តាញសណ្ឋាគារ Enterprise',
                'summary' => 'ការរៀបចំ VLAN និង OSPF។',
            ],
        ],
    ])->assertSessionHasNoErrors();

    $project = Project::query()->where('title', 'Enterprise Campus LAN')->firstOrFail();

    expect($project->case_study['problem'] ?? null)->toBe('Broadcast storms across flat hotel subnet.');
    expect($project->case_study['gallery'] ?? [])->toHaveCount(1);
    expect($project->translations['km']['title'] ?? null)->toBe('ប្រព័ន្ធបណ្តាញសណ្ឋាគារ Enterprise');
});

test('database filesystem stores project cover in portfolio_media and serves short media route', function () {
    config(['filesystems.default' => 'database']);
    $this->actingAs(User::factory()->create());

    $project = Project::factory()->create(['title' => 'Vercel Hosted Project']);
    $tinyPng = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=');
    $coverFile = UploadedFile::fake()->createWithContent('cover.png', $tinyPng);

    $this->post(route('portfolio.projects.update', $project), [
        '_method' => 'patch',
        'image_file' => $coverFile,
    ])->assertSessionHasNoErrors();

    $project->refresh();
    expect($project->image_url)->toStartWith('/media/');

    $this->get($project->image_url)
        ->assertOk()
        ->assertHeader('Content-Type', 'image/png');
});
