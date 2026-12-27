<template>
  <section class="px-3 sm:px-5 md:px-10 py-6 sm:py-10 md:py-16 flex flex-col justify-center items-center">
    <div class="relative w-full max-w-2xl">
      <!-- Floating Cute Sparkles Around Card -->
      <span class="hidden sm:block absolute -top-5 -left-4 text-maroon/45 text-2xl animate-twinkle" aria-hidden="true">✦</span>
      <span class="hidden sm:block absolute -bottom-5 -right-4 text-maroon/40 text-2xl animate-float-slow" aria-hidden="true">✿</span>

      <div class="editorial-card rounded-3xl sm:rounded-[2rem] px-4 py-7 sm:px-12 sm:py-14 text-center bg-dots-blush relative overflow-hidden pop-in">
        <!-- Decorative Photo Crest -->
        <div class="w-20 h-20 sm:w-28 sm:h-28 mx-auto mb-3.5 sm:mb-5 rounded-full bg-blush p-1 border-2 border-maroon/25 shadow-soft-lg animate-float-slow overflow-hidden">
          <img
            src="/img/contact-avatar.jpg"
            alt="Anaya Bunga Kirana"
            loading="eager"
            decoding="async"
            class="w-full h-full object-cover object-top rounded-full"
          >
        </div>

        <span class="pill-badge mb-2 sm:mb-3">
          <i class="fas fa-heart text-[10px] animate-heartbeat"></i>
          <span>Open for Collaborations</span>
        </span>

        <h2 class="font-serif text-2xl sm:text-5xl font-bold text-maroon mb-2.5 sm:mb-4">
          Let's Connect
        </h2>

        <p class="text-xs sm:text-base text-charcoal-muted mb-5 sm:mb-8 max-w-md mx-auto leading-relaxed">
          Terima kasih telah meluangkan waktu untuk menjelajahi portofolio saya. Saya selalu terbuka untuk peluang baru, kolaborasi bermakna, dan proyek kreatif di mana saya dapat belajar, berkontribusi, dan berkembang.
        </p>

        <!-- Primary Email Card -->
        <div class="mb-7 rounded-2xl bg-blush-pale border border-border-rose px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="mailto:anayabunga.abk@gmail.com"
            class="inline-flex items-center gap-2.5 text-sm font-semibold text-charcoal hover:text-maroon transition-colors break-all"
          >
            <i class="fas fa-envelope text-maroon"></i>
            <span>anayabunga.abk@gmail.com</span>
          </a>

          <button
            type="button"
            class="btn-maroon px-4 py-2 text-xs flex-shrink-0"
            @click="copyEmail"
          >
            <i :class="copied ? 'fas fa-check' : 'far fa-copy'"></i>
            <span>{{ copied ? 'Tersalin!' : 'Copy Email' }}</span>
          </button>
        </div>

        <!-- Social Pills -->
        <div class="flex flex-wrap justify-center gap-3">
          <a
            href="https://instagram.com/anayabungaa"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram @anayabungaa"
            class="btn-outline-rose px-5 py-2.5 text-sm hover-wiggle"
          >
            <i class="fab fa-instagram text-base"></i>
            <span>@anayabungaa</span>
          </a>

          <a
            href="https://wa.me/62895703173890"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Anaya Bunga Kirana"
            class="btn-outline-rose px-5 py-2.5 text-sm hover-wiggle"
          >
            <i class="fab fa-whatsapp text-base"></i>
            <span>WhatsApp</span>
          </a>

          <a
            href="https://www.linkedin.com/in/anaya-bunga-b7615a2a3/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Anaya Bunga Kirana"
            class="btn-outline-rose px-5 py-2.5 text-sm hover-wiggle"
          >
            <i class="fab fa-linkedin text-base"></i>
            <span>LinkedIn</span>
          </a>
        </div>

        <!-- Cute Five-Star Signature (matching Portfolio p.11) -->
        <div class="mt-9 pt-6 border-t border-border-rose/80 flex flex-col items-center gap-2">
          <div class="flex items-center gap-1.5 text-maroon text-xs" aria-hidden="true">
            <i v-for="n in 5" :key="n" class="fas fa-star animate-twinkle" :style="{ animationDelay: `${n * 0.25}s` }"></i>
          </div>
          <p class="font-serif italic text-sm text-maroon">
            Let's create something meaningful together.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return {
      copied: false
    }
  },
  methods: {
    async copyEmail() {
      const email = 'anayabunga.abk@gmail.com'
      try {
        await navigator.clipboard.writeText(email)
      } catch {
        const input = document.createElement('input')
        input.value = email
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      this.copied = true
      setTimeout(() => {
        this.copied = false
      }, 2200)
    }
  }
}
</script>
