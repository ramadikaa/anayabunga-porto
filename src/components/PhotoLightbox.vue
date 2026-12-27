<template>
  <teleport to="body">
    <transition name="lightbox-fade">
      <div
        v-if="visible && currentPhoto"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-charcoal/70 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        :aria-label="currentPhoto.caption || 'Pratinjau foto'"
        @click.self="close"
      >
        <!-- Close Button -->
        <button
          type="button"
          aria-label="Tutup pratinjau"
          class="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-cream border border-border-rose text-maroon hover:bg-maroon hover:text-cream flex items-center justify-center shadow-soft-lg transition-all"
          @click="close"
        >
          <i class="fas fa-times text-sm"></i>
        </button>

        <!-- Prev Button (Desktop / Tablet sides) -->
        <button
          v-if="photos.length > 1"
          type="button"
          aria-label="Foto sebelumnya"
          class="hidden sm:flex absolute left-4 lg:left-6 z-20 w-11 h-11 rounded-full bg-cream/95 border border-border-rose text-maroon hover:bg-maroon hover:text-cream items-center justify-center shadow-soft-lg transition-all"
          @click="prev"
        >
          <i class="fas fa-chevron-left text-sm"></i>
        </button>

        <!-- Photo Frame -->
        <figure class="lightbox-card relative max-w-3xl w-full bg-cream rounded-3xl p-2.5 sm:p-3.5 border-2 border-blush shadow-soft-lg">
          <div class="w-full max-h-[68vh] sm:max-h-[72vh] rounded-2xl overflow-hidden bg-blush-pale flex items-center justify-center">
            <img
              :key="currentPhoto.src"
              :src="currentPhoto.src"
              :alt="currentPhoto.caption || 'Dokumentasi Anaya Bunga Kirana'"
              class="max-h-[68vh] sm:max-h-[72vh] w-auto max-w-full object-contain rounded-xl"
            >
          </div>

          <figcaption class="pt-3 pb-1 px-2 flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 min-w-0">
              <i class="fas fa-heart text-[10px] text-maroon flex-shrink-0" aria-hidden="true"></i>
              <span class="font-serif italic text-sm sm:text-base font-semibold text-maroon truncate">
                {{ currentPhoto.caption || 'Anaya Bunga Kirana' }}
              </span>
            </div>

            <span
              v-if="photos.length > 1"
              class="px-2.5 py-0.5 rounded-full bg-blush-soft text-maroon text-[11px] font-semibold flex-shrink-0"
            >
              {{ activeIndex + 1 }} / {{ photos.length }}
            </span>
          </figcaption>

          <!-- Mobile Prev/Next Controls (never cover photo) -->
          <div v-if="photos.length > 1" class="flex sm:hidden items-center justify-center gap-4 pt-2 pb-1">
            <button
              type="button"
              aria-label="Foto sebelumnya"
              class="w-10 h-10 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center active:scale-95 transition-transform"
              @click="prev"
            >
              <i class="fas fa-chevron-left text-xs"></i>
            </button>
            <button
              type="button"
              aria-label="Foto berikutnya"
              class="w-10 h-10 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center active:scale-95 transition-transform"
              @click="next"
            >
              <i class="fas fa-chevron-right text-xs"></i>
            </button>
          </div>
        </figure>

        <!-- Next Button (Desktop / Tablet sides) -->
        <button
          v-if="photos.length > 1"
          type="button"
          aria-label="Foto berikutnya"
          class="hidden sm:flex absolute right-4 lg:right-6 z-20 w-11 h-11 rounded-full bg-cream/95 border border-border-rose text-maroon hover:bg-maroon hover:text-cream items-center justify-center shadow-soft-lg transition-all"
          @click="next"
        >
          <i class="fas fa-chevron-right text-sm"></i>
        </button>
      </div>
    </transition>
  </teleport>
</template>

<script>
export default {
  name: 'PhotoLightbox',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    photos: {
      type: Array,
      default: () => []
    },
    index: {
      type: Number,
      default: 0
    }
  },
  emits: ['update:visible', 'update:index'],
  computed: {
    activeIndex() {
      if (!this.photos.length) return 0
      return ((this.index % this.photos.length) + this.photos.length) % this.photos.length
    },
    currentPhoto() {
      return this.photos[this.activeIndex] || null
    }
  },
  watch: {
    visible(isOpen) {
      if (isOpen) {
        this._previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
      } else {
        this.restoreOverflow()
      }
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown)
    this.restoreOverflow()
  },
  methods: {
    restoreOverflow() {
      if (typeof this._previousOverflow === 'string') {
        document.body.style.overflow = this._previousOverflow
        this._previousOverflow = null
      }
    },
    close() {
      this.$emit('update:visible', false)
    },
    prev() {
      if (this.photos.length < 2) return
      const nextIdx = (this.activeIndex - 1 + this.photos.length) % this.photos.length
      this.$emit('update:index', nextIdx)
    },
    next() {
      if (this.photos.length < 2) return
      const nextIdx = (this.activeIndex + 1) % this.photos.length
      this.$emit('update:index', nextIdx)
    },
    handleKeydown(event) {
      if (!this.visible) return
      if (event.key === 'Escape') {
        event.stopPropagation()
        this.close()
      } else if (event.key === 'ArrowLeft') {
        this.prev()
      } else if (event.key === 'ArrowRight') {
        this.next()
      }
    }
  }
}
</script>

<style scoped>
.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.24s ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

.lightbox-fade-enter-active .lightbox-card,
.lightbox-fade-leave-active .lightbox-card {
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.lightbox-fade-enter-from .lightbox-card,
.lightbox-fade-leave-to .lightbox-card {
  transform: scale(0.92) translateY(12px);
}
</style>
