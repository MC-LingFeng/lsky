<template>
  <section id="activities" class="features py-20">
    <div class="container">
      <!-- Section Header -->
      <div class="features__header text-center mb-16">
        <h2 class="heading-2 mb-8">What to Expect</h2>
      </div>

      <!-- Features Grid -->
      <div class="features__grid">
        <div 
          class="feature-card"
          v-for="(feature, index) in features"
          :key="feature.id"
          :ref="`feature-${index}`"
        >
          <div class="feature-card__icon">
            <div class="feature-card__icon-wrapper">
              <i :class="feature.icon" class="feature-card__icon-svg"></i>
            </div>
          </div>
          
          <div class="feature-card__content">
            <h3 class="feature-card__title">{{ feature.title }}</h3>
            <p class="feature-card__description">{{ feature.description }}</p>
          </div>

          <div class="feature-card__decoration"></div>
        </div>
      </div>

      <!-- Community Section -->
      <div class="features__community">
        <div class="community-card">
          <div class="community-card__content">
            <h3 class="community-card__title">
              An Event Ran by The Community, For The Community
            </h3>
            <p class="community-card__description">
              This is a <strong>non-profit</strong> event run by <strong>volunteer</strong> community members. 
              At FlowFest our motivation is to lead with kindness, inclusivity, support and <strong>FUN</strong>, obvs.
            </p>
            <div class="community-card__cta">
              <a href="#tickets" class="btn btn-primary btn-lg">Buy Tickets</a>
            </div>
          </div>

          <!-- Team Members -->
          <div class="community-card__team">
            <h4 class="community-card__team-title">Organized by</h4>
            <div class="community-card__team-grid">
              <div 
                class="team-member"
                v-for="member in teamMembers"
                :key="member.id"
              >
                <div class="team-member__avatar">
                  {{ member.name.split(' ').map(n => n[0]).join('') }}
                </div>
                <span class="team-member__name">{{ member.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FlowfestLove Section -->
      <div class="features__testimonials">
        <div class="testimonials-header">
          <h3 class="heading-3 text-center mb-12">FlowfestLove</h3>
        </div>
        
        <div class="testimonials-grid">
          <div 
            class="testimonial-card"
            v-for="testimonial in testimonials"
            :key="testimonial.id"
          >
            <div class="testimonial-card__content">
              <p class="testimonial-card__quote">"{{ testimonial.quote }}"</p>
              <div class="testimonial-card__author">
                <div class="testimonial-card__avatar">
                  {{ testimonial.author.split(' ').map(n => n[0]).join('') }}
                </div>
                <div class="testimonial-card__info">
                  <span class="testimonial-card__name">{{ testimonial.author }}</span>
                  <span class="testimonial-card__role">{{ testimonial.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default {
  name: 'FeaturesSection',
  data() {
    return {
      features: [
        {
          id: 1,
          title: 'Expert Talks',
          description: 'Learn from industry leaders and get insights into the latest web development trends and techniques.',
          icon: 'feature-icon-talks'
        },
        {
          id: 2,
          title: 'Fun + Games',
          description: 'Interactive activities, networking games, and entertainment throughout the day.',
          icon: 'feature-icon-games'
        },
        {
          id: 3,
          title: 'Food + Drink',
          description: 'Delicious lunch and refreshments included with your ticket, plus drink tokens.',
          icon: 'feature-icon-food'
        },
        {
          id: 4,
          title: 'Live Music',
          description: 'Steel drums and live performances to keep the festival vibes going all day.',
          icon: 'feature-icon-music'
        },
        {
          id: 5,
          title: 'Community',
          description: 'Connect with like-minded designers and developers in a relaxed outdoor setting.',
          icon: 'feature-icon-community'
        }
      ],
      teamMembers: [
        { id: 1, name: 'Isabel Edwards' },
        { id: 2, name: 'Josh Fry' },
        { id: 3, name: 'Benn Raistrick' },
        { id: 4, name: 'Scott Humphrey' },
        { id: 5, name: 'Rachael Ward' },
        { id: 6, name: 'John Ostler' }
      ],
      testimonials: [
        {
          id: 1,
          quote: 'FlowFest was absolutely incredible! The perfect blend of learning and fun in such a unique outdoor setting.',
          author: 'Sarah Johnson',
          role: 'Web Designer'
        },
        {
          id: 2,
          quote: 'Best conference I\'ve ever attended. The community spirit and knowledge sharing was amazing.',
          author: 'Mike Chen',
          role: 'Frontend Developer'
        },
        {
          id: 3,
          quote: 'The speakers were world-class and the atmosphere was unlike any other tech event. Can\'t wait for 2025!',
          author: 'Emma Thompson',
          role: 'UX Designer'
        }
      ]
    }
  },
  mounted() {
    this.initScrollAnimations()
    this.initHoverEffects()
  },
  methods: {
    initScrollAnimations() {
      // Header animation
      gsap.fromTo('.features__header', 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.features__header',
            start: 'top 80%'
          }
        }
      )

      // Feature cards animation
      gsap.fromTo('.feature-card', 
        { opacity: 0, y: 60, rotationY: 15 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.features__grid',
            start: 'top 80%'
          }
        }
      )

      // Community section animation
      gsap.fromTo('.community-card', 
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.features__community',
            start: 'top 80%'
          }
        }
      )

      // Team members animation
      gsap.fromTo('.team-member', 
        { opacity: 0, y: 20, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.community-card__team',
            start: 'top 85%'
          }
        }
      )

      // Testimonials animation
      gsap.fromTo('.testimonial-card', 
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 80%'
          }
        }
      )
    },

    initHoverEffects() {
      // Feature cards hover effects
      const featureCards = document.querySelectorAll('.feature-card')
      
      featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -8,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
          })
          
          gsap.to(card.querySelector('.feature-card__decoration'), {
            scale: 1.2,
            opacity: 0.8,
            duration: 0.3,
            ease: 'power2.out'
          })
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          })
          
          gsap.to(card.querySelector('.feature-card__decoration'), {
            scale: 1,
            opacity: 0.3,
            duration: 0.3,
            ease: 'power2.out'
          })
        })
      })
    }
  }
}
</script>

<style scoped>
.features {
  background: var(--bg-primary);
  position: relative;
}

.features__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-20);
}

.feature-card {
  position: relative;
  background: var(--bg-primary);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-8);
  text-align: center;
  border: 1px solid var(--border-color);
  transition: var(--transition-base);
  overflow: hidden;
  cursor: pointer;
}

.feature-card__icon {
  margin-bottom: var(--spacing-6);
}

.feature-card__icon-wrapper {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--bg-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: var(--shadow-lg);
}

.feature-card__icon-svg {
  width: 32px;
  height: 32px;
  color: var(--text-white);
  font-size: var(--font-size-2xl);
}

/* Icon styles using CSS pseudo-elements */
.feature-icon-talks::before { content: '🎤'; }
.feature-icon-games::before { content: '🎮'; }
.feature-icon-food::before { content: '🍕'; }
.feature-icon-music::before { content: '🎵'; }
.feature-icon-community::before { content: '👥'; }

.feature-card__content {
  position: relative;
  z-index: 2;
}

.feature-card__title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-3);
}

.feature-card__description {
  color: var(--text-secondary);
  line-height: 1.6;
}

.feature-card__decoration {
  position: absolute;
  top: -50px;
  right: -50px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.1);
  opacity: 0.3;
  transition: var(--transition-base);
  z-index: 1;
}

/* Community Section */
.features__community {
  margin-bottom: var(--spacing-20);
}

.community-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-10);
  border: 1px solid var(--border-color);
  text-align: center;
}

.community-card__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-6);
  line-height: 1.3;
}

.community-card__description {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: var(--spacing-8);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.community-card__cta {
  margin-bottom: var(--spacing-10);
}

.community-card__team-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-6);
}

.community-card__team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: var(--spacing-6);
  max-width: 600px;
  margin: 0 auto;
}

.team-member {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-3);
}

.team-member__avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--bg-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: var(--text-white);
  font-size: var(--font-size-sm);
  box-shadow: var(--shadow-md);
}

.team-member__name {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
  line-height: 1.4;
}

/* Testimonials Section */
.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
}

.testimonial-card {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  padding: var(--spacing-6);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-base);
}

.testimonial-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.testimonial-card__quote {
  font-size: var(--font-size-lg);
  color: var(--text-primary);
  line-height: 1.6;
  margin-bottom: var(--spacing-4);
  font-style: italic;
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.testimonial-card__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: var(--text-white);
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.testimonial-card__info {
  display: flex;
  flex-direction: column;
}

.testimonial-card__name {
  font-weight: 600;
  color: var(--text-primary);
  font-size: var(--font-size-base);
}

.testimonial-card__role {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

/* Responsive Design */
@media (min-width: 640px) {
  .features__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-8);
  }
  
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .community-card__team-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .features__grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .feature-card:nth-child(4) {
    grid-column: 1 / 3;
  }
  
  .feature-card:nth-child(5) {
    grid-column: 3;
  }
  
  .testimonials-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .community-card__team-grid {
    grid-template-columns: repeat(6, 1fr);
  }
  
  .community-card {
    text-align: left;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: var(--spacing-10);
    align-items: center;
  }
  
  .community-card__team {
    text-align: center;
  }
}
</style>
