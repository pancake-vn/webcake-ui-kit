<template>
  <div v-if="hasOpened" v-show="isVisible" class="ui-lightbox-root" :style="rootStyle">
    <transition name="ui-lightbox-overlay" appear @after-leave="onAfterLeave">
      <div
        v-if="isOpen"
        ref="wrap"
        :class="['ui-lightbox', `ui-lightbox--${animation}`]"
        tabindex="-1"
        role="dialog"
        aria-modal="true"
        aria-roledescription="lightbox"
        @keydown="onKeydown"
      >
        <div class="ui-lightbox__overlay" @click="onMaskClick"></div>

        <button type="button" class="ui-lightbox__close" aria-label="Close" @click="close">
          <WkiX :size="24" />
        </button>

        <Button
          v-if="showButtonNav"
          class="ui-lightbox__nav ui-lightbox__nav--prev"
          variant="secondary"
          size="lg"
          aria-label="Previous"
          :disabled="!canPrev"
          @click="prev"
        >
          <template #icon>
            <WkiArrowLeft />
          </template>
        </Button>
        <Button
          v-if="showButtonNav"
          class="ui-lightbox__nav ui-lightbox__nav--next"
          variant="secondary"
          size="lg"
          aria-label="Next"
          :disabled="!canNext"
          @click="next"
        >
          <template #icon>
            <WkiArrowRight />
          </template>
        </Button>

        <div class="ui-lightbox__content">
          <div class="ui-lightbox__stage" @touchstart="onTouchStart" @touchend="onTouchEnd">
            <transition :name="slideTransition">
              <div v-if="currentItem" :key="current" class="ui-lightbox__slide" @click.self="onMaskClick">
                <slot name="item" :item="currentItem" :index="current">
                  <video
                    v-if="isVideo(currentItem)"
                    class="ui-lightbox__media ui-lightbox__media--video"
                    :src="currentItem.src"
                    :poster="currentItem.poster"
                    :autoplay="autoplayVideo"
                    controls
                    playsinline
                  ></video>
                  <img
                    v-else
                    class="ui-lightbox__media ui-lightbox__media--image"
                    :src="currentItem.src"
                    :alt="currentItem.alt || ''"
                    draggable="false"
                  />
                </slot>
              </div>
            </transition>
          </div>

          <div v-if="showThumbNav" class="ui-lightbox__thumbnav" role="tablist">
            <button
              v-for="(item, i) in normalizedItems"
              :key="i"
              type="button"
              role="tab"
              :aria-selected="i === current ? 'true' : 'false'"
              :aria-label="`Go to item ${i + 1}`"
              :class="['ui-lightbox__thumb', i === current && 'ui-lightbox__thumb--active']"
              @click="goTo(i)"
            >
              <img
                v-if="thumbSrc(item)"
                class="ui-lightbox__thumb-img"
                :src="thumbSrc(item)"
                :alt="item.alt || ''"
                draggable="false"
              />
              <span v-if="isVideo(item)" class="ui-lightbox__thumb-play">
                <WkiPlay :size="20" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { acquire, release } from '../../floating/portal-root.js'
import { bumpTo, nextZIndex } from '../../floating/layer-manager.js'
import Button from '../button/Button.vue'
import WkiArrowLeft from '../../icons/ArrowLeft.vue'
import WkiArrowRight from '../../icons/ArrowRight.vue'
import WkiPlay from '../../icons/Play.vue'
import WkiX from '../../icons/X.vue'

const ANIMATIONS = ['slide', 'fade', 'scale']
const NAVIGATIONS = ['button_nav', 'thumb_nav']
const VIDEO_EXT = /\.(mp4|webm|ogg|ogv|mov|m4v)(\?|#|$)/i
const SWIPE_THRESHOLD = 40

export default {
  name: 'Lightbox',
  components: { Button, WkiArrowLeft, WkiArrowRight, WkiPlay, WkiX },
  model: { prop: 'open', event: 'change' },
  props: {
    open: { type: Boolean, default: false },
    modelValue: { type: Boolean, default: undefined },
    // Array of { src, type?: 'image' | 'video', thumbnail?, poster?, alt? } or plain URL strings.
    items: { type: Array, default: () => [] },
    index: { type: Number, default: 0 },
    animation: {
      type: String,
      default: 'slide',
      validator: v => ANIMATIONS.includes(v)
    },
    // 'button_nav' | 'thumb_nav' | ['button_nav', 'thumb_nav'] | [] (no navigation UI).
    navigation: {
      type: [String, Array],
      default: 'button_nav',
      validator: v => (Array.isArray(v) ? v : [v]).every(n => NAVIGATIONS.includes(n))
    },
    loop: { type: Boolean, default: false },
    keyboard: { type: Boolean, default: true },
    maskClosable: { type: Boolean, default: true },
    autoplayVideo: { type: Boolean, default: false },
    zIndex: { type: [Number, String], default: 1000 }
  },
  emits: ['change', 'update:modelValue', 'close', 'index-change', 'after-close'],
  data() {
    return {
      hasOpened: false,
      isVisible: false,
      activeZIndex: 0,
      current: this.clampIndex(this.index),
      direction: 'next'
    }
  },
  computed: {
    isOpen() {
      return this.modelValue !== undefined ? this.modelValue : this.open
    },
    rootStyle() {
      return { zIndex: this.activeZIndex || this.zIndex }
    },
    navList() {
      return Array.isArray(this.navigation) ? this.navigation : [this.navigation]
    },
    normalizedItems() {
      return this.items.map(it => (typeof it === 'string' ? { src: it } : it || {}))
    },
    hasMultiple() {
      return this.normalizedItems.length > 1
    },
    showButtonNav() {
      return this.hasMultiple && this.navList.includes('button_nav')
    },
    showThumbNav() {
      return this.hasMultiple && this.navList.includes('thumb_nav')
    },
    currentItem() {
      return this.normalizedItems[this.current] || null
    },
    canPrev() {
      return this.hasMultiple && (this.loop || this.current > 0)
    },
    canNext() {
      return this.hasMultiple && (this.loop || this.current < this.normalizedItems.length - 1)
    },
    slideTransition() {
      if (this.animation === 'slide') return `ui-lightbox-slide-${this.direction}`
      return `ui-lightbox-${this.animation}`
    }
  },
  watch: {
    isOpen(v) {
      if (v) {
        this.isVisible = true
        this.onOpen()
      } else {
        this.onClose()
      }
    },
    index(v) {
      this.setCurrent(this.clampIndex(v), false)
    },
    items() {
      this.current = this.clampIndex(this.current)
    }
  },
  mounted() {
    this._prevFocus = null
    this._prevOverflow = ''
    this._prevPadding = ''
    if (typeof document !== 'undefined' && this.$el) {
      this._portalRoot = acquire()
      if (this._portalRoot) this._portalRoot.appendChild(this.$el)
    }
    if (typeof this.$on === 'function') {
      // eslint-disable-next-line vue/no-deprecated-events-api
      this.$on('hook:beforeDestroy', this.cleanup)
    }
    if (this.isOpen) {
      this.isVisible = true
      this.onOpen()
    }
  },
  beforeUnmount() {
    this.cleanup()
  },
  // eslint-disable-next-line vue/no-deprecated-destroyed-lifecycle, vue/no-dupe-keys
  beforeDestroy() {
    this.cleanup()
  },
  methods: {
    clampIndex(i) {
      const len = this.items ? this.items.length : 0
      if (!len) return 0
      const n = Number(i) || 0
      return Math.min(Math.max(n, 0), len - 1)
    },
    isVideo(item) {
      if (!item) return false
      if (item.type) return item.type === 'video'
      return VIDEO_EXT.test(item.src || '')
    },
    thumbSrc(item) {
      if (item.thumbnail) return item.thumbnail
      if (this.isVideo(item)) return item.poster || ''
      return item.src || ''
    },
    setCurrent(i, emit) {
      if (i === this.current) return
      this.direction = i > this.current ? 'next' : 'prev'
      this.current = i
      if (emit) this.$emit('index-change', i)
    },
    goTo(i) {
      this.setCurrent(this.clampIndex(i), true)
    },
    prev() {
      if (!this.canPrev) return
      const len = this.normalizedItems.length
      const i = this.current === 0 ? len - 1 : this.current - 1
      this.setCurrent(i, true)
      // Wrap-around should still animate as "prev".
      this.direction = 'prev'
    },
    next() {
      if (!this.canNext) return
      const len = this.normalizedItems.length
      const i = this.current === len - 1 ? 0 : this.current + 1
      this.setCurrent(i, true)
      this.direction = 'next'
    },
    close(e) {
      this.$emit('close', e)
      this.$emit('change', false)
      this.$emit('update:modelValue', false)
    },
    onMaskClick(e) {
      if (this.maskClosable) this.close(e)
    },
    onKeydown(e) {
      if (!this.keyboard) return
      const key = e.key
      if (key === 'Escape' || key === 'Esc') {
        this.close(e)
      } else if (key === 'ArrowLeft') {
        this.prev()
      } else if (key === 'ArrowRight') {
        this.next()
      }
    },
    onTouchStart(e) {
      const t = e.changedTouches && e.changedTouches[0]
      this._touchX = t ? t.clientX : null
    },
    onTouchEnd(e) {
      const t = e.changedTouches && e.changedTouches[0]
      if (this._touchX == null || !t) return
      const dx = t.clientX - this._touchX
      this._touchX = null
      if (Math.abs(dx) < SWIPE_THRESHOLD) return
      if (dx > 0) this.prev()
      else this.next()
    },
    onOpen() {
      this.hasOpened = true
      bumpTo(this.zIndex)
      this.activeZIndex = nextZIndex()
      this.lockBody()
      if (typeof document !== 'undefined') {
        this._prevFocus = document.activeElement
      }
      this.$nextTick(() => {
        if (this.$refs.wrap && this.$refs.wrap.focus) this.$refs.wrap.focus()
      })
    },
    onClose() {
      this.unlockBody()
      if (this._prevFocus && typeof this._prevFocus.focus === 'function') {
        this._prevFocus.focus()
      }
      this._prevFocus = null
    },
    onAfterLeave() {
      if (!this.isOpen) this.isVisible = false
      this.$emit('after-close')
    },
    lockBody() {
      if (typeof document === 'undefined' || typeof window === 'undefined') return
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      this._prevOverflow = document.body.style.overflow
      this._prevPadding = document.body.style.paddingRight
      document.body.style.overflow = 'hidden'
      if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    },
    unlockBody() {
      if (typeof document === 'undefined') return
      document.body.style.overflow = this._prevOverflow || ''
      document.body.style.paddingRight = this._prevPadding || ''
    },
    cleanup() {
      if (this._cleaned) return
      this._cleaned = true
      if (this.isOpen) this.unlockBody()
      if (this.$el && this.$el.parentNode) this.$el.parentNode.removeChild(this.$el)
      if (this._portalRoot) {
        release()
        this._portalRoot = null
      }
    }
  }
}
</script>

<style src="./lightbox.css" scoped></style>
