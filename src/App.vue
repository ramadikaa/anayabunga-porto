<template>
  <div class="min-h-screen flex flex-col relative overflow-x-clip bg-cream text-charcoal">
    <!-- Speed Insights Component -->
    <SpeedInsights />

    <!-- Reading Progress Bar -->
    <div
      class="fixed top-0 left-0 right-0 h-[3px] z-[120] pointer-events-none bg-blush-pale/60"
      aria-hidden="true"
    >
      <div
        class="h-full bg-gradient-to-r from-blush via-maroon to-maroon-dark transition-[width] duration-150 ease-out rounded-r-full"
        :style="{ width: scrollProgress + '%' }"
      ></div>
    </div>

    <!-- Cute Sparkle Cursor Trail (desktop only) -->
    <SparkleCursor />

    <!-- Ambient Soft Floating Blobs -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div class="absolute -top-24 -left-24 w-72 h-72 md:w-96 md:h-96 rounded-full bg-blush/45 blur-3xl animate-float-slow"></div>
      <div class="absolute top-1/3 -right-28 w-80 h-80 md:w-[26rem] md:h-[26rem] rounded-full bg-blush/35 blur-3xl animate-float-reverse"></div>
      <div class="absolute -bottom-24 left-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-blush-soft/70 blur-3xl animate-float-slow" style="animation-delay: 1.5s;"></div>
    </div>

    <!-- Delicate Drifting Petals / Hearts -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <span
        v-for="petal in petals"
        :key="petal.id"
        class="petal"
        :style="{
          left: petal.left,
          fontSize: petal.size,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
          color: petal.color
        }"
      >
        {{ petal.symbol }}
      </span>
    </div>

    <!-- Top Fixed Navbar -->
    <header class="fixed top-0 left-0 right-0 z-[100] w-full bg-cream/90 backdrop-blur-md border-b border-border-rose shadow-sm">
      <nav class="max-w-7xl mx-auto px-3.5 sm:px-5 md:px-10 h-14 sm:h-16 md:h-[74px] flex items-center justify-between">
        <!-- Brand Logo -->
        <button
          type="button"
          class="flex items-center gap-1.5 group focus:outline-none"
          @click="redirectToHome"
        >
          <span class="font-serif italic text-2xl md:text-[26px] font-bold text-maroon tracking-tight group-hover:text-maroon-dark transition-colors">
            Anaya<span class="text-blush group-hover:text-maroon transition-colors">.</span>
          </span>
          <i class="fas fa-heart text-[10px] text-maroon/70 animate-heartbeat -mt-2" aria-hidden="true"></i>
        </button>

        <!-- Desktop Navigation (Smooth Scroll-Spy) -->
        <div class="hidden md:flex justify-center items-center" id="desktop-menu">
          <ul class="flex flex-row items-center space-x-2 lg:space-x-3 text-sm font-medium">
            <li v-for="link in navLinks" :key="link.id">
              <a
                :href="`#${link.id}`"
                class="nav-link px-3.5 py-2 rounded-full"
                :class="{ 'is-active': activeSection === link.id }"
                @click.prevent="navigateToSection(link.id)"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-2.5">
          <a
            href="https://instagram.com/anayabungaa"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram Anaya Bunga Kirana"
            title="Instagram @anayabungaa"
            class="hidden sm:flex w-9 h-9 rounded-full border border-border-rose bg-surface items-center justify-center text-maroon hover:bg-blush-soft hover:border-maroon/40 hover:-translate-y-0.5 hover-wiggle transition-all shadow-sm"
          >
            <i class="fab fa-instagram text-base"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/anaya-bunga-b7615a2a3/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Anaya Bunga Kirana"
            title="LinkedIn"
            class="w-9 h-9 rounded-full border border-border-rose bg-surface flex items-center justify-center text-maroon hover:bg-blush-soft hover:border-maroon/40 hover:-translate-y-0.5 hover-wiggle transition-all shadow-sm"
          >
            <i class="fab fa-linkedin-in text-sm"></i>
          </a>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="md:hidden w-9 h-9 rounded-full border border-border-rose bg-surface flex items-center justify-center text-maroon hover:bg-blush-soft transition-colors shadow-sm"
            aria-label="Buka menu navigasi"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-sm"></i>
          </button>
        </div>
      </nav>

      <!-- Mobile Dropdown Menu -->
      <transition name="slide-down">
        <div
          v-show="mobileMenuOpen"
          class="md:hidden w-full bg-cream/95 backdrop-blur-md border-t border-border-rose px-5 py-3 shadow-soft"
        >
          <ul class="flex flex-col gap-1.5 text-sm font-medium">
            <li v-for="link in navLinks" :key="link.id">
              <a
                :href="`#${link.id}`"
                class="mobile-nav-link flex items-center justify-between w-full text-left px-4 py-2.5 rounded-2xl"
                :class="{ 'is-active': activeSection === link.id }"
                @click.prevent="navigateToSection(link.id)"
              >
                <span>{{ link.label }}</span>
                <i class="fas fa-chevron-right text-[10px] opacity-60"></i>
              </a>
            </li>
          </ul>
        </div>
      </transition>
    </header>

    <!-- Main Route View -->
    <main class="relative z-10 max-w-7xl w-full mx-auto flex-1 pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-12">
      <router-view v-slot="{ Component }">
        <transition name="page-bloom" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Cute Editorial Footer -->
    <footer class="relative z-10 border-t border-border-rose bg-blush-pale/85 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-muted">
        <div class="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span class="font-serif italic text-base font-bold text-maroon">Anaya.</span>
          <span class="hidden sm:inline text-border-rose">|</span>
          <span>
            &copy; {{ currentYear }} Anaya Bunga Kirana
            <span class="text-maroon mx-0.5 animate-heartbeat" aria-hidden="true">&hearts;</span>
            Bandung, Indonesia
          </span>
        </div>

        <div class="flex items-center gap-3">
          <a
            href="mailto:anayabunga.abk@gmail.com"
            aria-label="Email Anaya Bunga Kirana"
            title="Email"
            class="w-8 h-8 rounded-full bg-surface border border-border-rose flex items-center justify-center text-maroon hover:bg-maroon hover:text-cream hover:-translate-y-0.5 transition-all"
          >
            <i class="fas fa-envelope text-xs"></i>
          </a>
          <a
            href="https://instagram.com/anayabungaa"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram Anaya Bunga Kirana"
            title="Instagram"
            class="w-8 h-8 rounded-full bg-surface border border-border-rose flex items-center justify-center text-maroon hover:bg-maroon hover:text-cream hover:-translate-y-0.5 transition-all"
          >
            <i class="fab fa-instagram text-xs"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/anaya-bunga-b7615a2a3/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Anaya Bunga Kirana"
            title="LinkedIn"
            class="w-8 h-8 rounded-full bg-surface border border-border-rose flex items-center justify-center text-maroon hover:bg-maroon hover:text-cream hover:-translate-y-0.5 transition-all"
          >
            <i class="fab fa-linkedin-in text-xs"></i>
          </a>
        </div>
      </div>
    </footer>

    <!-- Back to Top Button -->
    <transition name="fade-btn">
      <button
        v-show="showBackToTop"
        type="button"
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        class="fixed bottom-4 right-3.5 sm:bottom-6 sm:right-5 z-[95] w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-maroon text-cream border-2 border-cream shadow-soft-lg hover:bg-maroon-dark hover:-translate-y-1 transition-all flex items-center justify-center"
        @click="scrollToTop"
      >
        <i class="fas fa-arrow-up text-xs"></i>
      </button>
    </transition>
  </div>
</template>

<script>
import { SpeedInsights } from "@vercel/speed-insights/vue"
import SparkleCursor from "./components/SparkleCursor.vue"

export default {
  components: {
    SpeedInsights,
    SparkleCursor
  },
  data() {
    return {
      mobileMenuOpen: false,
      showBackToTop: false,
      scrollProgress: 0,
      activeSection: 'home',
      currentYear: new Date().getFullYear(),
      navLinks: [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Projects' },
        { id: 'services', label: 'Services' },
        { id: 'contact', label: 'Contact' }
      ],
      petals: [
        { id: 1, left: '6%', size: '14px', duration: '15s', delay: '0s', symbol: '✿', color: '#F4C8CE' },
        { id: 2, left: '19%', size: '10px', duration: '19s', delay: '4s', symbol: '✦', color: '#A63A50' },
        { id: 3, left: '34%', size: '12px', duration: '17s', delay: '2s', symbol: '❀', color: '#E8AEB6' },
        { id: 4, left: '52%', size: '11px', duration: '21s', delay: '6s', symbol: '♥', color: '#F4C8CE' },
        { id: 5, left: '70%', size: '14px', duration: '16s', delay: '1s', symbol: '✿', color: '#E8AEB6' },
        { id: 6, left: '84%', size: '10px', duration: '18s', delay: '5s', symbol: '✦', color: '#A63A50' },
        { id: 7, left: '93%', size: '13px', duration: '20s', delay: '3s', symbol: '❀', color: '#F4C8CE' }
      ]
    }
  },
  watch: {
    $route(to) {
      this.mobileMenuOpen = false
      if (to.hash) {
        const targetId = to.hash.replace('#', '')
        this.activeSection = targetId
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    redirectToHome() {
      this.navigateToSection('home')
    },
    navigateToSection(id) {
      this.mobileMenuOpen = false
      this.activeSection = id
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        if (window.location.hash) {
          window.history.replaceState(null, '', '/')
        }
        return
      }
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.replaceState(null, '', `#${id}`)
      }
    },
    handleScroll() {
      const y = window.scrollY || 0
      this.showBackToTop = y > 300
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      this.scrollProgress = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0

      // Scroll-spy: highlight current visible section in navbar
      const probe = y + 160
      let current = 'home'
      for (const link of this.navLinks) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= probe) {
          current = link.id
        }
      }
      // If user scrolled all the way to the bottom, activate Contact
      if (docHeight > 0 && y >= docHeight - 40) {
        current = 'contact'
      }
      this.activeSection = current
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  color: #5C4B4E;
  transition: color 0.25s ease, background-color 0.25s ease, transform 0.2s ease;
}

.nav-link:hover {
  color: #A63A50;
  background-color: #FDF0F2;
  transform: translateY(-1px);
}

.nav-link.is-active {
  color: #A63A50;
  background-color: #F9E4E7;
  font-weight: 600;
}

.mobile-nav-link {
  color: #2D2D2D;
  transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.mobile-nav-link:hover {
  color: #A63A50;
  background-color: #FDF0F2;
}

.mobile-nav-link.is-active {
  color: #A63A50;
  background-color: #F9E4E7;
  font-weight: 600;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-btn-enter-active,
.fade-btn-leave-active {
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fade-btn-enter-from,
.fade-btn-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.85);
}
</style>
