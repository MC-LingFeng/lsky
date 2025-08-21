<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <!-- Brand Section -->
        <div class="footer__brand">
          <div class="footer__logo">
            <span class="footer__logo-text">FlowFest</span>
            <span class="footer__logo-year">2025</span>
          </div>
          <p class="footer__tagline">
            The community-led web design & development festival
          </p>
          <div class="footer__social">
            <a href="#" class="footer__social-link" aria-label="Twitter">
              <span class="footer__social-icon">🐦</span>
            </a>
            <a href="#" class="footer__social-link" aria-label="Instagram">
              <span class="footer__social-icon">📷</span>
            </a>
            <a href="#" class="footer__social-link" aria-label="LinkedIn">
              <span class="footer__social-icon">💼</span>
            </a>
            <a href="#" class="footer__social-link" aria-label="YouTube">
              <span class="footer__social-icon">📺</span>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer__section">
          <h4 class="footer__section-title">Quick Links</h4>
          <ul class="footer__links">
            <li><a href="#about" class="footer__link">About FlowFest</a></li>
            <li><a href="#speakers" class="footer__link">Speakers</a></li>
            <li><a href="#activities" class="footer__link">Activities</a></li>
            <li><a href="#faq" class="footer__link">FAQ</a></li>
          </ul>
        </div>

        <!-- Event Info -->
        <div class="footer__section">
          <h4 class="footer__section-title">Event Details</h4>
          <div class="footer__info">
            <div class="footer__info-item">
              <span class="footer__info-icon">📅</span>
              <span class="footer__info-text">Friday 8th August 2025</span>
            </div>
            <div class="footer__info-item">
              <span class="footer__info-icon">📍</span>
              <span class="footer__info-text">Media City Gardens, Manchester</span>
            </div>
            <div class="footer__info-item">
              <span class="footer__info-icon">✉️</span>
              <a href="mailto:isabel@designsie.co.uk" class="footer__info-link">isabel@designsie.co.uk</a>
            </div>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="footer__section">
          <h4 class="footer__section-title">Stay Updated</h4>
          <p class="footer__newsletter-text">
            Get the latest news and updates about FlowFest 2025
          </p>
          <form class="footer__newsletter" @submit.prevent="handleNewsletterSubmit">
            <div class="footer__newsletter-input">
              <input 
                type="email" 
                placeholder="Enter your email"
                v-model="email"
                class="footer__email-input"
                required
              >
              <button type="submit" class="footer__newsletter-btn">
                <span class="footer__newsletter-btn-text">Subscribe</span>
                <span class="footer__newsletter-btn-icon">→</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Sponsors -->
      <div class="footer__sponsors">
        <p class="footer__sponsors-title">Proudly Sponsored By</p>
        <div class="footer__sponsors-grid">
          <div class="footer__sponsor">
            <div class="footer__sponsor-logo">Webflow</div>
          </div>
          <div class="footer__sponsor">
            <div class="footer__sponsor-logo">GSAP</div>
          </div>
          <div class="footer__sponsor">
            <div class="footer__sponsor-logo">Framer</div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer__bottom">
        <div class="footer__bottom-content">
          <p class="footer__copyright">
            © 2025 FlowFest. Made with ❤️ by the community, for the community.
          </p>
          <div class="footer__bottom-links">
            <a href="#" class="footer__bottom-link">Privacy Policy</a>
            <a href="#" class="footer__bottom-link">Terms of Service</a>
            <a href="#" class="footer__bottom-link">Code of Conduct</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="footer__decoration">
      <div class="footer__decoration-circle footer__decoration-circle--1"></div>
      <div class="footer__decoration-circle footer__decoration-circle--2"></div>
      <div class="footer__decoration-circle footer__decoration-circle--3"></div>
    </div>
  </footer>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default {
  name: 'Footer',
  data() {
    return {
      email: ''
    }
  },
  mounted() {
    this.initScrollAnimations()
    this.initFloatingDecorations()
  },
  methods: {
    handleNewsletterSubmit() {
      if (this.email) {
        // Handle newsletter subscription
        console.log('Newsletter subscription:', this.email)
        
        // Show success animation
        gsap.to('.footer__newsletter-btn', {
          scale: 0.95,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out'
        })
        
        // Reset form
        this.email = ''
        
        // You could add actual newsletter subscription logic here
        alert('Thank you for subscribing! We\'ll keep you updated about FlowFest 2025.')
      }
    },

    initScrollAnimations() {
      // Footer content animation
      gsap.fromTo('.footer__content > *', 
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer__content',
            start: 'top 85%'
          }
        }
      )

      // Sponsors animation
      gsap.fromTo('.footer__sponsor', 
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.footer__sponsors',
            start: 'top 90%'
          }
        }
      )

      // Bottom bar animation
      gsap.fromTo('.footer__bottom', 
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer__bottom',
            start: 'top 95%'
          }
        }
      )
    },

    initFloatingDecorations() {
      // Floating animation for decorative circles
      gsap.to('.footer__decoration-circle--1', {
        y: -15,
        rotation: 3,
        duration: 4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      })

      gsap.to('.footer__decoration-circle--2', {
        y: -20,
        rotation: -5,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1
      })

      gsap.to('.footer__decoration-circle--3', {
        y: -10,
        rotation: 8,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 2
      })
    }
  }
}
</script>

<style scoped>
.footer {
  background: var(--text-primary);
  color: var(--text-white);
  position: relative;
  overflow: hidden;
  padding-top: var(--spacing-20);
  padding-bottom: var(--spacing-8);
}

.footer__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-10);
  margin-bottom: var(--spacing-16);
}

/* Brand Section */
.footer__brand {
  text-align: center;
}

.footer__logo {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}

.footer__logo-text {
  font-size: var(--font-size-2xl);
  font-weight: 800;
  background: var(--bg-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer__logo-year {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--primary-light);
}

.footer__tagline {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: var(--spacing-6);
  font-size: var(--font-size-lg);
}

.footer__social {
  display: flex;
  justify-content: center;
  gap: var(--spacing-4);
}

.footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  transition: var(--transition-base);
  text-decoration: none;
}

.footer__social-link:hover {
  background: var(--primary-color);
  transform: translateY(-2px);
}

.footer__social-icon {
  font-size: var(--font-size-lg);
}

/* Section Styles */
.footer__section {
  text-align: center;
}

.footer__section-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: var(--spacing-4);
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.footer__link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: var(--transition-base);
  font-size: var(--font-size-base);
}

.footer__link:hover {
  color: var(--primary-light);
  text-decoration: underline;
}

/* Event Info */
.footer__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.footer__info-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
}

.footer__info-icon {
  font-size: var(--font-size-lg);
}

.footer__info-text,
.footer__info-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--font-size-base);
}

.footer__info-link {
  text-decoration: none;
  transition: var(--transition-base);
}

.footer__info-link:hover {
  color: var(--primary-light);
  text-decoration: underline;
}

/* Newsletter */
.footer__newsletter-text {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: var(--spacing-4);
  font-size: var(--font-size-base);
}

.footer__newsletter-input {
  display: flex;
  max-width: 300px;
  margin: 0 auto;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.footer__email-input {
  flex: 1;
  padding: var(--spacing-3) var(--spacing-4);
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: var(--text-white);
  font-size: var(--font-size-base);
}

.footer__email-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.footer__email-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.15);
}

.footer__newsletter-btn {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--primary-color);
  border: none;
  color: var(--text-white);
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-base);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.footer__newsletter-btn:hover {
  background: var(--primary-dark);
}

.footer__newsletter-btn-icon {
  transition: var(--transition-fast);
}

.footer__newsletter-btn:hover .footer__newsletter-btn-icon {
  transform: translateX(2px);
}

/* Sponsors */
.footer__sponsors {
  text-align: center;
  padding: var(--spacing-8) 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: var(--spacing-8);
}

.footer__sponsors-title {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: var(--spacing-6);
  font-size: var(--font-size-base);
}

.footer__sponsors-grid {
  display: flex;
  justify-content: center;
  gap: var(--spacing-8);
  flex-wrap: wrap;
}

.footer__sponsor-logo {
  padding: var(--spacing-3) var(--spacing-6);
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  font-size: var(--font-size-base);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: var(--transition-base);
}

.footer__sponsor-logo:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

/* Bottom Bar */
.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: var(--spacing-6);
}

.footer__bottom-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  text-align: center;
}

.footer__copyright {
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--font-size-sm);
}

.footer__bottom-links {
  display: flex;
  justify-content: center;
  gap: var(--spacing-6);
  flex-wrap: wrap;
}

.footer__bottom-link {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: var(--font-size-sm);
  transition: var(--transition-base);
}

.footer__bottom-link:hover {
  color: var(--primary-light);
  text-decoration: underline;
}

/* Decorative Elements */
.footer__decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.footer__decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.footer__decoration-circle--1 {
  top: 10%;
  left: 5%;
  width: 120px;
  height: 120px;
}

.footer__decoration-circle--2 {
  top: 40%;
  right: 8%;
  width: 80px;
  height: 80px;
  background: rgba(139, 92, 246, 0.1);
  border-color: rgba(139, 92, 246, 0.2);
}

.footer__decoration-circle--3 {
  bottom: 20%;
  left: 10%;
  width: 60px;
  height: 60px;
  background: rgba(236, 72, 153, 0.1);
  border-color: rgba(236, 72, 153, 0.2);
}

/* Responsive Design */
@media (min-width: 640px) {
  .footer__brand {
    text-align: left;
  }
  
  .footer__section {
    text-align: left;
  }
  
  .footer__social {
    justify-content: flex-start;
  }
  
  .footer__info-item {
    justify-content: flex-start;
  }
}

@media (min-width: 768px) {
  .footer__content {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .footer__newsletter-input {
    max-width: none;
  }
}

@media (min-width: 1024px) {
  .footer__content {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
  }
  
  .footer__bottom-content {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
