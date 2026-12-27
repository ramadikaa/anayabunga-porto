<template>
  <div class="px-3 sm:px-5 md:px-10 py-4 sm:py-6 text-left">
    <article data-page="portfolio">
      <!-- Editorial Header -->
      <header class="mb-5 sm:mb-8 md:mb-10 flex flex-col items-center text-center gap-2 sm:gap-3 fadein-bot">
        <span class="pill-badge">
          <i class="fas fa-star text-[10px] animate-twinkle"></i>
          <span>Selected Work &bull; {{ items.length }} Projects</span>
        </span>
        <h2 class="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-maroon tracking-tight">
          Selected Projects
        </h2>
        <p class="max-w-xl text-xs sm:text-sm md:text-base text-charcoal-muted leading-relaxed">
          Rangkaian proyek kampanye sosial, moderasi acara, produksi film pendek, konten brand FMCG, dan bisnis kreatif yang pernah saya jalankan.
        </p>

        <!-- Category Filter Pills -->
        <div class="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-2 sm:mt-3" role="tablist" aria-label="Filter proyek berdasarkan kategori">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat.key"
            class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-all flex items-center gap-1.5 sm:gap-2"
            :class="activeCategory === cat.key
              ? 'bg-maroon text-cream shadow-soft scale-[1.03]'
              : 'bg-surface text-charcoal-muted border border-border-rose hover:border-maroon/40 hover:text-maroon'"
            @click="activeCategory = cat.key"
          >
            <span>{{ cat.label }}</span>
            <span
              class="text-[11px] px-1.5 py-0.5 rounded-full leading-none"
              :class="activeCategory === cat.key ? 'bg-cream/20 text-cream' : 'bg-blush-pale text-maroon'"
            >
              {{ getCategoryCount(cat.key) }}
            </span>
          </button>
        </div>
      </header>

      <!-- Featured Hero Spotlight -->
      <section v-if="featuredItem" class="mb-4 sm:mb-6 md:mb-8 pop-in stagger-1">
        <div
          class="editorial-card group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer grid grid-cols-1 lg:grid-cols-12 hover:-translate-y-1.5"
          @click="openModal(featuredItem)"
        >
          <!-- Real Project Cover Photo -->
          <div class="relative lg:col-span-6 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-blush-pale">
            <img
              :src="featuredItem.image"
              :alt="featuredItem.name"
              loading="eager"
              decoding="async"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent pointer-events-none"></div>

            <!-- Floating Featured Badge -->
            <span class="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-maroon text-cream shadow-soft">
              <i class="fas fa-star text-[10px] animate-twinkle"></i>
              Featured Project
            </span>
            <span class="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-[11px] font-serif italic font-semibold text-maroon">
              {{ featuredItem.visualTag }}
            </span>
          </div>

          <!-- Narrative Side -->
          <div class="lg:col-span-6 p-4 sm:p-6 md:p-9 flex flex-col justify-between gap-3 sm:gap-5">
            <div>
              <div class="flex items-center justify-between text-[11px] sm:text-xs font-semibold text-maroon/80 mb-2 sm:mb-3">
                <span>01 / {{ featuredItem.categoryLabel }}</span>
                <span>{{ featuredItem.role }}</span>
              </div>

              <h3 class="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-charcoal leading-snug group-hover:text-maroon transition-colors">
                {{ featuredItem.name }}
              </h3>

              <p class="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-2 sm:mt-3 line-clamp-3 sm:line-clamp-none">
                {{ featuredItem.description }}
              </p>

              <div v-if="featuredItem.highlights" class="grid grid-cols-3 gap-2 sm:gap-2.5 mt-3.5 sm:mt-5">
                <div
                  v-for="metric in featuredItem.highlights"
                  :key="metric.label"
                  class="rounded-xl sm:rounded-2xl bg-blush-pale border border-border-rose px-2 py-2 sm:px-3 sm:py-2.5 text-center"
                >
                  <div class="text-xs sm:text-sm font-bold text-maroon">{{ metric.value }}</div>
                  <div class="text-[10px] text-charcoal-muted mt-0.5">{{ metric.label }}</div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border-rose">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="t in featuredItem.skills"
                  :key="t"
                  class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blush-soft text-maroon"
                >
                  {{ t }}
                </span>
              </div>

              <span class="inline-flex items-center gap-1.5 text-xs font-bold text-maroon">
                Lihat Detail
                <i class="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Responsive Bento Showcase Grid (2x2 compact on mobile!) -->
      <section class="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6">
        <div
          v-for="(item, index) in bentoItems"
          :key="item.id"
          v-reveal="{ variant: 'pop', delay: (index % 2) * 100 }"
          class="editorial-card group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer flex flex-col hover:-translate-y-1.5"
          @click="openModal(item)"
        >
          <!-- Real Project Cover Photo -->
          <div class="relative h-28 sm:h-52 md:h-56 overflow-hidden bg-blush-pale">
            <img
              :src="item.image"
              :alt="item.name"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent pointer-events-none"></div>

            <!-- Floating Top Badges -->
            <div class="absolute top-2 left-2 right-2 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-1 sm:gap-2">
              <span class="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-semibold bg-cream/95 text-maroon border border-border-rose shadow-sm">
                {{ item.categoryLabel }}
              </span>
              <span class="px-1.5 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full text-[9px] sm:text-[11px] font-bold text-maroon bg-cream/95 border border-border-rose shadow-sm">
                {{ String(item.order).padStart(2, '0') }}
              </span>
            </div>

            <span class="hidden sm:inline-block absolute bottom-3 left-3.5 px-2.5 py-0.5 rounded-full bg-cream/90 backdrop-blur-sm text-[11px] font-serif italic font-semibold text-maroon">
              {{ item.visualTag }}
            </span>
          </div>

          <!-- Content Area -->
          <div class="p-3 sm:p-5 md:p-6 flex flex-col flex-grow gap-1.5 sm:gap-2.5">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 text-[10px] sm:text-[11px] font-semibold text-maroon/85">
              <span class="truncate">{{ item.role }}</span>
              <span v-if="item.period" class="hidden sm:inline text-charcoal-muted">{{ item.period }}</span>
            </div>

            <h3 class="font-serif text-sm sm:text-lg md:text-xl font-bold text-charcoal leading-snug group-hover:text-maroon transition-colors line-clamp-2 sm:line-clamp-none">
              {{ item.name }}
            </h3>

            <p class="text-[11px] sm:text-sm text-charcoal-muted leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
              {{ item.description }}
            </p>

            <div class="mt-auto pt-2 sm:pt-4 flex items-center justify-between gap-2 sm:gap-3 border-t border-border-rose">
              <div class="hidden sm:flex flex-wrap gap-1.5 min-w-0">
                <span
                  v-for="skill in item.skills"
                  :key="skill"
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blush-pale text-maroon border border-border-rose"
                >
                  {{ skill }}
                </span>
              </div>
              <span class="sm:hidden text-[10px] font-bold text-maroon">Detail</span>

              <span class="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 rounded-full bg-blush-soft text-maroon flex items-center justify-center group-hover:bg-maroon group-hover:text-cream transition-colors">
                <i class="fas fa-arrow-up-right-from-square text-[9px] sm:text-[11px]"></i>
              </span>
            </div>
          </div>
        </div>
      </section>
    </article>

    <!-- Cute Project Detail Modal -->
    <transition name="modal-fade">
      <div
        v-if="selectedItem"
        class="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-charcoal/50 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedItem.name"
        @click.self="closeModal"
      >
        <div class="modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream border-2 border-blush shadow-soft-lg">
          <button
            type="button"
            aria-label="Tutup modal"
            class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-surface border border-border-rose text-maroon hover:bg-maroon hover:text-cream flex items-center justify-center transition-colors shadow-sm"
            @click="closeModal"
          >
            <i class="fas fa-times text-sm"></i>
          </button>

          <!-- Modal Visual Banner (clickable lightbox) -->
          <button
            type="button"
            class="group relative block w-full aspect-[16/10] overflow-hidden bg-blush-pale border-b border-border-rose focus:outline-none"
            :aria-label="`Perbesar foto ${selectedItem.name}`"
            @click="openProjectLightbox(0)"
          >
            <img
              :src="selectedItem.image"
              :alt="selectedItem.name"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            >
            <span class="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-[11px] font-semibold text-maroon shadow-sm">
              <i class="fas fa-expand text-[10px]"></i>
              Perbesar
            </span>
          </button>

          <!-- Modal Content -->
          <div class="p-6 sm:p-8 space-y-5">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-3">
                <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-blush-soft text-maroon border border-maroon/15">
                  {{ selectedItem.categoryLabel }}
                </span>
                <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-surface text-charcoal-muted border border-border-rose">
                  {{ selectedItem.role }}
                </span>
                <span v-if="selectedItem.period" class="text-xs font-medium text-charcoal-muted">
                  {{ selectedItem.period }}
                </span>
              </div>

              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-maroon leading-snug">
                {{ selectedItem.name }}
              </h3>
            </div>

            <p class="text-sm sm:text-base text-charcoal leading-relaxed">
              {{ selectedItem.description }}
            </p>

            <div v-if="selectedItem.details && selectedItem.details.length" class="rounded-2xl bg-surface border border-border-rose p-4 sm:p-5">
              <h4 class="text-xs font-bold uppercase tracking-wider text-maroon mb-2.5">
                Kontribusi Utama
              </h4>
              <ul class="space-y-2 text-sm text-charcoal">
                <li v-for="detail in selectedItem.details" :key="detail" class="flex items-start gap-2.5">
                  <span class="text-maroon mt-1 text-[10px]">✿</span>
                  <span>{{ detail }}</span>
                </li>
              </ul>
            </div>

            <div v-if="selectedItem.gallery && selectedItem.gallery.length">
              <h4 class="text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-2.5">
                Dokumentasi Lainnya
              </h4>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  v-for="(gImg, gIdx) in selectedItem.gallery"
                  :key="gImg"
                  type="button"
                  class="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-border-rose bg-blush-pale focus:outline-none focus:ring-2 focus:ring-maroon/40"
                  :aria-label="`Perbesar dokumentasi ${gIdx + 2}`"
                  @click="openProjectLightbox(gIdx + 1)"
                >
                  <img
                    :src="gImg"
                    :alt="`${selectedItem.name} foto ${gIdx + 2}`"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  >
                  <span class="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors flex items-center justify-center">
                    <i class="fas fa-expand text-cream text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </span>
                </button>
              </div>
            </div>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-2.5">
                Keahlian Terkait
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in selectedItem.skills"
                  :key="skill"
                  class="px-3 py-1 rounded-full text-xs font-semibold bg-blush-soft text-maroon border border-maroon/15"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <PhotoLightbox
      v-model:visible="lightboxVisible"
      v-model:index="lightboxIndex"
      :photos="selectedPhotos"
    />
  </div>
</template>

<script>
import PhotoLightbox from '../components/PhotoLightbox.vue'

export default {
  name: 'PortfolioView',
  components: {
    PhotoLightbox
  },
  data() {
    return {
      activeCategory: 'all',
      selectedItem: null,
      lightboxVisible: false,
      lightboxIndex: 0,
      categories: [
        { key: 'all', label: 'All' },
        { key: 'campaign', label: 'Campaign' },
        { key: 'event', label: 'Event' },
        { key: 'creative', label: 'Creative' }
      ],
      items: [
        {
          id: 1,
          order: 1,
          featured: true,
          category: 'campaign',
          categoryLabel: 'Campaign',
          role: 'Project Campaigner',
          name: 'Empower Her — Social Awareness Campaign',
          visualTag: 'Gender Equality Campaign',
          icon: 'fas fa-venus',
          image: '/img/proj-empower.jpg',
          gallery: ['/img/proj-empower-2.jpg', '/img/proj-empower-3.jpg'],
          bgClass: 'bg-gradient-to-br from-blush via-blush-soft to-cream',
          description: 'Merancang kampanye sosial mengenai kesadaran kesetaraan gender melalui Instagram, lengkap dengan penyusunan pesan edukatif, copywriting persuasif, dan desain buku panduan kampanye.',
          details: [
            'Merancang strategi kampanye kesadaran kesetaraan gender melalui Instagram.',
            'Menyusun copywriting persuasif dan materi komunikasi pendukung pesan kampanye.',
            'Menyusun serta mendesain buku panduan kampanye sebagai acuan pelaksanaan program.'
          ],
          highlights: [
            { value: 'Instagram', label: 'Platform' },
            { value: 'Campaigner', label: 'Peran' },
            { value: 'Guidebook', label: 'Output' }
          ],
          skills: ['Campaign Strategy', 'Copywriting', 'Social Media Communication']
        },
        {
          id: 2,
          order: 2,
          featured: false,
          category: 'event',
          categoryLabel: 'Event',
          role: 'Moderator',
          name: 'Digital Content Training — Online Seminar',
          visualTag: 'Interactive Online Seminar',
          icon: 'fas fa-microphone-lines',
          image: '/img/proj-seminar.jpg',
          bgClass: 'bg-gradient-to-br from-blush-soft via-cream to-blush/60',
          description: 'Berperan sebagai moderator dalam seminar online Digital Content Training. Memandu diskusi interaktif antara narasumber dan audiens serta memastikan pelaksanaan acara berjalan sesuai rundown.',
          details: [
            'Memandu diskusi interaktif antara narasumber dan peserta seminar.',
            'Mengelola alur komunikasi, sesi tanya jawab, serta ketepatan waktu sesuai rundown.'
          ],
          skills: ['Public Speaking', 'Moderation', 'Event Management']
        },
        {
          id: 3,
          order: 3,
          featured: false,
          category: 'creative',
          categoryLabel: 'Creative',
          role: 'Set & Property Production',
          name: 'Short Movie Production — Academic Project',
          visualTag: 'Visual Set & Props',
          icon: 'fas fa-film',
          image: '/img/proj-movie.jpg',
          gallery: ['/img/proj-movie-2.jpg', '/img/proj-movie-3.jpg', '/img/proj-movie-4.jpg'],
          bgClass: 'bg-gradient-to-br from-cream via-blush-soft to-blush/70',
          description: 'Terlibat dalam produksi film pendek melalui kolaborasi bersama sutradara dalam merancang tata visual set produksi dan mengelola properti guna mendukung visualisasi adegan.',
          details: [
            'Berkolaborasi dengan sutradara dalam merancang tata visual set produksi film pendek.',
            'Menyiapkan dan mengelola properti pendukung visualisasi adegan serta penyampaian cerita.'
          ],
          skills: ['Creative Production', 'Set Preparation', 'Team Collaboration']
        },
        {
          id: 4,
          order: 4,
          featured: false,
          category: 'creative',
          categoryLabel: 'Creative',
          role: 'Freelance Content Creator',
          period: 'Jan 2024 – Sekarang',
          name: 'Content Creation — FMCG & Lifestyle',
          visualTag: 'Reels & Visual Storytelling',
          icon: 'fas fa-camera-retro',
          image: '/img/proj-content.jpg',
          gallery: ['/img/proj-content-grwm.jpg', '/img/cap-beauty.jpg'],
          bgClass: 'bg-gradient-to-br from-blush/80 via-blush-pale to-cream',
          description: 'Memproduksi konten kreatif untuk brand FMCG dan lifestyle termasuk Sunsilk, Lifebuoy, Rexona, Sunlight, serta Asana Booth dengan konsep storytelling visual dan video pendek.',
          details: [
            'Mengembangkan konsep storytelling visual untuk video pendek dan konten Instagram.',
            'Menyesuaikan identitas brand, tujuan promosi, serta tren media sosial menggunakan Canva dan CapCut.'
          ],
          skills: ['Content Planning', 'Visual Storytelling', 'Canva', 'CapCut']
        },
        {
          id: 5,
          order: 5,
          featured: false,
          category: 'campaign',
          categoryLabel: 'Campaign',
          role: 'Founder & Owner',
          period: 'Jan 2025 – Sekarang',
          name: 'Sweet Repeats — Preloved Fashion Online Shop',
          visualTag: 'Preloved Fashion Brand',
          icon: 'fas fa-bag-shopping',
          image: '/img/proj-fashion.jpg',
          gallery: ['/img/cap-fashion.jpg', '/img/gallery-4.jpg'],
          bgClass: 'bg-gradient-to-br from-blush-pale via-blush/70 to-cream',
          description: 'Merintis dan mengelola bisnis preloved fashion berbasis Instagram, mulai dari kurasi produk, content planning, materi promosi, komunikasi pelanggan, hingga pengemasan dan pengiriman.',
          details: [
            'Membangun identitas visual dan strategi pemasaran digital untuk toko online Instagram.',
            'Menangani transaksi pelanggan serta koordinasi operasional penjualan dan pengiriman.'
          ],
          skills: ['Digital Marketing', 'Branding', 'Social Media Management']
        }
      ]
    }
  },
  computed: {
    filteredItems() {
      if (this.activeCategory === 'all') {
        return this.items
      }
      return this.items.filter(item => item.category === this.activeCategory)
    },
    featuredItem() {
      return this.filteredItems.find(item => item.featured) || null
    },
    bentoItems() {
      if (!this.featuredItem) {
        return this.filteredItems
      }
      return this.filteredItems.filter(item => item.id !== this.featuredItem.id)
    },
    selectedPhotos() {
      if (!this.selectedItem) return []
      const list = [{ src: this.selectedItem.image, caption: this.selectedItem.name }]
      if (this.selectedItem.gallery && this.selectedItem.gallery.length) {
        this.selectedItem.gallery.forEach((src, i) => {
          list.push({ src, caption: `${this.selectedItem.name} (${i + 2})` })
        })
      }
      return list
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown)
    document.body.style.overflow = ''
  },
  methods: {
    getCategoryCount(key) {
      if (key === 'all') return this.items.length
      return this.items.filter(item => item.category === key).length
    },
    openModal(item) {
      this.selectedItem = item
      document.body.style.overflow = 'hidden'
    },
    closeModal() {
      this.lightboxVisible = false
      this.selectedItem = null
      document.body.style.overflow = ''
    },
    openProjectLightbox(index) {
      this.lightboxIndex = index
      this.lightboxVisible = true
    },
    handleKeydown(event) {
      if (this.lightboxVisible) return
      if (event.key === 'Escape' && this.selectedItem) {
        this.closeModal()
      }
    }
  }
}
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-panel,
.modal-fade-leave-active .modal-panel {
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-fade-enter-from .modal-panel,
.modal-fade-leave-to .modal-panel {
  transform: scale(0.92) translateY(16px);
}
</style>
