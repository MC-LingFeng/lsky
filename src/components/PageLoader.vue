<template>
  <div>

  <div class="page-loader" :class="{ 'page-loader--hidden': isHidden }">
    
    <div class="page-loader__content">
      <!-- Logo Animation -->
      
          <Logo />
      <div class="page-loader__logo">
        <div class="page-loader__logo-text">
          
          <span class="page-loader__logo-char" v-for="(char, index) in logoText" :key="index">
            {{ char }}
          </span>
        </div>
        <div class="page-loader__logo-year">2025</div>
      </div>

      <!-- Progress Bar -->
      <div class="page-loader__progress">
        <div class="page-loader__progress-bar" ref="progressBar"></div>
        <div class="page-loader__progress-text" ref="progressText">0%</div>
      </div>

      <!-- Loading Text -->
      <div class="page-loader__text" ref="loadingText">
        Loading Lv Shun's Online Resume...
      </div>
    </div>

    <!-- Background Animation -->
    <div class="page-loader__bg">
      <div class="page-loader__particle" v-for="n in 20" :key="n"></div>
    </div>
  </div>
  </div>
</template>

<script>
import { gsap } from 'gsap'
import Logo from './Logo.vue'
export default {
  name: 'PageLoader',
  components: {
    Logo
  },
  data() {
    return {
      logoText: "Resume".split(''),
      isHidden: false,
      progress: 0
    }
  },
  mounted() {
    document.body.style.overflow = 'hidden'
    this.initAnimation()

  },
  methods: {
    initAnimation() {
      const tl = gsap.timeline()

      // Set initial states
      gsap.set('.page-loader__logo-char', { 
        opacity: 0, 
        y: 50, 
        rotation: 15 
      })
      gsap.set('.page-loader__logo-year', { 
        opacity: 0, 
        scale: 0 
      })
      gsap.set('.page-loader__progress', { 
        opacity: 0, 
        y: 30 
      })
      gsap.set('.page-loader__text', { 
        opacity: 0, 
        y: 20 
      })
      gsap.set('.page-loader__particle', { 
        opacity: 0, 
        scale: 0 
      })

      // Logo animation
      tl.to('.page-loader__logo-char', {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      })
      .to('.page-loader__logo-year', {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      }, '-=0.3')

      // Progress bar and text
      .to('.page-loader__progress', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.2')
      .to('.page-loader__text', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.3')

      // Particles
      .to('.page-loader__particle', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power2.out'
      }, '-=0.5')

      // Start progress animation
      tl.call(() => {
        this.animateProgress()
      })

      // Continuous particle animation
      this.animateParticles()
    },

    animateProgress() {
      const progressBar = this.$refs.progressBar
      const progressText = this.$refs.progressText
      
      gsap.to(this, {
        progress: 100,
        duration: 3,
        ease: 'power2.out',
        onUpdate: () => {
          const currentProgress = Math.round(this.progress)
          progressText.textContent = `${currentProgress}%`
          
          gsap.set(progressBar, {
            width: `${currentProgress}%`
          })
        },
        onComplete: () => {
          this.hideLoader()
        }
      })
    },

    animateParticles() {
      const particles = document.querySelectorAll('.page-loader__particle')
      
      particles.forEach((particle, i) => {
        // Random position
        gsap.set(particle, {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight
        })

        // Floating animation
        gsap.to(particle, {
          x: `+=${Math.random() * 200 - 100}`,
          y: `+=${Math.random() * 200 - 100}`,
          duration: 4 + Math.random() * 4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.1
        })

        // Pulsing effect
        gsap.to(particle, {
          scale: 1.5,
          opacity: 0.3,
          duration: 2 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.2
        })
      })
    },

    hideLoader() {
      const tl = gsap.timeline()

      // Hide elements in reverse order
      tl
      .to('.page-loader__text', {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in'
      }).to('#playPause', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut'
      })
      .to('.page-loader__progress', {
        opacity: 0,
        y: -30,
        duration: 0.3,
        ease: 'power2.in'
      }, '-=0.2')
      .to('.page-loader__logo-year', {
        opacity: 0,
        scale: 0,
        duration: 0.3,
        ease: 'back.in(1.7)'
      }, '-=0.2')
      .to('.page-loader__logo-char', {
        opacity: 0,
        y: -50,
        rotation: -15,
        duration: 0.4,
        stagger: -0.05,
        ease: 'back.in(1.7)'
      }, '-=0.2')
      .to('.page-loader__particle', {
        opacity: 0,
        scale: 0,
        duration: 0.5,
        stagger: 0.02,
        ease: 'power2.in'
      }, '-=0.4')
      .to('.page-loader', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          this.isHidden = true
          document.body.style.overflow = 'auto'
          this.$emit('loaded')
        }
      })
    }
  }
}
</script>

<style scoped>
#playPause {
  width: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-loader {

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 50%, #fce7f3 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  transition: opacity 0.5s ease;
}

.page-loader--hidden {
  display: none;
}

.page-loader__content {
  text-align: center;
  position: relative;
  z-index: 10;
}

.page-loader__logo {
  margin-bottom: var(--spacing-8);
}

.page-loader__logo-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-1);
  margin-bottom: var(--spacing-2);
}

.page-loader__logo-char {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  background: var(--bg-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.page-loader__logo-year {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--primary-color);
}

.page-loader__progress {
  width: 300px;
  margin: 0 auto var(--spacing-6);
}

.page-loader__progress-bar {
  width: 0%;
  height: 4px;
  background: var(--bg-gradient);
  border-radius: var(--radius-full);
  margin-bottom: var(--spacing-3);
  position: relative;
  overflow: hidden;
}

.page-loader__progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.page-loader__progress-text {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--primary-color);
}

.page-loader__text {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  font-weight: 500;
}

.page-loader__bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.page-loader__particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--primary-color);
  border-radius: 50%;
  opacity: 0.6;
}

.page-loader__particle:nth-child(2n) {
  background: var(--primary-light);
}

.page-loader__particle:nth-child(3n) {
  background: rgba(236, 72, 153, 0.8);
}

.page-loader__particle:nth-child(4n) {
  width: 6px;
  height: 6px;
}

.page-loader__particle:nth-child(5n) {
  width: 10px;
  height: 10px;
}

/* Responsive */
@media (max-width: 640px) {
  .page-loader__progress {
    width: 250px;
  }
  
  .page-loader__logo-char {
    font-size: var(--font-size-3xl);
  }
}
</style>
