<template>
  <div class="px-3 sm:px-5 md:px-10 py-4 sm:py-6 space-y-7 sm:space-y-12 text-left">
    <!-- About Me Editorial Card -->
    <article class="editorial-card rounded-2xl sm:rounded-3xl px-4 py-5 sm:px-6 sm:py-8 md:px-12 md:py-11 relative overflow-hidden">
      <div class="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-blush/35 blur-2xl pointer-events-none" aria-hidden="true"></div>

      <header class="mb-4 sm:mb-7 fadein-bot">
        <span class="pill-badge mb-2 sm:mb-3">
          <i class="fas fa-feather-pointed text-[10px]"></i>
          <span>Get To Know Me</span>
        </span>
        <h2 class="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-maroon flex items-center gap-3 sm:gap-4">
          <span>About Me</span>
          <span class="h-[2px] flex-1 max-w-[14rem] bg-gradient-to-r from-blush to-transparent rounded-full"></span>
        </h2>
      </header>

      <section class="flex flex-col items-center gap-5 sm:gap-8 lg:flex-row lg:gap-12">
        <!-- Cute Arch Portrait -->
        <div class="relative flex-shrink-0 pop-in stagger-1">
          <div class="w-36 h-44 sm:w-60 sm:h-72 rounded-t-full rounded-b-2xl sm:rounded-b-3xl bg-gradient-to-b from-blush via-blush-soft to-cream border-2 border-maroon/20 shadow-soft overflow-hidden p-1 sm:p-1.5">
            <img
              src="/img/about-portrait.jpg"
              alt="Anaya Bunga Kirana"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top rounded-t-full rounded-b-xl sm:rounded-b-2xl hover:scale-105 transition-transform duration-500"
            >
          </div>
          <span class="absolute -bottom-1.5 -right-1.5 sm:-bottom-2 sm:-right-2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-maroon text-cream flex items-center justify-center shadow-soft animate-float-reverse">
            <i class="fas fa-heart text-[10px] sm:text-xs"></i>
          </span>
        </div>

        <!-- 3 Narrative Timeline Nodes -->
        <div class="flex-1 relative border-l-2 border-blush pl-5 sm:pl-6 md:pl-8 space-y-4 sm:space-y-6">
          <div
            v-for="(node, idx) in aboutNodes"
            :key="node.title"
            class="relative slide-in-right"
            :class="`stagger-${idx + 1}`"
          >
            <span class="absolute -left-[29px] sm:-left-[33px] md:-left-[41px] top-1 w-4 h-4 rounded-full bg-surface border-[3px] border-maroon shadow-sm"></span>
            <h3 class="text-[11px] sm:text-sm font-bold tracking-[0.12em] uppercase text-maroon mb-1 sm:mb-1.5">
              {{ node.title }}
            </h3>
            <p class="text-xs sm:text-sm md:text-[15px] text-charcoal leading-relaxed">
              {{ node.text }}
            </p>
          </div>
        </div>
      </section>
    </article>

    <!-- Personal Profile Card -->
    <article v-reveal="'up'" class="rounded-2xl sm:rounded-3xl bg-blush/55 border border-maroon/15 px-3.5 py-5 sm:px-6 sm:py-8 md:px-10 md:py-10 shadow-soft">
      <header class="text-center mb-4 sm:mb-7">
        <span class="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon/90 mb-1 sm:mb-2">
          <i class="fas fa-star text-[10px] animate-twinkle"></i>
          Personal Information &bull; 2026
        </span>
        <h2 class="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-maroon">
          Personal Profile
        </h2>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center max-w-5xl mx-auto">
        <div class="lg:col-span-8 grid grid-cols-3 gap-2 sm:gap-3.5 md:gap-4">
          <div
            v-for="(info, idx) in personalProfile"
            :key="info.label"
            v-reveal="{ variant: 'pop', delay: idx * 60 }"
            class="bg-cream/95 rounded-xl sm:rounded-2xl border border-border-rose px-2 py-2.5 sm:px-4 sm:py-4 md:px-5 md:py-5 text-center hover:-translate-y-1 hover:shadow-soft transition-all"
          >
            <div class="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1.5 sm:mb-2 rounded-full bg-blush-soft text-maroon flex items-center justify-center text-[10px] sm:text-xs">
              <i :class="info.icon"></i>
            </div>
            <div class="text-[9px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-maroon leading-tight">
              {{ info.label }}
            </div>
            <div class="text-[11px] sm:text-sm md:text-base font-semibold text-charcoal mt-0.5 sm:mt-1 leading-tight">
              {{ info.value }}
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 flex justify-center">
          <div class="w-36 sm:w-56 lg:w-full max-w-[230px] aspect-[3/4] rounded-t-full rounded-b-2xl sm:rounded-b-3xl bg-cream/70 border-2 border-maroon/20 shadow-soft overflow-hidden flex items-end justify-center pt-2 sm:pt-3">
            <img
              src="/img/profile-formal.webp"
              alt="Foto formal Anaya Bunga Kirana"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-contain object-bottom drop-shadow-md hover:scale-105 transition-transform duration-500"
            >
          </div>
        </div>
      </div>
    </article>

    <!-- Education Journey -->
    <article v-reveal="'up'">
      <header class="mb-6">
        <h2 class="font-serif text-2xl md:text-3xl font-bold text-maroon flex items-center gap-4">
          <span class="h-[2px] w-10 md:w-14 bg-blush rounded-full"></span>
          <span>Education Journey</span>
          <i class="fas fa-graduation-cap text-lg text-maroon/70"></i>
        </h2>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-4 flex justify-center lg:sticky lg:top-24">
          <div class="w-40 sm:w-64 lg:w-full max-w-[280px] rounded-2xl sm:rounded-3xl bg-surface p-1.5 sm:p-2 border border-border-rose shadow-soft hover:-translate-y-1 transition-transform">
            <div class="aspect-[3/4] rounded-2xl overflow-hidden bg-blush-pale">
              <img
                src="/img/education-almamater.jpg"
                alt="Anaya Bunga Kirana — Almamater Universitas Sangga Buana YPKP"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top"
              >
            </div>
            <p class="text-center text-xs font-serif italic font-semibold text-maroon mt-2.5 pb-1">
              USB YPKP Bandung
            </p>
          </div>
        </div>

        <div class="lg:col-span-8 relative border-l-2 border-blush ml-3 space-y-5">
          <div
            v-for="(edu, idx) in educations"
            :key="edu.school"
            v-reveal="{ variant: 'right', delay: idx * 80 }"
            class="relative pl-6 md:pl-8"
          >
            <span
              class="absolute -left-[9px] top-6 h-4 w-4 rounded-full border-[3px] border-maroon ring-4 ring-cream"
              :class="edu.current ? 'bg-maroon' : 'bg-surface'"
            ></span>

            <div class="editorial-card rounded-2xl p-5 md:p-6 hover:-translate-y-1">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blush-soft text-maroon mb-2">
                    {{ edu.period }} &bull; {{ edu.level }}
                  </span>
                  <h3 class="font-serif text-lg md:text-xl font-bold text-charcoal">
                    {{ edu.school }}
                  </h3>
                </div>
                <span v-if="edu.current" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-maroon text-cream w-fit">
                  <i class="fas fa-heart text-[10px] animate-heartbeat"></i>
                  Sedang Menempuh
                </span>
              </div>
              <p v-if="edu.description" class="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-3">
                {{ edu.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>

    <!-- Experience Section -->
    <article v-reveal="'up'">
      <header class="mb-6">
        <h2 class="font-serif text-2xl md:text-3xl font-bold text-maroon flex items-center gap-4">
          <span class="h-[2px] w-10 md:w-14 bg-blush rounded-full"></span>
          <span>Experience</span>
          <i class="fas fa-briefcase text-base text-maroon/70"></i>
        </h2>
      </header>

      <!-- Tabs -->
      <div class="mb-6">
        <div class="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-blush-pale border border-border-rose">
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all"
            :class="activeExpTab === 1
              ? 'bg-maroon text-cream shadow-soft'
              : 'text-charcoal-muted hover:text-maroon'"
            @click="activeExpTab = 1"
          >
            Reguler &amp; Freelance
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all"
            :class="activeExpTab === 2
              ? 'bg-maroon text-cream shadow-soft'
              : 'text-charcoal-muted hover:text-maroon'"
            @click="activeExpTab = 2"
          >
            Event &amp; Activation
          </button>
        </div>
      </div>

      <!-- Tab 1: Reguler & Freelance -->
      <transition name="tab-fade" mode="out-in">
        <div v-if="activeExpTab === 1" key="regular" class="relative border-l-2 border-blush ml-3 space-y-6">
          <div
            v-for="exp in regularExperiences"
            :key="exp.id"
            class="relative pl-6 md:pl-8"
          >
            <span class="absolute -left-[9px] top-7 h-4 w-4 rounded-full bg-maroon border-2 border-cream shadow-sm"></span>
            <div class="editorial-card rounded-2xl p-5 md:p-6 hover:-translate-y-1">
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                <div class="flex items-start gap-3.5 min-w-0">
                  <div class="h-14 w-14 md:h-16 md:w-16 flex-shrink-0 rounded-2xl bg-blush-soft border border-maroon/15 overflow-hidden shadow-sm">
                    <img
                      :src="exp.image"
                      :alt="exp.role"
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-300"
                    >
                  </div>
                  <div class="min-w-0">
                    <h3 class="font-serif text-lg md:text-xl font-bold text-charcoal leading-snug">
                      {{ exp.role }}
                    </h3>
                    <p class="text-sm text-maroon font-semibold mt-0.5">
                      {{ exp.company }}
                      <span class="text-charcoal-muted font-normal"> &bull; {{ exp.type }}</span>
                    </p>
                  </div>
                </div>
                <div class="text-xs sm:text-right flex-shrink-0 pl-[4.375rem] sm:pl-0">
                  <div class="inline-block px-3 py-1 rounded-full bg-blush-soft text-maroon font-semibold">
                    {{ exp.period }}
                  </div>
                  <div class="text-charcoal-muted mt-1">{{ exp.location }}</div>
                </div>
              </div>

              <ul class="space-y-2 text-xs sm:text-sm text-charcoal leading-relaxed">
                <li v-for="point in exp.highlights" :key="point" class="flex items-start gap-2.5">
                  <span class="text-maroon mt-1 text-[10px]">✿</span>
                  <span>{{ point }}</span>
                </li>
              </ul>

              <div class="flex flex-wrap gap-2 mt-4">
                <span
                  v-for="skill in exp.skills"
                  :key="skill"
                  class="px-3 py-1 text-[11px] font-semibold rounded-full bg-blush-pale text-maroon border border-border-rose"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 2: Event & Activation -->
        <div v-else key="event" class="relative border-l-2 border-blush ml-3 space-y-6">
          <div
            v-for="exp in eventExperiences"
            :key="exp.id"
            class="relative pl-6 md:pl-8"
          >
            <span class="absolute -left-[9px] top-7 h-4 w-4 rounded-full bg-blush border-[3px] border-maroon shadow-sm"></span>
            <div class="editorial-card rounded-2xl p-5 md:p-6 hover:-translate-y-1">
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                <div class="flex items-start gap-3.5 min-w-0">
                  <div class="h-14 w-14 flex-shrink-0 rounded-2xl bg-blush-soft border border-maroon/15 overflow-hidden shadow-sm">
                    <img
                      :src="exp.image"
                      :alt="exp.role"
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-300"
                    >
                  </div>
                  <div class="min-w-0">
                    <h3 class="font-serif text-base md:text-lg font-bold text-charcoal leading-snug">
                      {{ exp.role }}
                    </h3>
                    <p class="text-sm text-maroon font-semibold mt-0.5">
                      {{ exp.company }}
                    </p>
                  </div>
                </div>
                <div class="text-xs sm:text-right flex-shrink-0 pl-[4.375rem] sm:pl-0">
                  <div class="inline-block px-3 py-1 rounded-full bg-blush-soft text-maroon font-semibold">
                    {{ exp.period }}
                  </div>
                  <div class="text-charcoal-muted mt-1">{{ exp.location }}</div>
                </div>
              </div>

              <p class="text-xs sm:text-sm text-charcoal leading-relaxed">
                {{ exp.description }}
              </p>
            </div>
          </div>
        </div>
      </transition>
    </article>

    <!-- Skills & Tools -->
    <article v-reveal="'up'">
      <header class="mb-6">
        <h2 class="font-serif text-2xl md:text-3xl font-bold text-maroon flex items-center gap-4">
          <span class="h-[2px] w-10 md:w-14 bg-blush rounded-full"></span>
          <span>Skills &amp; Languages</span>
          <i class="fas fa-star text-base text-maroon/70 animate-twinkle"></i>
        </h2>
      </header>

      <div class="mb-6">
        <div class="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-blush-pale border border-border-rose">
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all"
            :class="activeSkillTab === 1
              ? 'bg-maroon text-cream shadow-soft'
              : 'text-charcoal-muted hover:text-maroon'"
            @click="activeSkillTab = 1"
          >
            Hard Skills
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all"
            :class="activeSkillTab === 2
              ? 'bg-maroon text-cream shadow-soft'
              : 'text-charcoal-muted hover:text-maroon'"
            @click="activeSkillTab = 2"
          >
            Soft Skills &amp; Bahasa
          </button>
        </div>
      </div>

      <transition name="tab-fade" mode="out-in">
        <div v-if="activeSkillTab === 1" key="hard" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4">
          <div
            v-for="skill in hardSkills"
            :key="skill.name"
            class="editorial-card rounded-2xl p-4 flex items-center gap-3 hover:-translate-y-1 hover:bg-blush-pale cursor-default group"
          >
            <div class="w-10 h-10 flex-shrink-0 rounded-xl bg-blush-soft text-maroon flex items-center justify-center group-hover:bg-maroon group-hover:text-cream transition-colors hover-wiggle">
              <i :class="skill.icon" class="text-sm"></i>
            </div>
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-semibold text-charcoal leading-snug">
                {{ skill.name }}
              </div>
            </div>
          </div>
        </div>

        <div v-else key="soft" class="space-y-6">
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4">
            <div
              v-for="skill in softSkills"
              :key="skill.name"
              class="editorial-card rounded-2xl p-4 flex items-center gap-3 hover:-translate-y-1 hover:bg-blush-pale cursor-default group"
            >
              <div class="w-10 h-10 flex-shrink-0 rounded-xl bg-blush-soft text-maroon flex items-center justify-center group-hover:bg-maroon group-hover:text-cream transition-colors hover-wiggle">
                <i :class="skill.icon" class="text-sm"></i>
              </div>
              <div class="text-xs sm:text-sm font-semibold text-charcoal leading-snug">
                {{ skill.name }}
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="lang in languages"
              :key="lang.name"
              class="rounded-2xl bg-blush/50 border border-maroon/15 p-5 flex items-center justify-between gap-3"
            >
              <div>
                <div class="text-xs uppercase tracking-wider font-bold text-maroon">Bahasa</div>
                <div class="font-serif text-lg font-bold text-charcoal mt-0.5">{{ lang.name }}</div>
              </div>
              <span class="px-3 py-1 rounded-full bg-surface text-maroon text-xs font-semibold border border-border-rose">
                {{ lang.level }}
              </span>
            </div>
          </div>
        </div>
      </transition>
    </article>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      activeExpTab: 1,
      activeSkillTab: 1,
      aboutNodes: [
        {
          title: 'Who Am I',
          text: 'Saya ANAYA, individu yang komunikatif, adaptif, dan memiliki ketertarikan besar pada dunia komunikasi, pemasaran, serta industri kreatif. Sebagai mahasiswa Ilmu Komunikasi, saya senang mengeksplorasi ide, membangun relasi, dan memahami bagaimana sebuah pesan dapat menciptakan kesan serta memberikan pengaruh bagi orang lain.'
        },
        {
          title: 'What I Do',
          text: 'Saya mengembangkan kemampuan di bidang komunikasi, pemasaran, dan promosi melalui pengalaman kerja maupun proyek akademik. Saya terbiasa berinteraksi dengan konsumen, memperkenalkan produk, membangun komunikasi yang efektif, serta mengembangkan ide kreatif untuk kebutuhan promosi dan branding.'
        },
        {
          title: 'What To Expect',
          text: 'Saya menawarkan kombinasi antara kemampuan komunikasi, pengalaman lapangan, kreativitas, dan kemauan untuk terus berkembang. Saya mampu bekerja secara mandiri maupun dalam tim, terbuka terhadap tantangan baru, serta memiliki komitmen untuk memberikan kontribusi terbaik dalam setiap kesempatan.'
        }
      ],
      personalProfile: [
        { label: 'Place of Birth', value: 'Bandung', icon: 'fas fa-location-dot' },
        { label: 'Date of Birth', value: '05 Agustus 2004', icon: 'fas fa-cake-candles' },
        { label: 'Age', value: '22 Tahun', icon: 'fas fa-heart' },
        { label: 'Domicile', value: 'Bandung, Indonesia', icon: 'fas fa-house' },
        { label: 'Height', value: '153 cm', icon: 'fas fa-ruler-vertical' },
        { label: 'Weight', value: '43 kg', icon: 'fas fa-feather' }
      ],
      educations: [
        {
          period: 'Sep 2022 – Sekarang',
          level: "Bachelor's Degree",
          school: 'Universitas Sangga Buana YPKP Bandung',
          current: true,
          description: 'S1 Ilmu Komunikasi — Kelas Karyawan. Saat ini masih menempuh pendidikan sebagai mahasiswa tingkat akhir, mendalami Public Relations, Advertising, Journalism, Digital Communication, dan Marketing Communication.'
        },
        {
          period: '2019 – 2022',
          level: 'SMA',
          school: 'SMA Negeri 10 Bandung',
          current: false
        },
        {
          period: '2016 – 2019',
          level: 'SMP',
          school: 'SMP Kartika XIX-1 Bandung',
          current: false
        },
        {
          period: '2010 – 2016',
          level: 'SD',
          school: 'SD Negeri Cicadas 027 Bandung',
          current: false
        }
      ],
      regularExperiences: [
        {
          id: 1,
          role: 'Sales Brand Ambassador (SBA) Reguler',
          company: 'PT Sanjaya Tama Lestari (Unilever)',
          type: 'Full-time',
          period: 'Juni 2022 – Jan 2026',
          location: 'Bandung, Indonesia',
          icon: 'fas fa-store',
          image: '/img/exp-unilever-1.jpg',
          highlights: [
            'Mempromosikan dan mengedukasi konsumen mengenai manfaat serta keunggulan produk Unilever secara langsung di lingkungan retail.',
            'Mendorong minat beli dan konversi penjualan melalui komunikasi persuasif, rekomendasi produk, dan pelayanan berorientasi konsumen.',
            'Berkolaborasi dengan supervisor dan tim toko untuk menjaga ketersediaan produk, standar display, serta visibilitas aktivitas promosi.'
          ],
          skills: ['Direct Selling', 'Product Knowledge', 'Customer Engagement', 'Brand Promotion']
        },
        {
          id: 2,
          role: 'Content Creator – FMCG & Lifestyle',
          company: 'Freelance / Personal Project',
          type: 'Freelance',
          period: 'Jan 2024 – Sekarang',
          location: 'Bandung, Indonesia',
          icon: 'fas fa-clapperboard',
          image: '/img/proj-content.jpg',
          highlights: [
            'Memproduksi konten kreatif untuk brand FMCG dan lifestyle termasuk Sunsilk, Lifebuoy, Rexona, Sunlight, serta Asana Booth (layanan photobooth).',
            'Mengembangkan konsep storytelling visual untuk video pendek dan konten Instagram sesuai identitas brand, tujuan promosi, dan tren media sosial.',
            'Mengelola perencanaan hingga produksi konten menggunakan Canva dan CapCut.'
          ],
          skills: ['Content Planning', 'Visual Storytelling', 'Canva', 'CapCut']
        },
        {
          id: 3,
          role: 'Founder & Owner',
          company: 'Sweet Repeats (Preloved Fashion Online Shop)',
          type: 'Business',
          period: 'Jan 2025 – Sekarang',
          location: 'Bandung, Indonesia',
          icon: 'fas fa-bag-shopping',
          image: '/img/proj-fashion.jpg',
          highlights: [
            'Merintis dan mengelola bisnis preloved fashion berbasis Instagram, termasuk pengelolaan produk, pemasaran digital, dan operasional penjualan.',
            'Menyusun content planning dan materi promosi, menangani komunikasi serta transaksi pelanggan, dan mengoordinasikan pengemasan hingga pengiriman.'
          ],
          skills: ['Branding', 'Digital Marketing', 'Customer Service', 'Operations']
        }
      ],
      eventExperiences: [
        {
          id: 1,
          role: 'Brand Activation Staff (Project-Based) – WSP (All Unilever Brands)',
          company: 'PT Sanjaya Tama Lestari (Unilever)',
          period: 'Jul 2026 – Des 2026',
          location: 'Griya Ujung Berung, Bandung',
          icon: 'fas fa-bullhorn',
          image: '/img/evt-wsp-1.jpg',
          description: 'Menjalankan program brand activation dan promosi berbagai brand Unilever melalui program WSP dengan memperkenalkan produk, menyampaikan informasi promosi, serta membangun interaksi langsung yang positif bersama konsumen dan tim lapangan.'
        },
        {
          id: 2,
          role: 'Event Staff (Project-Based) – SPG WSP',
          company: 'PT Sanjaya Tama Lestari (Unilever)',
          period: 'Feb 2026 – Mar 2026',
          location: 'Bandung, Indonesia',
          icon: 'fas fa-gift',
          image: '/img/evt-wsp-2.jpg',
          description: 'Mengeksekusi program promosi dan undian interaktif untuk produk Unilever kategori Home Care dan WSP di area toko serta membangun engagement guna meningkatkan awareness dan partisipasi kampanye.'
        },
        {
          id: 3,
          role: 'Event Staff (Project-Based) – SPG Home Care',
          company: 'PT Sanjaya Tama Lestari (Unilever)',
          period: '16 Mar 2026 – 27 Mar 2026',
          location: 'Bandung, Indonesia',
          icon: 'fas fa-spray-can-sparkles',
          image: '/img/evt-homecare.jpg',
          description: 'Melaksanakan promosi produk Home Care Unilever serta mengedukasi konsumen mengenai manfaat, keunggulan, dan program penawaran untuk mendukung minat beli.'
        },
        {
          id: 4,
          role: 'Event Staff (Project-Based) – SPG Pepsodent, BeautyFest',
          company: 'PT Sanjaya Tama Lestari (Unilever)',
          period: '5 Mei 2026 – 18 Mei 2026',
          location: 'Yoga Kepatihan, Bandung',
          icon: 'fas fa-wand-magic-sparkles',
          image: '/img/evt-pepsodent.jpg',
          description: 'Mewakili Pepsodent dalam kegiatan brand activation selama 14 hari di BeautyFest serta membangun interaksi pengunjung melalui komunikasi persuasif dan pelayanan konsumen.'
        }
      ],
      hardSkills: [
        { name: 'Brand Activation', icon: 'fas fa-bullhorn' },
        { name: 'Marketing Communication', icon: 'fas fa-comments' },
        { name: 'Event Coordination', icon: 'fas fa-calendar-check' },
        { name: 'Direct Sales', icon: 'fas fa-handshake' },
        { name: 'Retail Marketing', icon: 'fas fa-store' },
        { name: 'Content Planning', icon: 'fas fa-lightbulb' },
        { name: 'Copywriting', icon: 'fas fa-pen-nib' },
        { name: 'Social Media Content', icon: 'fab fa-instagram' },
        { name: 'Canva', icon: 'fas fa-palette' },
        { name: 'CapCut', icon: 'fas fa-video' },
        { name: 'Microsoft Office', icon: 'fas fa-file-lines' }
      ],
      softSkills: [
        { name: 'Consumer Engagement', icon: 'fas fa-face-smile' },
        { name: 'Persuasive Communication', icon: 'fas fa-comment-dots' },
        { name: 'Public Speaking', icon: 'fas fa-microphone-lines' },
        { name: 'Team Collaboration', icon: 'fas fa-people-group' },
        { name: 'Time Management', icon: 'fas fa-clock' },
        { name: 'Problem Solving', icon: 'fas fa-puzzle-piece' },
        { name: 'Adaptability', icon: 'fas fa-seedling' }
      ],
      languages: [
        { name: 'Bahasa Indonesia', level: 'Native' },
        { name: 'English', level: 'Professional Working Proficiency' }
      ]
    }
  }
}
</script>

<style scoped>
.tab-fade-enter-active,
.tab-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.tab-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.tab-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
