<template>
  <div 
    class="scroll-reveal"
    :class="className"
    ref="container"
  >
    <slot></slot>
  </div>
</template>

<script>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default {
  name: 'ScrollReveal',
  props: {
    animation: {
      type: String,
      default: 'fadeUp',
      validator: value => [
        'fadeUp', 'fadeDown', 'fadeLeft', 'fadeRight',
        'scaleUp', 'scaleDown', 'rotateIn', 'slideUp',
        'parallax', 'morphIn', 'glitchIn'
      ].includes(value)
    },
    duration: {
      type: Number,
      default: 1
    },
    delay: {
      type: Number,
      default: 0
    },
    trigger: {
      type: String,
      default: 'top 80%'
    },
    className: {
      type: String,
      default: ''
    },
    stagger: {
      type: Number,
      default: 0
    },
    repeat: {
      type: Boolean,
      default: false
    },
    scrub: {
      type: [Boolean, Number],
      default: false
    }
  },
  mounted() {
    this.initAnimation()
  },
  beforeDestroy() {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill()
    }
  },
  methods: {
    initAnimation() {
      const element = this.$refs.container
      const children = element.children
      
      let animationProps = {}
      let fromProps = {}

      // Define animation properties based on type
      switch (this.animation) {
        case 'fadeUp':
          fromProps = { opacity: 0, y: 50 }
          animationProps = { opacity: 1, y: 0 }
          break
          
        case 'fadeDown':
          fromProps = { opacity: 0, y: -50 }
          animationProps = { opacity: 1, y: 0 }
          break
          
        case 'fadeLeft':
          fromProps = { opacity: 0, x: -50 }
          animationProps = { opacity: 1, x: 0 }
          break
          
        case 'fadeRight':
          fromProps = { opacity: 0, x: 50 }
          animationProps = { opacity: 1, x: 0 }
          break
          
        case 'scaleUp':
          fromProps = { opacity: 0, scale: 0.8 }
          animationProps = { opacity: 1, scale: 1 }
          break
          
        case 'scaleDown':
          fromProps = { opacity: 0, scale: 1.2 }
          animationProps = { opacity: 1, scale: 1 }
          break
          
        case 'rotateIn':
          fromProps = { opacity: 0, rotation: 180, scale: 0.5 }
          animationProps = { opacity: 1, rotation: 0, scale: 1 }
          break
          
        case 'slideUp':
          fromProps = { y: '100%' }
          animationProps = { y: '0%' }
          break
          
        case 'parallax':
          fromProps = { y: -100 }
          animationProps = { y: 100 }
          break
          
        case 'morphIn':
          fromProps = { 
            opacity: 0, 
            scale: 0.5, 
            rotation: 45,
            borderRadius: '50%'
          }
          animationProps = { 
            opacity: 1, 
            scale: 1, 
            rotation: 0,
            borderRadius: '0%'
          }
          break
          
        case 'glitchIn':
          this.createGlitchAnimation(element)
          return
      }

      // Set initial state
      gsap.set(children.length > 0 ? children : element, fromProps)

      // Create animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: this.trigger,
          end: this.scrub ? 'bottom top' : undefined,
          scrub: this.scrub,
          toggleActions: this.repeat ? 'play reverse play reverse' : 'play none none none',
          onEnter: () => this.$emit('enter'),
          onLeave: () => this.$emit('leave'),
          onEnterBack: () => this.$emit('enterBack'),
          onLeaveBack: () => this.$emit('leaveBack')
        }
      })

      if (children.length > 0 && this.stagger > 0) {
        tl.to(children, {
          ...animationProps,
          duration: this.duration,
          delay: this.delay,
          stagger: this.stagger,
          ease: 'power2.out'
        })
      } else {
        tl.to(children.length > 0 ? children : element, {
          ...animationProps,
          duration: this.duration,
          delay: this.delay,
          ease: 'power2.out'
        })
      }

      this.scrollTrigger = tl.scrollTrigger
    },

    createGlitchAnimation(element) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: this.trigger,
          toggleActions: 'play none none none'
        }
      })

      // Initial state
      gsap.set(element, { opacity: 0 })

      // Glitch sequence
      tl.to(element, { opacity: 1, duration: 0.1 })
        .to(element, { x: -2, duration: 0.05 })
        .to(element, { x: 2, duration: 0.05 })
        .to(element, { x: -1, duration: 0.05 })
        .to(element, { x: 1, duration: 0.05 })
        .to(element, { x: 0, duration: 0.05 })
        .to(element, { 
          filter: 'hue-rotate(90deg)', 
          duration: 0.1 
        })
        .to(element, { 
          filter: 'hue-rotate(0deg)', 
          duration: 0.1 
        })
        .to(element, { 
          opacity: 0.8, 
          duration: 0.05 
        })
        .to(element, { 
          opacity: 1, 
          duration: 0.05 
        })

      this.scrollTrigger = tl.scrollTrigger
    },

    replay() {
      if (this.scrollTrigger) {
        this.scrollTrigger.refresh()
      }
    }
  }
}
</script>

<style scoped>
.scroll-reveal {
  overflow: hidden;
}
</style>
