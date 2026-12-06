<template>
  <div
    :class="[
      'ui-field',
      `ui-field--${layout}`,
      layout === 'horizontal' && `ui-field--align-${align}`,
      required && 'ui-field--required',
      isError && 'ui-field--error'
    ]"
  >
    <div
      v-if="hasLabel"
      class="ui-field__label"
      :style="layout === 'horizontal' ? { flexBasis: normalizedLabelWidth, width: normalizedLabelWidth } : null"
    >
      <slot name="label">{{ label }}</slot>
    </div>
    <div class="ui-field__body">
      <div class="ui-field__control">
        <slot></slot>
      </div>
      <div v-if="hasMessage" class="ui-field__message">
        <span v-if="showMessageIcon" class="ui-field__message-icon" aria-hidden="true">
          <slot name="message-icon">
            <WkiCircleQuestionMark :size="14" />
          </slot>
        </span>
        <span class="ui-field__message-text">
          <slot name="message">{{ isError ? errorText : helpText }}</slot>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { WkiCircleQuestionMark } from '../../icons'
export default {
  name: 'Field',
  components: {
    WkiCircleQuestionMark
  },
  props: {
    layout: {
      type: String,
      default: 'vertical',
      validator: v => ['vertical', 'horizontal'].includes(v)
    },
    label: { type: String, default: '' },
    required: { type: Boolean, default: false },
    helpText: { type: String, default: '' },
    errorText: { type: String, default: '' },
    showMessageIcon: { type: Boolean, default: true },
    labelWidth: { type: [String, Number], default: '120px' },
    align: {
      type: String,
      default: 'center',
      validator: v => ['start', 'center'].includes(v)
    }
  },
  emits: [],
  computed: {
    hasLabel() {
      return !!this.label || !!((this.$scopedSlots && this.$scopedSlots.label) || this.$slots.label)
    },
    isError() {
      return !!this.errorText
    },
    hasMessage() {
      return (
        !!this.errorText ||
        !!this.helpText ||
        !!((this.$scopedSlots && this.$scopedSlots.message) || this.$slots.message)
      )
    },
    normalizedLabelWidth() {
      return typeof this.labelWidth === 'number' ? `${this.labelWidth}px` : this.labelWidth
    }
  }
}
</script>

<style src="./field.css" scoped></style>
