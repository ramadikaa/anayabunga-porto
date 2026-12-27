<template>
  <a
    v-if="cvReady"
    :href="resumePath"
    download="CV_Anaya_Bunga_Kirana.pdf"
    class="btn-outline-rose py-2.5 px-5 text-sm md:py-3 md:px-6 w-fit"
    @click="trackDownload"
  >
    <i class="fas fa-download text-xs" aria-hidden="true"></i>
    <span>Download CV</span>
  </a>

  <button
    v-else
    type="button"
    disabled
    title="Tambahkan file CV di public/CV_Anaya_Bunga_Kirana.pdf lalu ubah cvReady menjadi true"
    class="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-sm md:py-3 md:px-6 font-medium rounded-full border border-dashed border-maroon/45 bg-blush-pale text-maroon/80 cursor-not-allowed w-fit"
  >
    <i class="fas fa-file-pdf text-xs" aria-hidden="true"></i>
    <span>CV Segera Tersedia</span>
  </button>
</template>

<script>
export default {
  name: 'ResumeButton',
  props: {
    resumePath: {
      type: String,
      default: '/CV_Anaya_Bunga_Kirana.pdf'
    },
    cvReady: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    trackDownload() {
      // Optional analytics hook
    }
  }
}
</script>
