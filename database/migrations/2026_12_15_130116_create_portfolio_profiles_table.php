<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('portfolio_profiles', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('handle');
            $table->string('headline');
            $table->string('availability_badge')->nullable();
            $table->text('bio');
            $table->string('about_heading')->nullable();
            $table->text('about_text')->nullable();
            $table->text('about_image_url')->nullable();
            $table->json('about_highlights')->nullable();
            $table->text('avatar_url')->nullable();
            $table->text('cv_url')->nullable();
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('location')->nullable();
            $table->string('birth_date')->nullable();
            $table->string('github_url')->nullable();
            $table->string('linkedin_url')->nullable();
            $table->string('website_url')->nullable();
            $table->json('section_meta')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('portfolio_profiles');
    }
};
