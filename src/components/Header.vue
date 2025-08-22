<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="container">
      <nav class="nav">
        <!-- Logo -->
        <div class="nav__brand">
          <a href="#" class="nav__logo">
           
            <span class="nav__logo-text">
              LvShun
            </span>
            <span class="nav__logo-year">2025</span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <ul class="nav__menu">
          <li class="nav__item">
            <a href="#about" class="nav__link">About</a>
          </li>
          <li class="nav__item">
            <a href="#speakers" class="nav__link">Speakers</a>
          </li>
          <li class="nav__item">
            <a href="#activities" class="nav__link">Activities</a>
          </li>
          <li class="nav__item">
            <a href="#faq" class="nav__link">FAQ</a>
          </li>
        </ul>

        <!-- CTA Button -->
        <div class="nav__cta">
          <a href="https://github.com/MC-LingFeng/lsky" target="_blank" class="btn btn-primary">Give Star</a>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          class="nav__toggle"
          :class="{ 'nav__toggle--active': isMobileMenuOpen }"
          @click="toggleMobileMenu"
          aria-label="Toggle mobile menu"
        >
          <span class="nav__toggle-line"></span>
          <span class="nav__toggle-line"></span>
          <span class="nav__toggle-line"></span>
        </button>
      </nav>

      <!-- Mobile Menu -->
      <div 
        class="nav__mobile"
        :class="{ 'nav__mobile--open': isMobileMenuOpen }"
      >
        <ul class="nav__mobile-menu">
          <li class="nav__mobile-item">
            <a href="#about" class="nav__mobile-link" @click="closeMobileMenu">About</a>
          </li>
          <li class="nav__mobile-item">
            <a href="#speakers" class="nav__mobile-link" @click="closeMobileMenu">Speakers</a>
          </li>
          <li class="nav__mobile-item">
            <a href="#activities" class="nav__mobile-link" @click="closeMobileMenu">Activities</a>
          </li>
          <li class="nav__mobile-item">
            <a href="#faq" class="nav__mobile-link" @click="closeMobileMenu">FAQ</a>
          </li>
          <li class="nav__mobile-item">
            <a href="#tickets" class="btn btn-primary btn-lg" @click="closeMobileMenu">Give Star</a>
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<script>
import { gsap } from 'gsap'
import Logo from './Logo.vue'

export default {
  name: 'Header',
 
  data(props) {
    
    return {
      isScrolled: false,
      isMobileMenuOpen: false,
    }
  },
  mounted() {
    this.initScrollListener()
    this.animateHeader()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    initScrollListener() {
      window.addEventListener('scroll', this.handleScroll)
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
      
      if (this.isMobileMenuOpen) {
        this.animateMobileMenuOpen()
      } else {
        this.animateMobileMenuClose()
      }
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
      this.animateMobileMenuClose()
    },
    gotoStar(){
      window.open('https://github.com/MC-LingFeng/lsky', '_blank')
    },
    animateHeader() {
      gsap.fromTo('.nav__brand', 
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }
      )
      
      gsap.fromTo('.nav__menu .nav__item', 
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.3, ease: 'power2.out' }
      )
      
      gsap.fromTo('.nav__cta', 
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' }
      )
    },
    animateMobileMenuOpen() {
      const tl = gsap.timeline()
      
      tl.to('.nav__mobile', {
        opacity: 1,
        visibility: 'visible',
        duration: 0.3
      })
      .fromTo('.nav__mobile-item', 
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
        0.1
      )
    },
    animateMobileMenuClose() {
      gsap.to('.nav__mobile', {
        opacity: 0,
        visibility: 'hidden',
        duration: 0.3
      })
    }
  }
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.1);
  transition: var(--transition-base);
}

.header--scrolled {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(139, 92, 246, 0.1);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* padding: var(--spacing-4) 0; */
  min-height: 70px;
}

/* Logo */
.nav__brand {
  z-index: 1001;
}

.nav__logo {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-2);
  font-weight: 800;
  font-size: var(--font-size-xl);
  color: var(--text-primary);
  text-decoration: none;
}

.nav__logo-text {
  background: var(--bg-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav__logo-year {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--primary-color);
}

/* Desktop Menu */
.nav__menu {
  display: none;
  align-items: center;
  gap: var(--spacing-8);
}

.nav__link {
  font-weight: 500;
  color: var(--text-primary);
  position: relative;
  transition: var(--transition-base);
}

.nav__link:hover {
  color: var(--primary-color);
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width var(--transition-base);
}

.nav__link:hover::after {
  width: 100%;
}

/* CTA Button */
.nav__cta {
  display: none;
}

/* Mobile Toggle */
.nav__toggle {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 1001;
}

.nav__toggle-line {
  width: 100%;
  height: 2px;
  background: var(--text-primary);
  transition: var(--transition-base);
  transform-origin: center;
}

.nav__toggle--active .nav__toggle-line:nth-child(1) {
  transform: rotate(45deg) translate(6px, 6px);
}

.nav__toggle--active .nav__toggle-line:nth-child(2) {
  opacity: 0;
}

.nav__toggle--active .nav__toggle-line:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

/* Mobile Menu */
.nav__mobile {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-primary);
  border-top: 1px solid var(--border-color);
  opacity: 0;
  visibility: hidden;
  transition: var(--transition-base);
}

.nav__mobile--open {
  opacity: 1;
  visibility: visible;
}

.nav__mobile-menu {
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.nav__mobile-link {
  display: block;
  padding: var(--spacing-3) 0;
  font-weight: 500;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-light);
  transition: var(--transition-base);
}

.nav__mobile-link:hover {
  color: var(--primary-color);
}

.nav__mobile-item:last-child .nav__mobile-link {
  border-bottom: none;
}

/* Responsive Design */
@media (min-width: 768px) {
  .nav__menu {
    display: flex;
  }
  
  .nav__cta {
    display: block;
  }
  
  .nav__toggle {
    display: none;
  }
  
  .nav__mobile {
    display: none;
  }
}

@media (min-width: 1024px) {
  .nav {
    padding: var(--spacing-5) 0;
  }
  
  .nav__menu {
    gap: var(--spacing-10);
  }
}
</style>
