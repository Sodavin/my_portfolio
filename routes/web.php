<?php

use App\Http\Controllers\Portfolio\AnalyticsController;
use App\Http\Controllers\Portfolio\CertificateController;
use App\Http\Controllers\Portfolio\ContactMessageController;
use App\Http\Controllers\Portfolio\DeploymentStatusController;
use App\Http\Controllers\Portfolio\EducationController;
use App\Http\Controllers\Portfolio\GithubSyncController;
use App\Http\Controllers\Portfolio\MediaController;
use App\Http\Controllers\Portfolio\PortfolioProfileController;
use App\Http\Controllers\Portfolio\PortfolioSectionController;
use App\Http\Controllers\Portfolio\ProjectController;
use App\Http\Controllers\Portfolio\ReorderController;
use App\Http\Controllers\Portfolio\SkillController;
use App\Http\Controllers\Portfolio\WorkExperienceController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::get('/media/{uuid}', [MediaController::class, 'show'])
    ->whereUuid('uuid')
    ->name('portfolio.media.show');

Route::post('/contact', [ContactMessageController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('portfolio.contact.store');

Route::post('/analytics/track', [AnalyticsController::class, 'store'])
    ->middleware('throttle:60,1')
    ->name('portfolio.analytics.track');

Route::middleware(['auth'])->group(function () {
    Route::redirect('dashboard', '/')->name('dashboard');

    Route::prefix('portfolio')->name('portfolio.')->group(function () {
        Route::patch('profile', [PortfolioProfileController::class, 'update'])->name('profile.update');

        Route::post('projects', [ProjectController::class, 'store'])->name('projects.store');
        Route::patch('projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
        Route::delete('projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');
        Route::post('projects/check-status', [DeploymentStatusController::class, 'store'])->name('projects.check-status');

        Route::post('github/sync', [GithubSyncController::class, 'store'])->name('github.sync');
        Route::post('reorder', [ReorderController::class, 'store'])->name('reorder');

        Route::post('skills', [SkillController::class, 'store'])->name('skills.store');
        Route::patch('skills/{skill}', [SkillController::class, 'update'])->name('skills.update');
        Route::delete('skills/{skill}', [SkillController::class, 'destroy'])->name('skills.destroy');

        Route::post('educations', [EducationController::class, 'store'])->name('educations.store');
        Route::patch('educations/{education}', [EducationController::class, 'update'])->name('educations.update');
        Route::delete('educations/{education}', [EducationController::class, 'destroy'])->name('educations.destroy');

        Route::post('experiences', [WorkExperienceController::class, 'store'])->name('experiences.store');
        Route::patch('experiences/{workExperience}', [WorkExperienceController::class, 'update'])->name('experiences.update');
        Route::delete('experiences/{workExperience}', [WorkExperienceController::class, 'destroy'])->name('experiences.destroy');

        Route::post('certificates', [CertificateController::class, 'store'])->name('certificates.store');
        Route::patch('certificates/{certificate}', [CertificateController::class, 'update'])->name('certificates.update');
        Route::delete('certificates/{certificate}', [CertificateController::class, 'destroy'])->name('certificates.destroy');

        Route::post('sections', [PortfolioSectionController::class, 'store'])->name('sections.store');
        Route::patch('sections/{portfolioSection}', [PortfolioSectionController::class, 'update'])->name('sections.update');
        Route::delete('sections/{portfolioSection}', [PortfolioSectionController::class, 'destroy'])->name('sections.destroy');

        Route::patch('messages/{contactMessage}/toggle-read', [ContactMessageController::class, 'toggleRead'])->name('messages.toggle-read');
        Route::delete('messages/{contactMessage}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');
    });
});

require __DIR__.'/settings.php';
