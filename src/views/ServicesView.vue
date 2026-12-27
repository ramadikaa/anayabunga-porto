<template>
  <div class="px-3 sm:px-5 md:px-10 py-4 sm:py-6 space-y-8 sm:space-y-14 text-left">
    <!-- My Services -->
    <section>
      <header class="mb-5 sm:mb-8 md:mb-10 flex flex-col items-center text-center gap-2 sm:gap-3 fadein-bot">
        <span class="pill-badge">
          <i class="fas fa-star text-[10px] animate-twinkle"></i>
          <span>What I Can Offer</span>
        </span>
        <h2 class="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-maroon tracking-tight">
          My Services
        </h2>
        <p class="max-w-xl text-xs sm:text-sm md:text-base text-charcoal-muted">
          Dukungan promosi, pemasaran, dan produksi konten kreatif yang hangat, persuasif, dan berorientasi pada engagement.
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
        <div
          v-for="(service, idx) in services"
          :key="service.number"
          class="editorial-card rounded-2xl sm:rounded-3xl overflow-hidden flex flex-row md:flex-col hover:-translate-y-1.5 md:hover:-rotate-1 pop-in group"
          :class="`stagger-${idx + 1}`"
        >
          <div class="relative w-24 sm:w-32 md:w-full flex-shrink-0 md:aspect-[4/3] overflow-hidden bg-blush-pale">
            <img
              :src="service.image"
              :alt="service.title"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            >
            <span class="absolute top-2 left-2 md:top-3.5 md:left-3.5 w-7 h-7 md:w-11 md:h-11 rounded-lg md:rounded-2xl bg-maroon text-cream font-serif text-xs md:text-base font-bold flex items-center justify-center shadow-soft">
              {{ service.number }}
            </span>
          </div>

          <div class="p-3.5 sm:p-5 md:p-6 flex flex-col gap-1.5 md:gap-3 flex-grow min-w-0">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-serif text-base sm:text-lg md:text-xl font-bold text-maroon leading-snug">
                {{ service.title }}
              </h3>
              <span class="w-7 h-7 md:w-9 md:h-9 flex-shrink-0 rounded-full bg-blush-soft text-maroon flex items-center justify-center hover-wiggle">
                <i :class="service.icon" class="text-[10px] md:text-xs"></i>
              </span>
            </div>

            <p class="text-xs md:text-sm text-charcoal-muted leading-relaxed">
              {{ service.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- My Creative Capabilities -->
    <section v-reveal="'up'">
      <header class="mb-4 sm:mb-7">
        <h2 class="font-serif text-xl sm:text-3xl md:text-4xl font-bold text-maroon flex items-center gap-3 sm:gap-4">
          <span class="h-[2px] w-8 sm:w-10 md:w-14 bg-blush rounded-full"></span>
          <span>My Creative Capabilities</span>
          <span class="text-maroon/70 text-base sm:text-lg animate-twinkle" aria-hidden="true">✦</span>
        </h2>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
        <div
          v-for="(cap, idx) in capabilities"
          :key="cap.number"
          v-reveal="{ variant: 'up', delay: idx * 80 }"
          class="editorial-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 md:p-6 flex items-start gap-3 sm:gap-4 hover:-translate-y-1 group"
        >
          <div class="w-16 h-16 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden border border-border-rose bg-blush-pale relative shadow-sm">
            <img
              :src="cap.image"
              :alt="cap.title"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
            >
            <span class="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 px-1.5 sm:px-2 py-0.5 rounded-md sm:rounded-lg bg-maroon text-cream font-serif text-[9px] sm:text-[11px] font-bold">
              {{ cap.number }}
            </span>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-1.5">
              <h3 class="font-serif text-base sm:text-lg md:text-xl font-bold text-maroon leading-snug">
                {{ cap.title }}
              </h3>
              <i :class="cap.icon" class="text-[11px] sm:text-xs text-maroon/60"></i>
            </div>
            <p class="text-[11px] sm:text-sm text-charcoal-muted leading-relaxed">
              {{ cap.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Additional Skills Table -->
    <section v-reveal="'up'">
      <header class="mb-5">
        <h3 class="font-serif text-2xl font-bold text-maroon">
          Additional Skills
        </h3>
      </header>

      <div class="overflow-x-auto rounded-3xl border border-border-rose shadow-soft bg-surface">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-maroon text-cream text-xs sm:text-sm uppercase tracking-wider">
              <th class="py-3 px-4 sm:py-3.5 sm:px-5 font-semibold w-[38%] sm:w-1/3">Kategori</th>
              <th class="py-3 px-4 sm:py-3.5 sm:px-5 font-semibold">Kemampuan</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(row, idx) in additionalSkills"
              :key="row.category"
              class="border-t border-border-rose transition-colors hover:bg-blush-pale"
              :class="idx % 2 === 1 ? 'bg-cream/60' : 'bg-surface'"
            >
              <td class="py-3 px-4 sm:py-3.5 sm:px-5 text-xs sm:text-sm font-semibold text-maroon align-top">
                {{ row.category }}
              </td>
              <td class="py-3 px-4 sm:py-3.5 sm:px-5 text-xs sm:text-sm text-charcoal">
                {{ row.skills }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- My Goals Band (Soft Pink Accent with Wave Divider) -->
    <div v-reveal="'up'" class="rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-soft border border-maroon/15">
      <WaveDivider variant="wave" color="rgba(244, 200, 206, 0.75)" class="-mb-px" />
      <section class="bg-blush/75 px-3.5 pb-6 pt-3 sm:px-6 sm:pb-10 sm:pt-4 md:px-12 md:pb-14 relative overflow-hidden">
      <span class="hidden sm:block absolute top-6 right-8 text-maroon/35 text-2xl animate-twinkle" aria-hidden="true">✦</span>
      <span class="hidden sm:block absolute bottom-6 left-8 text-maroon/30 text-xl animate-float-slow" aria-hidden="true">✿</span>

      <header class="text-center mb-5 sm:mb-10">
        <span class="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon mb-1 sm:mb-2">
          <i class="fas fa-heart text-[10px] animate-heartbeat"></i>
          Looking Ahead
        </span>
        <h2 class="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-maroon">
          My Goals
        </h2>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 md:gap-8 relative z-10">
        <div
          v-for="(goal, idx) in goals"
          :key="idx"
          class="bg-cream/90 rounded-2xl sm:rounded-3xl border border-maroon/15 p-3.5 sm:p-6 flex md:flex-col items-center gap-3.5 sm:gap-0 text-left md:text-center hover:-translate-y-1.5 hover:shadow-soft transition-all pop-in"
          :class="`stagger-${idx + 1}`"
        >
          <div class="w-10 h-10 sm:w-14 sm:h-14 flex-shrink-0 md:mx-auto md:mb-4 rounded-xl sm:rounded-2xl bg-surface border border-maroon/20 text-maroon flex items-center justify-center shadow-sm animate-float-slow" :style="{ animationDelay: `${idx * 0.6}s` }">
            <i :class="goal.icon" class="text-sm sm:text-xl"></i>
          </div>
          <p class="text-xs sm:text-sm text-charcoal leading-relaxed font-medium">
            {{ goal.text }}
          </p>
        </div>
      </div>

      <!-- Dual Photos from PDF Page 10 (clickable lightbox, side-by-side on mobile!) -->
      <div class="grid grid-cols-2 gap-2.5 sm:gap-4 md:gap-6 mt-5 sm:mt-8 relative z-10">
        <button
          v-for="(gPhoto, gIdx) in goalPhotos"
          :key="gPhoto.src"
          type="button"
          v-reveal="{ variant: 'pop', delay: gIdx * 100 }"
          class="group relative rounded-3xl overflow-hidden border-2 border-cream shadow-soft aspect-[2/1] bg-surface focus:outline-none focus:ring-2 focus:ring-maroon/40"
          :aria-label="`Perbesar foto ${gPhoto.caption}`"
          @click="openGoalLightbox(gIdx)"
        >
          <img
            :src="gPhoto.src"
            :alt="gPhoto.caption"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          >
          <span class="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-cream/90 text-maroon opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-sm">
            <i class="fas fa-expand text-[10px]"></i>
          </span>
        </button>
      </div>
      </section>
    </div>

    <PhotoLightbox
      v-model:visible="lightboxVisible"
      v-model:index="lightboxIndex"
      :photos="goalPhotos"
    />
  </div>
</template>

<script>
import PhotoLightbox from '../components/PhotoLightbox.vue'
import WaveDivider from '../components/WaveDivider.vue'

export default {
  name: 'ServicesView',
  components: {
    PhotoLightbox,
    WaveDivider
  },
  data() {
    return {
      lightboxVisible: false,
      lightboxIndex: 0,
      goalPhotos: [
        { src: '/img/goals-1.jpg', caption: 'Anaya Bunga Kirana — My Goals' },
        { src: '/img/goals-2.jpg', caption: 'Anaya Bunga Kirana — Future Vision' }
      ],
      services: [
        {
          number: '01',
          title: 'Brand Promotion & Activation',
          icon: 'fas fa-bullhorn',
          image: '/img/svc-activation.jpg',
          description: 'Mendukung aktivitas promosi dan pengenalan brand melalui interaksi langsung dengan konsumen, product presentation, edukasi produk, serta kegiatan brand activation untuk meningkatkan awareness dan engagement.'
        },
        {
          number: '02',
          title: 'Sales & Marketing',
          icon: 'fas fa-chart-line',
          image: '/img/svc-sales.jpg',
          description: 'Mengembangkan pendekatan penjualan melalui komunikasi persuasif, product knowledge, customer engagement, pelayanan konsumen, dan strategi promosi yang berorientasi pada pencapaian target.'
        },
        {
          number: '03',
          title: 'Content Creation',
          icon: 'fas fa-camera-retro',
          image: '/img/proj-content-grwm.jpg',
          description: 'Mengembangkan ide dan memproduksi konten kreatif untuk kebutuhan promosi brand, mulai dari konsep, storytelling visual, pengambilan gambar, video pendek, hingga basic makeup dan personal styling.'
        }
      ],
      capabilities: [
        {
          number: '01',
          title: 'Social Media & Copywriting',
          icon: 'fas fa-pen-fancy',
          image: '/img/cap-social.jpg',
          description: 'Menyusun perencanaan konten, membuat copywriting persuasif, mengembangkan ide komunikasi digital, serta merancang materi visual untuk mendukung identitas dan kebutuhan promosi brand.'
        },
        {
          number: '02',
          title: 'Event & Communication Support',
          icon: 'fas fa-calendar-check',
          image: '/img/cap-event.jpg',
          description: 'Mendukung pelaksanaan kegiatan dan acara melalui koordinasi aktivitas, komunikasi dengan audiens, moderasi diskusi, pengelolaan rundown, serta memastikan kegiatan berjalan terarah.'
        },
        {
          number: '03',
          title: 'Beauty & Makeup',
          icon: 'fas fa-wand-magic-sparkles',
          image: '/img/cap-beauty.jpg',
          description: 'Memiliki ketertarikan dan kemampuan dalam mengaplikasikan makeup, merawat penampilan, serta menyesuaikan tampilan dengan kebutuhan dan karakter acara maupun konsep visual.'
        },
        {
          number: '04',
          title: 'Fashion & Modeling',
          icon: 'fas fa-shirt',
          image: '/img/cap-fashion.jpg',
          description: 'Berpengalaman sebagai model untuk brand fashion, terlibat dalam sesi pemotretan produk pakaian dan menampilkan outfit sesuai konsep visual serta kebutuhan promosi brand.'
        }
      ],
      additionalSkills: [
        { category: 'Creative Tools', skills: 'Canva, CapCut' },
        { category: 'Communication', skills: 'Public Speaking, Copywriting' },
        { category: 'Marketing', skills: 'Direct Sales, Retail Marketing' },
        { category: 'Content', skills: 'Content Planning, Visual Storytelling' },
        { category: 'Beauty & Styling', skills: 'Makeup Application, Personal Grooming' },
        { category: 'Professional', skills: 'Teamwork, Problem Solving, Time Management' }
      ],
      goals: [
        {
          icon: 'fas fa-bullseye',
          text: 'Terus mengembangkan kemampuan, memperluas pengalaman, dan meningkatkan kompetensi di bidang marketing communication, brand activation, dan industri kreatif.'
        },
        {
          icon: 'fas fa-handshake',
          text: 'Mengeksplorasi ide, kreativitas, dan inovasi dalam content creation, branding, serta komunikasi digital untuk menghasilkan karya yang bernilai.'
        },
        {
          icon: 'fas fa-seedling',
          text: 'Menjadi individu yang mampu memberikan kontribusi positif, membangun kolaborasi yang baik, dan menciptakan dampak melalui setiap kesempatan dan tanggung jawab.'
        }
      ]
    }
  },
  methods: {
    openGoalLightbox(index) {
      this.lightboxIndex = index
      this.lightboxVisible = true
    }
  }
}
</script>
