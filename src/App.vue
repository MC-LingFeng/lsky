<template>
  <div id="app">
    <!-- Page Loader -->
    <PageLoader @loaded="onPageLoaded" v-if="showLoader" />
    
    <!-- Main App Content -->
    <div class="app-content" :class="{ 'app-content--loaded': !showLoader }">
      <!-- Navigation Header -->
      <Header value="showLoader" />
      
      <!-- Main Content -->
      <main class="main-content">
        <!-- Hero Section -->
        <HeroSection />
        
        <!-- Speakers Section -->
        <SpeakersSection />
        
        <!-- Features Section -->
        <FeaturesSection />
        
        <!-- FAQ Section -->
        <FAQSection />
      </main>
      
      <!-- Footer -->
      <Footer />
    </div>
  </div>
</template>

<script>
import Header from './components/Header.vue'
import HeroSection from './components/HeroSection.vue'
import SpeakersSection from './components/SpeakersSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import FAQSection from './components/FAQSection.vue'
import Footer from './components/Footer.vue'
import PageLoader from './components/PageLoader.vue'
import Logo from './components/Logo.vue'

export default {
  name: 'App',
  components: {
    Header,
    HeroSection,
    SpeakersSection,
    FeaturesSection,
    FAQSection,
    Footer,
    PageLoader,
    Logo
  },
  data() {
    return {
      showLoader: true
    }
  },
  methods: {
    onPageLoaded() {
      this.showLoader = false
    }
  }
}
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  background: var(--bg-primary);
}

.main-content {
  position: relative;
  z-index: 1;
}

/* Smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}

/* Ensure body has proper background */
body {
  background: var(--bg-primary);
  overflow-x: hidden;
}

.app-content {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.8s ease;
}

.app-content--loaded {
  opacity: 1;
  transform: translateY(0);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-secondary);
}

::-webkit-scrollbar-thumb {
  background: var(--primary-color);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary-dark);
}
</style>