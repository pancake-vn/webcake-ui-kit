import { WkLightbox } from '../src/index.js'
import { mount } from './_utils.js'

const ITEMS = [
  { src: 'a.jpg', alt: 'A' },
  { src: 'b.png', alt: 'B', thumbnail: 'b-thumb.png' },
  { src: 'c.mp4', poster: 'c-poster.jpg' }
]

const q = sel => document.body.querySelector(sel)
const qa = sel => Array.from(document.body.querySelectorAll(sel))

async function open(props = {}) {
  const w = mount(WkLightbox, { props: { open: true, items: ITEMS, ...props } })
  await w.vm.$nextTick()
  return w
}

function key(k) {
  q('.ui-lightbox').dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }))
}

describe('WkLightbox', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders nothing when closed', () => {
    const w = mount(WkLightbox, { props: { open: false, items: ITEMS } })
    expect(q('.ui-lightbox')).toBeNull()
    w.unmount()
  })

  it('renders the current image into the portal root when open', async () => {
    const w = await open()
    expect(q('#wk-portal-root .ui-lightbox')).not.toBeNull()
    const img = q('.ui-lightbox__media--image')
    expect(img.getAttribute('src')).toBe('a.jpg')
    expect(img.getAttribute('alt')).toBe('A')
    w.unmount()
  })

  it('applies animation class for every value', async () => {
    for (const animation of ['slide', 'fade', 'scale']) {
      const w = await open({ animation })
      expect(q('.ui-lightbox').classList.contains(`ui-lightbox--${animation}`)).toBe(true)
      w.unmount()
      document.body.innerHTML = ''
    }
  })

  it('renders video items (explicit type or by extension) with poster and controls', async () => {
    const w = await open({ index: 2 })
    const video = q('video.ui-lightbox__media--video')
    expect(video).not.toBeNull()
    expect(video.getAttribute('src')).toBe('c.mp4')
    expect(video.getAttribute('poster')).toBe('c-poster.jpg')
    expect(video.hasAttribute('controls')).toBe(true)
    w.unmount()
  })

  it('button_nav: next/prev emit index-change; disabled at edges without loop', async () => {
    const w = await open({ navigation: 'button_nav' })
    const prev = q('[aria-label="Previous"]')
    const next = q('[aria-label="Next"]')
    expect(prev.disabled).toBe(true)
    next.click()
    await w.vm.$nextTick()
    expect(w.emitted('index-change')[0]).toEqual([1])
    expect(q('.ui-lightbox__media--image').getAttribute('src')).toBe('b.png')
    expect(q('.ui-lightbox__thumbnav')).toBeNull()
    w.unmount()
  })

  it('loop wraps from first to last on prev', async () => {
    const w = await open({ loop: true })
    q('[aria-label="Previous"]').click()
    await w.vm.$nextTick()
    expect(w.emitted('index-change')[0]).toEqual([2])
    w.unmount()
  })

  it('thumb_nav: renders a thumb per item, marks active, and jumps on click', async () => {
    const w = await open({ navigation: 'thumb_nav' })
    expect(q('[aria-label="Next"]')).toBeNull()
    const thumbs = qa('.ui-lightbox__thumb')
    expect(thumbs.length).toBe(3)
    expect(thumbs[0].classList.contains('ui-lightbox__thumb--active')).toBe(true)
    // thumbnail > src; video falls back to poster and shows a play badge
    expect(thumbs[1].querySelector('img').getAttribute('src')).toBe('b-thumb.png')
    expect(thumbs[2].querySelector('img').getAttribute('src')).toBe('c-poster.jpg')
    expect(thumbs[2].querySelector('.ui-lightbox__thumb-play')).not.toBeNull()
    thumbs[2].click()
    await w.vm.$nextTick()
    expect(w.emitted('index-change')[0]).toEqual([2])
    expect(qa('.ui-lightbox__thumb')[2].classList.contains('ui-lightbox__thumb--active')).toBe(true)
    w.unmount()
  })

  it('supports both navigations via array and hides nav for a single item', async () => {
    const w = await open({ navigation: ['button_nav', 'thumb_nav'] })
    expect(q('[aria-label="Next"]')).not.toBeNull()
    expect(q('.ui-lightbox__thumbnav')).not.toBeNull()
    w.unmount()
    document.body.innerHTML = ''
    const w2 = await open({ navigation: ['button_nav', 'thumb_nav'], items: [ITEMS[0]] })
    expect(q('[aria-label="Next"]')).toBeNull()
    expect(q('.ui-lightbox__thumbnav')).toBeNull()
    w2.unmount()
  })

  it('close button emits close, change(false) and update:modelValue(false)', async () => {
    const w = await open()
    q('[aria-label="Close"]').click()
    await w.vm.$nextTick()
    expect(w.emitted('close')).toBeTruthy()
    expect(w.emitted('change')[0]).toEqual([false])
    expect(w.emitted('update:modelValue')[0]).toEqual([false])
    w.unmount()
  })

  it('mask click closes only when maskClosable', async () => {
    const w = await open()
    q('.ui-lightbox__overlay').click()
    expect(w.emitted('close')).toBeTruthy()
    w.unmount()
    document.body.innerHTML = ''
    const w2 = await open({ maskClosable: false })
    q('.ui-lightbox__overlay').click()
    expect(w2.emitted('close')).toBeFalsy()
    w2.unmount()
  })

  it('keyboard: arrows navigate, Esc closes; disabled when keyboard=false', async () => {
    const w = await open()
    key('ArrowRight')
    key('ArrowLeft')
    key('Escape')
    expect(w.emitted('index-change').map(e => e[0])).toEqual([1, 0])
    expect(w.emitted('close')).toBeTruthy()
    w.unmount()
    document.body.innerHTML = ''
    const w2 = await open({ keyboard: false })
    key('ArrowRight')
    key('Escape')
    expect(w2.emitted('index-change')).toBeFalsy()
    expect(w2.emitted('close')).toBeFalsy()
    w2.unmount()
  })

  it('syncs with the index prop without emitting', async () => {
    const w = await open()
    await w.setProps({ index: 1 })
    expect(q('.ui-lightbox__media--image').getAttribute('src')).toBe('b.png')
    expect(w.emitted('index-change')).toBeFalsy()
    w.unmount()
  })

  it('renders the scoped item slot', async () => {
    const Harness = {
      components: { WkLightbox },
      data: () => ({ items: ITEMS }),
      template: `
        <WkLightbox :open="true" :items="items">
          <template #item="{ item, index }"><p class="custom">{{ index }}-{{ item.alt }}</p></template>
        </WkLightbox>
      `
    }
    const w = mount(Harness)
    await w.vm.$nextTick()
    expect(q('.custom').textContent).toBe('0-A')
    expect(q('.ui-lightbox__media')).toBeNull()
    w.unmount()
  })
})
