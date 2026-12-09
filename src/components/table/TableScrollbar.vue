<template>
  <div
    v-show="visible"
    class="ui-table__scrollbar"
    :class="[`ui-table__scrollbar--${direction}`, { 'ui-table__scrollbar--dragging': dragging }]"
    :style="trackStyle"
    aria-hidden="true"
    @pointerdown="handleTrackPointerDown"
    @wheel="handleWheel"
  >
    <div class="ui-table__scrollbar-thumb" :style="thumbStyle" @pointerdown.stop="handleThumbPointerDown"></div>
  </div>
</template>

<script>
const MIN_THUMB_SIZE = 24

export default {
  name: 'TableScrollbar',

  props: {
    direction: {
      type: String,
      default: 'vertical',
      validator: function (v) {
        return ['vertical', 'horizontal'].includes(v)
      }
    },
    // Phần tử đang cuộn thật (overflow: auto) mà scrollbar này điều khiển
    target: { type: null, default: null },
    // Khoảng chừa phía trên track (vd: chiều cao header) — chỉ dùng cho direction="vertical"
    top: { type: Number, default: 0 }
  },

  emits: [],

  data: function () {
    return {
      visible: false,
      dragging: false,
      thumbSize: 0,
      thumbOffset: 0
    }
  },

  computed: {
    isVertical: function () {
      return this.direction === 'vertical'
    },

    trackStyle: function () {
      return this.isVertical && this.top ? { top: this.top + 'px' } : {}
    },

    thumbStyle: function () {
      var size = this.thumbSize + 'px'
      var offset = this.thumbOffset + 'px'
      return this.isVertical
        ? { height: size, transform: 'translateY(' + offset + ')' }
        : { width: size, transform: 'translateX(' + offset + ')' }
    }
  },

  watch: {
    target: function (el, prev) {
      this.unbind(prev)
      this.bind(el)
      this.update()
    }
  },

  mounted: function () {
    this.bind(this.target)
    this.update()
  },

  beforeUnmount: function () {
    this.cleanup()
  },

  // eslint-disable-next-line vue/no-deprecated-destroyed-lifecycle, vue/no-dupe-keys
  beforeDestroy: function () {
    this.cleanup()
  },

  methods: {
    bind: function (el) {
      if (!el) return
      el.addEventListener('scroll', this.update, { passive: true })
      if (typeof ResizeObserver !== 'undefined') {
        this._ro = new ResizeObserver(this.update)
        this._ro.observe(el)
        // <table> bên trong đổi kích thước (data/cột đổi) thì scrollSize đổi nhưng el thì không
        if (el.firstElementChild) this._ro.observe(el.firstElementChild)
      }
    },

    unbind: function (el) {
      if (el) el.removeEventListener('scroll', this.update)
      if (this._ro) {
        this._ro.disconnect()
        this._ro = null
      }
    },

    cleanup: function () {
      this.unbind(this.target)
      this.stopDrag()
    },

    metrics: function () {
      var el = this.target
      if (!el) return null
      return this.isVertical
        ? { client: el.clientHeight, scroll: el.scrollHeight, pos: el.scrollTop }
        : { client: el.clientWidth, scroll: el.scrollWidth, pos: el.scrollLeft }
    },

    update: function () {
      var m = this.metrics()
      if (!m || m.scroll - m.client <= 1 || m.client <= 0) {
        this.visible = false
        return
      }
      // Track phủ đúng chiều dài vùng cuộn nên trackSize = clientSize
      var thumb = Math.max(MIN_THUMB_SIZE, Math.round((m.client * m.client) / m.scroll))
      thumb = Math.min(thumb, m.client)
      var maxScroll = m.scroll - m.client
      var maxOffset = m.client - thumb
      this.visible = true
      this.thumbSize = thumb
      this.thumbOffset = Math.round((Math.min(Math.max(m.pos, 0), maxScroll) / maxScroll) * maxOffset)
    },

    setScrollPos: function (value) {
      var el = this.target
      if (!el) return
      if (this.isVertical) el.scrollTop = value
      else el.scrollLeft = value
    },

    handleWheel: function (e) {
      var el = this.target
      if (!el) return
      el.scrollTop += e.deltaY
      el.scrollLeft += e.deltaX
      e.preventDefault()
    },

    // Bấm vào track (ngoài thumb): cuộn một "trang" về phía được bấm
    handleTrackPointerDown: function (e) {
      if (e.button !== undefined && e.button !== 0) return
      var m = this.metrics()
      if (!m) return
      var rect = this.$el.getBoundingClientRect()
      var clickPos = this.isVertical ? e.clientY - rect.top : e.clientX - rect.left
      var dir = clickPos < this.thumbOffset ? -1 : 1
      this.setScrollPos(m.pos + dir * m.client)
    },

    handleThumbPointerDown: function (e) {
      if (e.button !== undefined && e.button !== 0) return
      var m = this.metrics()
      if (!m) return
      e.preventDefault()
      this._drag = {
        startPointer: this.isVertical ? e.clientY : e.clientX,
        startPos: m.pos,
        // px cuộn của nội dung ứng với mỗi px kéo thumb
        ratio: (m.scroll - m.client) / Math.max(m.client - this.thumbSize, 1)
      }
      this.dragging = true
      window.addEventListener('pointermove', this.handleDragMove)
      window.addEventListener('pointerup', this.stopDrag)
      window.addEventListener('pointercancel', this.stopDrag)
    },

    handleDragMove: function (e) {
      if (!this._drag) return
      var pointer = this.isVertical ? e.clientY : e.clientX
      this.setScrollPos(this._drag.startPos + (pointer - this._drag.startPointer) * this._drag.ratio)
    },

    stopDrag: function () {
      this._drag = null
      this.dragging = false
      window.removeEventListener('pointermove', this.handleDragMove)
      window.removeEventListener('pointerup', this.stopDrag)
      window.removeEventListener('pointercancel', this.stopDrag)
    }
  }
}
</script>

<style src="./style/table-scrollbar.css" scoped></style>
