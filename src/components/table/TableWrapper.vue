<template>
  <div
    class="ui-table__wrapper"
    :class="{
      'ui-table__wrapper--ping-left': isPingedLeft,
      'ui-table__wrapper--ping-right': isPingedRight
    }"
  >
    <DragPreview v-if="hasDraggable" ref="dragPreview">
      <template #bodyCell="slotData">
        <slot name="bodyCell" v-bind="slotData"></slot>
      </template>
    </DragPreview>

    <!-- Case 3: scroll.y — header và body là 2 table riêng để sticky header -->
    <template v-if="hasScrollY && !isEmpty">
      <div ref="headerRef" class="ui-table__header-hold" style="overflow: hidden">
        <table :class="tableClass" :style="fixedTableStyle">
          <TableColGroup />
          <TableHeader>
            <template #selectionHeader>
              <slot name="selectionHeader"></slot>
            </template>
          </TableHeader>
        </table>
      </div>
      <div ref="bodyRef" class="ui-table__body-hold" :style="bodyHoldStyle" @scroll="handleBodyScroll">
        <table :class="tableClass" :style="fixedTableStyle">
          <TableColGroup />
          <TableBody :measureColumnWidth="hasScrollY || hasScrollX || hasSticky">
            <template #bodyCell="slotData">
              <slot name="bodyCell" v-bind="slotData"></slot>
            </template>
            <template #empty>
              <slot name="empty"></slot>
            </template>
          </TableBody>
        </table>
      </div>
      <TableScrollbar direction="vertical" :target="scrollEl" :top="headerHeight" />
      <TableScrollbar v-if="hasScrollX" direction="horizontal" :target="scrollEl" />
    </template>

    <!-- Case 1 & 2: một table duy nhất -->
    <div
      v-else
      class="ui-table__content"
      :class="{ 'ui-table__content--empty': isEmpty }"
      ref="bodyRef"
      :style="contentStyle"
      @scroll="handleBodyScroll"
    >
      <table :class="tableClass" :style="tableStyle">
        <TableColGroup />
        <TableHeader>
          <template #selectionHeader>
            <slot name="selectionHeader"></slot>
          </template>
        </TableHeader>
        <TableBody :measureColumnWidth="hasScrollY || hasScrollX || hasSticky" :is-empty="isEmpty">
          <template #bodyCell="slotData">
            <slot name="bodyCell" v-bind="slotData"></slot>
          </template>
          <template #empty>
            <slot name="empty"></slot>
          </template>
        </TableBody>
      </table>
    </div>
    <TableScrollbar v-if="hasScrollX && !(hasScrollY && !isEmpty)" direction="horizontal" :target="scrollEl" />
  </div>
</template>

<script>
import TableColGroup from './TableColGroup.vue'
import TableHeader from './header/TableHeader.vue'
import TableBody from './body/TableBody.vue'
import TableScrollbar from './TableScrollbar.vue'
import DragPreview from './body/DragPreview.vue'
import { toCssSize } from '../../utils/common'

export default {
  name: 'TableWrapper',

  data: () => {
    return {
      toCssSize,
      isPingedLeft: false,
      isPingedRight: false,
      // Phần tử cuộn thật (body-hold hoặc content) — $refs không reactive nên giữ bản sao để truyền cho TableScrollbar
      scrollEl: null
    }
  },

  components: { TableColGroup, TableHeader, TableBody, TableScrollbar, DragPreview },

  inject: ['tableContext'],

  computed: {
    scroll: function () {
      return this.tableContext.layout.scroll
    },

    minHeight: function () {
      return this.tableContext.layout.height
    },

    isEmpty() {
      return this.tableContext.data.display.length === 0
    },

    hasScrollY: function () {
      // has fix header
      return !!(this.scroll && this.scroll.y)
    },

    hasScrollX: function () {
      // has horizontal scroll
      return !!(this.scroll && this.scroll.x)
    },

    hasSticky: function () {
      // has sticky column
      const leftOffsets = this.tableContext.sticky.leftOffsets
      const rightOffsets = this.tableContext.sticky.rightOffsets
      return Object.keys(leftOffsets).length > 0 || Object.keys(rightOffsets).length > 0
    },

    hasDraggable() {
      return !!(this.tableContext.draggable && this.tableContext.draggable.enabled)
    },

    headerHeight() {
      return this.tableContext.layout.headerHeight
    },

    tableClass: function () {
      return {
        'ui-table__table': true,
        'ui-table__table--bordered': this.tableContext.layout.bordered
      }
    },

    // Case 1 & 2 — wrapper có overflow-x khi scroll.x
    contentStyle: function () {
      let style = {}
      if (this.hasScrollX) {
        style = { overflow: 'auto hidden' }
      }

      if (this.minHeight) {
        style.minHeight = `${this.toCssSize(this.minHeight)}`
      }
      if (this.isEmpty) {
        style['--ui-table-header-height'] = this.toCssSize(this.tableContext.layout.headerHeight)
      }
      return style
    },

    // Case 1 & 2 — table style
    tableStyle: function () {
      if (this.hasScrollX && !this.isEmpty) {
        return {
          tableLayout: 'fixed',
          width: this.toCssSize(this.scroll.x),
          minWidth: '100%'
        }
      }
      return { tableLayout: 'auto' }
    },

    // Case 3 — cả header table và body table dùng chung style này
    fixedTableStyle: function () {
      return {
        tableLayout: 'fixed',
        width: this.scroll && this.scroll.x ? this.toCssSize(this.scroll.x) : undefined,
        minWidth: '100%'
      }
    },

    // Case 3 — body scroll container
    bodyHoldStyle: function () {
      const rowHeight = this.tableContext.layout.headerHeight
      const deduct = `${this.toCssSize(rowHeight)}`

      var style = {
        overflowY: 'auto',
        overflowX: 'hidden',
        maxHeight: `calc(${this.toCssSize(this.scroll.y)} - ${deduct})`,
        minHeight: this.minHeight ? `calc(${this.toCssSize(this.minHeight)} - ${deduct})` : undefined
      }
      if (this.hasScrollX) {
        style.overflowX = 'auto'
      }
      return style
    },

    hasSelectionHeader: function () {
      const hasKeys = this.tableContext.selection.selectedRowKeys.length > 0
      const hasSlot = this.tableContext.layout.hasSlotSelectionHeader

      return hasKeys && hasSlot
    }
  },
  methods: {
    handleBodyScroll(e) {
      const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget
      if (this.$refs.headerRef && !this.hasSelectionHeader) {
        this.$refs.headerRef.scrollLeft = scrollLeft
      }
      if (!this.hasScrollX) return

      this.isPingedLeft = scrollLeft > 0
      this.isPingedRight = scrollLeft < scrollWidth - clientWidth
    },
    syncScrollEl() {
      // bodyRef đổi phần tử khi chuyển giữa Case 3 (body-hold) và Case 1 & 2 (content)
      if (this.$refs.bodyRef !== this.scrollEl) this.scrollEl = this.$refs.bodyRef || null
    },
    updateScrollState() {
      if (this.$refs.bodyRef) {
        if (!this.hasScrollX) return

        const { scrollWidth, clientWidth, scrollLeft } = this.$refs.bodyRef
        this.isPingedLeft = scrollLeft > 0
        this.isPingedRight = scrollLeft < scrollWidth - clientWidth
      }
    }
  },

  watch: {
    'tableContext.data.display.length': function () {
      this.$nextTick(() => {
        this.updateScrollState()
      })
    },
    hasScrollY() {
      this.$nextTick(() => {
        this.updateScrollState()
      })
    },
    'tableContext.layout.columnWidths': function () {
      if (this.hasScrollY) {
        clearTimeout(this._columnWidthsTimer)
        this._columnWidthsTimer = setTimeout(() => {
          this.$nextTick(() => {
            this.updateScrollState()
          })
        })
      }
    },
    hasSelectionHeader: function (val) {
      if (!this.$refs.headerRef) return
      if (!val && this.$refs.bodyRef) {
        this.$refs.headerRef.scrollLeft = this.$refs.bodyRef.scrollLeft
      } else {
        this.$refs.headerRef.scrollLeft = 0
      }
    }
  },

  updated: function () {
    this.syncScrollEl()
  },

  mounted: function () {
    const self = this
    this.tableContext.draggable.getPreviewEl = function () {
      return self.$refs.dragPreview && self.$refs.dragPreview.$el
    }

    this.syncScrollEl()
    this.updateScrollState()
  }
}
</script>

<style src="./style/table-wrapper.css" scoped></style>
