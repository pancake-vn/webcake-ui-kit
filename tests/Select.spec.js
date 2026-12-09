import { WkSelect } from '../src/index.js'
import { mount } from './_utils.js'

const FRUITS = ['Apple', 'Banana', 'Cherry']
const FRUIT_OBJS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true }
]

afterEach(() => {
  document.body.innerHTML = ''
})

describe('WkSelect', () => {
  // --- single mode (default) ---

  it('renders placeholder when no value', () => {
    const w = mount(WkSelect, { props: { placeholder: 'Pick one', options: FRUITS } })
    const val = w.find('.ui-base-select__value')
    expect(val.text()).toContain('Pick one')
    expect(val.classes()).toContain('ui-base-select__value--placeholder')
  })

  it('renders selected label when value is set', () => {
    const w = mount(WkSelect, { props: { value: 'Banana', options: FRUITS } })
    const val = w.find('.ui-base-select__value')
    expect(val.text()).toContain('Banana')
    expect(val.classes()).not.toContain('ui-base-select__value--placeholder')
  })

  it('resolves label from object options', () => {
    const w = mount(WkSelect, { props: { value: 'banana', options: FRUIT_OBJS } })
    expect(w.find('.ui-base-select__value').text()).toContain('Banana')
  })

  it('normalizes string options to {value, label, disabled}', () => {
    const w = mount(WkSelect, { props: { options: FRUITS } })
    expect(w.vm.normalizedOptions[0]).toMatchObject({
      value: 'Apple',
      label: 'Apple',
      disabled: false
    })
  })

  it('normalizes object options and resolves disabled', () => {
    const w = mount(WkSelect, { props: { options: FRUIT_OBJS } })
    expect(w.vm.normalizedOptions[2]).toMatchObject({ value: 'cherry', label: 'Cherry', disabled: true })
  })

  // --- classes / state ---

  it('applies size class for all sizes', () => {
    for (const size of ['xs', 'sm', 'md', 'lg']) {
      const w = mount(WkSelect, { props: { size, options: FRUITS } })
      expect(w.find('.ui-base-select').classes()).toContain(`ui-base-select--${size}`)
    }
  })

  it('applies error class', () => {
    const w = mount(WkSelect, { props: { error: true, options: FRUITS } })
    expect(w.find('.ui-base-select').classes()).toContain('ui-base-select--error')
  })

  it('applies disabled class', () => {
    const w = mount(WkSelect, { props: { disabled: true, options: FRUITS } })
    expect(w.find('.ui-base-select').classes()).toContain('ui-base-select--disabled')
  })

  it('applies loading class and renders a spinner', () => {
    const w = mount(WkSelect, { props: { loading: true, options: FRUITS } })
    expect(w.find('.ui-base-select').classes()).toContain('ui-base-select--loading')
    expect(w.find('.ui-spinner').exists()).toBe(true)
  })

  it('renders the chevron arrow when not loading', () => {
    const w = mount(WkSelect, { props: { options: FRUITS } })
    expect(w.find('.ui-base-select__arrow').exists()).toBe(true)
  })

  // --- open / close ---

  it('opens the dropdown on click (portal appears in body)', async () => {
    const w = mount(WkSelect, { props: { options: FRUITS }, attachTo: document.body })
    await w.find('.ui-base-select').trigger('click')
    await w.vm.$nextTick()
    expect(document.body.querySelector('.ui-menu')).not.toBeNull()
    w.unmount && w.unmount()
  })

  it('does not open when disabled', async () => {
    const w = mount(WkSelect, { props: { disabled: true, options: FRUITS }, attachTo: document.body })
    await w.find('.ui-base-select').trigger('click')
    await w.vm.$nextTick()
    expect(document.body.querySelector('.ui-menu')).toBeNull()
    w.unmount && w.unmount()
  })

  it('renders option items inside the portal when open', async () => {
    const w = mount(WkSelect, { props: { options: FRUITS }, attachTo: document.body })
    await w.find('.ui-base-select').trigger('click')
    await w.vm.$nextTick()
    const items = document.body.querySelectorAll('.ui-select__options .ui-menuitem')
    expect(items.length).toBe(3)
    w.unmount && w.unmount()
  })

  // --- selection (single) ---

  it('onSelect emits update:value and change in single mode', () => {
    const w = mount(WkSelect, { props: { options: FRUITS } })
    w.vm.onSelect('Apple')
    expect(w.emitted('update:value')[0][0]).toBe('Apple')
    expect(w.emitted('change')[0][0]).toBe('Apple')
  })

  it('change payload includes the resolved option as second arg', () => {
    const w = mount(WkSelect, { props: { options: FRUIT_OBJS } })
    w.vm.onSelect('banana')
    expect(w.emitted('change')[0][1]).toMatchObject({ value: 'banana', label: 'Banana' })
  })

  it('builds displayValues from the current value', () => {
    const w = mount(WkSelect, { props: { value: 'banana', options: FRUIT_OBJS } })
    expect(w.vm.displayValues).toEqual([{ value: 'banana', label: 'Banana' }])
  })

  // --- multiple mode ---

  describe('mode=multiple', () => {
    it('applies ui-base-select--multiple class', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: [] } })
      expect(w.find('.ui-base-select').classes()).toContain('ui-base-select--multiple')
    })

    it('renders a tag per selected value', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: ['Apple', 'Cherry'] } })
      expect(w.findAll('.ui-tag').length).toBe(2)
    })

    it('onSelect adds a value and emits the array', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: ['Apple'] } })
      w.vm.onSelect('Cherry')
      expect(w.emitted('update:value')[0][0]).toEqual(['Apple', 'Cherry'])
      expect(w.emitted('change')[0][0]).toEqual(['Apple', 'Cherry'])
    })

    it('onSelect toggles off an already-selected value', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: ['Apple', 'Cherry'] } })
      w.vm.onSelect('Apple')
      expect(w.emitted('update:value')[0][0]).toEqual(['Cherry'])
    })

    it('handleDeselect removes a value and emits', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: ['Apple', 'Banana'] } })
      w.vm.handleDeselect('Apple')
      expect(w.emitted('update:value')[0][0]).toEqual(['Banana'])
    })

    it('does not mutate the original value prop array', () => {
      const val = ['Apple', 'Banana']
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: val } })
      w.vm.onSelect('Cherry')
      expect(val).toEqual(['Apple', 'Banana'])
    })

    it('renders search input in multiple mode with showSearch', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', showSearch: true, options: FRUITS, value: [] } })
      expect(w.find('.ui-base-select__search').exists()).toBe(true)
    })

    it('does not render search input without showSearch', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: [] } })
      expect(w.find('.ui-base-select__search').exists()).toBe(false)
    })
  })

  // --- searchable (single) ---

  describe('searchable', () => {
    it('renders a search input when showSearch=true', () => {
      const w = mount(WkSelect, { props: { showSearch: true, options: FRUITS } })
      expect(w.find('.ui-base-select__search').exists()).toBe(true)
    })

    it('does not render search input in plain single mode', () => {
      const w = mount(WkSelect, { props: { options: FRUITS } })
      expect(w.find('.ui-base-select__search').exists()).toBe(false)
    })

    it('onSearch sets searchValue and filters flattenOptions (case-insensitive)', () => {
      const w = mount(WkSelect, { props: { showSearch: true, options: FRUITS } })
      w.vm.onSearch('ban')
      expect(w.vm.searchValue).toBe('ban')
      expect(w.vm.flattenOptions).toHaveLength(1)
      expect(w.vm.flattenOptions[0]).toMatchObject({ value: 'Banana', label: 'Banana' })
    })

    it('flattenOptions returns all options when searchValue is empty', () => {
      const w = mount(WkSelect, { props: { showSearch: true, options: FRUITS } })
      expect(w.vm.flattenOptions.length).toBe(3)
    })
  })

  // --- tags mode ---

  describe('mode=tags', () => {
    it('applies multiple class and always renders the search input', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      expect(w.find('.ui-base-select').classes()).toContain('ui-base-select--multiple')
      expect(w.find('.ui-base-select__search').exists()).toBe(true)
    })

    it('handleEnterSearch creates a custom tag and emits', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      w.vm.handleEnterSearch('Mango')
      expect(w.emitted('update:value')[0][0]).toEqual(['Mango'])
      expect(w.vm.tagOptions.some(o => o.value === 'Mango')).toBe(true)
    })

    it('handleEnterSearch matches an existing option label and reuses its value', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUIT_OBJS, value: [] } })
      w.vm.handleEnterSearch('apple')
      // existing label "Apple" matches (case-insensitive) → emits the option's value, not the typed text
      expect(w.emitted('update:value')[0][0]).toEqual(['apple'])
    })

    it('handleEnterSearch does not emit when value already contains the tag', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: ['Apple'] } })
      w.vm.handleEnterSearch('Apple')
      expect(w.emitted('update:value')).toBeFalsy()
    })

    it('handleEnterSearch ignores empty/whitespace input', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      w.vm.handleEnterSearch('   ')
      expect(w.emitted('update:value')).toBeFalsy()
    })

    it('custom tags appear in flattenOptions (tags mode)', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      w.vm.tagOptions = [{ label: 'Mango', value: 'Mango', disabled: false }]
      expect(w.vm.flattenOptions.some(o => o.value === 'Mango')).toBe(true)
    })

    it('handleEnterSearch does not add a tag option when an existing option matches', () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      w.vm.handleEnterSearch('apple')
      expect(w.vm.tagOptions).toEqual([])
    })

    it('lists a typed tag once when it is also supplied through options', async () => {
      const w = mount(WkSelect, { props: { mode: 'tags', options: FRUITS, value: [] } })
      w.vm.handleEnterSearch('Mango')
      await w.setProps({ options: [...FRUITS, 'Mango'] })
      expect(w.vm.flattenOptions.filter(o => o.value === 'Mango')).toHaveLength(1)
    })
  })

  // --- clear ---

  it('handleClear emits null in single mode', () => {
    const w = mount(WkSelect, { props: { value: 'Apple', options: FRUITS } })
    w.vm.handleClear()
    expect(w.emitted('update:value')[0][0]).toBeNull()
    expect(w.emitted('change')[0][0]).toBeNull()
  })

  it('handleClear emits [] in multiple mode', () => {
    const w = mount(WkSelect, { props: { mode: 'multiple', value: ['Apple'], options: FRUITS } })
    w.vm.handleClear()
    expect(w.emitted('update:value')[0][0]).toEqual([])
  })

  it('handleClear resets tagOptions in tags mode', () => {
    const w = mount(WkSelect, { props: { mode: 'tags', options: [], value: ['Mango'] } })
    w.vm.tagOptions = [{ label: 'Mango', value: 'Mango', disabled: false }]
    w.vm.handleClear()
    expect(w.vm.tagOptions).toEqual([])
  })

  // --- #tag slot ---
  // Slot props passed down from BaseSelect: { item: {value,label}, size, disabled, onRemove }

  describe('#tag slot', () => {
    // Destructures every prop the child hands to the slot and renders them into data-* attrs.
    function mountWithTag(props) {
      return mount({
        components: { WkSelect },
        data() {
          return { selectProps: props, changes: [] }
        },
        template: `
          <WkSelect v-bind="selectProps" @change="changes.push($event)">
            <template #tag="{ item, size, disabled, onRemove }">
              <span
                class="custom-tag"
                :data-value="String(item.value)"
                :data-size="size"
                :data-disabled="String(disabled)"
                :data-remove-type="typeof onRemove"
              >
                <em class="custom-tag__label">{{ item.label }}</em>
                <button class="custom-tag__remove" type="button" @click.stop="onRemove(item.value)">x</button>
              </span>
            </template>
          </WkSelect>
        `
      })
    }

    it('renders the slot instead of the default WkTag, one per selected value', () => {
      const w = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple', 'Cherry'] })
      expect(w.findAll('.custom-tag').length).toBe(2)
      expect(w.findAll('.ui-tag').length).toBe(0)
    })

    it('falls back to the default WkTag when no #tag slot is provided', () => {
      const w = mount(WkSelect, { props: { mode: 'multiple', options: FRUITS, value: ['Apple'] } })
      expect(w.findAll('.ui-tag').length).toBe(1)
      expect(w.findAll('.custom-tag').length).toBe(0)
    })

    it('passes item { value, label } resolved from options', () => {
      const w = mountWithTag({ mode: 'multiple', options: FRUIT_OBJS, value: ['banana'] })
      const tag = w.find('.custom-tag')
      expect(tag.attributes('data-value')).toBe('banana')
      expect(tag.find('.custom-tag__label').text()).toBe('Banana')
    })

    it('item.label falls back to the raw value when no option matches', () => {
      const w = mountWithTag({ mode: 'tags', options: FRUITS, value: ['Mango'] })
      expect(w.find('.custom-tag__label').text()).toBe('Mango')
    })

    it('passes size derived from the select size (xs/sm -> sm, md/lg -> md)', () => {
      const expected = { xs: 'sm', sm: 'sm', md: 'md', lg: 'md' }
      Object.keys(expected).forEach(size => {
        const w = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple'], size })
        expect(w.find('.custom-tag').attributes('data-size')).toBe(expected[size])
      })
    })

    it('passes disabled=false by default and true when the select is disabled', () => {
      const enabled = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple'] })
      expect(enabled.find('.custom-tag').attributes('data-disabled')).toBe('false')
      const disabled = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple'], disabled: true })
      expect(disabled.find('.custom-tag').attributes('data-disabled')).toBe('true')
    })

    it('passes onRemove as a function', () => {
      const w = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple'] })
      expect(w.find('.custom-tag').attributes('data-remove-type')).toBe('function')
    })

    it('onRemove(item.value) deselects the value and emits change without it', async () => {
      const w = mountWithTag({ mode: 'multiple', options: FRUITS, value: ['Apple', 'Banana'] })
      await w.findAll('.custom-tag__remove')[0].trigger('click')
      expect(w.vm.changes[0]).toEqual(['Banana'])
    })

    it('renders the slot in tags mode too', () => {
      const w = mountWithTag({ mode: 'tags', options: FRUITS, value: ['Apple', 'Mango'] })
      expect(w.findAll('.custom-tag').length).toBe(2)
    })

    it('does not render the slot in single mode', () => {
      const w = mountWithTag({ options: FRUITS, value: 'Apple' })
      expect(w.findAll('.custom-tag').length).toBe(0)
    })

    it('does not render the slot when there is no value', () => {
      const w = mountWithTag({ mode: 'multiple', options: FRUITS, value: [] })
      expect(w.findAll('.custom-tag').length).toBe(0)
    })
  })
})
