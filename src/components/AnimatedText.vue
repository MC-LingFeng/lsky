<template>
  <div class="animated-text" :class="className">
    <div 
      class="animated-text__line"
      v-for="(line, lineIndex) in lines"
      :key="lineIndex"
      :ref="`line-${lineIndex}`"
    >
      <span 
        class="animated-text__word"
        v-for="(word, wordIndex) in line.words"
        :key="wordIndex"
        :ref="`word-${lineIndex}-${wordIndex}`"
      >
        <span 
          class="animated-text__char"
          v-for="(char, charIndex) in word.chars"
          :key="charIndex"
          :ref="`char-${lineIndex}-${wordIndex}-${charIndex}`"
        >{{ char }}</span>
      </span>
    </div>
  </div>
</template>

<script>
import { gsap } from 'gsap'

export default {
  name: 'AnimatedText',
  props: {
    text: {
      type: String,
      required: true
    },
    tag: {
      type: String,
      default: 'div'
    },
    className: {
      type: String,
      default: ''
    },
    animationType: {
      type: String,
      default: 'fadeUp',
      validator: value => ['fadeUp', 'slideIn', 'typewriter', 'wave', 'glitch'].includes(value)
    },
    delay: {
      type: Number,
      default: 0
    },
    stagger: {
      type: Number,
      default: 0.05
    },
    autoPlay: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      lines: []
    }
  },
  mounted() {
    this.splitText()
    if (this.autoPlay) {
      this.playAnimation()
    }
  },
  methods: {
    splitText() {
      const lines = this.text.split('\n')
      this.lines = lines.map(line => {
        const words = line.split(' ').filter(word => word.length > 0)
        return {
          text: line,
          words: words.map(word => ({
            text: word,
            chars: word.split('')
          }))
        }
      })
    },

    playAnimation() {
      this.$nextTick(() => {
        switch (this.animationType) {
          case 'fadeUp':
            this.animateFadeUp()
            break
          case 'slideIn':
            this.animateSlideIn()
            break
          case 'typewriter':
            this.animateTypewriter()
            break
          case 'wave':
            this.animateWave()
            break
          case 'glitch':
            this.animateGlitch()
            break
        }
      })
    },

    animateFadeUp() {
      const chars = this.$el.querySelectorAll('.animated-text__char')
      
      gsap.set(chars, { 
        opacity: 0, 
        y: 50,
        rotationX: -90
      })
      
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        stagger: this.stagger,
        delay: this.delay,
        ease: 'back.out(1.7)'
      })
    },

    animateSlideIn() {
      const words = this.$el.querySelectorAll('.animated-text__word')
      
      gsap.set(words, { 
        opacity: 0, 
        x: -100,
        skewX: 15
      })
      
      gsap.to(words, {
        opacity: 1,
        x: 0,
        skewX: 0,
        duration: 1,
        stagger: this.stagger * 3,
        delay: this.delay,
        ease: 'power3.out'
      })
    },

    animateTypewriter() {
      const chars = this.$el.querySelectorAll('.animated-text__char')
      
      gsap.set(chars, { opacity: 0 })
      
      gsap.to(chars, {
        opacity: 1,
        duration: 0.05,
        stagger: 0.03,
        delay: this.delay,
        ease: 'none'
      })

      // Add cursor effect
      const cursor = document.createElement('span')
      cursor.className = 'animated-text__cursor'
      cursor.textContent = '|'
      this.$el.appendChild(cursor)
      
      gsap.to(cursor, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      })
    },

    animateWave() {
      const chars = this.$el.querySelectorAll('.animated-text__char')
      
      gsap.set(chars, { 
        opacity: 0,
        y: 30,
        scale: 0.8
      })
      
      chars.forEach((char, i) => {
        gsap.to(char, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: this.delay + (i * this.stagger),
          ease: 'elastic.out(1, 0.3)',
          onComplete: () => {
            // Add continuous wave effect
            gsap.to(char, {
              y: -5,
              duration: 1,
              repeat: -1,
              yoyo: true,
              delay: i * 0.1,
              ease: 'sine.inOut'
            })
          }
        })
      })
    },

    animateGlitch() {
      const words = this.$el.querySelectorAll('.animated-text__word')
      
      words.forEach((word, i) => {
        // Initial glitch effect
        const tl = gsap.timeline({ delay: this.delay + (i * 0.2) })
        
        tl.set(word, { opacity: 0 })
          .to(word, { opacity: 1, duration: 0.1 })
          .to(word, { x: -2, duration: 0.05 })
          .to(word, { x: 2, duration: 0.05 })
          .to(word, { x: -1, duration: 0.05 })
          .to(word, { x: 0, duration: 0.05 })
          .to(word, { opacity: 0.8, duration: 0.1 })
          .to(word, { opacity: 1, duration: 0.1 })
      })
    },

    reset() {
      const chars = this.$el.querySelectorAll('.animated-text__char')
      const words = this.$el.querySelectorAll('.animated-text__word')
      
      gsap.set([chars, words], {
        clearProps: 'all'
      })
    },

    replay() {
      this.reset()
      this.playAnimation()
    }
  }
}
</script>

<style scoped>
.animated-text {
  overflow: hidden;
}

.animated-text__line {
  display: block;
  overflow: hidden;
}

.animated-text__word {
  display: inline-block;
  margin-right: 0.3em;
  overflow: hidden;
}

.animated-text__char {
  display: inline-block;
  transform-origin: bottom center;
}

.animated-text__cursor {
  display: inline-block;
  color: var(--primary-color);
  font-weight: 300;
  margin-left: 2px;
}

/* Glitch effect styles */
.animated-text__word {
  position: relative;
}

.animated-text__word::before,
.animated-text__word::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  pointer-events: none;
}

.animated-text__word::before {
  color: #ff0000;
  z-index: -1;
}

.animated-text__word::after {
  color: #00ff00;
  z-index: -2;
}
</style>
