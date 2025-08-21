<template>
  <section class="hero">
    <div class="hero__background">
      <div class="hero__gradient"></div>
      <div class="hero__pattern"></div>
    </div>
    
    <div class="container">
      <div class="hero__content">
        <!-- Event Info -->
        <div class="hero__info">
          <span class="hero__date">Friday 8th August, Manchester, UK</span>
        </div>

        <!-- Main Headline -->
        <div class="hero__headline">
          <AnimatedText 
            :text="`Webflow chat,\nfestival vibes,\ngood times.`"
            animation-type="fadeUp"
            class-name="hero__title"
            :delay="0.5"
            :stagger="0.08"
          />
        </div>

        <!-- Subtitle -->
        <div class="hero__subtitle">
          <AnimatedText 
            text="FlowFest is back."
            animation-type="slideIn"
            class-name="hero__subtitle-text"
            :delay="1.5"
            :stagger="0.1"
          />
        </div>

        <!-- Description -->
        <div class="hero__description">
          <p class="hero__description-text">
            It's like a conference, but it's outside, with steel drums, pints and way cooler vibes. 
            Listen to web design & dev talks whilst having a belting time.
          </p>
        </div>

        <!-- CTA Buttons -->
        <div class="hero__actions">
          <a href="#tickets" class="btn btn-primary btn-lg hero__cta">
            Buy Tickets
          </a>
          <a href="#about" class="btn btn-outline btn-lg hero__cta">
            Learn More
          </a>
        </div>

        <!-- Sponsors -->
        <div class="hero__sponsors">
          <p class="hero__sponsors-label">Sponsored by</p>
          <div class="hero__sponsors-grid">
            <div class="hero__sponsor">
              <div class="hero__sponsor-logo">Webflow</div>
            </div>
            <div class="hero__sponsor">
              <div class="hero__sponsor-logo">GSAP</div>
            </div>
            <div class="hero__sponsor">
              <div class="hero__sponsor-logo">Framer</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Elements -->
      <div class="hero__floating">
        <div class="hero__float hero__float--1"></div>
        <div class="hero__float hero__float--2"></div>
        <div class="hero__float hero__float--3"></div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="hero__scroll">
      <div class="hero__scroll-indicator">
        <span class="hero__scroll-text">SCROLL</span>
        <div class="hero__scroll-line"></div>
      </div>
    </div>
  </section>
</template>

<script>
import { gsap } from 'gsap'
import AnimatedText from './AnimatedText.vue'

export default {
  name: 'HeroSection',
  components: {
    AnimatedText
  },
  mounted() {
    this.initAnimations()
    this.initFloatingElements()
  },
  methods: {
    initAnimations() {
      const tl = gsap.timeline({ delay: 0.5 })

      // Animate info
      tl.fromTo('.hero__info',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      )

      // Animate title lines
      tl.fromTo('.hero__title-line',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' },
        '-=0.5'
      )

      // Animate subtitle
      tl.fromTo('.hero__subtitle',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.3'
      )

      // Animate description
      tl.fromTo('.hero__description',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.2'
      )

      // Animate buttons
      tl.fromTo('.hero__cta',
        { opacity: 0, y: 30, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
        '-=0.2'
      )

      // Animate sponsors
      tl.fromTo('.hero__sponsors',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.2'
      )

      // Animate scroll indicator
      tl.fromTo('.hero__scroll',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      )
    },

    initFloatingElements() {
      // Floating animation for decorative elements
      gsap.to('.hero__float--1', {
        y: -20,
        rotation: 5,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      })

      gsap.to('.hero__float--2', {
        y: -15,
        rotation: -3,
        duration: 4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1
      })

      gsap.to('.hero__float--3', {
        y: -25,
        rotation: 8,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 2
      })

      // Scroll line animation
      gsap.to('.hero__scroll-line', {
        scaleY: 1.5,
        duration: 1.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      })
    }
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-top: 70px;
}

.hero__background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -2;
}

.hero__gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 50%, #fce7f3 100%);
  opacity: 0.8;
}

.hero__pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
  background-size: 400px 400px;
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(1deg); }
}

.hero__content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
}

.hero__info {
  margin-bottom: var(--spacing-6);
}

.hero__date {
  display: inline-block;
  padding: var(--spacing-2) var(--spacing-4);
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary-color);
  font-weight: 600;
  font-size: var(--font-size-sm);
  border-radius: var(--radius-full);
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.hero__headline {
  margin-bottom: var(--spacing-6);
}

.hero__title {
  font-size: var(--font-size-5xl);
  font-weight: 800;
  line-height: 1.1;
  color: var(--text-primary);
}

.hero__title-line {
  display: block;
  margin-bottom: var(--spacing-2);
}

.hero__title-line--highlight {
  background: var(--bg-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  position: relative;
}

.hero__subtitle {
  margin-bottom: var(--spacing-8);
}

.hero__subtitle-text {
  font-size: var(--font-size-4xl);
  font-weight: 600;
  color: var(--text-primary);
}

.hero__description {
  margin-bottom: var(--spacing-10);
}

.hero__description-text {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto;
}

.hero__actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-16);
  align-items: center;
}

.hero__sponsors {
  margin-bottom: var(--spacing-12);
}

.hero__sponsors-label {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  margin-bottom: var(--spacing-4);
  font-weight: 500;
}

.hero__sponsors-grid {
  display: flex;
  justify-content: center;
  gap: var(--spacing-6);
  flex-wrap: wrap;
}

.hero__sponsor-logo {
  padding: var(--spacing-3) var(--spacing-6);
  background: rgba(255, 255, 255, 0.8);
  border-radius: var(--radius-lg);
  font-weight: 600;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  border: 1px solid var(--border-color);
  transition: var(--transition-base);
}

.hero__sponsor-logo:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.hero__floating {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: -1;
}

.hero__float {
  position: absolute;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.25);
}

.hero__float--1 {
  top: 15%;
  left: 8%;
  width: 120px;
  height: 120px;
  background: rgba(139, 92, 246, 0.12);
  border-color: rgba(139, 92, 246, 0.2);
}

.hero__float--2 {
  top: 50%;
  right: 10%;
  width: 200px;
  height: 200px;
  background: rgba(168, 85, 247, 0.08);
  border-color: rgba(168, 85, 247, 0.15);
}

.hero__float--3 {
  bottom: 20%;
  left: 15%;
  width: 80px;
  height: 80px;
  background: rgba(236, 72, 153, 0.1);
  border-color: rgba(236, 72, 153, 0.18);
}

.hero__scroll {
  position: absolute;
  bottom: var(--spacing-8);
  left: 50%;
  transform: translateX(-50%);
}

.hero__scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
  cursor: pointer;
}

.hero__scroll-text {
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--text-light);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hero__scroll-line {
  width: 1px;
  height: 30px;
  background: var(--text-light);
  transform-origin: top;
}

/* Responsive Design */
@media (min-width: 640px) {
  .hero__actions {
    flex-direction: row;
    justify-content: center;
  }
  
  .hero__sponsors-grid {
    gap: var(--spacing-8);
  }
}

@media (min-width: 768px) {
  .hero__title {
    font-size: var(--font-size-5xl);
  }
  
  .hero__subtitle-text {
    font-size: var(--font-size-4xl);
  }
  
  .hero__float--1 {
    width: 120px;
    height: 120px;
  }
  
  .hero__float--2 {
    width: 160px;
    height: 160px;
  }
  
  .hero__float--3 {
    width: 80px;
    height: 80px;
  }
}

@media (min-width: 1024px) {
  .hero__title {
    font-size: var(--font-size-6xl);
  }
  
  .hero__content {
    max-width: 900px;
  }
  
  .hero__float--1 {
    top: 15%;
    left: 5%;
  }
  
  .hero__float--2 {
    top: 50%;
    right: 8%;
  }
  
  .hero__float--3 {
    bottom: 25%;
    left: 12%;
  }
}
</style>
