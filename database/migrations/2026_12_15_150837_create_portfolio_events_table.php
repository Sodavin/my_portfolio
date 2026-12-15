<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('portfolio_events', function (Blueprint $table) {
            $table->id();
            $table->string('event_type', 40)->index();
            $table->unsignedBigInteger('target_id')->nullable()->index();
            $table->string('target_label', 180)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('portfolio_events');
    }
};
