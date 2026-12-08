<template>
  <span
    :class="[
      'ui-tag',
      `ui-tag--type-${type}`,
      `ui-tag--${size}`,
      { 'ui-tag--with-icon': hasIcon, 'ui-tag--active': active }
    ]"
    @click.stop="handleClick"
  >
    <span v-if="hasIcon" class="ui-tag__icon"><slot name="icon" /></span>
    <span class="ui-tag__label">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="counter > 0" class="ui-tag__counter">{{ counter }}</span>
    <button v-if="closable" class="ui-tag__close" type="button" @click.stop="$emit('close')">
      <WkiX :size="12" class="ui-tag__close-icon" />
    </button>
  </span>
</template>

<script>
import { WkiX } from '../../icons'
export default {
  name: 'Tag',
  components: { WkiX },
  props: {
    type: {
      type: String,
      default: 'outline',
      validator: function (v) {
        return ['default', 'outline'].includes(v)
      }
    },
    size: {
      type: String,
      default: 'md',
      validator: function (v) {
        return ['sm', 'md', 'lg', 'xl', 'huge'].includes(v)
      }
    },
    counter: { type: Number, default: 0 },
    closable: { type: Boolean, default: false },
    label: { type: String, default: '' },
    active: { type: Boolean, default: false },
    elRef: { type: Function, default: null }
  },
  emits: ['close', 'click'],
  mounted() {
    if (this.elRef) this.elRef(this.$el)
  },
  beforeUnmount() {
    if (this.elRef) this.elRef(null)
  },
  // eslint-disable-next-line vue/no-deprecated-destroyed-lifecycle, vue/no-dupe-keys
  beforeDestroy() {
    if (this.elRef) this.elRef(null)
  },
  computed: {
    hasIcon: function () {
      return !!((this.$scopedSlots && this.$scopedSlots['icon']) || this.$slots['icon'])
    }
  },
  methods: {
    handleClick(e) {
      this.$emit('click', e)
    }
  }
}
</script>

<style src="./tag.css" scoped></style>
