<template>
  <th
    :class="[
      'ui-table__header-cell',
      isSelectionCol && 'ui-table__header-cell--selection',
      isLastItem && 'ui-table__header-cell--last',
      column.fixed && `ui-table__cell--fixed-${column.fixed}`,
      isLastFixedLeft && 'ui-table__cell--fixed-left__last',
      isFirstFixedRight && 'ui-table__cell--fixed-right__first'
    ]"
    :style="cellStyle"
  >
    <div v-if="isSelectionCol && !isHideSelectAll" class="wrapper-option">
      <Checkbox
        :checked="hasChecked"
        :disabled="isDisplayEmpty || allDisabled"
        @change="onCheckAll"
        :iconType="isCheckAll ? 'default' : 'minus'"
      />
    </div>

    <span v-else :class="[column.ellipsis && 'ui-table__header-cell--ellipsis']">{{ column.title }}</span>

    <slot name="drag-handle"></slot>
  </th>
</template>

<script>
import Checkbox from '../../checkbox/Checkbox.vue'
import { SELECTION_COLUMN } from '../constants.js'
import { toCssSize } from '../../../utils/common.js'

export default {
  name: 'TableHeaderCell',
  components: { Checkbox },
  inject: ['tableContext'],
  props: {
    column: { type: Object, required: true },
    isLastItem: { type: Boolean, default: false },
    offset: { type: [Number, String], default: 0 }
  },
  computed: {
    isHideSelectAll: function () {
      return !!this.tableContext.selection.hideSelectAll
    },
    isSelectionCol: function () {
      return this.column.type === SELECTION_COLUMN
    },
    isDisplayEmpty: function () {
      return this.tableContext.data.display.length === 0
    },
    allKeys: function () {
      var key = this.tableContext.layout.rowKey
      return this.tableContext.data.display.map(function (r) {
        return r[key]
      })
    },
    enabledKeys: function () {
      var map = this.tableContext.selection.checkboxPropsMap
      return this.allKeys.filter(function (k) {
        var p = map.get(k)
        return !(p && p.disabled)
      })
    },
    allDisabled: function () {
      return this.allKeys.length > 0 && this.enabledKeys.length === 0
    },
    targetKeys: function () {
      return this.allDisabled ? this.allKeys : this.enabledKeys
    },
    hasChecked: function () {
      var selected = this.tableContext.selection.selectedRowKeys
      return this.targetKeys.some(function (k) {
        return selected.indexOf(k) !== -1
      })
    },
    isCheckAll: function () {
      var selected = this.tableContext.selection.selectedRowKeys
      return (
        this.targetKeys.length > 0 &&
        this.targetKeys.every(function (k) {
          return selected.indexOf(k) !== -1
        })
      )
    },
    isLastFixedLeft: function () {
      if (this.column.fixed !== 'left') return false
      const cols = this.tableContext.columns.flat
      let lastKey = null
      for (let i = 0; i < cols.length; i++) {
        if (cols[i].fixed === 'left') lastKey = cols[i].key
      }
      return lastKey === this.column.key
    },
    isFirstFixedRight: function () {
      if (this.column.fixed !== 'right') return false
      const cols = this.tableContext.columns.flat
      for (let i = 0; i < cols.length; i++) {
        if (cols[i].fixed === 'right') return cols[i].key === this.column.key
      }
      return false
    },
    cellStyle: function () {
      const res = { textAlign: this.column.align }
      if (this.column.fixed) {
        if (this.column.fixed === 'left') {
          res.left = toCssSize(this.offset)
        } else if (this.column.fixed === 'right') {
          res.right = toCssSize(this.offset)
        }
        res.position = 'sticky'
      }
      return res
    }
  },
  methods: {
    onCheckAll: function () {
      if (this.allDisabled) return
      const enabledKeys = this.enabledKeys
      const current = this.tableContext.selection.selectedRowKeys

      if (this.isCheckAll) {
        const keys = current.filter(function (k) {
          return enabledKeys.indexOf(k) === -1
        })
        this.tableContext.actions.select(keys, { type: 'none', selected: false })
      } else {
        const keys = current.slice()
        for (let i = 0; i < enabledKeys.length; i++) {
          if (keys.indexOf(enabledKeys[i]) === -1) keys.push(enabledKeys[i])
        }
        this.tableContext.actions.select(keys, { type: 'all', selected: true })
      }
    }
  }
}
</script>
