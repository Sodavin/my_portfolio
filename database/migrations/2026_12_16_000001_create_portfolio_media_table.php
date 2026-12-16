<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('portfolio_media', function (Blueprint $table) {
            $table->id();
            $table->string('uuid', 64)->unique();
            $table->string('directory', 64)->default('media');
            $table->string('mime_type', 120);
            $table->text('content');
            $table->unsignedInteger('size_bytes')->default(0);
            $table->timestamps();
        });

        $this->migrateInlineDataUris();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('portfolio_media');
    }

    private function migrateInlineDataUris(): void
    {
        foreach (DB::table('projects')->select(['id', 'image_url', 'case_study'])->cursor() as $project) {
            $updates = [];

            if (is_string($project->image_url) && str_starts_with($project->image_url, 'data:')) {
                $converted = $this->storeDataUri($project->image_url, 'projects');
                if ($converted !== null) {
                    $updates['image_url'] = $converted;
                }
            }

            if (is_string($project->case_study) && str_contains($project->case_study, 'data:')) {
                $caseStudy = json_decode($project->case_study, true);
                if (is_array($caseStudy) && isset($caseStudy['gallery']) && is_array($caseStudy['gallery'])) {
                    $changed = false;
                    foreach ($caseStudy['gallery'] as $index => $item) {
                        if (is_string($item) && str_starts_with($item, 'data:')) {
                            $converted = $this->storeDataUri($item, 'projects/gallery');
                            if ($converted !== null) {
                                $caseStudy['gallery'][$index] = $converted;
                                $changed = true;
                            }
                        }
                    }

                    if ($changed) {
                        $updates['case_study'] = json_encode($caseStudy);
                    }
                }
            }

            if ($updates !== []) {
                DB::table('projects')->where('id', $project->id)->update($updates);
            }
        }

        foreach (DB::table('portfolio_profiles')->select(['id', 'avatar_url', 'about_image_url', 'cv_url'])->cursor() as $profile) {
            $updates = [];
            foreach (['avatar_url' => 'avatars', 'about_image_url' => 'about', 'cv_url' => 'cv'] as $column => $dir) {
                $value = $profile->{$column};
                if (is_string($value) && str_starts_with($value, 'data:')) {
                    $converted = $this->storeDataUri($value, $dir);
                    if ($converted !== null) {
                        $updates[$column] = $converted;
                    }
                }
            }

            if ($updates !== []) {
                DB::table('portfolio_profiles')->where('id', $profile->id)->update($updates);
            }
        }

        foreach (['certificates' => 'certificates', 'portfolio_sections' => 'sections'] as $table => $dir) {
            foreach (DB::table($table)->select(['id', 'image_url'])->cursor() as $row) {
                if (is_string($row->image_url) && str_starts_with($row->image_url, 'data:')) {
                    $converted = $this->storeDataUri($row->image_url, $dir);
                    if ($converted !== null) {
                        DB::table($table)->where('id', $row->id)->update(['image_url' => $converted]);
                    }
                }
            }
        }
    }

    private function storeDataUri(string $dataUri, string $directory): ?string
    {
        if (! preg_match('/^data:([^;]+);base64,(.+)$/s', $dataUri, $matches)) {
            return null;
        }

        $mimeType = $matches[1];
        $base64 = $matches[2];
        $binary = base64_decode($base64, true);

        if ($binary === false) {
            return null;
        }

        $uuid = (string) Str::uuid();
        $now = now();

        DB::table('portfolio_media')->insert([
            'uuid' => $uuid,
            'directory' => $directory,
            'mime_type' => substr($mimeType, 0, 120),
            'content' => $base64,
            'size_bytes' => strlen($binary),
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        return '/media/'.$uuid;
    }
};
