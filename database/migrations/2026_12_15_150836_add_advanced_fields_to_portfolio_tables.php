<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portfolio_profiles', function (Blueprint $table) {
            $table->json('translations')->nullable()->after('section_meta');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->json('case_study')->nullable()->after('tech_stack');
            $table->json('translations')->nullable()->after('case_study');
            $table->string('github_repo_full_name')->nullable()->after('repo_url');
            $table->unsignedInteger('github_stars')->nullable()->after('github_repo_full_name');
            $table->string('github_language', 60)->nullable()->after('github_stars');
            $table->timestamp('github_pushed_at')->nullable()->after('github_language');
            $table->unsignedSmallInteger('last_status_code')->nullable()->after('github_pushed_at');
            $table->unsignedInteger('last_latency_ms')->nullable()->after('last_status_code');
            $table->timestamp('last_checked_at')->nullable()->after('last_latency_ms');
        });

        Schema::table('skills', function (Blueprint $table) {
            $table->json('translations')->nullable()->after('proficiency');
        });

        Schema::table('education', function (Blueprint $table) {
            $table->json('translations')->nullable()->after('description');
        });

        Schema::table('certificates', function (Blueprint $table) {
            $table->json('translations')->nullable()->after('credential_summary');
        });

        Schema::table('portfolio_sections', function (Blueprint $table) {
            $table->json('translations')->nullable()->after('items');
        });
    }

    public function down(): void
    {
        Schema::table('portfolio_profiles', function (Blueprint $table) {
            $table->dropColumn('translations');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'case_study',
                'translations',
                'github_repo_full_name',
                'github_stars',
                'github_language',
                'github_pushed_at',
                'last_status_code',
                'last_latency_ms',
                'last_checked_at',
            ]);
        });

        Schema::table('skills', function (Blueprint $table) {
            $table->dropColumn('translations');
        });

        Schema::table('education', function (Blueprint $table) {
            $table->dropColumn('translations');
        });

        Schema::table('certificates', function (Blueprint $table) {
            $table->dropColumn('translations');
        });

        Schema::table('portfolio_sections', function (Blueprint $table) {
            $table->dropColumn('translations');
        });
    }
};
