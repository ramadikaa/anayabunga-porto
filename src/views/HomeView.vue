<template>
  <section class="px-3 sm:px-5 md:px-10 py-4 sm:py-6 md:py-10 flex flex-col justify-center lg:min-h-[calc(100vh-11rem)] gap-6 sm:gap-10 md:gap-14">
    <!-- Hero Section -->
    <div class="flex flex-col-reverse gap-5 sm:gap-10 items-center justify-between lg:flex-row lg:gap-12">
      <!-- Left Editorial Copy -->
      <div class="space-y-2.5 sm:space-y-4 text-center lg:text-left max-w-xl">
        <div class="fadein-bot stagger-1 flex justify-center lg:justify-start">
          <span class="pill-badge">
            <i class="fas fa-star text-[10px] animate-twinkle" aria-hidden="true"></i>
            <span>Communication &bull; Marketing &bull; Creative</span>
          </span>
        </div>

        <p class="text-maroon/80 text-xs sm:text-sm md:text-base font-medium fadein-up stagger-1">
          Halo, saya
        </p>

        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-maroon leading-[1.1] tracking-tight fadein-up stagger-2">
          Anaya
          <span class="italic font-medium inline sm:inline">Bunga Kirana</span>
        </h1>

        <div class="py-0.5 sm:py-1 min-h-[1.8rem] sm:min-h-[2.4rem] fadein-up stagger-3">
          <TypeWriter
            :phrases="roles"
            :period="2000"
            class="text-base sm:text-xl md:text-2xl font-semibold text-charcoal"
          />
        </div>

        <p class="text-charcoal-muted text-xs sm:text-sm md:text-base leading-relaxed fadein-up stagger-4">
          Mahasiswa tingkat akhir S1 Ilmu Komunikasi dengan pengalaman lebih dari 4 tahun di industri FMCG, khususnya
          <span class="text-maroon font-medium">brand activation</span>,
          <span class="text-maroon font-medium">sales promotion</span>,
          <span class="text-maroon font-medium">marketing communication</span>,
          dan produksi konten kreatif.
          <span class="inline-block ml-1 animate-heartbeat text-maroon" aria-hidden="true">✿</span>
        </p>

        <!-- CTAs -->
        <div class="pt-2 sm:pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 fadein-up stagger-5">
          <router-link
            to="/#projects"
            class="btn-maroon py-2.5 px-6 md:py-3 md:px-7 text-sm"
            @click.prevent="scrollToSection('projects')"
          >
            <span>View Projects</span>
            <i class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
          </router-link>

          <ResumeButton :cv-ready="true" resume-path="/CV_Anaya_Bunga_Kirana.pdf" />
        </div>
      </div>

      <!-- Right Cute Arch Portrait Placeholder -->
      <div class="relative flex items-center justify-center flex-shrink-0 pop-in stagger-2">
        <!-- Soft Morphing Blush Aura -->
        <div
          class="absolute -inset-4 sm:-inset-6 bg-blush/65 animate-morph blur-md opacity-80"
          aria-hidden="true"
        ></div>

        <!-- Rotating Dashed Wreath Ring -->
        <div
          class="absolute -inset-3 sm:-inset-5 rounded-full border-2 border-dashed border-maroon/25 animate-spin-slow"
          aria-hidden="true"
        ></div>

        <!-- Arch Portrait Frame with Real Cutout Photo -->
        <div class="relative w-44 h-56 sm:w-72 sm:h-[22rem] md:w-80 md:h-[25rem] rounded-t-full rounded-b-[2rem] sm:rounded-b-[2.5rem] bg-gradient-to-b from-blush via-blush-soft to-cream border-2 border-maroon/25 shadow-soft-lg overflow-hidden flex items-end justify-center bg-dots-blush">
          <img
            src="/img/profile-hero.webp"
            alt="Anaya Bunga Kirana"
            fetchpriority="high"
            decoding="async"
            class="w-full h-full object-contain object-bottom drop-shadow-xl scale-[1.03] hover:scale-[1.06] transition-transform duration-500"
          >
        </div>

        <!-- Floating Cute Badge Top-Right -->
        <div class="absolute -top-2 -right-3 sm:-right-6 px-3 py-1.5 rounded-full bg-surface border border-border-rose shadow-soft flex items-center gap-1.5 text-xs font-semibold text-maroon animate-float-slow">
          <i class="fas fa-heart text-[10px] animate-heartbeat"></i>
          <span>Bandung, ID</span>
        </div>

        <!-- Floating Cute Badge Bottom-Left -->
        <div class="absolute -bottom-3 -left-3 sm:-left-6 px-3.5 py-2 rounded-2xl bg-surface border border-border-rose shadow-soft flex items-center gap-2 text-xs font-semibold text-charcoal animate-float-reverse">
          <span class="w-6 h-6 rounded-full bg-blush-soft text-maroon flex items-center justify-center text-[11px]">
            <i class="fas fa-star animate-twinkle"></i>
          </span>
          <span>4+ yrs FMCG</span>
        </div>
      </div>
    </div>

    <!-- Cute Soft-Pink Marquee Ribbon with Wave/Scallop Dividers -->
    <div class="-mx-3 sm:-mx-5 md:-mx-10 fadein-up stagger-5">
      <WaveDivider variant="scallop" color="rgba(244, 200, 206, 0.85)" class="-mb-px" />
      <div class="marquee-wrapper overflow-hidden bg-blush/85 py-2.5 sm:py-3.5 select-none">
        <div class="marquee-track">
          <div v-for="copy in 2" :key="copy" class="flex items-center gap-8 pr-8">
            <span
              v-for="tag in marqueeTags"
              :key="`${copy}-${tag}`"
              class="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-maroon whitespace-nowrap"
            >
              <span>{{ tag }}</span>
              <span class="text-maroon/60 text-xs" aria-hidden="true">✦</span>
            </span>
          </div>
        </div>
      </div>
      <WaveDivider variant="scallop" color="rgba(244, 200, 206, 0.85)" flip class="-mt-px" />
    </div>

    <!-- Stats / Highlight Strip -->
    <div v-reveal="'up'" class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5 max-w-5xl w-full mx-auto">
      <div
        v-for="(stat, idx) in highlights"
        :key="stat.label"
        v-reveal="{ variant: 'pop', delay: idx * 80 }"
        class="editorial-card rounded-2xl sm:rounded-3xl px-3 py-3.5 sm:px-5 sm:py-5 md:px-6 md:py-6 text-center hover:-translate-y-1.5 hover:-rotate-1 group"
      >
        <div class="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 rounded-xl sm:rounded-2xl bg-blush-soft border border-maroon/15 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-cream transition-colors hover-wiggle">
          <i :class="stat.icon" class="text-xs sm:text-sm"></i>
        </div>
        <div class="font-serif text-xl sm:text-3xl font-bold text-maroon tracking-tight">
          {{ stat.value }}
        </div>
        <div class="text-[11px] sm:text-sm font-semibold text-charcoal mt-0.5 sm:mt-1">
          {{ stat.label }}
        </div>
        <div class="text-[10px] sm:text-[11px] text-charcoal-muted mt-0.5">
          {{ stat.sub }}
        </div>
      </div>
    </div>

    <!-- Trusted Brands & Collaborations Strip -->
    <div v-reveal="'up'" class="max-w-5xl w-full mx-auto">
      <div class="rounded-2xl sm:rounded-3xl bg-blush-pale/90 border border-border-rose px-3 py-5 sm:px-6 sm:py-7 md:px-10 md:py-8 text-center shadow-soft relative overflow-hidden">
        <span class="hidden sm:block absolute top-4 left-6 text-maroon/25 text-lg animate-twinkle" aria-hidden="true">✦</span>
        <span class="hidden sm:block absolute bottom-4 right-6 text-maroon/25 text-lg animate-twinkle" style="animation-delay: 1s;" aria-hidden="true">✦</span>

        <p class="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-maroon mb-1 sm:mb-2">
          <i class="fas fa-heart text-[9px] mr-1 animate-heartbeat" aria-hidden="true"></i>
          Brands &amp; Collaborations
        </p>
        <h2 class="font-serif italic text-lg sm:text-2xl font-semibold text-charcoal mb-3.5 sm:mb-5">
          Pengalaman &amp; Proyek Bersama Brand Pilihan
        </h2>

        <div class="grid grid-cols-4 gap-2 sm:gap-3.5 md:gap-4 max-w-4xl mx-auto">
          <div
            v-for="(brand, idx) in brands"
            :key="brand.name"
            v-reveal="{ variant: 'pop', delay: idx * 55 }"
            :title="brand.name"
            class="group bg-surface rounded-xl sm:rounded-2xl border border-border-rose h-14 sm:h-20 md:h-24 p-2 sm:px-4 sm:py-3 flex items-center justify-center shadow-sm hover:border-maroon/35 hover:-translate-y-1 hover:shadow-soft transition-all"
          >
            <img
              :src="brand.logo"
              :alt="brand.name"
              loading="lazy"
              decoding="async"
              class="max-h-9 sm:max-h-12 md:max-h-14 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Beyond The Portfolio Polaroid Strip (Clickable Lightbox) -->
    <div class="max-w-6xl w-full mx-auto pt-1 sm:pt-2 space-y-3.5 sm:space-y-6">
      <div v-reveal="'up'" class="text-center space-y-1 sm:space-y-2">
        <span class="pill-badge">
          <i class="fas fa-camera-retro text-[10px]"></i>
          <span>Moments &amp; Highlights</span>
        </span>
        <h2 class="font-serif text-xl sm:text-3xl md:text-4xl font-bold text-maroon">
          Beyond The Portfolio
        </h2>
        <p class="text-[11px] sm:text-sm text-charcoal-muted">
          Klik foto untuk melihat lebih besar
        </p>
      </div>

      <div class="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
        <button
          v-for="(photo, idx) in galleryPhotos"
          :key="photo.src"
          type="button"
          v-reveal="{ variant: 'pop', delay: idx * 65 }"
          class="group bg-surface p-1 pb-2 sm:p-2 sm:pb-4 rounded-xl sm:rounded-2xl border border-border-rose shadow-soft transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-10 hover:border-maroon/35 focus:outline-none focus:ring-2 focus:ring-maroon/40 text-left"
          :class="photo.tilt"
          :aria-label="`Perbesar foto ${photo.caption}`"
          @click="openLightbox(idx)"
        >
          <div class="relative aspect-[4/5] rounded-lg sm:rounded-xl overflow-hidden bg-blush-pale">
            <img
              :src="photo.src"
              :alt="photo.caption"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            >
            <div class="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors flex items-center justify-center">
              <span class="w-8 h-8 rounded-full bg-cream/90 text-maroon opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all flex items-center justify-center shadow-sm">
                <i class="fas fa-expand text-[10px]"></i>
              </span>
            </div>
          </div>
          <p class="text-[9px] sm:text-[10px] font-semibold text-maroon text-center mt-1 sm:mt-2 truncate px-0.5 sm:px-1">
            {{ photo.caption }}
          </p>
        </button>
      </div>
    </div>

    <PhotoLightbox
      v-model:visible="lightboxVisible"
      v-model:index="lightboxIndex"
      :photos="galleryPhotos"
    />

    <!-- Subtle Scroll-Down Cue -->
    <div class="flex justify-center pt-2">
      <a
        href="#about"
        class="inline-flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon/75 hover:text-maroon transition-colors group"
        @click.prevent="scrollToSection('about')"
      >
        <span>Scroll untuk Tentang Saya</span>
        <span class="w-8 h-8 rounded-full bg-blush-soft border border-maroon/20 flex items-center justify-center animate-float-slow">
          <i class="fas fa-chevron-down text-[10px]"></i>
        </span>
      </a>
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue'
import TypeWriter from '../components/TypeWriter.vue'
import ResumeButton from '../components/ResumeButton.vue'
import PhotoLightbox from '../components/PhotoLightbox.vue'
import WaveDivider from '../components/WaveDivider.vue'

export default defineComponent({
  name: 'HomeView',
  components: {
    TypeWriter,
    ResumeButton,
    PhotoLightbox,
    WaveDivider
  },
  data() {
    return {
      lightboxVisible: false,
      lightboxIndex: 0,
      roles: [
        'Communication Student',
        'Marketing & Brand Activation',
        'Sales Brand Ambassador',
        'Content Creator',
        'Creative Enthusiast'
      ],
      marqueeTags: [
        'Brand Activation',
        'Sales & Marketing',
        'Content Creation',
        'Copywriting',
        'Beauty & Styling',
        'Event Support'
      ],
      highlights: [
        { value: '4+ thn', label: 'Pengalaman FMCG', sub: 'Unilever · Brand Activation', icon: 'fas fa-bullhorn' },
        { value: 'S1', label: 'Ilmu Komunikasi', sub: 'USB YPKP Bandung', icon: 'fas fa-graduation-cap' },
        { value: '5', label: 'Proyek & Kolaborasi', sub: 'Campaign · Event · Creative', icon: 'fas fa-wand-magic-sparkles' },
        { value: '2025', label: 'Founder & Owner', sub: 'Sweet Repeats Fashion', icon: 'fas fa-bag-shopping' }
      ],
      brands: [
        { name: 'Unilever', logo: '/img/brands/unilever.svg' },
        { name: 'Pepsodent', logo: '/img/brands/pepsodent.svg' },
        { name: 'Sunsilk', logo: '/img/brands/sunsilk.webp' },
        { name: 'Lifebuoy', logo: '/img/brands/lifebuoy.webp' },
        { name: 'Rexona', logo: '/img/brands/rexona.svg' },
        { name: 'Sunlight', logo: '/img/brands/sunlight.svg' },
        { name: 'Asana Booth', logo: '/img/brands/asana-booth.svg' },
        { name: 'Sweet Repeats', logo: '/img/brands/sweet-repeats.svg' }
      ],
      galleryPhotos: [
        { src: '/img/gallery-1.jpg', caption: 'BeautyFest Activation', tilt: '-rotate-2' },
        { src: '/img/gallery-3.jpg', caption: 'Retail Promotion', tilt: 'rotate-2' },
        { src: '/img/gallery-4.jpg', caption: 'Lifestyle Shoot', tilt: '-rotate-1' },
        { src: '/img/gallery-2.jpg', caption: 'Pepsodent Event', tilt: 'rotate-2' },
        { src: '/img/exp-unilever-2.jpg', caption: 'FMCG Campaign', tilt: '-rotate-2' },
        { src: '/img/gallery-5.jpg', caption: 'Creative Moments', tilt: 'rotate-1' }
      ]
    }
  },
  methods: {
    openLightbox(index) {
      this.lightboxIndex = index
      this.lightboxVisible = true
    },
    scrollToSection(id) {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
})
</script>
