<template>
  <div class="onepage-flow">
    <!-- Home / Hero + Brands + Beyond The Portfolio -->
    <section id="home" class="scroll-mt-20 md:scroll-mt-24">
      <HomeView />
    </section>

    <!-- Editorial Ornamental Divider -->
    <div class="section-divider max-w-4xl mx-auto px-4 py-2 sm:py-4 md:py-6 flex items-center gap-3 sm:gap-4" aria-hidden="true">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-blush to-maroon/25"></span>
      <span class="w-8 h-8 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center text-xs shadow-sm">
        ✿
      </span>
      <span class="h-px flex-1 bg-gradient-to-l from-transparent via-blush to-maroon/25"></span>
    </div>

    <!-- About Me + Personal Profile + Education + Experience + Skills -->
    <section id="about" class="scroll-mt-20 md:scroll-mt-24">
      <AboutView />
    </section>

    <!-- Editorial Ornamental Divider -->
    <div class="section-divider max-w-4xl mx-auto px-4 py-2 sm:py-4 md:py-6 flex items-center gap-3 sm:gap-4" aria-hidden="true">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-blush to-maroon/25"></span>
      <span class="w-8 h-8 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center text-xs shadow-sm">
        ✦
      </span>
      <span class="h-px flex-1 bg-gradient-to-l from-transparent via-blush to-maroon/25"></span>
    </div>

    <!-- Selected Projects Showcase + Modal + Lightbox -->
    <section id="projects" class="scroll-mt-20 md:scroll-mt-24">
      <PortfolioView />
    </section>

    <!-- Editorial Ornamental Divider -->
    <div class="section-divider max-w-4xl mx-auto px-4 py-2 sm:py-4 md:py-6 flex items-center gap-3 sm:gap-4" aria-hidden="true">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-blush to-maroon/25"></span>
      <span class="w-8 h-8 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center text-xs shadow-sm">
        ♥
      </span>
      <span class="h-px flex-1 bg-gradient-to-l from-transparent via-blush to-maroon/25"></span>
    </div>

    <!-- My Services + Creative Capabilities + Additional Skills + My Goals -->
    <section id="services" class="scroll-mt-20 md:scroll-mt-24">
      <ServicesView />
    </section>

    <!-- Editorial Ornamental Divider -->
    <div class="section-divider max-w-4xl mx-auto px-4 py-2 sm:py-4 md:py-6 flex items-center gap-3 sm:gap-4" aria-hidden="true">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-blush to-maroon/25"></span>
      <span class="w-8 h-8 rounded-full bg-blush-soft border border-maroon/20 text-maroon flex items-center justify-center text-xs shadow-sm">
        ❀
      </span>
      <span class="h-px flex-1 bg-gradient-to-l from-transparent via-blush to-maroon/25"></span>
    </div>

    <!-- Let's Connect / Contact -->
    <section id="contact" class="scroll-mt-20 md:scroll-mt-24">
      <ContactView />
    </section>
  </div>
</template>

<script>
import HomeView from './HomeView.vue'
import AboutView from './AboutView.vue'
import PortfolioView from './PortfolioView.vue'
import ServicesView from './ServicesView.vue'
import ContactView from './ContactView.vue'

export default {
  name: 'OnePageView',
  components: {
    HomeView,
    AboutView,
    PortfolioView,
    ServicesView,
    ContactView
  }
}
</script>
