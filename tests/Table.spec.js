import { vi } from 'vitest'
import { WkTable } from '../src/index.js'
import { mount } from './_utils.js'

const COLUMNS = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age', align: 'center' }
]

const ROWS = [
  { key: '1', name: 'Alice', age: 30 },
  { key: '2', name: 'Bob', age: 25 }
]

describe('WkTable', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders root element', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    expect(w.find('.ui-table').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('renders column headers', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    const headers = w.findAll('.ui-table__header-cell')
    expect(headers.length).toBe(2)
    expect(headers[0].text()).toContain('Name')
    expect(headers[1].text()).toContain('Age')
    w.unmount && w.unmount()
  })

  it('renders row data', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    const rows = w.findAll('.ui-table__row')
    expect(rows.length).toBe(2)
    expect(rows[0].text()).toContain('Alice')
    expect(rows[1].text()).toContain('Bob')
    w.unmount && w.unmount()
  })

  it('adds bordered class when bordered=true', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, bordered: true } })
    expect(w.find('.ui-table__table--bordered').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('shows empty state when dataSource is empty', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: [] } })
    expect(w.find('.ui-table__empty').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('does not show empty state when data exists', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    expect(w.find('.ui-table__empty').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('shows loading overlay when loading=true', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, loading: true } })
    expect(w.find('.ui-table__loading-overlay').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('adds selection column when rowSelection provided', () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: [], onChange: () => {} }
      }
    })
    const headers = w.findAll('.ui-table__header-cell')
    expect(headers.length).toBe(3)
    w.unmount && w.unmount()
  })

  it('renders bodyCell slot content', () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ columns: COLUMNS, rows: ROWS }),
      template: `
        <WkTable :columns="columns" :data-source="rows">
          <template #bodyCell="{ column, text }">
            <span v-if="column.dataIndex === 'name'" class="custom-name">{{ text }}</span>
          </template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    expect(w.find('.custom-name').exists()).toBe(true)
    expect(w.find('.custom-name').text()).toBe('Alice')
    w.unmount && w.unmount()
  })

  it('passes record to bodyCell slot', () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ columns: COLUMNS, rows: ROWS }),
      template: `
        <WkTable :columns="columns" :data-source="rows">
          <template #bodyCell="{ column, record }">
            <span v-if="column.dataIndex === 'name'" :data-key="record.key" class="record-cell">{{ record.name }}</span>
          </template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    expect(w.find('.record-cell').attributes('data-key')).toBe('1')
    w.unmount && w.unmount()
  })

  it('updates displayed rows when dataSource changes', async () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    expect(w.findAll('.ui-table__row').length).toBe(2)
    await w.setProps({ dataSource: [{ key: '3', name: 'Carol', age: 22 }] })
    expect(w.findAll('.ui-table__row').length).toBe(1)
    expect(w.find('.ui-table__row').text()).toContain('Carol')
    w.unmount && w.unmount()
  })
})

describe('WkTable — row selection', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('marks selected rows with --selected class', async () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: ['1'], onChange: () => {} }
      }
    })
    await w.vm.$nextTick()
    const rows = w.findAll('.ui-table__row')
    expect(rows[0].classes()).toContain('ui-table__row--selected')
    expect(rows[1].classes()).not.toContain('ui-table__row--selected')
    w.unmount && w.unmount()
  })

  it('does not mark rows when selectedRowKeys is empty', () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: [], onChange: () => {} }
      }
    })
    expect(w.find('.ui-table__row--selected').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('updates row selected state when selectedRowKeys prop changes', async () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: [] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `<WkTable :columns="cols" :data-source="rows" :row-selection="rs" />`
    }
    const w = mount(Harness)
    await w.vm.$nextTick()
    expect(w.find('.ui-table__row--selected').exists()).toBe(false)
    w.vm.keys = ['2']
    await w.vm.$nextTick()
    const rows = w.findAll('.ui-table__row')
    expect(rows[0].classes()).not.toContain('ui-table__row--selected')
    expect(rows[1].classes()).toContain('ui-table__row--selected')
    w.unmount && w.unmount()
  })

  it('hideSelectAll hides header checkbox', () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: [], onChange: () => {}, hideSelectAll: true }
      }
    })
    expect(w.find('.ui-table__header .wrapper-option').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('shows header checkbox when hideSelectAll is false', () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: [], onChange: () => {}, hideSelectAll: false }
      }
    })
    expect(w.find('.ui-table__header .wrapper-option').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('selectionHeader slot is hidden when no rows selected', () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: [] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `
        <WkTable :columns="cols" :data-source="rows" :row-selection="rs">
          <template #selectionHeader><span class="bulk-label">bulk</span></template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    expect(w.find('.bulk-label').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('selectionHeader slot is visible when rows are selected', async () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: ['1'] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `
        <WkTable :columns="cols" :data-source="rows" :row-selection="rs">
          <template #selectionHeader><span class="bulk-label">bulk</span></template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    await w.vm.$nextTick()
    expect(w.find('.bulk-label').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('selectionHeader slot appears when selectedRowKeys changes from empty to non-empty', async () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: [] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `
        <WkTable :columns="cols" :data-source="rows" :row-selection="rs">
          <template #selectionHeader><span class="bulk-label">bulk</span></template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    expect(w.find('.bulk-label').exists()).toBe(false)
    w.vm.keys = ['1']
    await w.vm.$nextTick()
    expect(w.find('.bulk-label').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('selectionHeader slot disappears when selectedRowKeys is cleared externally', async () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: ['1'] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `
        <WkTable :columns="cols" :data-source="rows" :row-selection="rs">
          <template #selectionHeader><span class="bulk-label">bulk</span></template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    await w.vm.$nextTick()
    expect(w.find('.bulk-label').exists()).toBe(true)
    w.vm.keys = []
    await w.vm.$nextTick()
    expect(w.find('.bulk-label').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('bulk th has --bulk class when selectionHeader is active', async () => {
    const Harness = {
      components: { WkTable },
      data: () => ({ cols: COLUMNS, rows: ROWS, keys: ['1'] }),
      computed: {
        rs() {
          return {
            selectedRowKeys: this.keys,
            onChange: k => {
              this.keys = k
            }
          }
        }
      },
      template: `
        <WkTable :columns="cols" :data-source="rows" :row-selection="rs">
          <template #selectionHeader><span class="bulk-label">bulk</span></template>
        </WkTable>
      `
    }
    const w = mount(Harness)
    await w.vm.$nextTick()
    expect(w.find('.ui-table__header-cell--bulk').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('does not enter bulk mode without #selectionHeader slot even when rows selected', async () => {
    const w = mount(WkTable, {
      props: {
        columns: COLUMNS,
        dataSource: ROWS,
        rowSelection: { selectedRowKeys: ['1'], onChange: () => {} }
      }
    })
    await w.vm.$nextTick()
    expect(w.find('.ui-table__header-cell--bulk').exists()).toBe(false)
    w.unmount && w.unmount()
  })
})

const CB_COLUMNS = [
  { title: 'Name', dataIndex: 'name', key: 'name', width: 200 },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 80 }
]

const CB_DATA = [
  { key: '1', name: 'Alice', age: 30 },
  { key: '2', name: 'Bob', age: 25 },
  { key: '3', name: 'Carol', age: 28 },
  { key: '4', name: 'David', age: 34 }
]

const CB_TREE = [
  {
    key: 'p',
    name: 'Parent',
    age: 50,
    children: [
      { key: 'c1', name: 'Child 1', age: 20 },
      { key: 'c2', name: 'Child 2', age: 21 },
      { key: 'c3', name: 'Child 3', age: 22 }
    ]
  }
]

const MINUS_PATH = 'path[d="M5 12h14"]'

async function mountTable({ selected = [], getCheckboxProps, dataSource = CB_DATA, extra = {}, props = {} } = {}) {
  const spies = { onChange: [], onSelect: [], onSelectAll: [] }
  let w
  const build = keys => ({
    selectedRowKeys: keys,
    getCheckboxProps,
    onChange(next, rows) {
      spies.onChange.push([next, rows])
      w.setProps({ rowSelection: build(next) })
    },
    onSelect(record, checked, rows) {
      spies.onSelect.push([record, checked, rows])
    },
    onSelectAll(checked, rows, changeRows) {
      spies.onSelectAll.push([checked, rows, changeRows])
    },
    ...extra
  })
  w = mount(WkTable, {
    props: { columns: CB_COLUMNS, dataSource, rowSelection: build(selected), ...props }
  })
  await w.vm.$nextTick()
  return { w, spies }
}

const headerInput = w => w.find('thead input[type="checkbox"]')
const rowInputs = w => w.findAll('tbody input[type="checkbox"]')

describe('WkTable rowSelection.getCheckboxProps', () => {
  it('renders row checkboxes without getCheckboxProps', async () => {
    const { w } = await mountTable()
    expect(rowInputs(w)).toHaveLength(CB_DATA.length)
    rowInputs(w).forEach(i => expect(i.attributes('disabled')).toBeUndefined())
  })

  it('calls getCheckboxProps exactly once per row', async () => {
    const getCheckboxProps = vi.fn(() => ({}))
    await mountTable({ getCheckboxProps })
    expect(getCheckboxProps).toHaveBeenCalledTimes(CB_DATA.length)
  })

  it('disables an individual row and ignores clicks on it', async () => {
    const { w, spies } = await mountTable({
      getCheckboxProps: r => ({ disabled: r.key === '2' })
    })
    const inputs = rowInputs(w)
    expect(inputs[0].attributes('disabled')).toBeUndefined()
    expect(inputs[1].attributes('disabled')).toBeDefined()
    expect(w.findAll('tbody .ui-checkbox')[1].classes()).toContain('ui-checkbox--disabled')

    await inputs[1].setChecked(true)
    expect(spies.onChange).toHaveLength(0)

    await inputs[0].setChecked(true)
    expect(spies.onChange).toHaveLength(1)
    expect(spies.onChange[0][0]).toEqual(['1'])
  })

  it('passes extra attrs such as name through to the input', async () => {
    const { w } = await mountTable({
      getCheckboxProps: r => ({ name: 'user-' + r.key })
    })
    const inputs = rowInputs(w)
    expect(inputs[0].attributes('name')).toBe('user-1')
    expect(inputs[3].attributes('name')).toBe('user-4')
  })

  it('does not let checked / defaultChecked / modelValue override selectedRowKeys', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { w } = await mountTable({
      selected: ['2'],
      getCheckboxProps: r => ({ checked: r.key === '1', defaultChecked: true, modelValue: true })
    })
    const inputs = rowInputs(w)
    expect(inputs.map(i => i.element.checked)).toEqual([false, true, false, false])
    warn.mockRestore()
  })

  it('rebuilds props when rowSelection changes', async () => {
    const { w } = await mountTable({ getCheckboxProps: () => ({}) })
    expect(rowInputs(w)[0].attributes('disabled')).toBeUndefined()
    await w.setProps({
      rowSelection: {
        selectedRowKeys: [],
        getCheckboxProps: r => ({ disabled: r.key === '1' })
      }
    })
    expect(rowInputs(w)[0].attributes('disabled')).toBeDefined()
  })

  it('rebuilds props when dataSource changes', async () => {
    const { w } = await mountTable({
      getCheckboxProps: r => ({ disabled: r.age > 29 })
    })
    expect(rowInputs(w).map(i => i.attributes('disabled') !== undefined)).toEqual([true, false, false, true])
    await w.setProps({ dataSource: [{ key: '9', name: 'Zed', age: 40 }] })
    expect(rowInputs(w)).toHaveLength(1)
    expect(rowInputs(w)[0].attributes('disabled')).toBeDefined()
  })
})

describe('WkTable select all with disabled rows', () => {
  it('header is disabled when there is no data', async () => {
    const { w } = await mountTable({ dataSource: [] })
    expect(headerInput(w).attributes('disabled')).toBeDefined()
  })

  it('header is enabled when at least one row is enabled', async () => {
    const { w } = await mountTable({
      getCheckboxProps: r => ({ disabled: r.key !== '1' })
    })
    expect(headerInput(w).attributes('disabled')).toBeUndefined()
  })

  it('header is disabled when every row is disabled', async () => {
    const { w, spies } = await mountTable({
      getCheckboxProps: () => ({ disabled: true })
    })
    expect(headerInput(w).attributes('disabled')).toBeDefined()
    await headerInput(w).setChecked(true)
    expect(spies.onChange).toHaveLength(0)
  })

  it('all disabled but pre-selected: header reflects full selection', async () => {
    const { w } = await mountTable({
      selected: ['1', '2', '3', '4'],
      getCheckboxProps: () => ({ disabled: true })
    })
    expect(headerInput(w).attributes('disabled')).toBeDefined()
    expect(headerInput(w).element.checked).toBe(true)
    expect(w.find('thead ' + MINUS_PATH).exists()).toBe(false)
  })

  it('all disabled and partially pre-selected: header shows minus', async () => {
    const { w } = await mountTable({
      selected: ['1'],
      getCheckboxProps: () => ({ disabled: true })
    })
    expect(headerInput(w).element.checked).toBe(true)
    expect(w.find('thead ' + MINUS_PATH).exists()).toBe(true)
  })

  it('select all only adds enabled keys and keeps disabled keys already selected', async () => {
    const { w, spies } = await mountTable({
      selected: ['2'],
      getCheckboxProps: r => ({ disabled: r.key === '2' || r.key === '3' })
    })
    await headerInput(w).setChecked(true)

    expect(spies.onChange).toHaveLength(1)
    expect(spies.onChange[0][0].slice().sort()).toEqual(['1', '2', '4'])
    expect(spies.onSelectAll).toHaveLength(1)
    const [checked, rows, changeRows] = spies.onSelectAll[0]
    expect(checked).toBe(true)
    expect(rows.map(r => r.key).sort()).toEqual(['1', '2', '4'])
    expect(changeRows.map(r => r.key).sort()).toEqual(['1', '4'])
  })

  it('select all never selects disabled rows that were not selected', async () => {
    const { w, spies } = await mountTable({
      getCheckboxProps: r => ({ disabled: r.key === '3' })
    })
    await headerInput(w).setChecked(true)
    expect(spies.onChange[0][0].slice().sort()).toEqual(['1', '2', '4'])
  })

  it('unselect all removes only enabled keys and keeps selected disabled keys', async () => {
    const { w, spies } = await mountTable({
      selected: ['1', '2', '3', '4'],
      getCheckboxProps: r => ({ disabled: r.key === '2' })
    })
    expect(headerInput(w).element.checked).toBe(true)
    expect(w.find('thead ' + MINUS_PATH).exists()).toBe(false)

    await headerInput(w).setChecked(false)

    expect(spies.onChange).toHaveLength(1)
    expect(spies.onChange[0][0]).toEqual(['2'])
    expect(spies.onSelectAll).toHaveLength(1)
    const [checked, rows, changeRows] = spies.onSelectAll[0]
    expect(checked).toBe(false)
    expect(rows.map(r => r.key)).toEqual(['2'])
    expect(changeRows.map(r => r.key).sort()).toEqual(['1', '3', '4'])
  })

  it('unselect all without disabled rows yields empty selection and empty selectedRows', async () => {
    const { w, spies } = await mountTable({ selected: ['1', '2', '3', '4'] })
    await headerInput(w).setChecked(false)
    expect(spies.onChange[0][0]).toEqual([])
    expect(spies.onSelectAll[0][0]).toBe(false)
    expect(spies.onSelectAll[0][1]).toEqual([])
    expect(spies.onSelectAll[0][2]).toHaveLength(4)
  })

  it('only selected disabled rows: header is not checked (computed from enabled rows)', async () => {
    const { w } = await mountTable({
      selected: ['2'],
      getCheckboxProps: r => ({ disabled: r.key === '2' })
    })
    expect(headerInput(w).element.checked).toBe(false)
  })

  it('some enabled rows selected: header shows minus', async () => {
    const { w } = await mountTable({
      selected: ['1'],
      getCheckboxProps: r => ({ disabled: r.key === '2' })
    })
    expect(headerInput(w).element.checked).toBe(true)
    expect(w.find('thead ' + MINUS_PATH).exists()).toBe(true)
  })
})

describe('WkTable tree cascade with disabled children', () => {
  const treeProps = {
    childrenField: 'children',
    defaultExpandAll: true
  }

  it('checking a parent skips disabled descendants', async () => {
    const { w, spies } = await mountTable({
      dataSource: CB_TREE,
      props: treeProps,
      extra: { checkStrictly: false },
      getCheckboxProps: r => ({ disabled: r.key === 'c2' })
    })
    await rowInputs(w)[0].setChecked(true)
    expect(spies.onChange[0][0].slice().sort()).toEqual(['c1', 'c3', 'p'])
  })

  it('unchecking a parent keeps disabled descendants that were selected', async () => {
    const { w, spies } = await mountTable({
      dataSource: CB_TREE,
      props: treeProps,
      selected: ['p', 'c1', 'c2', 'c3'],
      extra: { checkStrictly: false },
      getCheckboxProps: r => ({ disabled: r.key === 'c2' })
    })
    await rowInputs(w)[0].setChecked(false)
    expect(spies.onChange[0][0]).toEqual(['c2'])
  })
})

describe('WkTable — overlay scrollbar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  const flush = async w => {
    await w.vm.$nextTick()
    await w.vm.$nextTick()
  }

  // jsdom không có layout → giả số đo của vùng cuộn
  const stubScrollMetrics = (el, { client, scroll, pos = 0, axis = 'y' }) => {
    const state = { pos }
    const [clientKey, scrollKey, posKey] =
      axis === 'y' ? ['clientHeight', 'scrollHeight', 'scrollTop'] : ['clientWidth', 'scrollWidth', 'scrollLeft']
    Object.defineProperty(el, clientKey, { configurable: true, get: () => client })
    Object.defineProperty(el, scrollKey, { configurable: true, get: () => scroll })
    Object.defineProperty(el, posKey, {
      configurable: true,
      get: () => state.pos,
      set: v => {
        state.pos = v
      }
    })
    return state
  }

  it('renders no overlay scrollbar without scroll prop', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS } })
    expect(w.find('.ui-table__scrollbar').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('renders vertical scrollbar as sibling of body-hold when scroll.y is set', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, scroll: { y: 200 } } })
    const wrapper = w.find('.ui-table__wrapper').element
    const bodyHold = w.find('.ui-table__body-hold').element
    const bar = w.find('.ui-table__scrollbar--vertical').element
    expect(bar.parentElement).toBe(wrapper)
    expect(bar.parentElement).toBe(bodyHold.parentElement)
    expect(w.find('.ui-table__scrollbar--horizontal').exists()).toBe(false)
    // không còn cột/ô giả để bù chiều rộng scrollbar native
    expect(w.find('.ui-table__scrollbar-cell').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('renders horizontal scrollbar too when scroll.x is set', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, scroll: { x: 800, y: 200 } } })
    expect(w.find('.ui-table__scrollbar--vertical').exists()).toBe(true)
    expect(w.find('.ui-table__scrollbar--horizontal').exists()).toBe(true)
    w.unmount && w.unmount()
  })

  it('renders horizontal scrollbar for scroll.x only (no scroll.y)', () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, scroll: { x: 800 } } })
    expect(w.find('.ui-table__scrollbar--horizontal').exists()).toBe(true)
    expect(w.find('.ui-table__scrollbar--vertical').exists()).toBe(false)
    w.unmount && w.unmount()
  })

  it('shows thumb sized and positioned from scroll metrics, hides when content fits', async () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, scroll: { y: 200 } } })
    await flush(w)
    const body = w.find('.ui-table__body-hold').element
    const bar = w.find('.ui-table__scrollbar--vertical').element
    const thumb = w.find('.ui-table__scrollbar-thumb').element

    const state = stubScrollMetrics(body, { client: 100, scroll: 400 })
    body.dispatchEvent(new Event('scroll'))
    await w.vm.$nextTick()
    expect(bar.style.display).not.toBe('none')
    // thumb = client² / scroll = 25px, ở đầu track
    expect(thumb.style.height).toBe('25px')
    expect(thumb.style.transform).toBe('translateY(0px)')

    // cuộn tới cuối → thumb ở cuối track (client - thumb = 75px)
    state.pos = 300
    body.dispatchEvent(new Event('scroll'))
    await w.vm.$nextTick()
    expect(thumb.style.transform).toBe('translateY(75px)')

    // nội dung vừa khung → ẩn
    stubScrollMetrics(body, { client: 100, scroll: 100 })
    body.dispatchEvent(new Event('scroll'))
    await w.vm.$nextTick()
    expect(bar.style.display).toBe('none')
    w.unmount && w.unmount()
  })

  it('scrolls the body when dragging the thumb', async () => {
    const w = mount(WkTable, { props: { columns: COLUMNS, dataSource: ROWS, scroll: { y: 200 } } })
    await flush(w)
    const body = w.find('.ui-table__body-hold').element
    const state = stubScrollMetrics(body, { client: 100, scroll: 400 })
    body.dispatchEvent(new Event('scroll'))
    await w.vm.$nextTick()

    await w.find('.ui-table__scrollbar-thumb').trigger('pointerdown', { clientY: 0, button: 0 })
    // ratio = (400 - 100) / (100 - 25) = 4 → kéo 10px = cuộn 40px
    window.dispatchEvent(new MouseEvent('pointermove', { clientY: 10 }))
    expect(state.pos).toBe(40)
    window.dispatchEvent(new MouseEvent('pointerup'))
    window.dispatchEvent(new MouseEvent('pointermove', { clientY: 50 }))
    expect(state.pos).toBe(40)
    w.unmount && w.unmount()
  })
})
