import { WkSelectTree } from '../src/index.js'
import { mount } from './_utils.js'

const TREE = [
  {
    value: 'fe',
    label: 'Frontend',
    children: [
      { value: 'react', label: 'React' },
      { value: 'vue', label: 'Vue' }
    ]
  },
  {
    value: 'be',
    label: 'Backend',
    children: [
      { value: 'node', label: 'Node' },
      { value: 'py', label: 'Python', disabled: true }
    ]
  }
]

const keysOf = nodes => nodes.map(n => n.key)

afterEach(() => {
  document.body.innerHTML = ''
})

describe('WkSelectTree', () => {
  // --- flatten / expand ---

  it('renders only root nodes when collapsed', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    expect(keysOf(w.vm.flattenNodes)).toEqual(['fe', 'be'])
    expect(w.vm.flattenNodes.every(n => n.level === 0)).toBe(true)
  })

  it('marks parents as having children and non-leaf', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    const fe = w.vm.flattenNodes.find(n => n.key === 'fe')
    expect(fe.hasChildren).toBe(true)
    expect(fe.isLeaf).toBe(false)
  })

  it('defaultExpandAll expands every parent', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, defaultExpandAll: true } })
    expect(w.vm.expandedKeys).toEqual(expect.arrayContaining(['fe', 'be']))
    expect(keysOf(w.vm.flattenNodes)).toEqual(['fe', 'react', 'vue', 'be', 'node', 'py'])
  })

  it('onExpand toggles a key and emits tree-expand', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    w.vm.onExpand('fe')
    expect(w.vm.expandedKeys).toEqual(['fe'])
    expect(w.emitted('tree-expand')[0][0]).toEqual(['fe'])
    expect(keysOf(w.vm.flattenNodes)).toEqual(['fe', 'react', 'vue', 'be'])
    w.vm.onExpand('fe')
    expect(w.vm.expandedKeys).toEqual([])
  })

  // --- single select ---

  it('single select commits the value and emits change + select', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    w.vm.onSelect('react')
    expect(w.emitted('update:value')[0][0]).toBe('react')
    expect(w.emitted('change')[0][0]).toBe('react')
    expect(w.emitted('select')[0][0]).toBe('react')
  })

  it('ignores clicks on disabled nodes', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    w.vm.onSelect('py')
    expect(w.emitted('update:value')).toBeFalsy()
  })

  it('builds displayValues (value → label) from current value', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, value: 'react' } })
    expect(w.vm.displayValues).toEqual([{ value: 'react', label: 'React' }])
  })

  // --- multiple ---

  it('multiple select adds a key to the array', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, multiple: true } })
    w.vm.onSelect('react')
    expect(w.emitted('update:value')[0][0]).toEqual(['react'])
  })

  it('multiple select toggles an already-selected key off', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, multiple: true, value: ['react'] } })
    w.vm.onSelect('react')
    expect(w.emitted('update:value')[0][0]).toEqual([])
  })

  // --- checkable (cascade) ---

  it('treeCheckable: checking a parent checks all leaf descendants (SHOW_CHILD default)', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, treeCheckable: true } })
    w.vm.onCheck('fe')
    expect(w.emitted('update:value')[0][0]).toEqual(['react', 'vue'])
  })

  it('treeCheckable: checkState marks the parent checked when all children are checked', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, treeCheckable: true, value: ['react', 'vue'] } })
    expect(w.vm.checkState.checked.has('fe')).toBe(true)
  })

  it('treeCheckable: half-checks a parent when only some children are checked', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, treeCheckable: true, value: ['react'] } })
    expect(w.vm.checkState.half.has('fe')).toBe(true)
    expect(w.vm.checkState.checked.has('fe')).toBe(false)
  })

  it('checkStrictly: toggles only the clicked key, no cascade', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, treeCheckable: true, checkStrictly: true } })
    w.vm.onCheck('fe')
    expect(w.emitted('update:value')[0][0]).toEqual(['fe'])
  })

  // --- showCheckedStrategy ---

  it('SHOW_PARENT collapses fully-checked children into the parent key', () => {
    const w = mount(WkSelectTree, {
      props: { treeData: TREE, treeCheckable: true, showCheckedStrategy: 'SHOW_PARENT' }
    })
    w.vm.onCheck('fe')
    expect(w.emitted('update:value')[0][0]).toEqual(['fe'])
  })

  it('SHOW_ALL stores both children and parent keys', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, treeCheckable: true, showCheckedStrategy: 'SHOW_ALL' } })
    w.vm.onCheck('fe')
    expect(w.emitted('update:value')[0][0]).toEqual(expect.arrayContaining(['react', 'vue', 'fe']))
  })

  // --- search ---

  it('onSearch filters nodes and keeps the ancestor path, auto-expanding it', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    w.vm.onSearch('react')
    expect(w.vm.searchValue).toBe('react')
    expect(keysOf(w.vm.flattenNodes)).toEqual(['fe', 'react'])
  })

  it('onSearch with no match yields an empty flatten list', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE } })
    w.vm.onSearch('zzz')
    expect(w.vm.flattenNodes).toEqual([])
  })

  // --- clear / deselect ---

  it('handleClear resets to null in single mode', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, value: 'react' } })
    w.vm.handleClear()
    expect(w.emitted('update:value')[0][0]).toBeNull()
    expect(w.vm.searchValue).toBe('')
  })

  it('handleClear resets to [] in multiple mode', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, multiple: true, value: ['react'] } })
    w.vm.handleClear()
    expect(w.emitted('update:value')[0][0]).toEqual([])
  })

  it('handleDeselect removes a value in multiple mode', () => {
    const w = mount(WkSelectTree, { props: { treeData: TREE, multiple: true, value: ['react', 'vue'] } })
    w.vm.handleDeselect('react')
    expect(w.emitted('update:value')[0][0]).toEqual(['vue'])
  })

  // --- #tag slot ---
  // Slot props passed down from BaseSelect: { item: {value,label}, size, disabled, onRemove }

  describe('#tag slot', () => {
    function mountWithTag(props) {
      return mount({
        components: { WkSelectTree },
        data() {
          return { selectProps: props, changes: [] }
        },
        template: `
          <WkSelectTree v-bind="selectProps" @change="changes.push($event)">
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
          </WkSelectTree>
        `
      })
    }

    it('renders the slot instead of the default WkTag, one per selected value', () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['react', 'vue'] })
      expect(w.findAll('.custom-tag').length).toBe(2)
      expect(w.findAll('.ui-tag').length).toBe(0)
    })

    it('falls back to the default WkTag when no #tag slot is provided', () => {
      const w = mount(WkSelectTree, { props: { treeData: TREE, multiple: true, value: ['react'] } })
      expect(w.findAll('.ui-tag').length).toBe(1)
      expect(w.findAll('.custom-tag').length).toBe(0)
    })

    it('passes item { value, label } resolved from the tree node', () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['node'] })
      const tag = w.find('.custom-tag')
      expect(tag.attributes('data-value')).toBe('node')
      expect(tag.find('.custom-tag__label').text()).toBe('Node')
    })

    it('item.label respects fieldNames', () => {
      const data = [{ id: 1, name: 'One' }]
      const w = mountWithTag({
        treeData: data,
        multiple: true,
        value: [1],
        fieldNames: { label: 'name', value: 'id', children: 'children' }
      })
      expect(w.find('.custom-tag__label').text()).toBe('One')
    })

    it('item.label falls back to the raw value for unknown keys', () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['ghost'] })
      expect(w.find('.custom-tag__label').text()).toBe('ghost')
    })

    it('passes size and disabled', () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['react'], size: 'xs' })
      expect(w.find('.custom-tag').attributes('data-size')).toBe('sm')
      expect(w.find('.custom-tag').attributes('data-disabled')).toBe('false')

      const d = mountWithTag({ treeData: TREE, multiple: true, value: ['react'], disabled: true })
      expect(d.find('.custom-tag').attributes('data-disabled')).toBe('true')
    })

    it('passes onRemove as a function', () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['react'] })
      expect(w.find('.custom-tag').attributes('data-remove-type')).toBe('function')
    })

    it('onRemove(item.value) removes the value in multiple mode', async () => {
      const w = mountWithTag({ treeData: TREE, multiple: true, value: ['react', 'vue'] })
      await w.findAll('.custom-tag__remove')[0].trigger('click')
      expect(w.vm.changes[0]).toEqual(['vue'])
    })

    it('onRemove(item.value) un-checks the node in treeCheckable mode', async () => {
      const w = mountWithTag({ treeData: TREE, treeCheckable: true, value: ['react', 'vue'] })
      await w.findAll('.custom-tag__remove')[0].trigger('click')
      expect(w.vm.changes[0]).toEqual(['vue'])
    })

    it('renders the slot in treeCheckable mode', () => {
      const w = mountWithTag({ treeData: TREE, treeCheckable: true, value: ['react', 'vue'] })
      expect(w.findAll('.custom-tag').length).toBe(2)
    })

    it('does not render the slot in single mode', () => {
      const w = mountWithTag({ treeData: TREE, value: 'react' })
      expect(w.findAll('.custom-tag').length).toBe(0)
    })
  })
})
