import WkLightbox from '../../src/components/lightbox/Lightbox.vue'
import WkButton from '../../src/components/button/Button.vue'

const ANIMATIONS = ['slide', 'fade', 'scale']
const NAVIGATIONS = {
  button_nav: 'button_nav',
  thumb_nav: 'thumb_nav',
  both: ['button_nav', 'thumb_nav'],
  none: []
}

const ITEMS = [
  { src: 'https://picsum.photos/seed/webcake-tree/900/1200', alt: 'Tree' },
  { src: 'https://picsum.photos/seed/webcake-lake/1600/900', alt: 'Lake' },
  {
    type: 'video',
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    poster: 'https://picsum.photos/seed/webcake-flower/1200/800'
  },
  { src: 'https://picsum.photos/seed/webcake-hill/1200/800', alt: 'Hill' }
]

export default {
  title: 'Overlays/Lightbox',
  component: WkLightbox,
  argTypes: {
    animation: { control: { type: 'inline-radio' }, options: ANIMATIONS },
    navigation: {
      control: { type: 'select' },
      options: Object.keys(NAVIGATIONS),
      mapping: NAVIGATIONS
    },
    index: { control: { type: 'number', min: 0, max: ITEMS.length - 1 } },
    loop: { control: 'boolean' },
    keyboard: { control: 'boolean' },
    maskClosable: { control: 'boolean' },
    autoplayVideo: { control: 'boolean' },
    onClose: { action: 'close' },
    'onIndex-change': { action: 'index-change' }
  },
  parameters: {
    docs: {
      description: {
        component:
          'Full-screen media viewer for images and videos. Animations: `slide`, `fade`, `scale`. ' +
          'Navigation: `button_nav` (prev/next buttons), `thumb_nav` (thumbnail strip), or both as an array. ' +
          'Items are `{ src, type?: "image" | "video", thumbnail?, poster?, alt? }` — `type` is auto-detected from ' +
          'the file extension when omitted. Keyboard: Esc closes, ←/→ navigate. Touch: swipe left/right. ' +
          'Dual-compat v-model: Vue 2 binds `open`, Vue 3 binds `modelValue`.'
      }
    }
  }
}

const Template = args => ({
  components: { WkLightbox, WkButton },
  data() {
    return { open: false }
  },
  computed: {
    bound() {
      return args
    }
  },
  template: `
    <div>
      <WkButton variant="primary" @click="open = true">Open lightbox</WkButton>
      <WkLightbox v-model="open" v-bind="bound" />
    </div>
  `
})

export const Primary = Template.bind({})
Primary.args = { items: ITEMS, animation: 'slide', navigation: 'button_nav' }

export const AllVariants = () => ({
  components: { WkLightbox, WkButton },
  data() {
    return { open: false, animation: 'slide', animations: ANIMATIONS, items: ITEMS }
  },
  methods: {
    show(a) {
      this.animation = a
      this.open = true
    }
  },
  template: `
    <div style="display: flex; gap: 8px">
      <WkButton v-for="a in animations" :key="a" variant="outline" @click="show(a)">{{ a }}</WkButton>
      <WkLightbox v-model="open" :items="items" :animation="animation" :navigation="['button_nav', 'thumb_nav']" />
    </div>
  `
})

export const Matrix = () => ({
  components: { WkLightbox, WkButton },
  data() {
    return {
      open: false,
      animation: 'slide',
      navKey: 'button_nav',
      animations: ANIMATIONS,
      navs: Object.keys(NAVIGATIONS),
      items: ITEMS
    }
  },
  computed: {
    navigation() {
      return NAVIGATIONS[this.navKey]
    }
  },
  methods: {
    show(a, n) {
      this.animation = a
      this.navKey = n
      this.open = true
    }
  },
  template: `
    <div style="display: grid; grid-template-columns: repeat(4, max-content); gap: 8px">
      <template v-for="a in animations" :key="a">
        <WkButton v-for="n in navs" :key="a + n" variant="outline" size="sm" @click="show(a, n)">
          {{ a }} · {{ n }}
        </WkButton>
      </template>
      <WkLightbox v-model="open" :items="items" :animation="animation" :navigation="navigation" loop />
    </div>
  `
})

export const Video = Template.bind({})
Video.args = {
  items: ITEMS.filter(i => i.type === 'video').concat(ITEMS[0]),
  navigation: 'thumb_nav',
  animation: 'fade',
  autoplayVideo: true
}

// Every accepted item shape in one list — rendered as JSON next to the trigger so the data contract is visible.
const ITEMS_DATA_SHAPE = [
  // 1. Plain URL string → treated as { src } (image).
  'https://picsum.photos/seed/webcake-string/1200/800',
  // 2. Image object — `alt` for a11y, `thumbnail` for a lighter thumb in thumb_nav (falls back to `src`).
  {
    src: 'https://picsum.photos/seed/webcake-full/1600/1000',
    thumbnail: 'https://picsum.photos/seed/webcake-full/96/96',
    alt: 'Image with a separate thumbnail'
  },
  // 3. Video with explicit `type` — `poster` is the first frame and the thumb fallback.
  {
    type: 'video',
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    poster: 'https://picsum.photos/seed/webcake-poster/1200/800'
  },
  // 4. Video auto-detected from extension (.mp4/.webm/.ogg/.mov/.m4v) — no `type`, no `poster`
  //    → thumb shows only the play badge.
  { src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm' },
  // 5. Force image even when the URL is ambiguous (e.g. CDN without extension).
  { type: 'image', src: 'https://picsum.photos/seed/webcake-cdn/1200/800', alt: 'Explicit image type' }
]

export const ItemsDataShape = () => ({
  components: { WkLightbox, WkButton },
  data() {
    return { open: false, index: 0, items: ITEMS_DATA_SHAPE }
  },
  computed: {
    json() {
      return JSON.stringify(this.items, null, 2)
    }
  },
  methods: {
    show(i) {
      this.index = i
      this.open = true
    }
  },
  template: `
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div style="display: flex; flex-wrap: wrap; gap: 8px">
        <WkButton v-for="(_, i) in items" :key="i" variant="outline" size="sm" @click="show(i)">
          Open item #{{ i + 1 }}
        </WkButton>
      </div>
      <pre style="margin: 0; padding: 12px; font-size: 12px; line-height: 1.5; background: var(--secondary-bg); border-radius: 8px; overflow: auto">{{ json }}</pre>
      <WkLightbox
        v-model="open"
        :items="items"
        :index="index"
        :navigation="['button_nav', 'thumb_nav']"
        @index-change="index = $event"
      />
    </div>
  `
})
ItemsDataShape.parameters = {
  docs: {
    description: {
      story:
        '`items` accepts plain URL strings or objects:\n\n' +
        '| Field | Type | Required | Notes |\n' +
        '| --- | --- | --- | --- |\n' +
        '| `src` | `string` | ✅ | Image or video URL. |\n' +
        "| `type` | `'image' \\| 'video'` | – | Auto-detected from the extension (`.mp4/.webm/.ogg/.mov/.m4v` → video). |\n" +
        '| `thumbnail` | `string` | – | Thumb for `thumb_nav`. Fallback: `poster` (video) or `src` (image). |\n' +
        '| `poster` | `string` | – | Video only — first-frame image. |\n' +
        '| `alt` | `string` | – | Alt text for the image and its thumb. |\n\n' +
        'Extra fields are passed through untouched and are available in the `#item="{ item, index }"` slot.'
    }
  }
}

export const CustomItemSlot = () => ({
  components: { WkLightbox, WkButton },
  data() {
    return { open: false, items: ITEMS.filter(i => i.type !== 'video') }
  },
  template: `
    <div>
      <WkButton variant="primary" @click="open = true">Open with custom slot</WkButton>
      <WkLightbox v-model="open" :items="items" animation="scale" :navigation="['button_nav', 'thumb_nav']">
        <template #item="{ item, index }">
          <figure style="margin: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; max-height: 100%">
            <img :src="item.src" :alt="item.alt" style="max-width: 100%; max-height: calc(100% - 32px); border-radius: 8px" />
            <figcaption style="color: white">{{ index + 1 }} / {{ items.length }} — {{ item.alt }}</figcaption>
          </figure>
        </template>
      </WkLightbox>
    </div>
  `
})

export const FocusVisible = Template.bind({})
FocusVisible.args = { items: ITEMS, navigation: ['button_nav', 'thumb_nav'] }
FocusVisible.parameters = {
  docs: {
    description: {
      story:
        'Open the lightbox, then press Tab to move through the close button, prev/next buttons, and thumbnails — ' +
        'each shows the focus ring.'
    }
  }
}
