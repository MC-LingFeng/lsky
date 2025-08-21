<template>
  <section id="faq" class="faq py-20">
    <div class="container">
      <!-- Section Header -->
      <div class="faq__header text-center mb-16">
        <h2 class="heading-2 mb-4">Frequently Asked Questions</h2>
      </div>

      <!-- FAQ Grid -->
      <div class="faq__grid">
        <div 
          class="faq-item"
          v-for="(item, index) in faqItems"
          :key="item.id"
          :class="{ 'faq-item--active': activeItem === item.id }"
        >
          <button 
            class="faq-item__question"
            @click="toggleFAQ(item.id)"
            :aria-expanded="activeItem === item.id"
          >
            <span class="faq-item__question-text">{{ item.question }}</span>
            <div class="faq-item__icon">
              <span class="faq-item__icon-line faq-item__icon-line--horizontal"></span>
              <span class="faq-item__icon-line faq-item__icon-line--vertical"></span>
            </div>
          </button>
          
          <div 
            class="faq-item__answer"
            :ref="`answer-${item.id}`"
          >
            <div class="faq-item__answer-content" v-html="item.answer"></div>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="faq__cta text-center mt-16">
        <h3 class="faq__cta-title">Get Your Ticket for the Community-Led Event of the Year</h3>
        <p class="faq__cta-description">
          As web designers and developers, this is the kind of event we desperately wanted, so we created it. 
          No stuffy conference rooms, no dull corporate halls, just a lovely community sharing knowledge with a pint and a burger in hand.
        </p>
        <div class="faq__cta-actions">
          <a href="#tickets" class="btn btn-primary btn-lg">Buy Tickets</a>
        </div>
      </div>

      <!-- Contact Info -->
      <div class="faq__contact text-center mt-12">
        <h4 class="faq__contact-title">See you there!</h4>
        <p class="faq__contact-text">
          Reach out to Isabel at 
          <a href="mailto:isabel@designsie.co.uk" class="faq__contact-link">isabel@designsie.co.uk</a> 
          if you have any questions.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default {
  name: 'FAQSection',
  data() {
    return {
      activeItem: null,
      faqItems: [
        {
          id: 1,
          question: 'Can I have a discount?',
          answer: `This is a <strong>non-profit</strong> event, and our goal is to make FlowFest as <strong>affordable</strong> as we possibly can whilst delivering a <strong>quality</strong> day that you'll never forget. Due to last year's feedback we are investing more in <strong>comfort</strong> and <strong>quality</strong> this year.<br><br>
                   To keep ticket prices as <strong>low</strong> as we can for <strong>everyone</strong>, we are <strong>unable</strong> to offer discounts and appreciate your <strong>support</strong> for this community event.<br><br>
                   <a href="#tickets" class="btn btn-primary">Buy Tickets</a>`
        },
        {
          id: 2,
          question: 'How do I get there?',
          answer: `FlowFest is hosted in <strong>Media City Gardens</strong> (you'll find it by searching the Blue Peter Garden on Google Maps), which is an <strong>outdoor</strong> venue. It's directly in front of Media City <strong>tram</strong> stop, which is a great way to get to the venue if you're travelling from the city centre or other parts of Manchester. There is also a <strong>multi-story car park</strong> just round the corner for those driving.`
        },
        {
          id: 3,
          question: 'Is there food included?',
          answer: `Yes, a banging <strong>lunch</strong> courtesy of Kargo on the Docks is <strong>included</strong> in your ticket, as well as <strong>drinks</strong> tokens.`
        },
        {
          id: 4,
          question: 'What should I bring?',
          answer: `Good vibes and <strong>layers</strong>. This is an all day <strong>outdoor</strong> event in <strong>Manchester</strong>, so check the weather closer to the time and <strong>dress accordingly.</strong> Also, we've taken your feedback onboard and there are no hands on workshops, so <strong>no need</strong> to bring a <strong>laptop</strong>.`
        },
        {
          id: 5,
          question: 'Will there be an afterparty?',
          answer: `As it was last year, there isn't an <strong>official</strong> or planned afterparty, but FlowFest folks know the party <strong>never stops.</strong> We usually have the venue until 6 or 7pm, and last year we headed to Kargo Food Market to get some <strong>dinner</strong> and headed into town for <strong>karaoke</strong>. After party <strong>planners</strong> welcome, FlowFest is on a Friday after all so it would be rude not to get a bit <strong>lairy</strong>.`
        }
      ]
    }
  },
  mounted() {
    this.initScrollAnimations()
  },
  methods: {
    toggleFAQ(itemId) {
      if (this.activeItem === itemId) {
        this.closeFAQ(itemId)
        this.activeItem = null
      } else {
        if (this.activeItem !== null) {
          this.closeFAQ(this.activeItem)
        }
        this.openFAQ(itemId)
        this.activeItem = itemId
      }
    },

    openFAQ(itemId) {
      const answer = this.$refs[`answer-${itemId}`][0]
      const content = answer.querySelector('.faq-item__answer-content')
      
      gsap.set(answer, { height: 'auto' })
      gsap.from(answer, { 
        height: 0, 
        duration: 0.4, 
        ease: 'power2.out' 
      })
      
      gsap.fromTo(content, 
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, delay: 0.1, ease: 'power2.out' }
      )
    },

    closeFAQ(itemId) {
      const answer = this.$refs[`answer-${itemId}`][0]
      const content = answer.querySelector('.faq-item__answer-content')
      
      gsap.to(content, { 
        opacity: 0, 
        y: -10, 
        duration: 0.2, 
        ease: 'power2.out' 
      })
      
      gsap.to(answer, { 
        height: 0, 
        duration: 0.3, 
        delay: 0.1, 
        ease: 'power2.out' 
      })
    },

    initScrollAnimations() {
      // Header animation
      gsap.fromTo('.faq__header', 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq__header',
            start: 'top 80%'
          }
        }
      )

      // FAQ items animation
      gsap.fromTo('.faq-item', 
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq__grid',
            start: 'top 80%'
          }
        }
      )

      // CTA section animation
      gsap.fromTo('.faq__cta', 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq__cta',
            start: 'top 85%'
          }
        }
      )

      // Contact section animation
      gsap.fromTo('.faq__contact', 
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq__contact',
            start: 'top 90%'
          }
        }
      )
    }
  }
}
</script>

<style scoped>
.faq {
  background: var(--bg-secondary);
  position: relative;
}

.faq::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--border-color) 50%, transparent 100%);
}

.faq__grid {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.faq-item {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-color);
  overflow: hidden;
  transition: var(--transition-base);
}

.faq-item:hover {
  box-shadow: var(--shadow-md);
}

.faq-item--active {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-lg);
}

.faq-item__question {
  width: 100%;
  padding: var(--spacing-6);
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  transition: var(--transition-base);
}

.faq-item__question:hover {
  background: var(--bg-secondary);
}

.faq-item--active .faq-item__question {
  background: rgba(99, 102, 241, 0.05);
}

.faq-item__question-text {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
  text-align: left;
  line-height: 1.4;
}

.faq-item__icon {
  position: relative;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  transition: var(--transition-base);
}

.faq-item__icon-line {
  position: absolute;
  background: var(--primary-color);
  transition: var(--transition-base);
}

.faq-item__icon-line--horizontal {
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  transform: translateY(-50%);
}

.faq-item__icon-line--vertical {
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  transition: var(--transition-base);
}

.faq-item--active .faq-item__icon-line--vertical {
  transform: translateX(-50%) rotate(90deg);
  opacity: 0;
}

.faq-item--active .faq-item__icon {
  transform: rotate(45deg);
}

.faq-item__answer {
  height: 0;
  overflow: hidden;
}

.faq-item__answer-content {
  padding: 0 var(--spacing-6) var(--spacing-6);
  color: var(--text-secondary);
  line-height: 1.7;
  font-size: var(--font-size-base);
}

.faq-item__answer-content a {
  color: var(--primary-color);
  text-decoration: underline;
  font-weight: 500;
}

.faq-item__answer-content a:hover {
  color: var(--primary-dark);
}

.faq-item__answer-content .btn {
  margin-top: var(--spacing-4);
  display: inline-flex;
}

/* CTA Section */
.faq__cta {
  max-width: 700px;
  margin: 0 auto;
  padding: var(--spacing-10);
  background: var(--bg-primary);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-lg);
}

.faq__cta-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-6);
  line-height: 1.3;
}

.faq__cta-description {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: var(--spacing-8);
}

.faq__cta-actions {
  display: flex;
  justify-content: center;
}

/* Contact Section */
.faq__contact-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
}

.faq__contact-text {
  color: var(--text-secondary);
  font-size: var(--font-size-lg);
}

.faq__contact-link {
  color: var(--primary-color);
  font-weight: 600;
  text-decoration: underline;
  transition: var(--transition-base);
}

.faq__contact-link:hover {
  color: var(--primary-dark);
}

/* Responsive Design */
@media (min-width: 768px) {
  .faq-item__question {
    padding: var(--spacing-8);
  }
  
  .faq-item__answer-content {
    padding: 0 var(--spacing-8) var(--spacing-8);
  }
  
  .faq__cta-title {
    font-size: var(--font-size-4xl);
  }
}

@media (min-width: 1024px) {
  .faq__grid {
    max-width: 900px;
  }
  
  .faq__cta {
    max-width: 800px;
  }
}
</style>
