/* eslint-disable vue/no-unused-components */
<template>
  <div :class="['app', isDark && 'dark']">
    <div class="page">
      <header class="page__header">
        <div class="page__header-text">
          <h1>Webcake UI Kit</h1>
          <p>Button + Checkbox showcase. Tab through controls to see focus rings; hover to see hover bg.</p>
        </div>
        <WkButton
          variant="outline"
          roundness="round"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="isDark = !isDark"
        >
          <svg v-if="isDark" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="1.75" />
            <path
              d="M10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.2 4.2l1 1M14.8 14.8l1 1M4.2 15.8l1-1M14.8 5.2l1-1"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
          <svg v-else viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 11.5a6.5 6.5 0 0 1-7.5-7.5 6.5 6.5 0 1 0 7.5 7.5z"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linejoin="round"
            />
          </svg>
        </WkButton>
      </header>

      <section class="section">
        <h2>Select V2 <WkiSettings :size="16" color="red" /></h2>
        <WkSelect
          showSearch
          :value="selectV2"
          @change="handleSelectV2Change"
          optionSize="sm"
          :overlayWidth="300"
          placement="bottom-end"
          size="xs"
          class="flsdfsdfsdf"
        >
          <WkSelectOption v-for="(option, idx) in fieldOptions" :value="option.value" :key="idx" :label="option.label">
            <template #prefix>
              <div>
                <img
                  :src="'https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80'"
                  style="width: 16px; height: 16px; object-fit: contain; flex-shrink: 0"
                />
              </div>
            </template>
            {{ option.label }}
          </WkSelectOption>
          <template #icon>
            <WkiSettings :size="16" color="red" />
          </template>
        </WkSelect>
      </section>

      <section class="section">
        <h2>Select Tree</h2>
        <div style="display: flex; flex-direction: column; gap: 24px; max-width: 360px">
          <div>
            <p style="font-size: 12px; color: var(--muted-fg); margin-bottom: 6px">Single — default expand all</p>
            <WkSelectTree
              :value="stSingle"
              :tree-data="stTreeData"
              :treeCheckable="true"
              show-search
              default-expand-all
              placeholder="Chọn khu vực"
              @change="stSingle = $event"
            />
            <code style="font-size: 11px">{{ stSingle }}</code>
          </div>

          <div>
            <p style="font-size: 12px; color: var(--muted-fg); margin-bottom: 6px">Multiple checkbox — SHOW_PARENT</p>
            <WkSelectTree
              :value="stChecked"
              :tree-data="stTreeData"
              tree-checkable
              show-checked-strategy="SHOW_PARENT"
              default-expand-all
              placeholder="Chọn nhiều"
              @change="stChecked = $event"
            />
            <code style="font-size: 11px">{{ JSON.stringify(stChecked) }}</code>
          </div>

          <div>
            <p style="font-size: 12px; color: var(--muted-fg); margin-bottom: 6px">
              Multiple checkbox — SHOW_CHILD + search
            </p>
            <WkSelectTree
              :value="stCheckedChild"
              :tree-data="stTreeData"
              tree-checkable
              show-checked-strategy="SHOW_CHILD"
              show-search
              placeholder="Tìm kiếm..."
              @change="stCheckedChild = $event"
            />
            <code style="font-size: 11px">{{ JSON.stringify(stCheckedChild) }}</code>
          </div>

          <div>
            <p style="font-size: 12px; color: var(--muted-fg); margin-bottom: 6px">checkStrictly (không cascade)</p>
            <WkSelectTree
              :value="stStrict"
              :tree-data="stTreeData"
              tree-checkable
              check-strictly
              default-expand-all
              placeholder="Chọn độc lập"
              size="sm"
              @change="stStrict = $event"
            />
            <code style="font-size: 11px">{{ JSON.stringify(stStrict) }}</code>
          </div>

          <div>
            <p style="font-size: 12px; color: var(--muted-fg); margin-bottom: 6px">
              treeNodeSelectable=false (click cha = expand)
            </p>
            <WkSelectTree
              :value="stParentExpand"
              :tree-data="stTreeData"
              :tree-node-selectable="false"
              default-expand-all
              placeholder="Chỉ chọn leaf"
              @change="stParentExpand = $event"
            />
            <code style="font-size: 11px">{{ stParentExpand }}</code>
          </div>
        </div>
      </section>

      <section>
        <WkButton @click="openDialog = true">
          <template #icon>
            <WkiSection />
          </template>
        </WkButton>
        <WkDialog
          centered
          :open="openDialog"
          @cancel="openDialog = false"
          @ok="handleOk"
          :confirmLoading="loading"
          width="1000"
          fullscreen
          :title="'Sửa sản phẩm'"
          :subText="'Sản phẩm abc'"
          back
        >
          <div>
            <WkButton @click="openDialog2 = true">
              <template #icon>
                <WkiSection />
              </template>
            </WkButton>

            <WkTooltip
              side="right"
              title="To learn more about how this works, check out the docs. If you have any questions, please reach out to us."
              :max-width="205"
            >
              <WkButton variant="outline">Export File</WkButton>
            </WkTooltip>
          </div>
        </WkDialog>
        <WkDialog :open="openDialog2" @cancel="openDialog2 = false" @ok="openDialog2 = false" :zIndex="2000">
          <template #header>
            <div>Dialog 22222</div>
          </template>
          <p>abcccc</p>
          <WkButton variant="outline" @click="msgInfo">Info</WkButton>
        </WkDialog>
      </section>

      <section class="section">
        <h2>Typography</h2>
        <WkTypography variant="heading-1">Heading 1 — the quick brown fox</WkTypography>
        <WkTypography variant="heading-2">Heading 2 — the quick brown fox</WkTypography>
        <WkTypography variant="heading-3">Heading 3 — the quick brown fox</WkTypography>
        <WkTypography variant="heading-4">Heading 4 — the quick brown fox</WkTypography>
        <WkTypography variant="paragraph-large">Paragraph Large — body copy at 18px.</WkTypography>
        <WkTypography variant="paragraph-regular">Paragraph Regular — body copy at 16px.</WkTypography>
        <WkTypography variant="paragraph-regular" weight="medium">Paragraph Regular (medium) — 500.</WkTypography>
        <WkTypography variant="paragraph-regular" weight="bold">Paragraph Regular (bold) — 600.</WkTypography>
        <WkTypography variant="paragraph-small">Paragraph Small — 14px.</WkTypography>
        <WkTypography variant="paragraph-mini">Paragraph Mini — 12px.</WkTypography>
        <WkTypography variant="caption">CAPTION — 14px with tracking.</WkTypography>
        <WkTypography variant="caption-mini">CAPTION MINI — 10px.</WkTypography>
        <WkTypography variant="monospaced">monospaced — const code = true</WkTypography>
        <WkTypography variant="paragraph-regular" color="muted-fg">Color: muted-fg</WkTypography>
        <WkTypography variant="paragraph-regular" color="destructive">Color: destructive</WkTypography>
        <WkTypography variant="paragraph-regular" align="center">Aligned center</WkTypography>
        <WkTypography variant="paragraph-regular" align="right">Aligned right</WkTypography>
        <WkTypography variant="heading-3" as="div">heading-3 rendered as &lt;div&gt; via as prop</WkTypography>
      </section>

      <section class="section">
        <h2>Avatar</h2>
        <div class="row">
          <WkAvatar name="CN" />
          <WkAvatar name="CN" size="small" />
          <WkAvatar name="CN" size="tiny" />
          <WkAvatar name="CN" size="extra-tiny" />
          <WkAvatar name="CN" roundness="roundrect" />
          <WkAvatar name="CN" roundness="roundrect" size="small" />
          <WkAvatar name="CN" online />
          <WkAvatar src="https://i.pravatar.cc/80?img=12" alt="User 1" />
          <WkAvatar src="https://i.pravatar.cc/80?img=14" alt="User 2" roundness="roundrect" />
          <WkAvatar src="https://i.pravatar.cc/80?img=15" alt="User 3" online />
          <!-- <WkAvatar src="https://broken-url-fallback-test.invalid/x.png" alt="Falls back to initials" name="FB" /> -->
        </div>
      </section>

      <section class="section">
        <h2>Avatar Stack</h2>
        <div class="stack">
          <span class="row__item">3 items, no overflow</span>
          <WkAvatarStack :items="avatarStackItems.slice(0, 3)" />
          <span class="row__item">10 items, max=3 → shows 3 + “+7”</span>
          <WkAvatarStack :items="avatarStackItems" :max="3" />
          <span class="row__item">Size = small, 10 items, max=4</span>
          <WkAvatarStack :items="avatarStackItems" :max="4" size="small" />
          <span class="row__item">Custom overflow slot (uppercase label)</span>
          <WkAvatarStack :items="avatarStackItems" :max="2">
            <template #overflow="{ count }">+{{ count }} more</template>
          </WkAvatarStack>
          <span class="row__item">animation = pulse (whole stack)</span>
          <WkAvatarStack :items="avatarStackItems" :max="3" animation="pulse" />
          <span class="row__item">animation = bounce (whole stack)</span>
          <WkAvatarStack :items="avatarStackItems" :max="3" animation="bounce" />
          <span class="row__item">animation = ring (whole stack)</span>
          <WkAvatarStack :items="avatarStackItems" :max="3" animation="ring" />
        </div>
      </section>

      <section class="section">
        <h2>Empty — variants</h2>
        <div class="empty-grid">
          <div v-for="v in emptyVariants" :key="v" class="empty-cell">
            <span class="row__item">{{ v }}</span>
            <WkEmpty :variant="v" title="Title" description="Description">
              <template #media>
                <WkEmptyIcon>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.5" />
                    <path d="M4 10h16" stroke="currentColor" stroke-width="1.5" />
                  </svg>
                </WkEmptyIcon>
              </template>
              <WkButton>Button</WkButton>
              <a href="#" class="empty-link" @click.prevent>Link</a>
            </WkEmpty>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Empty — example states</h2>
        <div class="empty-grid">
          <div class="empty-cell">
            <WkEmpty
              variant="outline-dashed"
              title="Cloud Storage Empty"
              description="Upload files to your cloud storage to access them anywhere."
            >
              <template #media>
                <WkEmptyIcon>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M7 18a4 4 0 1 1 .9-7.9A6 6 0 0 1 18 11a3.5 3.5 0 0 1 0 7H7Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M12 14v-4m0 0-2 2m2-2 2 2"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </WkEmptyIcon>
              </template>
              <WkButton>Upload Files</WkButton>
            </WkEmpty>
          </div>
          <div class="empty-cell">
            <WkEmpty
              variant="background"
              title="No Notifications"
              description="You're all caught up. New notifications will appear here."
            >
              <template #media>
                <WkEmptyIcon>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M6 9a6 6 0 1 1 12 0v3l1.5 3h-15L6 12V9Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linejoin="round"
                    />
                    <path d="M10 18a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  </svg>
                </WkEmptyIcon>
              </template>
              <WkButton variant="outline">Refresh</WkButton>
            </WkEmpty>
          </div>
          <div class="empty-cell">
            <WkEmpty
              title="User Offline"
              description="This user is currently offline. You can leave a message to notify them or try again later."
            >
              <template #media>
                <WkAvatar src="https://i.pravatar.cc/80?img=12" alt="" />
              </template>
              <WkButton>Leave Message</WkButton>
            </WkEmpty>
          </div>
          <div class="empty-cell">
            <WkEmpty title="No Team Members" description="Invite your team to collaborate on this project.">
              <template #media>
                <WkAvatarStack :items="avatarStackItems.slice(0, 3)" />
              </template>
              <WkButton>Invite Members</WkButton>
            </WkEmpty>
          </div>
          <div class="empty-cell">
            <WkEmpty
              title="404 — Not Found"
              description="The page you're looking for doesn't exist. Try searching for what you need below."
            />
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Field — Vertical layout (wraps existing inputs)</h2>
        <div class="field-grid">
          <WkField label="Label">
            <WkInput v-model="fieldText" placeholder="Value" />
          </WkField>
          <WkField label="Label">
            <WkSelect :value="fieldSelect" :options="fieldOptions" @change="fieldSelect = $event" />
          </WkField>
          <WkField label="Label" align="start">
            <WkRadioGroup :value="fieldRadio" :options="fieldOptions" @change="fieldRadio = $event" />
          </WkField>
          <WkField label="Label" align="start">
            <textarea class="field-textarea" placeholder="Type your message here." />
          </WkField>
          <WkField label="Label" align="start">
            <div class="field-checkbox-list">
              <WkCheckboxGroup label="Option 1" :checked="true" />
              <WkCheckboxGroup label="Option 2" />
              <WkCheckboxGroup label="Option 3" />
            </div>
          </WkField>
          <WkField label="Label">
            <WkSlider :value="fieldSlider" @change="fieldSlider = $event" />
          </WkField>
        </div>
      </section>

      <section class="section">
        <h2>Field — Horizontal layout</h2>
        <div class="field-grid">
          <WkField layout="horizontal" label="Label">
            <WkInput v-model="fieldText" placeholder="Value" />
          </WkField>
          <WkField layout="horizontal" label="Label">
            <WkSelect :value="fieldSelect" :options="fieldOptions" @change="fieldSelect = $event" />
          </WkField>
          <WkField layout="horizontal" label="Label" align="start">
            <WkRadioGroup
              :value="fieldRadio"
              :options="fieldOptions.slice(0, 2)"
              direction="horizontal"
              @change="fieldRadio = $event"
            />
          </WkField>
          <WkField layout="horizontal" label="Label" align="start">
            <textarea class="field-textarea" placeholder="Type your message here." />
          </WkField>
          <WkField layout="horizontal" label="Label" align="start">
            <div class="field-checkbox-list">
              <WkCheckboxGroup label="Option 1" />
              <WkCheckboxGroup label="Option 2" />
              <WkCheckboxGroup label="Option 3" />
            </div>
          </WkField>
          <WkField layout="horizontal" label="Label">
            <WkSlider :value="fieldSlider" @change="fieldSlider = $event" />
          </WkField>
        </div>
      </section>

      <section class="section">
        <h2>Field — example states</h2>
        <div class="field-form">
          <WkField label="Name" required error-text="This field is require">
            <WkInput placeholder="Enter your name..." :error="true" />
          </WkField>
          <WkField label="E-mail address" help-text="This field is require">
            <WkInput placeholder="Enter your e-mail address..." />
          </WkField>
          <WkField label="Category">
            <WkSelect :options="fieldOptions" />
          </WkField>
          <WkField label="Message" align="start">
            <textarea class="field-textarea" placeholder="Type your message here." />
          </WkField>
        </div>
        <div class="field-form field-form--horizontal">
          <WkField layout="horizontal" label="Width">
            <WkInput placeholder="Value" />
          </WkField>
          <WkField layout="horizontal" label="Max. width">
            <WkInput placeholder="Value" />
          </WkField>
          <WkField layout="horizontal" label="Height">
            <WkInput placeholder="Value" />
          </WkField>
          <WkField layout="horizontal" label="Max. height">
            <WkInput placeholder="Value" />
          </WkField>
        </div>
      </section>

      <section class="section">
        <h2>Tooltip — sides (hover the boxes, or toggle 'open' to pin)</h2>
        <div class="tooltip-grid">
          <div v-for="s in tooltipSides" :key="s" class="tooltip-cell">
            <span class="row__item">side = {{ s }}</span>
            <WkTooltip :side="s" title="Tooltip text" :open="tooltipsPinned">
              <span class="tooltip-anchor" tabindex="0">Hover me</span>
            </WkTooltip>
          </div>
        </div>
        <div class="row">
          <label class="row__item">
            <input type="checkbox" v-model="tooltipsPinned" />
            Pin all tooltips open (showcase mode)
          </label>
        </div>
      </section>

      <section class="section">
        <h2>Tooltip — examples</h2>
        <div class="tooltip-examples">
          <WkTooltip side="top" title="Add to library" :open="tooltipsPinned">
            <button class="tooltip-icon-button" type="button" aria-label="Add to library">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </button>
          </WkTooltip>
          <WkTooltip
            side="right"
            title="To learn more about how this works, check out the docs. If you have any questions, please reach out to us."
            :max-width="205"
          >
            <WkButton variant="outline">Export File</WkButton>
          </WkTooltip>
        </div>
      </section>

      <section class="section">
        <h2>Tooltip — color & arrow</h2>

        <WkiAArrowDown color="var(--green-500)" fill="var(--green-500)" />
        <WkiAArrowUp color="var(--blue-500)" :size="64" :stroke-width="1" />

        <WkDropdown :items="dropdownItems">
          <WkButton>Dropdown</WkButton>
        </WkDropdown>
      </section>

      <section class="section">
        <h2>Table V2 — base (header + body)</h2>

        <WkButton @click="toggleData">Toggle Data</WkButton>

        <WkTable
          bordered
          enableFixedLeft
          :columns="tableV2Columns"
          :data-source="testTable"
          :scroll="{ y: 300, x: 2000 }"
          :rowSelection="rowSelection"
          :custom-row="tableV2CustomRow"
          :rowDraggable="rowDraggable"
          :custom-header-row="tableV2CustomHeaderRow"
          :emptyText="'sjdfljskdfljs'"
        >
          <template #bodyCell="{ column, text, record }">
            <template v-if="column.dataIndex === 'name'">
              <div style="display: flex; align-items: center; gap: 8px">
                <WkAvatar :src="record ? record.avatar : ''" :name="record ? record.name : ''" size="small" />
                <span class="truncate">{{ text }}</span>
              </div>
            </template>
            <template v-else-if="column.dataIndex === 'status'">
              <WkBadge :variant="text === 'Active' ? 'primary' : 'secondary'" :label="text" />
            </template>
            <template v-else-if="column.dataIndex === 'action'">
              <WkDropdown :items="tableV2ActionItems">
                <WkTooltip title="Actions" side="top">
                  <button
                    type="button"
                    style="
                      background: none;
                      border: none;
                      cursor: pointer;
                      padding: 4px 8px;
                      border-radius: 4px;
                      color: var(--fg);
                      font-size: 18px;
                      line-height: 1;
                    "
                  >
                    ···
                  </button>
                </WkTooltip>
              </WkDropdown>
            </template>
          </template>
        </WkTable>

        <!-- <WkSelect :value="'solid'" size="xs" optionSize="sm" class="w-full">
          <WkSelectOption value="none">slect</WkSelectOption>
          <WkSelectOption value="solid">Solid</WkSelectOption>
          <WkSelectOption value="dashed">Dashed</WkSelectOption>
          <WkSelectOption value="dotted">Dotted</WkSelectOption>
          <WkSelectOption value="double">Double</WkSelectOption>
          <WkSelectOption value="groove">Groove</WkSelectOption>
          <WkSelectOption value="outset">Outset</WkSelectOption>
          <WkSelectOption value="ridge">Ridge</WkSelectOption>
        </WkSelect> -->

        <WkSelect
          size="xs"
          optionSize="sm"
          showChecked
          :value="selectSearchable"
          :options="eventPromotionOptions"
          searchable
          placeholder="Type to search"
          @change="selectSearchable = $event"
        />
      </section>

      <section class="section">
        <h2>Table — Tree Data</h2>
        <WkTable
          bordered
          :columns="treeTableColumns"
          :data-source="treeTableData"
          children-field="children"
          default-expand-all
          row-key="key"
        >
          <template #bodyCell="{ column, text }">
            <template v-if="column.dataIndex === 'status'">
              <WkBadge :variant="text === 'Active' ? 'primary' : 'secondary'" :label="text" />
            </template>
          </template>
        </WkTable>
      </section>

      <section class="section">
        <h2>Table — Tree Data + Selection</h2>
        <WkTable
          bordered
          :columns="treeTableColumns"
          :data-source="treeTableData"
          children-field="children"
          default-expand-all
          row-key="key"
          :rowSelection="treeRowSelection"
        >
          <template #bodyCell="{ column, text }">
            <template v-if="column.dataIndex === 'status'">
              <WkBadge :variant="text === 'Active' ? 'primary' : 'secondary'" :label="text" />
            </template>
          </template>
        </WkTable>
      </section>

      <section class="section">
        <h2>Table — Tree Data + Draggable</h2>
        <WkTable
          bordered
          :columns="treeTableColumns"
          :data-source="treeTableDataDraggable"
          children-field="children"
          default-expand-all
          row-key="key"
          :rowDraggable="treeRowDraggable"
        >
          <template #bodyCell="{ column, text }">
            <template v-if="column.dataIndex === 'status'">
              <WkBadge :variant="text === 'Active' ? 'primary' : 'secondary'" :label="text" />
            </template>
          </template>
        </WkTable>
      </section>

      <section class="section">
        <h2>Textarea — size × roundness, states</h2>
        <div style="display: flex; gap: 64px; align-items: flex-start">
          <div style="display: flex; flex-direction: column; gap: 16px; width: 320px">
            <span style="font-size: 12px; color: #9747ff">Roundness: Default</span>
            <WkTextarea placeholder="Type your message here." />
            <WkTextarea value="Value" />
            <WkTextarea error value="Value" />
            <WkTextarea disabled value="Value" />
            <WkTextarea size="mini" placeholder="Mini · type your message here." />
            <WkTextarea size="mini" value="Mini value" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 16px; width: 320px">
            <span style="font-size: 12px; color: #9747ff">Roundness: Round</span>
            <WkTextarea roundness="round" placeholder="Type your message here." />
            <WkTextarea roundness="round" value="Value" />
            <WkTextarea roundness="round" error value="Value" />
            <WkTextarea roundness="round" disabled value="Value" />
            <WkTextarea roundness="round" size="mini" placeholder="Mini · type your message here." />
            <WkTextarea roundness="round" size="mini" value="Mini value" />
          </div>
        </div>

        <h2 style="margin-top: 24px">Textarea — v-model + non-resizable</h2>
        <div style="display: flex; flex-direction: column; gap: 12px; width: 320px">
          <WkTextarea v-model="textareaModel" placeholder="Edit me" />
          <p>Model: {{ textareaModel }}</p>
          <WkTextarea :resizable="false" value="Resize handle disabled" />
        </div>
      </section>

      <section class="section">
        <h2>Alert — types</h2>
        <div class="alert-examples">
          <WkAlert
            v-for="t in alertTypes"
            :key="t"
            :type="t"
            title="Item added successfully"
            description="This is an alert with icon, title and description."
          />
        </div>
      </section>

      <section class="section">
        <h2>Alert — action &amp; closable</h2>
        <div class="alert-examples">
          <WkAlert type="neutral" title="Item added successfully" description="Line 2" closable @close="onAlertClose" />
          <WkAlert type="neutral" title="Item added successfully">
            <template #action>
              <WkButton variant="ghost" size="xs">Label</WkButton>
            </template>
          </WkAlert>
          <WkAlert
            type="error"
            title="Error! API call failed"
            description="This is an alert with icon, title and description."
            closable
            @close="onAlertClose"
          >
            <template #action>
              <WkButton variant="ghost" size="xs">Support</WkButton>
            </template>
          </WkAlert>
          <WkAlert type="info" title="Custom icon" description="Icon slot overrides the default.">
            <template #icon>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path
                  d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
                />
              </svg>
            </template>
          </WkAlert>
        </div>
      </section>

      <section class="section">
        <h2>Progress</h2>
        <div style="display: flex; flex-direction: column; gap: 24px; max-width: 342px">
          <div
            v-for="v in [0, 10, 25, 33, 50, 66, 75, 90, 100]"
            :key="v"
            style="display: flex; align-items: center; gap: 16px"
          >
            <span style="width: 48px; font-size: 12px; color: var(--secondary-fg)">{{ v }}</span>
            <WkProgress :value="v" />
          </div>
          <div style="display: flex; align-items: center; gap: 16px">
            <span style="width: 48px; font-size: 12px; color: var(--secondary-fg)">3 / 4</span>
            <WkProgress :value="3" :max="4" />
          </div>
        </div>
      </section>

      <section class="section">
        <h2>Message (wkMessage service)</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <WkButton @click="msgSuccess">Success</WkButton>
          <WkButton variant="outline" @click="msgError">Error</WkButton>
          <WkButton variant="outline" @click="msgInfo">Info</WkButton>
          <WkButton variant="outline" @click="msgWarning">Warning</WkButton>
          <WkButton variant="outline" @click="msgLoading">Loading (2.5s)</WkButton>
          <WkButton variant="outline" @click="msgUpdate">Loading → success</WkButton>
          <WkButton variant="outline" @click="msgBottom">Bottom placement</WkButton>
          <WkButton variant="outline" @click="msgCorner">Top-right (overlap)</WkButton>
          <WkButton variant="outline" @click="msgMaxCount">Spam (maxCount 3)</WkButton>
          <WkButton variant="ghost" @click="msgDestroyAll">Destroy all</WkButton>
        </div>
      </section>

      <section class="section">
        <h2>Date Picker</h2>
        <div class="dp-grid">
          <label>Single<WkDatePicker :value="dpSingle" @change="dpSingle = $event" /></label>
          <label
            >Multiple<WkDatePicker
              :value="dpMultiple"
              mode="multiple"
              :max-count="3"
              :months="2"
              @change="dpMultiple = $event"
          /></label>
          <label>Date + time<WkDatePicker :value="dpDateTime" show-time @change="dpDateTime = $event" /></label>
          <label
            >Min/Max (this month)<WkDatePicker
              :value="dpMinMax"
              :min-date="dpMin"
              :max-date="dpMax"
              @change="dpMinMax = $event"
          /></label>
          <label
            >Disabled weekends<WkDatePicker
              :value="dpNoWeekend"
              :disabled-date="disableWeekends"
              @change="dpNoWeekend = $event"
          /></label>
          <label>Custom format<WkDatePicker :value="dpFormat" format="DD/MM/YYYY" @change="dpFormat = $event" /></label>
          <label
            >Sizes
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 4px">
              <WkDatePicker :value="dpSingle" size="xs" placeholder="xs" @change="dpSingle = $event" />
              <WkDatePicker :value="dpSingle" size="sm" placeholder="sm" @change="dpSingle = $event" />
              <WkDatePicker :value="dpSingle" size="md" placeholder="md" @change="dpSingle = $event" />
              <WkDatePicker :value="dpSingle" size="lg" placeholder="lg" @change="dpSingle = $event" />
            </div>
          </label>
          <label
            >Presets + showFooter<WkDatePicker
              :value="dpSingle"
              show-footer
              :presets="[
                { label: 'Yesterday', value: dpYesterday },
                { label: 'Last Week', value: dpLastWeek }
              ]"
              @change="dpSingle = $event"
          /></label>
          <label>Disabled<WkDatePicker disabled /></label>
        </div>
        <div class="dp-values">
          <div>single: {{ dpSingle }}</div>
          <div>multiple: {{ dpMultiple }}</div>
          <div>date+time: {{ dpDateTime }}</div>
        </div>
        <h3 style="margin-top: 16px">Range Picker</h3>
        <div class="dp-grid">
          <label>Basic range<WkRangePicker :value="dpV2Range" @change="dpV2Range = $event" /></label>
          <label
            >Presets + showFooter
            <WkRangePicker
              :value="dpV2Range"
              show-footer
              :presets="[
                { label: 'Last 7 Days', value: [dpLast7Start, dpLast7End] },
                { label: 'Last 30 Days', value: [dpLast30Start, dpLast30End] }
              ]"
              @change="dpV2Range = $event"
            />
          </label>
          <label
            >Sizes
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 4px">
              <WkRangePicker :value="dpV2Range" size="xs" @change="dpV2Range = $event" />
              <WkRangePicker :value="dpV2Range" size="sm" @change="dpV2Range = $event" />
              <WkRangePicker :value="dpV2Range" size="md" @change="dpV2Range = $event" />
              <WkRangePicker :value="dpV2Range" size="lg" @change="dpV2Range = $event" />
            </div>
          </label>
          <label>Disabled<WkRangePicker disabled /></label>
        </div>
        <div class="dp-values">
          <div>range: {{ dpV2Range }}</div>
        </div>
      </section>

      <section class="section">
        <h2>Input Counter — sizes × states</h2>
        <div style="display: flex; flex-direction: column; gap: 16px; max-width: 360px">
          <div v-for="s in ['xs', 'sm', 'md', 'lg']" :key="s" style="display: flex; align-items: center; gap: 12px">
            <span style="width: 32px; font-size: 12px; color: var(--muted-fg)">{{ s }}</span>
            <WkInputCounter :size="s" v-model="icQty" :min="0" :max="10" placeholder="Qty" />
          </div>
          <WkInputCounter v-model="icQty" placeholder="Prefix / suffix">
            <template #prefix><span>$</span></template>
            <template #suffix><span>USD</span></template>
          </WkInputCounter>
          <WkInputCounter :value="5" error placeholder="Error" />
          <WkInputCounter :value="5" disabled placeholder="Disabled" />
          <WkInputCounter v-model="icQty" roundness="round" placeholder="Round" />
          <code style="font-size: 11px">qty = {{ icQty }}</code>
        </div>
      </section>

      <section class="section">
        <h2>Popover — trigger: click (default)</h2>
        <div class="row">
          <WkPopover :width="300">
            <template #trigger>
              <button type="button" class="wk-demo-trigger">Filters (click)</button>
            </template>
            <template #default="{ close }">
              <strong>Filter results</strong>
              <label style="display: flex; gap: 8px; align-items: center">
                <input type="checkbox" /> Only active
              </label>
              <label style="display: flex; gap: 8px; align-items: center">
                <input type="checkbox" /> Include archived
              </label>
              <input
                type="text"
                placeholder="Search by name…"
                style="width: 100%; box-sizing: border-box; padding: 6px 8px"
              />
              <div style="display: flex; justify-content: flex-end; gap: 8px">
                <button type="button" class="wk-demo-trigger" @click="close">Apply</button>
              </div>
            </template>
          </WkPopover>
        </div>

        <h2>Popover — trigger: hover</h2>
        <div class="row">
          <WkPopover :trigger="['hover']" :width="260" placement="bottom-start">
            <template #trigger>
              <button type="button" class="wk-demo-trigger">Settings (hover)</button>
            </template>
            <strong>Quick settings</strong>
            <label style="display: flex; gap: 8px; align-items: center"> <input type="checkbox" /> Dark mode </label>
            <label style="display: flex; gap: 8px; align-items: center">
              <input type="checkbox" /> Notifications
            </label>
          </WkPopover>
        </div>

        <h2>Popover — trigger: click + hover</h2>
        <div class="row">
          <WkPopover :trigger="['click', 'hover']" :width="240" placement="bottom-start">
            <template #trigger>
              <button type="button" class="wk-demo-trigger">More options (click or hover)</button>
            </template>
            <span>Option A</span>
            <span>Option B</span>
            <span>Option C</span>
          </WkPopover>
        </div>
      </section>

      <section class="section">
        <h2>HoverCard — trigger: hover (default)</h2>
        <div class="row">
          <WkHoverCard :width="260" placement="bottom-start">
            <template #trigger>
              <a href="#" class="wk-demo-trigger" @click.prevent>@webcake-ui (hover)</a>
            </template>
            <div style="display: flex; gap: 12px; align-items: center">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--accent-bg)"></div>
              <div>
                <div style="font-weight: 600">Webcake UI Kit</div>
                <div style="font-size: 12px; color: var(--muted-fg)">Dual-compat Vue 2 + Vue 3 components</div>
              </div>
            </div>
          </WkHoverCard>
        </div>

        <h2>HoverCard — trigger: click</h2>
        <div class="row">
          <WkHoverCard :trigger="['click']" :width="260" placement="bottom-start">
            <template #trigger>
              <a href="#" class="wk-demo-trigger" @click.prevent>@webcake-ui (click)</a>
            </template>
            <div style="display: flex; gap: 12px; align-items: center">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--accent-bg)"></div>
              <div>
                <div style="font-weight: 600">Webcake UI Kit</div>
                <div style="font-size: 12px; color: var(--muted-fg)">Click-to-pin preview card</div>
              </div>
            </div>
          </WkHoverCard>
        </div>

        <h2>HoverCard — trigger: click + hover</h2>
        <div class="row">
          <WkHoverCard :trigger="['click', 'hover']" :width="260" placement="bottom-start">
            <template #trigger>
              <a href="#" class="wk-demo-trigger" @click.prevent>@webcake-ui (click or hover)</a>
            </template>
            <div style="display: flex; gap: 12px; align-items: center">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--accent-bg)"></div>
              <div>
                <div style="font-weight: 600">Webcake UI Kit</div>
                <div style="font-size: 12px; color: var(--muted-fg)">Hover to preview, click to pin</div>
              </div>
            </div>
          </WkHoverCard>
        </div>
      </section>

      <section class="demo-section" style="padding: 48px 32px">
        <h2>Drawer</h2>
        <div style="display: flex; gap: 12px; flex-wrap: wrap">
          <WkButton size="sm" @click="((drawerPlacement = 'bottom'), (drawerOpen = true))">Bottom</WkButton>
          <WkButton size="sm" @click="((drawerPlacement = 'top'), (drawerOpen = true))">Top</WkButton>
          <WkButton size="sm" @click="((drawerPlacement = 'left'), (drawerOpen = true))">Left</WkButton>
          <WkButton size="sm" @click="((drawerPlacement = 'right'), (drawerOpen = true))">Right</WkButton>
          <WkButton size="sm" variant="outline" @click="drawerHandle = !drawerHandle">
            Handle: {{ drawerHandle ? 'on' : 'off' }}
          </WkButton>
        </div>
        <WkDrawer
          :open="drawerOpen"
          :placement="drawerPlacement"
          :showHandle="drawerHandle"
          :blur="4"
          @change="drawerOpen = $event"
        >
          <div style="display: flex; flex-direction: column; gap: 12px; padding: 24px">
            <h3 style="margin: 0">{{ drawerPlacement }} drawer</h3>
            <p style="margin: 0">Drag the handle, press Esc, or click the backdrop to close.</p>
            <WkButton size="sm" @click="drawerOpen = false">Close</WkButton>
          </div>
        </WkDrawer>
      </section>

      <section>
        <h2>Upload</h2>
        <p>
          Dropzone + list states, picture-card / circle, disabled. Reuses WkProgress / WkSpinner / WkButton / WkDialog.
        </p>
        <div style="display: flex; flex-direction: column; gap: 24px; max-width: 520px">
          <WkUpload
            :default-file-list="[
              { uid: 'u1', name: 'annual-report-2024.xlsx', status: 'done', size: 25600 },
              { uid: 'u2', name: 'dashboard-prototype.mp4', status: 'uploading', percent: 40, size: 12582912 },
              { uid: 'u3', name: 'broken-upload.pdf', status: 'error', size: 900000 }
            ]"
          />
          <WkUpload
            multiple
            accept="image/*"
            list-type="picture-card"
            :default-file-list="[
              {
                uid: 'p1',
                name: 'cover.png',
                status: 'done',
                type: 'image/png',
                thumbUrl:
                  'https://content.pancake.vn/web-media-262/2e/2a/0c/96/c2b58ae9f06c4dc2a3b83016e56d5b4132ff40637862ba23435e43a0-w:224-h:224-l:3927-t:image/png.png'
              },
              { uid: 'p2', name: 'failed.png', status: 'error', type: 'image/png' }
            ]"
          />
          <WkUpload
            list-type="picture-circle"
            :default-file-list="[
              {
                uid: 'a1',
                name: 'avatar.png',
                status: 'done',
                type: 'image/png',
                thumbUrl:
                  'https://content.pancake.vn/web-media-262/2e/2a/0c/96/c2b58ae9f06c4dc2a3b83016e56d5b4132ff40637862ba23435e43a0-w:224-h:224-l:3927-t:image/png.png'
              }
            ]"
          />
          <WkUpload disabled />
        </div>
      </section>

      <section class="section">
        <h2>Sidebar — data-driven menu tree</h2>
        <div class="row" style="align-items: flex-start; gap: 24px">
          <div
            style="
              width: 260px;
              border: 1px solid var(--sidebar-border);
              border-radius: var(--radius);
              overflow: hidden;
            "
          >
            <WkSidebar
              :items="sidebarItems"
              :active-key="sidebarActiveKey"
              :default-open-keys="['sub1', 'sub2', 'sub4']"
              @select="sidebarActiveKey = $event"
            />
          </div>
          <div style="border: 1px solid var(--sidebar-border); border-radius: var(--radius); overflow: hidden">
            <WkSidebar
              :items="sidebarItems"
              :active-key="sidebarActiveKey"
              collapsed
              @select="sidebarActiveKey = $event"
            />
          </div>
          <div style="font-size: 13px; color: var(--muted-fg)">Selected key: {{ sidebarActiveKey || '—' }}</div>
        </div>
      </section>

      <section class="section">
        <h2>AI image — Generate / Edit dialogs</h2>
        <div class="row">
          <WkButton @click="aiGenOpen = true">Generate image</WkButton>
          <WkButton variant="outline" @click="aiEditOpen = true">Edit image</WkButton>
        </div>
        <pre style="font-size: 12px; color: var(--muted-fg); max-height: 160px; overflow: auto">{{
          aiLog.join('\n')
        }}</pre>
        <WkGenerateImageDialog
          v-model="aiGenOpen"
          :prompt="aiPrompt"
          :loading="aiGenLoading"
          :image="aiGenImage"
          credits="1.443"
          @update:prompt="aiPrompt = $event"
          @generate="aiGenerate"
          @use="aiDone('use', $event)"
          @add-reference="aiLog.unshift('add-reference')"
          @enhance-prompt="aiLog.unshift('enhance-prompt ' + $event)"
        />
        <WkEditImageDialog
          v-model="aiEditOpen"
          :image="aiEditImage"
          :loading="aiEditLoading"
          @upscale="aiEdit('upscale', $event)"
          @crop="aiEdit('crop', $event)"
          @extend="aiEdit('extend', $event)"
          @change-background="aiEdit('change-background', $event)"
          @erase="aiEdit('erase', $event)"
          @regenerate="aiEdit('regenerate', $event)"
          @save="aiDone('save', $event)"
          @save-copy="aiDone('save-copy', $event)"
        />
      </section>
      <section class="section">
        <h2>InputGroup</h2>
        <div style="display: flex; flex-direction: column; gap: 16px; max-width: 480px">
          <WkInputGroup label="url">
            <WkInputGroupAddon>https://</WkInputGroupAddon>
            <WkInput placeholder="example.com" />
          </WkInputGroup>
          <WkInputGroup>
            <WkInput placeholder="Search..." />
            <WkButton variant="outline">Search</WkButton>
          </WkInputGroup>
          <WkInputGroup>
            <WkInputGroupAddon>https://</WkInputGroupAddon>
            <WkInput placeholder="domain" />
            <WkInputGroupAddon>.com</WkInputGroupAddon>
          </WkInputGroup>
          <WkInputGroup>
            <WkInput placeholder="Error state" error />
            <WkButton variant="outline">Go</WkButton>
          </WkInputGroup>
          <WkInputGroup>
            <WkInput placeholder="Disabled" disabled />
            <WkButton variant="outline" disabled>Go</WkButton>
          </WkInputGroup>
          <WkInputGroup v-for="s in ['lg', 'sm', 'xs', 'tiny']" :key="s">
            <WkInputGroupAddon :size="s">{{ s }}</WkInputGroupAddon>
            <WkInput :size="s" placeholder="Input" />
          </WkInputGroup>
        </div>
      </section>
      <section class="section">
        <h2>Lightbox</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
          <div v-for="anim in lightboxAnimations" :key="anim" style="display: flex; gap: 8px">
            <WkButton
              v-for="nav in lightboxNavs"
              :key="anim + nav.key"
              variant="outline"
              @click="openLightbox(anim, nav.value)"
            >
              {{ anim }} · {{ nav.key }}
            </WkButton>
          </div>
        </div>
        <p style="margin-top: 8px">Last index-change: {{ lightboxLastIndex }}</p>
        <WkLightbox
          v-model="lightboxOpen"
          :items="lightboxItems"
          :animation="lightboxAnimation"
          :navigation="lightboxNavigation"
          loop
          @index-change="lightboxLastIndex = $event"
        />
      </section>
    </div>
  </div>
</template>

<script>
import { WkiAArrowDown, WkiAArrowUp, WkiMail, WkiLayoutGrid, WkiSettings, WkiSection } from '../../src/icons'
import { wkMessage } from '../../src/index.js'
const HOUSE_ICON =
  '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true">' +
  '<path d="m1.5 8 6.5-5.5L14.5 8M3 7v6.5h10V7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />' +
  '</svg>'
const ELLIPSIS_ICON =
  '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true">' +
  '<circle cx="3" cy="8" r="1.25" fill="currentColor" />' +
  '<circle cx="8" cy="8" r="1.25" fill="currentColor" />' +
  '<circle cx="13" cy="8" r="1.25" fill="currentColor" />' +
  '</svg>'

export default {
  data() {
    const _now = new Date()
    return {
      lightboxOpen: false,
      lightboxAnimation: 'slide',
      lightboxNavigation: 'button_nav',
      lightboxLastIndex: null,
      lightboxAnimations: ['slide', 'fade', 'scale'],
      lightboxNavs: [
        { key: 'button_nav', value: 'button_nav' },
        { key: 'thumb_nav', value: 'thumb_nav' },
        { key: 'both', value: ['button_nav', 'thumb_nav'] }
      ],
      lightboxItems: [
        { src: 'https://picsum.photos/seed/webcake-tree/900/1200', alt: 'Tree' },
        { src: 'https://picsum.photos/seed/webcake-lake/1600/900', alt: 'Lake' },
        {
          type: 'video',
          src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          poster: 'https://picsum.photos/seed/webcake-flower/1200/800'
        },
        { src: 'https://picsum.photos/seed/webcake-hill/1200/800', alt: 'Hill' }
      ],
      sidebarActiveKey: '1',
      selectV2: '',
      stSingle: null,
      stChecked: [],
      stCheckedChild: [],
      stStrict: [],
      stParentExpand: null,
      fonts: [
        'Alegreya Sans',
        'Alegreya Sans SC',
        'Arial',
        'Barlow',
        'Barlow Semi Condensed',
        'Catamaran',
        'Encode Sans',
        'Encode Sans Condensed',
        'Encode Sans Expanded',
        'Encode Sans Semi Condensed',
        'Encode Sans Semi Expanded',
        'Epilogue',
        'Exo',
        'Exo 2',
        'Fira Sans',
        'Fira Sans Condensed',
        'Fira Sans Extra Condensed',
        'Gothic A1',
        'Heebo',
        'Inter',
        'Jost',
        'Kanit',
        'Lato',
        'Libre Franklin',
        'Livvic',
        'Montserrat',
        'Montserrat Alternates',
        'Overpass',
        'Poppins',
        'Prompt',
        'Public Sans',
        'Raleway',
        'Roboto',
        'Roboto Slab',
        'Saira',
        'Saira Condensed',
        'Saira Extra Condensed',
        'Saira Semi Condensed',
        'Spartan',
        'Tomorrow',
        'Work Sans',
        'Alfa Slab One',
        'Anton',
        'Arima',
        'Arima Madurai',
        'Athiti',
        'Bahianita',
        'Bebas Neue',
        'Baloo Bhaina 2',
        'Bungee',
        'Bungee Inline',
        'Bungee Outline',
        'Bungee Shade',
        'Chonburi',
        'Cormorant Upright',
        'Crimson Pro',
        'Didot',
        'Dancing Script',
        'Dosis',
        'EB Garamond',
        'Hepta Slab',
        'Inknut Antiqua',
        'Itim',
        'Josefin Sans',
        'Judson',
        'Jura',
        'K2D',
        'Krona One',
        'Literata',
        'Lobster',
        'Love Ya Like A Sister',
        'Luxurious Script',
        'Maven Pro',
        'Merriweather',
        'Muli',
        'Mulish',
        'Niramit',
        'Noto Serif',
        'Open Sans',
        'Oswald',
        'Pattaya',
        'Paytone One',
        'Philosopher',
        'Play',
        'Playfair Display',
        'Prata',
        'Quicksand',
        'Rokkitt',
        'Source Sans Pro',
        'Sriracha',
        'Taviraj',
        'Thasadith',
        'Tinos',
        'Trirong',
        'VT323',
        'Yeseva One'
      ],
      stTreeData: [
        {
          label: 'Miền Bắc',
          value: 'north',
          children: [
            {
              label: 'Hà Nội',
              value: 'hn',
              children: [
                { label: 'Hoàn Kiếm', value: 'hk' },
                { label: 'Đống Đa', value: 'dd' },
                { label: 'Ba Đình', value: 'bd' }
              ]
            },
            {
              label: 'Hải Phòng',
              value: 'hp',
              children: [
                { label: 'Hồng Bàng', value: 'hb' },
                { label: 'Lê Chân', value: 'lc' }
              ]
            }
          ]
        },
        {
          label: 'Miền Trung',
          value: 'central',
          children: [
            {
              label: 'Đà Nẵng',
              value: 'dn',
              children: [
                { label: 'Hải Châu', value: 'hch' },
                { label: 'Thanh Khê', value: 'tk' }
              ]
            },
            { label: 'Huế', value: 'hue', children: [] }
          ]
        },
        {
          label: 'Miền Nam',
          value: 'south',
          children: [
            {
              label: 'TP. Hồ Chí Minh',
              value: 'hcm',
              children: [
                { label: 'Quận 1', value: 'q1' },
                { label: 'Quận 3', value: 'q3' },
                { label: 'Bình Thạnh', value: 'bt' }
              ]
            },
            {
              label: 'Cần Thơ',
              value: 'ct',
              children: [
                { label: 'Ninh Kiều', value: 'nk' },
                { label: 'Bình Thuỷ', value: 'bthu' }
              ]
            }
          ]
        }
      ],
      sidebarItems: [
        {
          key: 'sub1',
          label: 'Navigation One',
          icon: WkiMail,
          children: [
            {
              key: 'g1',
              label: 'Item 1',
              type: 'group',
              children: [
                { key: '1', label: 'Option 1' },
                { key: '2', label: 'Option 2' }
              ]
            },
            {
              key: 'g2',
              label: 'Item 2',
              type: 'group',
              children: [
                { key: '3', label: 'Option 3' },
                { key: '4', label: 'Option 4' }
              ]
            }
          ]
        },
        {
          key: 'sub2',
          label: 'Navigation Two',
          icon: WkiLayoutGrid,
          children: [
            { key: '5', label: 'Option 5' },
            { key: '6', label: 'Option 6' },
            {
              key: 'sub3',
              label: 'Submenu',
              children: [
                { key: '7', label: 'Option 7' },
                { key: '8', label: 'Option 8' }
              ]
            }
          ]
        },
        { type: 'divider' },
        {
          key: 'sub4',
          label: 'Navigation Three',
          icon: WkiSettings,
          children: [
            { key: '9', label: 'Option 9' },
            { key: '10', label: 'Option 10' },
            { key: '11', label: 'Option 11' },
            { key: '12', label: 'Option 12' }
          ]
        },
        {
          key: 'grp',
          label: 'Group',
          type: 'group',
          children: [
            { key: '13', label: 'Option 13' },
            { key: '14', label: 'Option 14' }
          ]
        }
      ],
      drawerOpen: false,
      drawerPlacement: 'bottom',
      drawerHandle: true,
      icQty: 3,
      dpSingle: null,
      dpMultiple: [],
      dpV2Range: [],
      selectSearchable: '',
      dpDateTime: null,
      dpMinMax: null,
      dpNoWeekend: null,
      dpFormat: null,
      dpMin: new Date(_now.getFullYear(), _now.getMonth(), 1),
      dpMax: new Date(_now.getFullYear(), _now.getMonth() + 1, 0),
      dpYesterday: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate() - 1),
      dpLastWeek: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate() - 7),
      dpLast7Start: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate() - 7),
      dpLast7End: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate()),
      dpLast30Start: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate() - 30),
      dpLast30End: new Date(_now.getFullYear(), _now.getMonth(), _now.getDate()),
      selectedRowKeys: ['1'],
      aiGenOpen: false,
      aiGenLoading: false,
      aiGenImage: '',
      aiPrompt: '',
      aiEditOpen: false,
      aiEditLoading: false,
      aiEditImage: 'https://picsum.photos/seed/webcake-shoe/800/800',
      aiLog: [],
      tableV2Columns: [
        { title: 'Name', dataIndex: 'name', width: 180, ellipsis: true, resizable: true, maxWidth: 250 },
        { title: 'Age', dataIndex: 'age', align: 'center', width: 80, resizable: true },
        { title: 'Email', dataIndex: 'email', width: 220, ellipsis: true, resizable: true },
        { title: 'Phone', dataIndex: 'phone', width: 140, resizable: true },
        { title: 'Company', dataIndex: 'company', width: 180, ellipsis: true, resizable: true },
        {
          title: 'Status',
          dataIndex: 'status',
          align: 'center',
          width: 100,
          minWidth: 150,
          maxWidth: 200,
          resizable: true
        },
        { title: 'Score', dataIndex: 'score', align: 'right', width: 90, resizable: true },
        { title: 'Address', dataIndex: 'address', width: 260, ellipsis: true, resizable: true },
        { title: 'Joined', dataIndex: 'joined', align: 'center', width: 120, fixed: 'right', resizable: true },
        { title: 'Action', dataIndex: 'action', align: 'center', width: 50, fixed: 'right', resizable: true }
      ],
      treeTableColumns: [
        { title: 'Department', dataIndex: 'name', width: 240 },
        { title: 'Lead', dataIndex: 'lead', width: 160 },
        { title: 'Head Count', dataIndex: 'headCount', align: 'center', width: 120 },
        { title: 'Budget', dataIndex: 'budget', align: 'right', width: 120 },
        { title: 'Status', dataIndex: 'status', align: 'center', width: 110 }
      ],
      treeTableData: [
        {
          key: 'eng',
          name: 'Engineering',
          lead: 'Alice Chen',
          headCount: 32,
          budget: '$1.2M',
          status: 'Active',
          children: [
            {
              key: 'fe',
              name: 'Frontend',
              lead: 'Bob Smith',
              headCount: 10,
              budget: '$380K',
              status: 'Active',
              children: [
                { key: 'fe1', name: 'Web Apps', lead: 'Carol Lee', headCount: 6, budget: '$220K', status: 'Active' },
                { key: 'fe2', name: 'Design System', lead: 'Dave Wu', headCount: 4, budget: '$160K', status: 'Active' }
              ]
            },
            {
              key: 'be',
              name: 'Backend',
              lead: 'Eve Park',
              headCount: 14,
              budget: '$520K',
              status: 'Active',
              children: [
                {
                  key: 'be1',
                  name: 'API Platform',
                  lead: 'Frank Doe',
                  headCount: 8,
                  budget: '$300K',
                  status: 'Active'
                },
                { key: 'be2', name: 'Data', lead: 'Grace Kim', headCount: 6, budget: '$220K', status: 'Active' }
              ]
            },
            { key: 'infra', name: 'Infrastructure', lead: 'Henry Liu', headCount: 8, budget: '$300K', status: 'Active' }
          ]
        },
        {
          key: 'mkt',
          name: 'Marketing',
          lead: 'Iris Wang',
          headCount: 18,
          budget: '$850K',
          status: 'Active',
          children: [
            { key: 'mkt1', name: 'Growth', lead: 'Jake Brown', headCount: 8, budget: '$400K', status: 'Active' },
            { key: 'mkt2', name: 'Content', lead: 'Kate Tan', headCount: 5, budget: '$250K', status: 'Active' },
            { key: 'mkt3', name: 'Brand', lead: 'Leo Ng', headCount: 5, budget: '$200K', status: 'Inactive' }
          ]
        },
        {
          key: 'ops',
          name: 'Operations',
          lead: 'Mia Zhou',
          headCount: 12,
          budget: '$600K',
          status: 'Active',
          children: [
            { key: 'ops1', name: 'Finance', lead: 'Nick Patel', headCount: 5, budget: '$250K', status: 'Active' },
            { key: 'ops2', name: 'HR', lead: 'Olivia Ray', headCount: 7, budget: '$350K', status: 'Active' }
          ]
        }
      ],
      treeSelectedRowKeys: [],
      treeTableDataDraggable: [
        {
          key: 'eng',
          name: 'Engineering',
          lead: 'Alice Chen',
          headCount: 32,
          budget: '$1.2M',
          status: 'Active',
          children: [
            {
              key: 'fe',
              name: 'Frontend',
              lead: 'Bob Smith',
              headCount: 10,
              budget: '$380K',
              status: 'Active',
              children: [
                { key: 'fe1', name: 'Web Apps', lead: 'Carol Lee', headCount: 6, budget: '$220K', status: 'Active' },
                { key: 'fe2', name: 'Design System', lead: 'Dave Wu', headCount: 4, budget: '$160K', status: 'Active' }
              ]
            },
            {
              key: 'be',
              name: 'Backend',
              lead: 'Eve Park',
              headCount: 14,
              budget: '$520K',
              status: 'Active',
              children: [
                {
                  key: 'be1',
                  name: 'API Platform',
                  lead: 'Frank Doe',
                  headCount: 8,
                  budget: '$300K',
                  status: 'Active'
                },
                { key: 'be2', name: 'Data', lead: 'Grace Kim', headCount: 6, budget: '$220K', status: 'Active' }
              ]
            },
            { key: 'infra', name: 'Infrastructure', lead: 'Henry Liu', headCount: 8, budget: '$300K', status: 'Active' }
          ]
        },
        {
          key: 'mkt',
          name: 'Marketing',
          lead: 'Iris Wang',
          headCount: 18,
          budget: '$850K',
          status: 'Active',
          children: [
            { key: 'mkt1', name: 'Growth', lead: 'Jake Brown', headCount: 8, budget: '$400K', status: 'Active' },
            { key: 'mkt2', name: 'Content', lead: 'Kate Tan', headCount: 5, budget: '$250K', status: 'Active' },
            { key: 'mkt3', name: 'Brand', lead: 'Leo Ng', headCount: 5, budget: '$200K', status: 'Inactive' }
          ]
        },
        {
          key: 'ops',
          name: 'Operations',
          lead: 'Mia Zhou',
          headCount: 12,
          budget: '$600K',
          status: 'Active',
          children: [
            { key: 'ops1', name: 'Finance', lead: 'Nick Patel', headCount: 5, budget: '$250K', status: 'Active' },
            { key: 'ops2', name: 'HR', lead: 'Olivia Ray', headCount: 7, budget: '$350K', status: 'Active' }
          ]
        }
      ],
      tableV2Data: [
        {
          key: '1',
          name: 'Edward King',
          avatar: 'https://i.pravatar.cc/80?img=1',
          age: 32,
          email: 'edward@example.com',
          phone: '+1 202-555-0101',
          company: 'Acme Corp',
          status: 'Active',
          score: 87,
          address: 'London, Park Lane no. 0',
          joined: '2021-03-15'
        },
        {
          key: '2',
          name: 'Jim Green',
          avatar: 'https://i.pravatar.cc/80?img=2',
          age: 42,
          email: 'jim.green@example.com',
          phone: '+1 202-555-0132',
          company: 'Globex',
          status: 'Inactive',
          score: 54,
          address: 'Sydney No. 1 Lake Park',
          joined: '2019-07-22'
        },
        {
          key: '3',
          name: 'Joe Black',
          avatar: 'https://i.pravatar.cc/80?img=3',
          age: 28,
          email: 'joe.black@example.com',
          phone: '+1 202-555-0178',
          company: 'Initech',
          status: 'Active',
          score: 91,
          address: 'Tokyo No. 2 Center St',
          joined: '2022-11-01'
        },
        {
          key: '4',
          name: 'Sara Mills',
          avatar: 'https://i.pravatar.cc/80?img=4',
          age: 35,
          email: 'sara.mills@example.com',
          phone: '+1 202-555-0143',
          company: 'Umbrella',
          status: 'Active',
          score: 76,
          address: 'Paris, Rue de Rivoli',
          joined: '2020-05-09'
        },
        {
          key: '5',
          name: 'Tom Lane',
          avatar: 'https://i.pravatar.cc/80?img=5',
          age: 29,
          email: 'tom.lane@example.com',
          phone: '+1 202-555-0160',
          company: 'Acme Corp',
          status: 'Active',
          score: 63,
          address: 'Berlin, Unter den Linden',
          joined: '2023-01-18'
        },
        {
          key: '6',
          name: 'Nina Cruz',
          avatar: 'https://i.pravatar.cc/80?img=6',
          age: 38,
          email: 'nina.cruz@example.com',
          phone: '+1 202-555-0115',
          company: 'Globex',
          status: 'Inactive',
          score: 44,
          address: 'Madrid, Gran Via 10',
          joined: '2018-09-30'
        },
        {
          key: '7',
          name: 'Leo Hart',
          avatar: 'https://i.pravatar.cc/80?img=7',
          age: 45,
          email: 'leo.hart@example.com',
          phone: '+1 202-555-0189',
          company: 'Initech',
          status: 'Active',
          score: 99,
          address: 'Rome, Via del Corso',
          joined: '2017-12-05'
        },
        {
          key: '8',
          name: 'Mia Ford',
          avatar: 'https://i.pravatar.cc/80?img=8',
          age: 26,
          email: 'mia.ford@example.com',
          phone: '+1 202-555-0122',
          company: 'Umbrella',
          status: 'Active',
          score: 82,
          address: 'Amsterdam, Damrak',
          joined: '2024-02-14'
        },
        {
          key: '9',
          name: 'Ben Shaw',
          avatar: 'https://i.pravatar.cc/80?img=9',
          age: 33,
          email: 'ben.shaw@example.com',
          phone: '+1 202-555-0197',
          company: 'Acme Corp',
          status: 'Inactive',
          score: 37,
          address: 'Toronto, Bay St',
          joined: '2021-06-20'
        },
        {
          key: '10',
          name: 'Ella Ross',
          avatar: 'https://i.pravatar.cc/80?img=10',
          age: 31,
          email: 'ella.ross@example.com',
          phone: '+1 202-555-0108',
          company: 'Globex',
          status: 'Active',
          score: 78,
          address: 'Seoul, Gangnam-gu',
          joined: '2022-08-11'
        },
        {
          key: '11',
          name: 'Dan Fox',
          avatar: 'https://i.pravatar.cc/80?img=11',
          age: 40,
          email: 'dan.fox@example.com',
          phone: '+1 202-555-0155',
          company: 'Initech',
          status: 'Active',
          score: 66,
          address: 'Singapore, Orchard Rd',
          joined: '2020-03-27'
        },
        {
          key: '12',
          name: 'Amy Cole',
          avatar: 'https://i.pravatar.cc/80?img=12',
          age: 27,
          email: 'amy.cole@example.com',
          phone: '+1 202-555-0134',
          company: 'Umbrella',
          status: 'Inactive',
          score: 51,
          address: 'Dubai, Sheikh Zayed Rd',
          joined: '2023-10-03'
        }
      ],
      tableV2ActionItems: [
        { key: 'edit', label: 'Edit' },
        { key: 'view', label: 'View detail' },
        { key: 'delete', label: 'Delete', destructive: true }
      ],
      alertTypes: ['neutral', 'error', 'warning', 'info'],
      textareaModel: 'Editable value',
      loading: false,
      openDialog: false,
      openDialog2: false,
      selected: '',
      tableColumns: [
        { title: 'Name', dataIndex: 'name', width: '20%', resizable: true, fixed: 'left' },
        { title: 'Age', dataIndex: 'age', sorter: true, resizable: true },
        { title: 'Address', dataIndex: 'address' },
        { title: 'Action', dataIndex: 'operation', fixed: 'right', resizable: true }
      ],
      tableData: [
        { key: '1', name: 'Edward King', age: 32, address: 'London, Park Lane no. 0' },
        { key: '2', name: 'Jim Green', age: 42, address: 'London, Park Lane no. 1' },
        { key: '3', name: 'Joe Black', age: 28, address: 'Sydney No. 1 Lake Park' }
      ],
      tableDragData: [
        { key: 'd1', name: 'Alice', age: 24, address: 'New York' },
        { key: 'd2', name: 'Bob', age: 31, address: 'London' },
        { key: 'd3', name: 'Carol', age: 28, address: 'Tokyo' },
        { key: 'd4', name: 'Dave', age: 35, address: 'Paris' }
      ],
      tableSelectedKeys: ['2'],
      tableScrollData: Array.from({ length: 20 }, (_, i) => ({
        key: 'r' + i,
        name: 'User ' + (i + 1),
        age: 20 + (i % 30),
        address: 'Street No. ' + (i + 1) + ', Some City'
      })),
      tableHugeSelectedKeys: ['v500'],
      tableHugeData: Array.from({ length: 10000 }, (_, i) => ({
        key: 'v' + i,
        name: 'User ' + (i + 1),
        age: 20 + (i % 30),
        address: 'Street No. ' + (i + 1) + ', Some City'
      })),
      dropdownItems: [
        {
          key: 'edit',
          label: 'Edit',
          icon: WkiAArrowDown,
          destructive: true,
          children: [
            { key: 'edit', label: 'Edit', icon: WkiAArrowDown, destructive: true },
            { key: 'delete', label: 'Delete', icon: WkiAArrowUp }
          ]
        },
        { key: 'delete', label: 'Delete', icon: WkiAArrowUp }
      ],
      avatarStackItems: [
        { name: 'AB' },
        { name: 'CD' },
        { name: 'EF' },
        { name: 'GH' },
        { name: 'IJ' },
        { name: 'KL' },
        { name: 'MN' },
        { name: 'OP' },
        { name: 'QR' },
        { name: 'ST' }
      ],
      emptyVariants: ['default', 'outline', 'background', 'outline-dashed'],
      fieldText: '',
      fieldSelect: '',
      fieldRadio: 'a',
      fieldSlider: 50,
      fieldOptions: [
        { value: 'title', label: 'Tiêu đề' },
        { value: 'description', label: 'Mô tả' },
        { value: 'image', label: 'Hình ảnh' }
        // { value: 'video', label: 'Video' },
        // { value: 'price', label: 'Giá sản phẩm' },
        // { value: 'quantity', label: 'Số lượng' },
        // { value: 'status', label: 'Trạng thái' },
        // { value: 'category', label: 'Danh mục' },
        // { value: 'created_at', label: 'Ngày tạo' },
        // { value: 'updated_at', label: 'Ngày cập nhật' },
        // { value: 'sku', label: 'Mã SKU' },
        // { value: 'product_type', label: 'Loại sản phẩm' },
        // { value: 'vendor', label: 'Nhà cung cấp' },
        // { value: 'tags', label: 'Thẻ sản phẩm' },
        // { value: 'inventory', label: 'Tồn kho' },
      ],
      tooltipSides: ['top', 'bottom', 'left', 'right'],
      tooltipsPinned: true,
      iconNames: [
        'search',
        'x',
        'check',
        'chevron-down',
        'chevron-up',
        'chevron-left',
        'chevron-right',
        'eye',
        'eye-off',
        'plus',
        'minus',
        'trash',
        'edit',
        'loader',
        'info',
        'warning',
        'circle-check',
        'circle-x'
      ],
      checkboxValue: true,
      accordionValue: [],
      testTable: [],
      isDark: false,
      single: false,
      rich1: true,
      rich2: false,
      clickCount: 0,
      loadingDemo: false,
      variants: ['primary', 'neutral', 'secondary', 'outline', 'ghost', 'destructive'],
      sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
      options: [
        { value: 'a', label: 'Apples', checked: true },
        { value: 'b', label: 'Bananas', checked: false },
        { value: 'c', label: 'Cherries', checked: false }
      ],
      toggleA: false,
      toggleB: true,
      tgAlign: 'left',
      tgFormat: ['bold'],
      tgView: 'grid',
      inputValue: '',
      inputSizes: ['regular', 'large', 'small', 'xs'],
      inputRoundness: ['default', 'round'],
      breadcrumbCounts: [1, 2, 3, 4, 5, 6],
      breadcrumbWithIcon: [
        { icon: HOUSE_ICON, href: '#' },
        { label: 'Components', href: '#' },
        { label: 'Breadcrumb' }
      ],
      breadcrumbCollapsed: [
        { label: 'Home', href: '#' },
        { icon: ELLIPSIS_ICON, href: '#' },
        { label: 'Level x-2', href: '#' },
        { label: 'Level x-1', href: '#' },
        { label: 'Level x' }
      ],
      breadcrumbSlash: [
        { label: 'Breadcrumbs', href: '#' },
        { label: 'With', href: '#' },
        { label: 'Custom', href: '#' },
        { label: 'Separator' }
      ],
      dialogDefault: false,
      dialogCentered: false,
      dialogNoFooter: false,
      dialogNoMask: false,
      dialogLong: false,
      dialogAsync: false,
      dialogAsyncLoading: false,
      dialogLastAction: '',
      dialogMinimizable: false,
      dialogFullscreen: false,
      accordionLine: null,
      accordionLineMulti: ['a'],
      alertDelete: false,
      alertLeave: false,
      alertCustomFooter: false,
      alertAsync: false,
      alertAsyncLoading: false,
      alertLastAction: '',
      paginationPage: 7,
      paginationDemoRows: [
        { label: 'current=1, total=10', current: 1, total: 10, pageSize: 1, siblings: 1, boundary: 1, showIcon: false },
        {
          label: 'current=5, total=10 (middle)',
          current: 5,
          total: 10,
          pageSize: 1,
          siblings: 1,
          boundary: 1,
          showIcon: false
        },
        {
          label: 'current=10, total=10',
          current: 10,
          total: 10,
          pageSize: 1,
          siblings: 1,
          boundary: 1,
          showIcon: false
        },
        {
          label: 'current=1, total=7 (just fits)',
          current: 1,
          total: 7,
          pageSize: 1,
          siblings: 1,
          boundary: 1,
          showIcon: false
        },
        { label: 'current=2, total=2', current: 2, total: 2, pageSize: 1, siblings: 1, boundary: 1, showIcon: false },
        {
          label: 'current=15, total=30 (siblings=2)',
          current: 15,
          total: 30,
          pageSize: 1,
          siblings: 2,
          boundary: 1,
          showIcon: true
        },
        {
          label: 'current=50, total=100 (boundary=2)',
          current: 50,
          total: 100,
          pageSize: 1,
          siblings: 1,
          boundary: 2,
          showIcon: false
        }
      ]
    }
  },
  // eslint-disable-next-line vue/no-unused-components
  components: {
    WkiAArrowDown,
    WkiAArrowUp,
    WkiSettings,
    WkiSection
  },
  computed: {
    optionsState() {
      return (
        this.options
          .filter(o => o.checked)
          .map(o => o.label)
          .join(', ') || '(none)'
      )
    },

    eventPromotionOptions() {
      const options = [
        {
          label: 'Thu gọn',
          value: 'collapse'
        },
        {
          label: 'Ẩn hiện',
          value: 'showhide'
        },
        {
          label: 'form_param.additional_price',
          value: 'custom_form_price'
        },
        {
          label: 'form_param.additional_discount',
          value: 'custom_form_discount'
        },
        {
          label: 'form_param.additional_shipping_fee',
          value: 'custom_form_shipping_fee'
        }
      ]

      options.push({
        label: 'Cổng thanh toán',
        value: 'payment_gateway',
        width: 190,
        children: [
          {
            label: 'POS auto banking',
            value: 'tcb_auto_banking'
          },
          {
            label: 'Paypal payment',
            value: 'paypal_banking'
          },
          {
            label: 'Xendit payment',
            value: 'xendit_banking',
            width: 190,
            children: [
              {
                label: 'Xendit default',
                value: 'xendit_banking_default'
              },
              {
                label: 'Gcash',
                value: 'xendit_banking_GCASH'
              }
            ]
          },
          {
            label: 'VNPAY payment',
            value: 'vnpay_banking'
          },
          {
            label: 'Momo payment',
            value: 'momopay_banking'
          },
          {
            label: 'Paymongo payment',
            value: 'paymongo_banking'
          },
          {
            label: 'Stripe payment',
            value: 'stripe_banking'
          },
          {
            label: 'Onepay payment',
            value: 'onepay_banking',
            width: 190,
            children: [
              {
                label: 'Onepay default',
                value: 'onepay_banking_default'
              },
              {
                label: 'Card international',
                value: 'onepay_banking_INTERNATIONAL'
              },
              {
                label: 'Card domestic',
                value: 'onepay_banking_DOMESTIC'
              },
              {
                label: 'Googlepay',
                value: 'onepay_banking_GOOGLEPAY'
              },
              {
                label: 'Applepay',
                value: 'onepay_banking_APPLEPAY'
              },
              {
                label: 'VNpay',
                value: 'onepay_banking_MOBILEBANKING'
              },
              {
                label: 'Zalopay',
                value: 'onepay_banking_ZALOPAY'
              },
              {
                label: 'Shopeepay',
                value: 'onepay_banking_SHOPEEPAY'
              }
            ]
          },
          {
            label: 'Mercadopago payment',
            value: 'mercadopago_banking',
            width: 190,
            children: [
              {
                label: 'Mercado pago (default)',
                value: 'mercadopago_banking_default'
              },
              {
                label: 'Mercado pago (OXXO payment)',
                value: 'mercadopago_banking_oxxo'
              }
            ]
          }
        ]
      })

      return options
    },

    treeRowSelection() {
      return {
        columnWidth: 44,
        checkStrictly: false,
        selectedRowKeys: this.treeSelectedRowKeys,
        onChange: selectedRowKeys => {
          this.treeSelectedRowKeys = selectedRowKeys
        }
      }
    },

    treeRowDraggable() {
      return {
        enableAnimationFlip: true,
        handleReorder: (fromIndex, toIndex, dataSource) => {
          this.treeTableDataDraggable = dataSource
        }
      }
    },

    rowSelection() {
      return {
        columnWidth: 44,
        checkStrictly: false,
        selectedRowKeys: this.selectedRowKeys,
        onChange: (selectedRowKeys, _selectedRows) => {
          this.selectedRowKeys = selectedRowKeys
        },
        onSelect: (record, _selected, _selectedRows) => {
          console.log(record, 'select============')
        },
        onSelectAll: (selected, selectedRows, _changeRows) => {
          console.log(selectedRows, 'select_all============')
        }
      }
    },

    rowDraggable() {
      return {
        enableAnimationFlip: true,
        handleReorder: (fromIndex, toIndex, dataSource) => {
          console.log(fromIndex, toIndex, dataSource, 'rowDraggable============')
          this.tableV2Data = dataSource
        }
      }
    },

    tableV2CustomRow() {
      return (_record, _index) => ({
        // onClick: (event) => { console.log('row click', record, index, event) },
        // onDblclick: (event) => { console.log('row dblclick', record, index, event) },
        // onContextmenu: (event) => { event.preventDefault(); console.log('row contextmenu', record, index) },
        // onMouseenter: (event) => { console.log('row mouseenter', record.name) },
        // onMouseleave: (event) => { console.log('row mouseleave', record.name) },
      })
    },

    tableV2CustomHeaderRow() {
      return (columns, index) => ({
        onClick: _event => {
          console.log('header row click', index)
        }
      })
    }
  },
  methods: {
    openLightbox(anim, nav) {
      this.lightboxAnimation = anim
      this.lightboxNavigation = nav
      this.lightboxOpen = true
    },
    // Fake API for the AI image dialogs — the consumer app calls its real endpoint here.
    aiGenerate(payload) {
      this.aiLog.unshift('generate ' + JSON.stringify(payload))
      this.aiGenLoading = true
      this.aiGenImage = ''
      setTimeout(() => {
        this.aiGenLoading = false
        this.aiGenImage = 'https://picsum.photos/seed/' + encodeURIComponent(payload.prompt) + '/800/800'
      }, 1500)
    },
    aiEdit(action, payload) {
      this.aiLog.unshift(action + ' ' + JSON.stringify(payload).slice(0, 120))
      this.aiEditLoading = true
      setTimeout(() => {
        this.aiEditLoading = false
        this.aiEditImage = 'https://picsum.photos/seed/' + action + Date.now() + '/800/800'
      }, 1200)
    },
    aiDone(action, payload) {
      this.aiLog.unshift(action + ' ' + JSON.stringify(payload))
      this.aiGenOpen = false
      this.aiEditOpen = false
    },
    handleSelectV2Change(val) {
      console.log('change: ==========', val)
      this.selectV2 = val
    },
    toggleData() {
      this.testTable = this.testTable.length ? this.accordionValue : this.tableV2Data
    },
    disableWeekends(date) {
      const d = date.getDay()
      return d === 0 || d === 6
    },
    onTableDragRecord({ fromIndex, toIndex }) {
      const data = [...this.tableDragData]

      const [moved] = data.splice(fromIndex, 1)
      data.splice(toIndex, 0, moved)

      this.tableDragData = data
    },
    msgSuccess() {
      wkMessage.success('Event has been created', {
        description: 'Sunday, December 03, 2023 at 9:00 AM',
        action: {
          label: 'Undo',
          onClick: () => console.log('Undo')
        }
      })
    },
    msgError() {
      this.$message.error('Something went wrong')
    },
    msgInfo() {
      this.$message.info('Heads up — this is an info message')
    },
    msgWarning() {
      this.$message.warning('Please double-check your input')
    },
    msgLoading() {
      this.$message.loading('Loading...', 2500)
    },
    msgUpdate() {
      const key = 'updatable'
      this.$message.loading({ content: 'Uploading...', key, duration: 0 })
      setTimeout(() => this.$message.success({ content: 'Uploaded!', key, duration: 2000 }), 1500)
    },
    msgBottom() {
      this.$message.config({ placement: 'bottom' })
      this.$message.info('Now anchored to the bottom')
      setTimeout(() => this.$message.config({ placement: 'top' }), 2500)
    },
    msgCorner() {
      // Corner placements overlap: each new message paints over the earlier one.
      this.$message.config({ placement: 'top-right' })
      this.$message.info('First — will be covered')
      setTimeout(() => this.$message.success('Second — on top'), 400)
      setTimeout(() => this.$message.warning('Third — newest overwrites'), 800)
      setTimeout(() => this.$message.config({ placement: 'top' }), 4500)
    },
    msgMaxCount() {
      this.$message.config({ maxCount: 3 })
      for (let i = 1; i <= 6; i++) this.$message.info('Message #' + i)
    },
    msgDestroyAll() {
      this.$message.destroy()
    },
    onAlertClose() {
      console.log('alert closed')
    },
    customRowExample(record, index) {
      return {
        onClick: _event => {
          console.log('Row clicked:', record)
          console.log(index)
        },
        onDblclick: _event => {
          console.log('Row double-clicked:', record)
          console.log(index)
        },
        onContextmenu: event => {
          console.log('Row right-clicked:', record)
          event.preventDefault()
        }
      }
    },
    customHeaderExample(columns, _index) {
      return {
        onClick: _event => {
          console.log('Header row clicked:', columns)
        }
      }
    },
    async handleOk() {
      this.loading = true
      await new Promise(resolve => setTimeout(resolve, 5000))
      this.openDialog = false
      this.loading = false
    },
    handleChangeToggle(value) {
      console.log(value)
      this.toggleValue = value
    },
    handlePressEnter(value) {
      console.log(value)
    },
    handleInputChange(value) {
      console.log(value)
      this.inputValue = value
    },
    handleCheckboxChange(value) {
      console.log(value)
      this.checkboxValue = value
    },
    handleClickItem(item, index, e) {
      console.log(item)
      console.log(index)
      console.log(e)
    },
    handleChangeAccordion(value) {
      console.log(value)
      this.accordionValue = value
    },
    handleClickButton(value, e) {
      console.log(value)
      console.log(e)
    },
    simulateLoad() {
      this.loadingDemo = true
      setTimeout(() => {
        this.loadingDemo = false
      }, 1500)
    },
    breadcrumbItemsFor(n) {
      const arr = []
      for (let i = 1; i <= n; i++) {
        arr.push({ label: `Level ${i}`, href: i === n ? undefined : '#' })
      }
      return arr
    },
    onAsyncOpen() {
      this.dialogAsync = true
    },
    onAsyncOk() {
      this.dialogAsyncLoading = true
      setTimeout(() => {
        this.dialogAsyncLoading = false
        this.dialogAsync = false
        this.dialogLastAction = 'async-ok'
      }, 1500)
    },
    onAlertOk(label) {
      this.alertLastAction = `ok-${label}`
      this.alertDelete = false
      this.alertLeave = false
      this.alertCustomFooter = false
    },
    onAlertAsyncOk() {
      this.alertAsyncLoading = true
      setTimeout(() => {
        this.alertAsyncLoading = false
        this.alertAsync = false
        this.alertLastAction = 'async-confirmed'
      }, 1500)
    }
  }
}
</script>

<style scoped>
.dp-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.dp-grid label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--secondary-fg);
}
.dp-values {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-family: monospace;
  font-size: 12px;
  color: var(--muted-fg);
}
.alert-examples {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 440px;
  padding: 24px 0;
}

.app {
  min-height: 100vh;
  background: var(--body-background);
  color: var(--primary-fg);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 48px 32px 96px;
  font-family: 'Inter', sans-serif;
  color: var(--primary-fg);
}

.page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--border-primary);
  padding-bottom: 32px;
  margin-bottom: 32px;
}
.page__header-text {
  flex: 1 1 auto;
  min-width: 0;
}
.page__header h1 {
  font-size: var(--heading-1-font-size);
  line-height: var(--heading-1-line-height);
  letter-spacing: var(--heading-1-letter-spacing);
  font-weight: 600;
  margin: 0 0 16px;
}
.page__header p {
  font-size: var(--paragraph-regular-font-size);
  line-height: var(--paragraph-regular-line-height);
  color: var(--foreground-alt);
  margin: 0;
}

.section {
  padding: 32px 0;
  border-top: 1px solid var(--border-secondary);
}
.section:first-of-type {
  border-top: 0;
}
.section h2 {
  font-size: var(--heading-3-font-size);
  line-height: var(--heading-3-line-height);
  letter-spacing: var(--heading-3-letter-spacing);
  font-weight: 600;
  margin: 0 0 24px;
}
.section__sub {
  font-size: var(--paragraph-regular-font-size);
  line-height: var(--paragraph-regular-line-height);
  font-weight: 600;
  color: var(--secondary-fg);
  margin: 32px 0 12px;
}

.matrix {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-lg);
  overflow: hidden;
}
.matrix th,
.matrix td {
  padding: 16px 20px;
  text-align: left;
  vertical-align: middle;
  border-bottom: 1px solid var(--border-secondary);
  border-right: 1px solid var(--border-secondary);
  background: var(--card);
  font-weight: 400;
  font-size: var(--paragraph-small-font-size);
  line-height: var(--paragraph-small-line-height);
}
.matrix thead th {
  background: var(--accent-bg);
  font-weight: 500;
  color: var(--secondary-fg);
}
.matrix tbody th {
  background: var(--accent-bg);
  color: var(--muted-fg);
  white-space: nowrap;
  width: 1%;
}
.matrix tr:last-child th,
.matrix tr:last-child td {
  border-bottom: 0;
}
.matrix th:last-child,
.matrix td:last-child {
  border-right: 0;
}

.cell-block {
  width: 240px;
}
.cell-rich {
  width: 240px;
}
.cell-input {
  width: 280px;
}

.row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.row__item {
  display: inline-flex;
  align-items: center;
  font-size: var(--paragraph-small-font-size);
  color: var(--secondary-fg);
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}

.state {
  margin-top: 8px;
  padding: 8px 12px;
  background: var(--accent-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-md);
  font-family: 'Geist Mono', ui-monospace, monospace;
  font-size: 12px;
  color: var(--secondary-fg);
}

.dialog-slot {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 24px;
  font-size: 14px;
  color: var(--muted-fg);
}

.dialog-content {
  padding: 24px;
  font-size: var(--paragraph-small-font-size);
  line-height: var(--paragraph-small-line-height);
  color: var(--secondary-fg);
}
.dialog-content p {
  margin: 0 0 12px 0;
}
.dialog-content p:last-child {
  margin-bottom: 0;
}

.cell-dialog {
  width: 320px;
  background: var(--card);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  overflow: hidden;
}
.icon-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.icon-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-10);
  width: 80px;
}
.icon-label {
  font-size: 10px;
  color: var(--muted-fg);
  text-align: center;
  word-break: break-all;
}

.empty-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(372px, 1fr));
  gap: 24px;
  width: 100%;
}
.empty-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 420px;
}
.empty-link {
  font: var(--font-paragraph-small);
  font-weight: var(--paragraph-medium-font-weight);
  color: var(--primary-brand-fg);
  text-decoration: none;
}
.empty-link:hover {
  text-decoration: underline;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
  width: 100%;
  max-width: 720px;
}
.field-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 342px;
  max-width: 100%;
}
.field-form--horizontal {
  margin-top: var(--spacing-2xl);
}
.field-checkbox-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.field-textarea {
  display: block;
  width: 100%;
  min-height: 76px;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-family: var(--font-family-body);
  font-size: var(--paragraph-small-font-size);
  line-height: var(--paragraph-small-line-height);
  color: var(--primary-fg);
  background: var(--primary-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  resize: vertical;
  box-sizing: border-box;
}
.field-textarea::placeholder {
  color: var(--muted-fg);
}
.field-textarea:focus-visible {
  outline: none;
  border-color: var(--border-focus);
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.tooltip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, max-content));
  gap: 48px 32px;
  padding: 32px;
}
.tooltip-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.tooltip-anchor {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 36px;
  padding: 0 12px;
  background: var(--accent-bg);
  border: 1px dashed var(--border-primary);
  border-radius: var(--rounded-lg);
  font-size: var(--paragraph-small-font-size);
  color: var(--secondary-fg);
  cursor: default;
}
.tooltip-anchor:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--focus-ring);
}
.tooltip-examples {
  display: flex;
  align-items: center;
  gap: 64px;
  padding: 48px 32px;
}
.tooltip-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  background: var(--ghost-hover);
  color: var(--primary-fg);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  cursor: pointer;
}
.tooltip-icon-button > svg {
  width: 16px;
  height: 16px;
}
.tooltip-icon-button:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.truncate {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  word-break: keep-all;
  min-width: 0;
  display: block;
}
</style>
