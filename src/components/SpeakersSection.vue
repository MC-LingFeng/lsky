<template>
  <section id="speakers" class="speakers py-20">
    <div class="container">
      <!-- Section Header -->
      <div class="speakers__header text-center mb-16">
        <h2 class="heading-2 mb-4">Our 2025 Speaker Lineup</h2>
        <p class="text-large">
          Yep, we got <strong>Vladdy Daddy</strong> for the keynote. Plus some absolute 
          <strong>legends</strong> that will also be sharing the stage. 
          (More speaker <strong>announcements</strong> to come!)
        </p>
        <div class="speakers__cta mt-8">
          <a href="#tickets" class="btn btn-primary btn-lg">Buy Tickets</a>
        </div>
      </div>

      <!-- Speakers Grid -->
      <div class="speakers__grid">
        <!-- Keynote Speaker -->
        <div 
          class="speaker-card speaker-card--keynote"
          v-for="(speaker, index) in speakers"
          :key="speaker.id"
          :ref="`speaker-${index}`"
        >
          <div class="speaker-card__badge" v-if="speaker.isKeynote">
            <span class="speaker-card__badge-text">Keynote</span>
          </div>
          
          <div class="speaker-card__category" v-else>
            <span class="speaker-card__category-text">{{ speaker.category }}</span>
          </div>

          <div class="speaker-card__image">
            <div class="speaker-card__avatar">
              <div class="speaker-card__avatar-placeholder">
                {{ speaker.name.split(' ').map(n => n[0]).join('') }}
              </div>
            </div>
          </div>

          <div class="speaker-card__content">
            <h3 class="speaker-card__name">{{ speaker.name }}</h3>
            <p class="speaker-card__bio" v-html="speaker.bio"></p>
          </div>

          <div class="speaker-card__hover">
            <div class="speaker-card__hover-content">
              <span class="speaker-card__hover-text">Learn More</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Coming Soon -->
      <div class="speakers__coming-soon text-center mt-16">
        <div class="speakers__coming-soon-card">
          <div class="speakers__coming-soon-icon">
            <span>+</span>
          </div>
          <h4 class="speakers__coming-soon-title">More Speakers Coming Soon</h4>
          <p class="speakers__coming-soon-text">
            We're still announcing more amazing speakers for FlowFest 2025. 
            Stay tuned for updates!
          </p>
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
  name: 'SpeakersSection',
  data() {
    return {
      speakers: [
        {
          id: 1,
          name: 'Vlad Magdalin',
          category: 'Keynote',
          isKeynote: true,
          bio: `Our founding <strong>Webflow</strong> father. Our <strong>dad joke</strong> aficionado. 
                He puts the <strong>mad</strong> into Magdalin and will be kicking off FlowFest '25 
                as our <strong>keynote</strong> speaker!`
        },
        {
          id: 2,
          name: 'Ilja van Eck',
          category: 'Development',
          isKeynote: false,
          bio: `Oh <strong>'Eck</strong>, we've only gone and secured the web <strong>wizard</strong> himself. 
                Co-founder of <strong>Osmo</strong> & Webflow superstar, we can't wait to learn from <strong>Ilja</strong>!`
        },
        {
          id: 3,
          name: 'Cassie Evans',
          category: 'Animation',
          isKeynote: false,
          bio: `Our GSAP <strong>fairy codemother</strong> is here to sprinkle some <strong>tween</strong> magic, 
                <strong>animation</strong> goodness & Webflow's deepest darkest <strong>secrets</strong> now she's on the inside.`
        },
        {
          id: 4,
          name: 'Stephanie Bruce',
          category: 'Design',
          isKeynote: false,
          bio: `Devs want to <strong>work</strong> with her, designers want to <strong>be</strong> her. 
                Steph has hit the ground running with her <strong>stunning</strong> web work and will be sharing 
                her expert <strong>freelancer</strong> growth <strong>tips</strong>.`
        },
        {
          id: 5,
          name: 'Ross Plaskow',
          category: 'Animation',
          isKeynote: false,
          bio: `We've all wanted to <strong>animate</strong> something cool with <strong>Rive</strong>, 
                and Ross is here to <strong>show</strong> us how with his ridiculously <strong>fun</strong> 
                and <strong>slick</strong> style.`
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
      gsap.fromTo('.speakers__header', 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.speakers__header',
            start: 'top 80%'
          }
        }
      )

      // Speaker cards animation
      gsap.fromTo('.speaker-card', 
        { opacity: 0, y: 80, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.speakers__grid',
            start: 'top 80%'
          }
        }
      )

      // Coming soon animation
      gsap.fromTo('.speakers__coming-soon', 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.speakers__coming-soon',
            start: 'top 90%'
          }
        }
      )
    },

    initHoverEffects() {
      const cards = document.querySelectorAll('.speaker-card')
      
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
          })
          
          gsap.to(card.querySelector('.speaker-card__hover'), {
            opacity: 1,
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
          
          gsap.to(card.querySelector('.speaker-card__hover'), {
            opacity: 0,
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
.speakers {
  background: var(--bg-secondary);
  position: relative;
}

.speakers::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--border-color) 50%, transparent 100%);
}

.speakers__header {
  max-width: 700px;
  margin: 0 auto;
}

.speakers__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  max-width: 1000px;
  margin: 0 auto;
}

.speaker-card {
  position: relative;
  background: var(--bg-primary);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  transition: var(--transition-base);
  overflow: hidden;
  cursor: pointer;
}

.speaker-card--keynote {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%);
  border: 2px solid var(--primary-color);
}

.speaker-card__badge {
  position: absolute;
  top: var(--spacing-4);
  right: var(--spacing-4);
  background: var(--primary-color);
  color: var(--text-white);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.speaker-card__category {
  margin-bottom: var(--spacing-4);
}

.speaker-card__category-text {
  display: inline-block;
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary-color);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.speaker-card__image {
  text-align: center;
  margin-bottom: var(--spacing-6);
}

.speaker-card__avatar {
  display: inline-block;
  position: relative;
}

.speaker-card__avatar-placeholder {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: var(--bg-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-2xl);
  font-weight: 800;
  color: var(--text-white);
  margin: 0 auto;
  box-shadow: var(--shadow-lg);
}

.speaker-card__content {
  text-align: center;
}

.speaker-card__name {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-3);
}

.speaker-card__bio {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: var(--font-size-base);
}

.speaker-card__hover {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(99, 102, 241, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: var(--transition-base);
  border-radius: var(--radius-2xl);
}

.speaker-card__hover-content {
  text-align: center;
  color: var(--text-white);
}

.speaker-card__hover-text {
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.speakers__coming-soon-card {
  max-width: 400px;
  margin: 0 auto;
  padding: var(--spacing-8);
  background: var(--bg-primary);
  border-radius: var(--radius-2xl);
  border: 2px dashed var(--border-color);
  text-align: center;
  transition: var(--transition-base);
}

.speakers__coming-soon-card:hover {
  border-color: var(--primary-color);
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.speakers__coming-soon-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-4);
  font-size: var(--font-size-3xl);
  font-weight: 300;
  color: var(--primary-color);
}

.speakers__coming-soon-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-3);
}

.speakers__coming-soon-text {
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Responsive Design */
@media (min-width: 640px) {
  .speakers__grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .speaker-card--keynote {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--spacing-8);
    align-items: center;
    text-align: left;
  }
  
  .speaker-card--keynote .speaker-card__content {
    text-align: left;
  }
  
  .speaker-card--keynote .speaker-card__image {
    text-align: center;
    margin-bottom: 0;
  }
}

@media (min-width: 768px) {
  .speakers__grid {
    gap: var(--spacing-10);
  }
  
  .speaker-card {
    padding: var(--spacing-10);
  }
  
  .speaker-card__avatar-placeholder {
    width: 140px;
    height: 140px;
    font-size: var(--font-size-3xl);
  }
}

@media (min-width: 1024px) {
  .speakers__grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .speaker-card--keynote {
    grid-column: 1 / -1;
    max-width: 800px;
    margin: 0 auto;
  }
}
</style>
