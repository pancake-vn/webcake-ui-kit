# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.6.14] - 2026-12-11

### Added
- Adds 534 new Lucide-based icons, exported with the `Wki` prefix (for example `WkiAd`, `WkiAvocado`, `WkiBroomSparkles`, and `WkiCalendarArrowLeft`).

## [1.6.13] - 2026-12-10

### Added
- `WkSelect` and `WkSelectTree` options now accept a `description` field to show secondary text alongside each option.

## [1.6.12] - 2026-12-09

### Added
- `WkSelect` and `WkSelectTree` accept a new `tag` slot to customize the rendering of selected tags in multiple/tags mode.
- `WkProgress` accepts a new `variant` prop (`primary`, `success`, `warning`, `danger`) to color the progress bar.

### Changed
- `WkTable` now renders a custom overlay scrollbar instead of styled native/webkit scrollbars, giving a consistent appearance across browsers and showing the thumb on hover.
- Clicking a selected tag inside `WkSelect` or `WkSelectTree` no longer emits a `tagClick` event by default; use the new `tag` slot to add custom click handling.

### Fixed
- `WkTable` no longer attempts to resize columns when the table has no rows.

## [1.6.11] - 2026-12-08

### Added
- `WkSelect` and `WkSelectTree` now emit a `tagClick` event when a selected tag inside the control is clicked.

### Fixed
- `WkTag` click events no longer propagate to parent elements, preventing unintended side effects such as a dropdown closing when a tag is clicked inside `WkSelect` or `WkSelectTree`.

## [1.6.10] - 2026-12-07

### Changed
- `WkMenu` content now owns the card background, border, rounded corners, and shadow again, instead of each consuming component (`WkSelect`, `WkSelectTree`, `WkDropdown`, `WkHoverCard`, `WkDatePicker`, `WkRangePicker`, `WkPopover`) styling its own panel.
- `WkPopover` panel wrapper is now a transparent layout element instead of a styled card, since the card styling moved back to `WkMenu`.

### Fixed
- `WkSelect` and `WkSelectTree` dropdown panel no longer has a redundant inner wrapper, which was causing the panel's card styling to render incorrectly.

## [1.6.9] - 2026-12-06

### Changed
- `WkSelect` and `WkSelectTree` dropdown panels now have their own card background, border, rounded corners, and shadow, wrapping the content header, option list, and content footer in a single styled container.
- `WkField` help/error message now renders its default icon as a `WkiCircleQuestionMark` icon sized at 14px instead of an inline SVG, and its message text now uses the mini paragraph size tokens instead of the small ones.
- `WkTag`'s `lg` size now uses a smaller vertical padding and the mini paragraph font-size/line-height tokens instead of the small ones.

## [1.6.8] - 2026-12-03

### Changed
- `WkDatePicker` and `WkRangePicker` panels now have their own card background, border, rounded corners, and shadow instead of relying on `WkMenu`'s styling.
- `WkDropdown` menu now has its own card background, border, rounded corners, and shadow instead of relying on `WkMenu`'s styling.
- `WkHoverCard` now has a border, rounded corners, and shadow in addition to its existing card background.
- `WkPopover` panel now renders as a styled card with background, border, rounded corners, and shadow instead of an unstyled wrapper.
- `WkMenu` no longer applies its own card background, border, rounded corners, or shadow, since those are now owned by each consuming component.

## [1.6.7] - 2026-12-02

### Added
- `WkLightbox` component is now available for viewing images and videos in a full-screen overlay with slide/fade/scale transitions, button and thumbnail navigation, looping, keyboard control, and swipe gestures.
- `WkField` accepts a new `showMessageIcon` prop to hide the help/error message icon.

### Changed
- `WkField` required indicator now colors only the trailing asterisk instead of the entire label text.

## [1.6.6] - 2026-12-02

### Added
- `WkTable` row selection now supports `rowSelection.getCheckboxProps` returning `disabled` to prevent individual rows from being selected; the header's select-all checkbox and state now exclude disabled rows.

### Changed
- `WkMessage` no longer caps its width at 480px.

### Fixed
- `WkTable`'s `onSelectAll` callback now reports the correct remaining selected rows and added/removed rows when rows are disabled from selection.
- `WkTable` empty state now fills the full height of its container instead of leaving extra space below the header.

## [1.6.5] - 2026-12-01

### Fixed
- `WkTable` empty state now sizes correctly, keeping the header visible and no longer collapsing or overflowing its container.
- `WkItem` suffix slot now renders correctly instead of being gated by the prefix slot's presence.
- `WkRadio` label is now vertically centered with its control instead of aligned to the top.

## [1.6.4] - 2026-11-18

### Added
- `WkButton` accepts new `outline-destructive` and `link-block` variants.
- `WkInputGroup` and `WkInputGroupAddon` components are now available for composing grouped input fields with leading/trailing addons.
- `WkiStatusDraft`, `WkiStatusError`, `WkiStatusInfo`, `WkiStatusSuccess`, and `WkiStatusWarning` icons are now available.

### Changed
- `WkTag` label text now uses the medium paragraph font-weight token instead of a hardcoded weight.
- `WkAlert` description text now uses the regular paragraph font-weight token instead of the medium one.
- Ghost and outline hover backgrounds are now slightly darker.

### Fixed
- `WkTable` no longer keeps stale column widths after columns are added, removed, or reordered, which could push the total table width past its container.
- `WkTable` columns with non-pixel widths (e.g. percentages) are no longer forced to pixel units.

## [1.6.3] - 2026-11-18

### Added
- `WkDatePicker` accepts a new `trigger` slot for fully customizing its trigger element, matching `WkRangePicker`.
- `WkSelectTree` now emits a `search` event with the current query when the search input changes.
- `WkSelectTree` accepts a new `showTooltip` prop to show the full option label in a tooltip when it overflows.

### Fixed
- `WkInput` no longer shrinks to its content width and now fills its container by default.
- `WkSelect` in tags mode no longer lists an option twice when its value is already selected, or creates a duplicate tag option when the entered text matches an existing option's label or value.

## [1.6.2] - 2026-11-17

### Fixed
- `WkiTop` icon now renders its path correctly instead of appearing upside down.

## [1.6.1] - 2026-11-13

### Fixed
- `WkEditImageDialog` and `WkGenerateImageDialog` no longer collapse their image panes to zero height in Safari by wrapping the `min()` height calculations in `calc()`.

## [1.6.0] - 2026-11-12

### Added
- `AiPromptBox` now submits on Cmd/Ctrl+Enter (plain Enter still inserts a newline), ignoring the shortcut while an IME is composing.
- `WkGenerateImageDialog` and `WkEditImageDialog` accept a new `enhancing` prop that shows an animated gradient frame and light sweep on the prompt box while a prompt-enhance request is running, keeping the text readable but read-only and blocking Generate/Regenerate, enhance, and add-reference until it finishes.

## [1.5.0] - 2026-11-11

### Added
- `WkGenerateImageDialog` is now available for AI image generation, with prompt input, dimension and style selects, credits display, and a result preview.
- `WkEditImageDialog` is now available for AI image editing, with upscale, crop/extend, background, eraser brush, and regenerate tools.

### Fixed
- `WkEditImageDialog` tool action buttons are now disabled while loading instead of only locking the accordion headers, preventing duplicate requests from an already-open panel.
- `WkEditImageDialog`'s eraser no longer emits an all-black mask after switching tools or while loading.

## [1.4.0] - 2026-11-05

### Added
- `WkiLineDashLine` icon is now available.

## [1.3.32] - 2026-11-05

### Changed
- `WkTable` column resizing now borrows/returns width from the next resizable column to the right instead of resizing in isolation, keeping the total table width unchanged.

### Fixed
- `WkSelect` and `WkSelectTree` no longer briefly show stale selected tags/placeholder while options are reloading.

## [1.3.31] - 2026-11-04

### Added
- `WkSelect` options accept a new `markLabel` prop to override the displayed label text while keeping the original `label` for matching.

### Changed
- `WkSelect` option's `title` prop is renamed to `markLabel`.

## [1.3.30] - 2026-11-02

### Fixed
- `WkSelect` now updates its options when they are provided via slot content and that content changes after mount, instead of only parsing the slot once.

## [1.3.29] - 2026-11-01

### Added
- `WkSelect` and `WkSelectTree` now support Vue 3's `v-model` directly via `modelValue`/`update:modelValue`, in addition to the existing Vue 2 `value`/`input` pattern.

### Fixed
- `WkSelect` in multiple/tags mode now actually emits `update:modelValue`/`input` when selecting, adding, or clearing values, instead of only emitting `update:value`.
- `WkSelect` and `WkSelectTree` tags and the search input in multiple/tags mode now wrap together onto the same flex line instead of the tags collapsing to a single line.
- `WkMenuItem`'s error state color now applies only to its label instead of the entire item.

## [1.3.28] - 2026-11-01

### Added
- `WkDatePicker` and `WkRangePicker` accept a new `defaultOpen` prop to set the panel's initial open state when left uncontrolled.

## [1.3.27] - 2026-11-01

### Added
- `WkDatePicker` and `WkRangePicker` accept a new `open` prop to control the panel's open state externally, paired with a new `onOpenChange` emit.
- `WkRangePicker` accepts a new `trigger` slot for fully customizing its trigger element.
- `WkTag` accepts a new `elRef` prop for obtaining a reference to its root element.

### Changed
- `WkDatePicker` and `WkRangePicker`'s imperative `open()`/`close()` instance methods are renamed to `openPicker()`/`closePicker()`.

### Fixed
- `WkDatePicker` and `WkRangePicker`'s calendar header no longer logs its views to the console on mount.
- `WkDatePicker` and `WkRangePicker`'s calendar header value text now aligns and spaces consistently instead of only centering.

## [1.3.26] - 2026-10-31

### Added
- `WkDropdown`, `WkPopover`, and `WkHoverCard` accept new `triggerClass` and `triggerStyle` props to style their trigger anchor element.

### Changed
- `WkDropdown` nested submenus now automatically open the parent item leading to the currently selected value.

### Fixed
- `WkSelect`'s custom default slot content no longer gets ignored in Vue 2 when it contains plain text instead of an element.

## [1.3.25] - 2026-10-31

### Added
- `WkSelect` and `WkSelectTree` accept new `placement`, `overlayWidth`, `overlayClassName`, and `overlayStyle` props to control their dropdown panel's position, size, and styling.
- `WkMenuItem` accepts a new `label` slot for overriding its default label content.

### Changed
- `WkSelect`'s option `prefix` and label slot content is now rendered directly inside the dropdown list and trigger, instead of only extracting a single leading icon.
- `WkSelect` and `WkSelectTree` no longer show a check icon next to the selected option by default.
- `WkDropdown` item icons now default to a size based on the dropdown's `size` prop (16px for `sm`/`md`, 20px otherwise) instead of a fixed size.
- `WkMenuItem`'s active and small-size text styling now applies to the label only, instead of the entire item.
- `WkSelect` and `WkSelectTree` tags in multiple-select mode now wrap onto multiple lines instead of overflowing the trigger.

### Fixed
- `WkSelect`'s `listHeight` prop now actually constrains the dropdown list's maximum height; previously it had no effect.
- `WkSelect` and `WkSelectTree` now forward attributes and classes bound on the component to their trigger element, instead of dropping them.
- `WkSelect`'s search input text now truncates with an ellipsis instead of overflowing when it exceeds the available width.

## [1.3.24] - 2026-10-30

### Added
- `WkSelectTree` is a new component for selecting one or more items from a hierarchical tree, with search, checkable nodes, and configurable checked-value display strategy.
- `WkRangePicker` is a new component for selecting a start and end date from a dual-month calendar, with presets and range validation.
- `WkSelectOptionGroup` is a new component for grouping related `WkSelectOption` entries under a labelled, optionally iconed heading inside `WkSelect`.
- `WkSelect` options and option groups now accept an `icon` prop, rendered as a prefix inside the dropdown list.
- `WkTable` accepts new `childrenField`, `defaultExpandAll`, and `indentSize` props to render hierarchical tree data with expand/collapse controls, and emits a new `expand` event; row selection now cascades to descendants unless `checkStrictly` is set.
- `WkTable` rows can now be dragged horizontally to nest under or outdent from a parent row when `childrenField` is set.
- `WkDropdown` items now support nested submenus with labelled group headers, opened recursively from a parent item's `children`, and accept a new `blockWidth` prop to control submenu panel width.
- `WkMenuItem` accepts a new `description` prop, rendered as secondary text below the label.
- `WkDatePicker` accepts a new `presets` prop for quick-select ranges and a new `cancelText` prop for its footer's cancel button label.

### Changed
- `WkDatePicker`'s calendar panels were rewritten into separate date, month, year, and time panel components; as part of this, `showToday`, `showSelectMonth`, `showSelectYear`, `showConfirm`, `todayText`, and `clearText` props were removed, `placeholder` no longer accepts an array, `confirmText` now defaults to `"Apply"` instead of `"OK"`, and `showFooter` now defaults to `false`.
- `WkTag`'s padding and font size were adjusted across the `sm`, `md`, and `lg` sizes for tighter, more consistent spacing.
- `WkAlert`'s padding was adjusted to be taller horizontally and shorter vertically.
- `WkAccordionItem`'s bordered variant now uses a smaller corner radius on its first and last items.
- `WkToggle` no longer centers its content horizontally.
- The `--color-neutral-700` design token is now a lighter gray.

### Fixed
- `WkMenuItem` no longer renders empty prefix/suffix wrapper elements when no corresponding slot content is provided.

## [1.3.23] - 2026-10-19

### Added
- `WkSidebar` is a new navigation component that renders a tree of items (leaves, collapsible submenus, labelled groups, and dividers), with a collapsible icon-only rail, header/footer slots, and controlled or uncontrolled active/open state.
- `WkTooltip` accepts a new `disabled` prop to suppress showing the tooltip.

### Changed
- `WkDropdown` now renders a `data-key` attribute on its menu items, matching the behavior already present on sub-menu and group items.
- `WkRadio`'s label wrapper now also renders when only an `extraLabel` slot is provided, instead of requiring the default slot or `label` prop.
- `WkSidebarGroupLabel`'s internal gap and text spacing were tightened to align with the new `WkSidebar` layout.
- `WkSidebarItem` no longer applies extra left padding at nesting level 2; indentation for nested items is now handled by `WkSidebar`.

### Fixed
- `WkTextarea`'s character counter now shows correctly, fixing a template reference that prevented it from appearing even when `showCount` or `maxLength` was set.

## [1.3.22] - 2026-10-16

### Changed
- `WkMenu` now closes automatically when its trigger element scrolls out of view, instead of staying open and misaligned; this also applies to `WkDropdown`, `WkSelect`, `WkDatePicker`, `WkPopover`, and `WkHoverCard`, which render their floating panels through `WkMenu`.

## [1.3.21] - 2026-10-15

### Added
- `WkDropdown` accepts a new `closeOnSelect` prop to keep the menu open after an item is selected.
- A new `--tooltip-mute-foreground` design token is available for light and dark themes.

### Changed
- `WkDropdown` now renders its items with `WkMenuItem` and `WkDivider` internally, and no longer renders distinct group or submenu item types; all non-divider entries render as flat items.
- `WkDropdown`'s `showChecked` prop now defaults to `true`, showing a check icon on the active item by default.
- `WkTooltip`'s trigger no longer shows or hides on keyboard focus, responding only to mouse hover.
- `WkTable`'s selection header bar now suppresses the scrollbar-width spacer column while it is shown.
- The default chart color palette (`--chart-1` through `--chart-5`) has been updated to a new blue/purple/pink set.

### Fixed
- `WkMenuItem` click events no longer bubble to parent elements, preventing duplicate handling when nested inside `WkDropdown`.
- `WkMenuItem`'s prefix icon area no longer clips wider icons, using a minimum width instead of a fixed width.

## [1.3.19] - 2026-10-12

No user-visible changes. This release contains no new commits to `src/` beyond what is already documented under `[1.3.18]`; the version bump exists only in the working tree (`package.json`/`package-lock.json`) with no corresponding code change to report.

## [1.3.18] - 2026-10-11

### Added
- `WkDropdown` now renders a `data-key` attribute on each menu item, sub-menu item, and regular item for easier targeting in tests and automation.

## [1.3.17] - 2026-10-08

### Fixed
- `WkSelect` now correctly resolves option labels rendered inside slot content on both Vue 2 and Vue 3, instead of missing them during label and value lookups.
- `WkTooltip`'s trigger wrapper now spans the full width of its container instead of shrinking to its content.

## [1.3.16] - 2026-10-07

### Fixed
- `WkTable`'s column widths now recalculate when the scrollbar width changes, preventing misaligned columns as rows are added or removed.

## [1.3.15] - 2026-09-30

### Added
- `WkTable` accepts a new `selectionHeader` slot that renders a bulk-action bar spanning the header row once one or more rows are selected.

### Changed
- `WkTable`'s default `headerHeight` increased from 36 to 40.
- `WkTable`'s select-all checkbox now shows an indeterminate "minus" icon when only some rows are selected, instead of only toggling between checked and unchecked.

### Fixed
- `WkTable`'s select-all checkbox state now stays correctly in sync with the current selection instead of relying on a separately tracked flag.
- `WkTable`'s outer wrapper now renders a single consistent border instead of separate, occasionally misaligned border segments around the header and body.
- `WkTable`'s horizontal scroll position and edge-shadow indicators no longer update incorrectly when the table has no horizontal overflow.

## [1.3.14] - 2026-09-30

### Changed
- `WkSelect`'s empty state now renders a plain image and message instead of nesting a `WkEmpty` component, and accepts a new `emptyText` prop to customize the message.

### Fixed
- `WkSelect`'s empty state image no longer relies on a deep `::v-deep` style override and now sizes and centers correctly within the option list.

## [1.3.13] - 2026-09-29

### Fixed
- `WkSelect`'s expanded child columns no longer enforce a minimum width, allowing narrower columns to size naturally.

## [1.3.12] - 2026-09-24

### Added
- `WkInput` emits a new `click` event when the input element is clicked.
- `WkSelect` accepts a new `listWidth` prop to set a fixed width for its option list and any expanded child columns.

### Changed
- `WkSelect` and `WkSelectOption` now render nested (child) options as inline columns that expand beside the list, replacing the previous flyout dropdown submenu behavior.

### Fixed
- `WkBadge`'s `primary`, `destructive`, `info`, and `warning` variants now use correct solid color tokens and no longer render an unintended border.

## [1.3.11] - 2026-09-19

### Added
- `WkCheckbox` and `WkCheckboxGroup` accept a new `iconType` prop (`'default'` or `'minus'`) to render an indeterminate minus icon instead of the default check icon when checked.

## [1.3.10] - 2026-09-18

### Added
- `WkSelect` and `WkSelectOption` accept a new `markLabel` prop to show a custom display label distinct from the option's matching/searchable label.

### Fixed
- `WkSelect` now prioritizes the option's current label (or `markLabel`) over its cached label when rendering the selected value, keeping the trigger text in sync with in-place label updates.

## [1.3.9] - 2026-09-17

### Fixed
- `wkMessage` now falls back to the global `placement` and `offset` config when a per-call value isn't provided, instead of leaving the container unpositioned.

## [1.3.8] - 2026-09-16

### Added

- `WkiLineThrough` icon is now exported as an alias for the existing `WkiStrikethrough` icon.

## [1.3.7] - 2026-09-16

### Fixed

- `WkBreadcrumb`'s current item no longer applies a bold font-weight override, matching the weight of the other breadcrumb items.
- `WkTag`'s `outline` type now uses the `--primary-bg` and `--primary-hover` design tokens instead of hardcoded translucent colors for its background and hover/active states.
- `WkTag`'s `lg` size now uses the `--radius` token instead of `--rounded-xl` for its border radius.

## [1.3.6] - 2026-09-14

### Added

- `WkItem` accepts new `showRadio`, `showCheckbox`, `showCheckboxSuffix`, and `checked` boolean props for rendering integrated radio or checkbox controls within the item.
- `WkItem` storybook now includes `WithRadio`, `WithCheckbox`, `WithCheckboxAndContent`, and `VerticalLayoutWithCheckbox` stories demonstrating the new checkbox and radio integration features.

### Changed

- `WkItem` `description` now renders regardless of the `layout` prop value; previously it was conditionally shown only in `vertical` layout.
- `WkItem` `prefix` and `suffix` slots now only render their wrapper elements when slot content is actually provided.
- `WkRadio` label wrapper now only renders when the default slot has content, preventing an empty wrapper element when used without a label.

### Fixed

- `WkRadio` inner indicator element no longer applies `margin-top: 2px`, improving vertical alignment with adjacent content.

## [1.3.5] - 2026-09-14

### Fixed

- `WkDialog` header now supports a `headerSize` prop (`'sm'` or `'md'`, default `'md'`) to control the title font size; `headerSize="sm"` uses paragraph font size instead of heading-4 for more compact dialogs.

## [1.3.4] - 2026-09-08

### Fixed

- `WkButton`'s disabled state now uses correct background and border tokens for the default and ghost-destructive variants.
- `WkInput`, `WkInputCounter`, `WkInputNumber`, `WkSelect`, and `WkTextarea` now show a visible border color in the disabled state instead of blending into the background.

## [1.3.3] - 2026-09-05

### Added

- `WkDatePicker` accepts a new `xs` size in addition to `sm`, `md`, and `lg`.

### Changed

- `WkDatePicker`'s `sm` size trigger now has a taller fixed height and adjusted spacing for better alignment.

### Fixed

- `WkBadge` now has a fixed height for more consistent sizing.

## [1.3.2] - 2026-09-03

### Added

- `WkTag` now supports `xl` and `huge` sizes in addition to `sm`, `md`, and `lg`.
- `WkInput`, `WkInputCounter`, `WkInputNumber`, and `WkTextarea` now show a highlighted border on hover when not disabled or in an error state.

### Changed

- Design tokens `--secondary-hover`, `--tertiary-hover`, `--primary-brand-hover`, and `--destructive-hover` were retuned for both light and dark themes, and new `--fill` and `--non-delete-fill` tokens were added.
- The chart color tokens `--fill` and `--fill-2` were renamed to `--chart-fill` and `--chart-fill-2`.
- `WkTag`'s `sm`, `md`, and `lg` sizes now have fixed heights for more consistent sizing.

### Fixed

- `WkBadge`'s `secondary` variant and `WkTag`'s `default` type now use the correct background token instead of a mismatched or hardcoded color.
- `WkBadge`'s label no longer renders with an incorrect font weight.
- `WkInput`'s field text now truncates with an ellipsis instead of overflowing.

## [1.3.1] - 2026-08-27

### Added

- `WkButton` accepts a new `active` prop to force the hover/active visual state across all variants.
- `WkTag` accepts a new `active` prop to force the hover/active visual state on the `default` and `outline` types.

### Changed

- `WkTable`'s sticky-column shadow now renders as a soft inset shadow on a pseudo-element instead of a hard box-shadow on the cell, matching the fixed-left and fixed-right edges more closely.
- `WkSidebarItem` now uses the standard `--radius` token instead of `--radius-6` for its border radius.

## [1.3.0] - 2026-08-25

### Added

- `WkInputNumber` accepts a new `shiftStep` prop that sets an accelerated increment amount while holding Shift during drag.

### Changed

- `WkInputNumber` now emits `change` continuously while dragging instead of only when the drag ends.

## [1.2.19] - 2026-08-24

### Added

- `WkSelect` accepts a new `placement` prop to control the dropdown menu's placement.

### Fixed

- `WkTable` empty state now calculates `minHeight` correctly for string values (e.g. CSS units) and removes the bottom border.
- `WkTextarea`'s character counter visibility is now correctly controlled by the `showCount` prop instead of `showCounter`.

## [1.2.18] - 2026-08-19

### Added

- New `WkiPopup` icon.
- `WkSelect` accepts a new `overlayWidth` prop to control the dropdown overlay's width directly.

### Changed

- `WkTable`'s scrollable body now hides horizontal overflow by default instead of leaving it visible when no horizontal scroll is configured.
- `WkToggle`'s icon-only `xs`/`sm`/`md`/`lg` sizes now use a fixed width instead of a minimum width.
- `WkTextarea`'s character counter now also shows whenever `maxLength` is set, in addition to `showCount`.

### Fixed

- `WkDropdown` no longer closes when clicking a focusable element (input, textarea, select, or contenteditable) inside its trigger.
- `WkMenu` no longer steals focus from a focusable element inside its trigger when `autoFocus` is set.
- `WkInputNumber`'s disabled state now shows a distinct background color.
- `WkTable`'s `minHeight` now also applies when set to `0`.

## [1.2.17] - 2026-08-14

### Added

- New `WkUpload` component with `default`, `picture`, `picture-card`, and `picture-circle` list types, supporting drag-and-drop, paste, directory upload, multiple files, and both controlled (`file-list`) and uncontrolled (`default-file-list`) usage.

## [1.2.16] - 2026-08-13

### Fixed

- `WkFileTypeIcon` no longer renders an empty text label when no `fileType` is provided.

## [1.2.15] - 2026-08-13

### Added

- New `WkFileTypeIcon` component with `default`/`grey`/`solid` variants and `isFolder`/`isFolderEmpty` states for representing files and folders.

## [1.2.14] - 2026-08-13

### Changed

- `WkTable` now uses the richer sticky/resizable implementation formerly shipped as `WkTableV2`; the standalone `WkTableV2` export has been removed.
- `WkDatePicker`'s `sm` trigger now uses the mini paragraph typography tokens instead of the default size, and no longer forces a 200px minimum width.

### Fixed

- `WkSelectOption`'s submenu offset and `WkSelect`'s list styling now apply correctly by using unscoped selectors instead of `::v-deep`, fixing missing styling on nested submenu anchors and list scrollbars.
- `WkDropdown`'s trigger hover events no longer bubble up, preventing nested dropdowns from opening or closing their parent unexpectedly.
- `WkSelectOption`'s click no longer bubbles up, preventing nested submenu selection from also triggering the parent option's click handler.
- `WkTextarea`'s character counter now only shows when `showCount` is explicitly set, instead of also appearing whenever `maxLength` is set.

## [1.2.13] - 2026-08-12

### Fixed

- `WkItem`'s outline now renders inset instead of overlapping adjacent content.

## [1.2.12] - 2026-08-12

### Fixed

- `WkItem`'s `sm` size now applies horizontal and vertical padding instead of collapsing to a bare min-height.
- `WkItem`'s `prefix` and `suffix` slots now center their content both horizontally and vertically.

## [1.2.11] - 2026-08-12

### Fixed

- `WkItem`'s `outline` variant now uses an outline instead of a border, preventing the border from affecting box sizing and applying regardless of the `asChild` state.
- `WkItem` no longer shows a pointer cursor unless `asChild` is set.

## [1.2.10] - 2026-08-12

### Fixed

- `WkItem`'s label and description now truncate with an ellipsis instead of overflowing, and its content area shrinks correctly within flex layouts.

## [1.2.9] - 2026-08-12

### Fixed

- `WkItem` no longer forces `justify-content: space-between`, letting its content area (`flex: 1`) control spacing while `prefix`/`suffix` slots stay fixed-width via `flex-shrink: 0`.
- `WkItem`'s `muted` variant now applies regardless of the `asChild` state, fixing muted styling that only worked when `asChild` was also set.

## [1.2.8] - 2026-08-12

### Added

- New `WkItem` component with `default`/`muted`/`outline` variants, `active` and `asChild` states, `sm`/`md` sizes, `horizontal`/`vertical` layouts, and `prefix`/`suffix` slots.

## [1.2.7] - 2026-08-11

### Added

- `WkSelect` and `WkSelectOption` support nested submenu options via a new `children` prop on each option, with per-level `placement`, `width`, and `offset` control.
- `WkDropdown` accepts new `dropdownMatchSelectWidth` and `offset` props for anchor-width matching and positioning.
- `WkTableV2`'s content wrapper now supports a `minHeight` prop on its scrollable area.

### Changed

- `WkTableV2`'s default `rowHeight` and `headerHeight` are swapped, so rows default to `50` and the header to `36`.
- `WkSelect`'s `value` prop now accepts numbers in addition to strings and arrays.
- `WkEmpty`'s description text now renders in the muted foreground color.

### Fixed

- `WkInput`'s `prefix` and `suffix` slots are now detected correctly when passed as scoped slots, fixing missing prefix/suffix rendering under Vue 2.
- `WkDropdown`'s trigger click no longer bubbles up, preventing nested dropdowns such as `WkSelect` submenus from closing unexpectedly.
- Click-outside detection now walks the full chain of nested floating panels, fixing `WkSelect` submenus that closed prematurely.

## [1.2.6] - 2026-08-08

### Fixed

- `WkMenuItem` uses fixed heights instead of minimum heights for its `sm`/`md`/`lg` sizes, keeping rows from growing taller than intended.
- `WkMenuItem`'s `suffix` slot content is now centered both horizontally and vertically.

## [1.2.5] - 2026-08-08

### Added

- New `WkMenuItem` component with `active`, `disabled`, `error`, and `sm`/`md`/`lg` size states, plus `prefix` and `suffix` slots.

## [1.2.4] - 2026-08-07

### Added

- `WkSelect` accepts a new `showChecked` prop to display the check icon next to the selected option even outside multi-select mode.
- `WkSelect` exposes new `contentHeader` and `contentFooter` named slots for its dropdown list.
- New design tokens for builder/layer UI states (`--layer-fg`, `--layer-hover-bg`, `--layer-accent-bg`, `--non-delete-layer-hover`, `--non-delete-layer-accent`, `--stroke`, `--stroke-hover`, `--non-delete-stroke`, `--non-delete-stroke-hover`).

### Changed

- `WkPopover`'s default `offset` is now `4` instead of `8`.
- `WkMenu` no longer caps its content list at a fixed `320px` max-height, letting the dropdown grow to fit its content.

### Fixed

- Chart color tokens are renamed to `--chart-positive`, `--chart-negative`, `--chart-stroke`, and `--chart-stroke-2`, fixing a naming collision with the general `--positive`/`--negative`/`--stroke` semantic tokens.

## [1.2.3] - 2026-08-06

### Added

- `WkTabs` accepts a new `mini` size.
- New `WkiLettersSpacing` icon.

### Changed

- `WkTabs` reworks its size scale (`mini`, `xs`, `sm`, `md`, `lg`) with updated padding, gap, border-radius, and typography per size, and its icons no longer force a fixed width/height.
- `WkSelect`'s search placeholder font size now inherits from its container instead of a fixed value.

### Fixed

- `WkTableV2` no longer removes the bottom border on the last body row, keeping borders consistent when bordered.

## [1.2.2] - 2026-08-04

### Added

- `WkTable` accepts a new `height` prop that sets a minimum height for the scrollable body and its empty state, automatically deducting the header height.
- `WkTable` exposes a new `empty` named slot for customizing the empty state content, in addition to the existing `emptyText` prop.

### Changed

- `WkSelect`'s `optionSize` prop validator now accepts `sm` instead of `xs`.
- `WkSelect`'s default "No data" empty state now shows an image illustration alongside the text.
- `WkSelect`'s `xs` size search placeholder now uses the `paragraph-mini` typography tokens and applies regardless of `multiple` mode.

### Fixed

- `WkSelectOption`'s `prefix` and `suffix` slots are now detected correctly when passed as scoped slots, fixing missing prefix/suffix rendering under Vue 2.
- `WkTable` no longer imports the Vue 3-only `getCurrentInstance` Composition API function, fixing a dual-compat break under Vue 2.
- `WkTable`'s drag preview row no longer renders when there is no active dragged record.
- `WkTable`'s `bodyCell` slot no longer overrides the built-in selection and drag-handle columns.

## [1.2.0] - 2026-07-30

### Added

- `WkPagination` accepts a new `size` prop to control its navigation button size, accepting the same values as `WkButton` (`mini`, `xs`, `sm`, `md`, `lg`, `xl`) and defaulting to `sm`.

## [1.1.38] - 2026-07-29

### Added

- `WkSelect` accepts a new `dropdownMatchSelectWidth` prop to control whether its dropdown overlay matches the trigger width.
- `WkDatePicker` accepts a new `showYearJump` prop to control the year navigation in its calendar panel header.
- New `WkiDistanceLeft`, `WkiDistanceBottom`, `WkiLineHeight`, and `WkiStrokeWeight` icons.

### Fixed

- `WkDatePicker` applies its root class to the trigger element instead of the underlying `WkMenu`, fixing trigger styling, and its calendar body is now centered.
- `WkDatePicker`'s month dropdown in the panel header no longer stretches to match the select's width, preventing overflow in the calendar header.
- `WkInputNumber`'s prefix/suffix decoration no longer clips wider icon content.
- `WkTabs` icons now scale with the `size` prop instead of rendering at a fixed size.
- `WkTooltip` fixes an incorrect width/height measurement on first open.

## [1.1.37] - 2026-07-25

### Fixed

- `WkDatePicker` centralizes its dayjs setup into a shared singleton module with broader plugin coverage (`weekday`, `weekOfYear`, `isoWeek`, `advancedFormat`, `quarterOfYear`) and a more robust CJS/ESM/global plugin resolver, fixing plugin registration gaps across bundlers.

## [1.1.36] - 2026-07-25

### Fixed

- `WkDatePicker` resolves its dayjs plugins via namespace imports with a `.default` fallback, fixing plugin registration under bundlers that interop CJS/ESM differently.

## [1.1.35] - 2026-07-25

### Fixed

- `WkAlertDialog` footer buttons pass their text through the `label` prop instead of default slot content, fixing label alignment and loading-state consistency with other buttons.
- `WkDatePicker` inlines its dayjs plugin registration in each consuming file instead of a shared singleton module, for more reliable resolution across bundlers.

## [1.1.34] - 2026-07-25

### Added

- `WkButton` gains a new `ghost-destructive` variant.
- `WkSlider` accepts a new `variant` prop (`neutral` default, `primary`) to control its fill and thumb color.
- `wkMessage` supports a new `progress` value to render an embedded progress bar and an `imgSrc` value to show a file-upload style image preview instead of the status icon.

### Changed

- `WkBadge`'s `primary`, `destructive`, `info`, and `warning` variants now use a subtle background with a colored border and text instead of a solid fill.
- `WkAlertDialog` and `WkDialog` default footer action buttons render at `sm` size instead of the default size.
- `WkMenu` no longer enforces a minimum overlay width.
- `WkToggle`'s outlined active state gains dedicated disabled-state backgrounds instead of relying on a fixed text color override.
- `WkTooltip` now clamps its position to stay within the viewport, adjusts its arrow to keep pointing at the trigger, and hides automatically while its trigger is scrolled out of view.
- `WkSelect`'s `listHeight` prop now accepts a CSS size string (e.g. a percentage) in addition to a pixel number.

### Fixed

- `WkButton` disabled state now shows a consistent muted background and border across all variants except `ghost` and `link`.
- `WkButtonGroup` keeps the correct disabled background on grouped outline buttons.
- `WkInput` disabled state adds a muted background instead of relying on opacity alone.
- `WkSelect` fixes an infinite update loop in searchable mode that caused typing lag when options re-registered unchanged labels or visibility.
- `WkSelectOption` cleans up correctly when destroyed under Vue 2, preventing stale options from lingering in `WkSelect`.
- `WkDatePicker` time panel is taller to avoid clipping its scrollable columns, and its dayjs plugin imports are adjusted for more reliable resolution across bundlers.

## [1.1.33] - 2026-07-23

### Added

- `WkDropdown` and `WkMenu` accept a new `persistent` prop to keep the overlay open when clicking outside.
- `WkTag` emits a new `click` event.
- New `WkiFrameCornersDash` and `WkiOpacity` icons.

### Changed

- `WkDropdown`'s overlay now defaults to a 280px width instead of auto-sizing to its trigger.
- `WkMenu` sizes its overlay to an exact `width` instead of a `min-width`, so custom widths no longer expand with content.
- `WkDatePicker` calendar weekday and day cells grow from 32px to 36px, with updated mini-size typography tokens.
- Heading 2 typography scales up from 30px/30px to 32px/40px font-size/line-height.

### Fixed

- `WkButton` label now stretches to fill the available space, fixing icon/label alignment.
- `WkDialog` fixes z-index stacking across multiple open dialogs and now cleans up correctly when unmounted under Vue 2.
- `WkDropdown`, `WkMenu`, `WkSlider`, and `WkTooltip` now clean up their event listeners and timers correctly when unmounted under Vue 2.
- `WkSelect` now forwards external `class` and `style` bindings to its root element consistently on both Vue 2 and Vue 3.

## [1.1.32] - 2026-07-21

### Added

- `WkInputNumber` supports a new `draggable` prop that lets users click-and-drag horizontally on the field to change its value, with a matching `ew-resize` cursor.
- New `WkiFrameCorners` icon.

## [1.1.31] - 2026-07-18

### Fixed

- `WkDatePicker` fixes dayjs plugin resolution so calendar and time panels load correctly under both the Vue 3 (Vite) and Vue 2 (webpack) bundlers.

## [1.1.30] - 2026-07-09

### Added

- New `WkDatePicker` component with calendar and time panels for selecting a single date.
- New `wkMessage` imperative service for showing global toast-style messages (`success`, `error`, `info`, `warning`, `loading`), with configurable placement, duration, and max count.
- New `WkProgress` component with a `value`/`max`-driven progress bar.

### Changed

- `WkRadio` and `WkRadioGroup` now accept `String`, `Number`, or `Boolean` values, not just strings.
- `WkTable` row drag-and-drop now reorders rows live as you drag over them, instead of only on drop.
- `WkTable` column resize handle grows to full height on hover, and the resize indicator line is thicker with an updated accent color.
- `WkTable` shows an animated sticky-border reveal on the last fixed-left column while scrolling horizontally.
- `WkMenu` no longer caps its width at 320px.

### Fixed

- `WkInput` no longer shows the native calendar picker indicator on date-typed fields.

## [1.1.29] - 2026-07-06

### Added

- `WkAlert` gains a new `success` type alongside the existing `neutral`, `error`, `warning`, and `info` types.
- `WkSelectOption` supports new `prefix` and `suffix` slots for leading and trailing content inside an option.
- `WkDropdown`, `WkSelect`, and `WkTooltip` accept new `overlayClassName` and `overlayStyle` props for customizing their floating overlay panel.
- `WkDropdown` accepts a new `showChecked` prop to control whether a checkmark is shown next to the active menu item; it now defaults to hidden.
- `WkTable` supports row drag-and-drop reordering via a new `isDrag` prop, a drag handle column, and a `drag-record` event with an animated reorder transition.
- `WkTable` columns can be pinned to the left or right edge via `fixed` and made user-resizable via `resizable`, with sticky-column shadows on scroll.

### Changed

- `WkTable` now renders with a rounded, bordered container and switches to `ResizeObserver`-based layout syncing for smoother horizontal scrolling and header/body alignment.
- `WkSelect` multiple-mode trigger height switches from a fixed height to `min-height` so it grows naturally as tags wrap.
- `WkInput` decoration icon wrapper uses `min-width` instead of a fixed `width` so wider custom decorations are no longer clipped.
- Color tokens: warning colors now derive from amber instead of yellow/orange, new `positive` color tokens support the `WkAlert` success state, and the unused `--warning-text`/`--infor-text` tokens are removed in favor of `--warning`/`--infor`.

### Fixed

- Click-outside detection now correctly ignores clicks inside nested portal-hosted overlays, such as a `WkSelect` menu opened inside a `WkDropdown`, preventing the parent overlay from closing prematurely.
- `WkDropdown` destructive menu items keep their subtle red background when also active, instead of losing it.

## [1.1.28] - 2026-07-02

### Fixed

- `WkSelect` now derives an option's label from its slot text content when no explicit `label` prop is provided, fixing labels for options rendered via slots on both Vue 2 and Vue 3.

## [1.1.27] - 2026-07-02

### Added

- New `WkAlert` component with `neutral`, `error`, `warning`, and `info` types, optional `title`/`description` props, `closable` button, and `icon`/`description`/`action` slots.
- `WkSelect` accepts a new `append` prop to render trailing text inside the trigger, alongside the existing `prepend`.

### Changed

- Color tokens: `--info-subtle`/`--info-border`/`--info-text` are renamed to `--infor-subtle`/`--infor-border`/`--infor-text`, and new `--destructive-border-subtle`, `--warning-border-subtle`, and `--infor-border-subtle` tokens are added; warning and info text colors are adjusted for better contrast in both light and dark themes.
- `WkSwitch` off-state track background changes from `--border-primary` to `--color-neutral-300`.
- `WkDropdown` destructive menu items now show a subtle red hover background.
- `WkTextarea` field now hides overflow and adds a custom scrollbar (track border, content-box-clipped thumb) instead of relying on the default browser scrollbar.

## [1.1.26] - 2026-06-27

### Fixed

- `WkDropdown` menu items no longer render an empty icon wrapper element when no `icon` is provided; the icon `<span>` is now conditionally omitted for all item types (flat, grouped, and nested).

## [1.1.25] - 2026-06-27

### Added

- `WkDropdown` accepts a new `size` prop (`sm`, `md`, `lg`, default `md`) that controls item height, padding, gap, and font size in the dropdown menu; icon size scales automatically with the chosen size.
- `WkSelect` accepts a new `optionSize` prop (`xs`, `md`, `lg`, default `md`) for controlling the size of dropdown option items independently from the trigger size.
- `WkToggle` and `WkToggleGroup` add a `mini` size variant (24px height), the smallest available toggle size.
- `WkToggle` and `WkToggleGroup` add a new `xs` size variant (28px height) that now sits between `mini` and `sm`; the previous `xs` slot is renamed to `mini`.
- Four new icon components: `WkiSlash2`, `WkiSquareNumber`, `WkiRows3Add`, and `WkiColumns3Add`.

### Changed

- `WkSelectOption` size prop values changed from `regular`/`large` to `sm`/`md`/`lg`; when `size` is not set explicitly, the option inherits the parent `WkSelect` size automatically.
- `WkSelect` `tagSize` mapping updated so `xs` and `sm` trigger sizes produce `sm` tags, and `md` and `lg` trigger sizes produce `md` tags.
- `WkSelect` multiple-mode trigger uses a fixed `height` instead of `min-height`, keeping multi-value triggers at a consistent height.
- `WkBreadcrumb` separator icon updated from `WkiSlash` to `WkiSlash2` (14px, `--mid-alt` color) for a more refined visual weight.
- `--accent-0` design token uses solid opaque colors in both light (`#fafafa`) and dark (`--color-neutral-900`) themes instead of semi-transparent rgba values.

### Fixed

- `WkButtonGroup` border-radius override now uses a doubled class selector to correctly outrank per-size radius rules from `button.css`, ensuring grouped buttons have squared inner edges at all sizes.
- `WkDialog` `sub-text` slot now renders below the header action row instead of inside the title column, matching the intended layout.
- `WkTable` vertical scrollbar is wider (10px) with a track border and content-box-clipped thumb, matching the intended scrollbar design.

## [1.1.24] - 2026-06-26

### Fixed

- `WkToggle` icon-only `xs` size variant now renders as a square; `min-width` was incorrectly set to `24px` instead of matching the `28px` `min-height`.

## [1.1.23] - 2026-06-26

### Fixed

- Global stylesheet no longer forces `var(--font-family-sans)` onto every element via the `*` selector; font family now inherits from the consuming application as intended.

## [1.1.22] - 2026-06-19

### Fixed

- `WkSelectOption` checkmark icon is now only rendered in `multiple` and `tags` mode; in single-select mode the checkmark was incorrectly displayed next to the chosen option.
- `WkSelect` `xs` size variant trigger now uses the `--radius` border-radius token instead of `--rounded-lg`, matching the intended design.
- `WkSelect` search input no longer applies a hardcoded `font-size: 12px`; the size now inherits correctly from the component's typography context.

## [1.1.21] - 2026-06-18

### Fixed

- `WkTable` `customRow` and `customHeader` callbacks now correctly wire `onXxx`-style keys as DOM event listeners on both Vue 2 and Vue 3; previously, those keys were spread via `v-bind` and treated as raw attributes in Vue 2, so click, dblclick, and similar handlers had no effect.

## [1.1.20] - 2026-06-18

### Added

- New `WkTextarea` component for multi-line text input with `size` (`default`, `mini`), `roundness` (`default`, `round`), `error`, `disabled`, `readonly`, `resizable`, `autosize`, `showCount`, and `maxLength` props; emits `input`, `change`, `focus`, and `blur` and supports `v-model` on both Vue 2 and Vue 3.
- `WkTable` adds a `virtual` boolean prop that enables virtual scrolling, rendering only the visible rows plus a configurable `overscan` buffer to keep large datasets smooth.
- `WkTable` adds `customRow` and `customHeader` function props for injecting arbitrary HTML attributes onto each body `<tr>` or header `<th>` element at render time.
- `WkTable` row selection now supports Shift+click to extend the selection by a contiguous range, and Cmd/Ctrl+click on a row body to toggle a single row without opening the row.

### Changed

- `WkTable` no longer emits a `row-click` event; row-body clicks now only participate in Shift/Cmd modifier-key multi-select.
- `WkTag` base gap now uses the `--spacing-6` design token instead of a hardcoded value, and the `sm` size variant gains an explicit `--spacing-2xs` gap.

## [1.1.19] - 2026-06-17

### Added

- New `WkTable` component for rendering data tables with columns defined via a `columns` prop array; supports client-side sorting (ascending / descending / none) by clicking any column whose descriptor includes a `sorter`, optional row selection via a leading `WkCheckbox` column controlled by `selectedRowKeys`, a `bordered` prop for outer border and column dividers, vertical scroll with a sticky header via `height` or `scroll.y`, horizontal scroll via `scroll.x`, `headerCell` and `bodyCell` named slots for custom cell rendering, and a built-in `WkEmpty` empty state.
- New `WkiClippingMask` icon component is available.
- `WkDropdown` accepts a new `value` prop (String or Array) that marks the matching item(s) as active in the dropdown menu with a checkmark indicator and highlighted background.

### Changed

- `WkTypography` `color` prop now accepts any raw CSS color value in addition to design-token names; previously, only recognized token names passed the validator.

### Fixed

- `WkButton` link variant no longer renders a visible border.
- `WkCheckbox` indicator box is now correctly positioned using `inset: 0`.
- `WkEmpty` title now uses the `paragraph-regular` typography variant, aligning with the current design-token set.
- Floating panels (dropdowns, menus) no longer steal focus back to the trigger when the user has already focused a different element while the close animation was running.

## [1.1.18] - 2026-06-15

### Added

- `WkSelect` now exposes an `empty` named slot so consumers can replace the default "No data" empty state with custom content.

## [1.1.17] - 2026-06-13

### Fixed

- `WkSelect` search input placeholder text is now rendered at 14px instead of inheriting an unpredictable size from the surrounding context.

## [1.1.16] - 2026-06-13

### Fixed

- `WkSelect` now displays the placeholder text in `multiple` and `tags` mode when no items are selected and the inline search input is not visible.
- `WkSelect` now shows the "No data" empty state when the options list is completely empty, not only when all options are hidden by the active search query.
- `WkSelect` search input font size is now consistently rendered at 12px instead of inheriting from the surrounding context.

## [1.1.15] - 2026-06-13

### Added

- New `WkiGeneratePrompt` icon component is available.
- `WkSelectOption` now renders a checkmark icon next to the currently selected option.
- `WkSidebarItem` supports an icon-only mode: when no label text or default slot content is provided, the item collapses to a compact square (32 × 32 px, 36 × 36 px for `large`) and hides the label span.
- `WkSelect` displays a "No data" empty state via `WkEmpty` when all options are filtered out by the active search query.

### Changed

- `WkEmpty` title and description are now rendered with `WkTypography` instead of raw `<p>` tags, delegating typographic styling to the shared typography system.
- `WkSelectOption` label text is now truncated with an ellipsis when it overflows the available option width.
- `WkTooltip` z-index is now managed by the shared layer manager (`nextZIndex()`) instead of a hardcoded `1050`, ensuring tooltips stack correctly above other floating layers.
- `WkDialog` bumps the shared layer-manager counter to its own z-index on open, so tooltips and dropdowns rendered inside a dialog always land above it.

### Fixed

- `WkSelect` in `tags` mode no longer creates a new tag when Enter is pressed during IME composition (e.g. CJK input methods).
- `WkSelectOption` now registers its rendered slot text as the searchable label, fixing search filtering for options that use the default slot instead of the `label` prop.

## [1.1.14] - 2026-06-11

### Added

- `WkInputNumber` accepts a `centered` boolean prop that center-aligns the text inside the input field.

## [1.1.13] - 2026-06-11

### Added

- `WkInputNumber` accepts `prefix` and `suffix` named slots for rendering decorative content (icons, units, labels) at either end of the input field; slots are conditionally rendered and sized to 20px (16px for `tiny` and `xs` sizes) using `--muted-fg` for color.

## [1.1.12] - 2026-06-11

### Added

- New `WkInputNumber` component for numeric text input with configurable `min`, `max`, `step`, and `precision` props that clamp and round the committed value automatically.
- `WkInputNumber` accepts a `size` prop (`'tiny'` | `'xs'` | `'sm'` | `'md'` | `'lg'`) and a `roundness` prop (`'default'` | `'round'`) matching the sizing and shape conventions of `WkInput`.
- `WkInputNumber` supports `error`, `disabled`, and `readonly` states via boolean props of the same name.
- `WkInputNumber` increments or decrements the value by `step` when the user presses Arrow Up or Arrow Down, and emits a `pressEnter` event when Enter is pressed.
- `WkInputNumber` supports dual v-model: `value` / `input` for Vue 2 and `modelValue` / `update:modelValue` for Vue 3.

### Fixed

- `WkTabs` `value` prop type constraint relaxed from `[String, Number]` to untyped, preventing spurious prop validator warnings when the active tab key is a value that does not strictly match either type.

## [1.1.11] - 2026-06-09

### Fixed

- `WkSelect` now correctly resolves and displays the selected label when options are provided via the default slot (as `WkSelectOption` components) instead of through the `options` prop.

## [1.1.10] - 2026-06-09

### Added

- `WkSelect` accepts a new `mode` prop (`'single'` | `'multiple'` | `'tags'`); `multiple` renders selected values as removable `WkTag` chips and emits an array, while `tags` additionally lets the user type a new entry and press Enter to create it on the fly.
- `WkSelect` accepts a new `searchable` prop (Boolean) that shows an inline text input inside the trigger to filter available options as the user types.
- `WkSelect` accepts a new `filterOption` prop (Function) to supply a custom filter predicate for searchable mode.
- `WkInput` accepts a new `tiny` size (24px height) in its `size` prop, with appropriately scaled padding and a smaller default border radius for dense contexts.
- Four new icon components are available: `WkiLayersUp`, `WkiLayersDown`, `WkiLayersUpToTop`, and `WkiLayersDownToBottom`.
- New semantic color tokens `--warning-subtle`, `--warning-border`, `--warning-text`, `--info-subtle`, `--info-border`, and `--info-text` are defined for both light and dark themes.

### Changed

- `WkSelect` `size` prop default value is renamed from `'default'` to `'md'`, aligning with the naming used by `WkInput` and `WkButton`; existing usages passing `size="default"` will now trigger a prop validator warning.
- `WkSelect` `value` prop now accepts `Array` in addition to `String`, and defaults to `null` instead of `''`; in multi-select mode the `change` and `update:modelValue` events emit an array.
- `WkTag` close button now uses the `WkiX` icon component instead of an inline SVG path.

## [1.1.9] - 2026-06-08

### Added

- `WkSlider` accepts a new `width` prop (String or Number) to explicitly set the slider's width as an inline style on the root element.
- `WkSlider` accepts a new `stepRanges` prop (Array of `{ step, to }` objects) enabling variable step sizes across different segments of the value range; thumb dragging, track clicks, and keyboard navigation all respect each segment's step size.

### Changed

- `WkSlider` thumb dragging now uses delta-based pixel accumulation with sub-step carry-over instead of absolute pointer-to-value mapping, producing more accurate and smooth positioning when dragging slowly or across segments with varying step densities.

### Fixed

- `WkSlider` removes the `min-width: 120px` CSS constraint, allowing the component to be placed in narrower containers without overflowing.

## [1.1.8] - 2026-06-04

### Fixed

- `WkTabs` `select` method now declares the `val` variable before using it, fixing a ReferenceError that prevented any tab from being selected when `allowDeselect` is `false` (the default).

## [1.1.7] - 2026-06-04

### Added

- `WkTabs` accepts a new `allowDeselect` boolean prop; when `true`, clicking the active tab deselects it and emits `undefined`.

### Changed

- `WkSelect`, `WkSlider`, and `WkTabs` now accept a `modelValue` prop and emit `update:modelValue`, enabling Vue 3 `v-model` syntax alongside the existing `value`/`change` pattern used for Vue 2.
- `WkSlider` `value` prop now accepts an `Array` in addition to `Number`, allowing the range variant to be initialized and driven via `v-model`.

### Fixed

- `WkInput` and `WkSelect` size heights are now fixed (`height`) rather than minimum (`min-height`), ensuring all size variants (xs: 28px, sm: 32px, md: 36px, lg: 40px) render at their intended exact height.

## [1.1.6] - 2026-06-04

### Added

- `WkiGenerateImage` is a new custom icon component available as a `Wki`-prefixed export, built on the shared `BaseIcon` wrapper.

### Changed

- `WkSelect` chevron icon color is updated from `--muted-fg` to `--primary-fg`, making the dropdown arrow more visually prominent.
- `WkDialog` content area padding is adjusted to asymmetric vertical/horizontal spacing (`--spacing-sm` top/bottom, `--spacing-md` left/right) instead of uniform `--spacing-md`.

## [1.1.5] - 2026-06-01

### Added

- `WkButton` accepts a new `mini` size (24px height) in its `size` prop, intended for dense or toolbar contexts.

### Changed

- `WkButton` `xs` size height is updated from 24px to 28px to sit between `mini` and `sm`; existing `size="xs"` usages will appear slightly taller.
- `WkDialog` header action buttons (minimize, fullscreen, close) now render as `WkButton` with `variant="ghost"` and `size="sm"` instead of bare `<button>` elements, giving them consistent focus rings, hover states, and disabled handling.

### Fixed

- `WkButton` `link` variant no longer carries a fixed height or padding, so it flows inline with surrounding text without unexpected whitespace.
- `WkInput` `xs` size with `roundness="default"` now uses the `--radius` token for its border radius instead of `--rounded-lg`, matching the intended design spec.
- Icon base styles are extracted from a scoped inline `<style>` block in `BaseIcon` into the shared `src/styles/icons.css` file, preventing style duplication when multiple icon components are mounted.

## [1.1.4] - 2026-05-22

### Fixed

- All `Wki*` icon components now correctly apply `size`, `color`, and `strokeWidth` CSS to the inner SVG element; the shared `BaseIcon` wrapper previously used `::v-deep` scoped styles that are not supported in Vue 3, causing icon sizing and coloring to be silently ignored.

## [1.1.3] - 2026-05-22

### Fixed

- `WkDropdown` menu item list now applies a `--spacing-3xs` gap between entries, restoring the expected vertical spacing between items.
- `WkSelect` option list now applies a `--spacing-3xs` gap between options, restoring the expected vertical spacing in the dropdown.

## [1.1.2] - 2026-05-21

### Fixed

- `WkDropdown` menu item icons now receive the `colorIcon` value via the icon component's `color` prop instead of an inline CSS `color` style, so icon coloring works correctly with `Wki*` icon components.

## [1.1.1] - 2026-05-20

### Added

- `WkiSectionBuilder` and `WkiClickButton` are two new custom icon components available as `Wki`-prefixed exports, built on the shared `BaseIcon` wrapper.
- `WkDropdown` menu items now accept `color` and `colorIcon` string properties to apply inline color styling to an item's label and icon respectively; the properties are honored on regular items, group labels, submenu labels, and their children.
- A new `--card-hover` design token is added to the shared token sheet for both light (`--color-neutral-50`) and dark (`--color-brand-neutrals-800`) themes.

### Changed

- `WkAccordionItem`, `WkBreadcrumb`, `WkCheckbox`, `WkDialog`, `WkPagination`, `WkSelect`, `WkSidebarGroupLabel`, and `WkSpinner` now use the shared Lucide-generated `Wki*` icon components internally instead of the private hand-crafted icon wrappers, which have been removed.

### Fixed

- `WkAlertDialog` now forwards consumer-supplied attributes (`$attrs`) to the underlying `WkDialog`, preventing them from being silently dropped.

## [1.1.0] - 2026-05-19

### Added

- 1711 Lucide icon components are now available as `Wki`-prefixed exports (e.g., `WkiArrowDown`, `WkiCheck`, `WkiSearch`); all icons are Vue 2/3 dual-compatible and accept `size`, `color`, `strokeWidth`, and `fill` props via the shared `BaseIcon` wrapper.
- `WkDropdown` menu items and submenu labels now support a `destructive` boolean property that renders the item in `--destructive-text` color; the property is honored on top-level items, submenu group labels, and submenu children.

### Changed

- The 17 remaining hand-crafted icon components (`WkiSurvey`, `WkiButton`, `WkiTab`, `WkiImageMarquee`, `WkiPadding`, `WkiCreateBom`, `WkiLine`, `WkiRectangleDot`, `WkiSmallDot`, `WkiBottom`, `WkiTop`, `WkiRight`, `WkiLeft`, `WkiTopLeft`, `WkiTopRight`, `WkiBottomRight`, `WkiBottomLeft`) are now built on the shared `BaseIcon` wrapper, giving them consistent `size`, `color`, `strokeWidth`, and `fill` prop support.

### Removed

- `WkiSection` is no longer exported from the icon library.

## [1.0.30] - 2026-05-18

### Added

- `WkSidebarItem` chevron area now exposes an `icon-right` named slot, allowing consumers to replace the default expand/collapse chevron with a custom icon.

### Fixed

- `WkMenu` now auto-detects its trigger element from the first non-portal child when no explicit trigger reference is set, preventing broken positioning in portal-based usage patterns.

## [1.0.29] - 2026-05-18

### Added

- `WkMenu` is a new portal-based floating menu primitive that handles placement, z-index stacking, click-outside dismissal, Escape/Tab keyboard handling, and focus management; it is the shared foundation for overlay components.
- `WkDropdown` is a new dropdown component built on `WkMenu` that supports click and hover trigger modes, an `items` prop for structured menu lists (regular items, groups, submenus, dividers), configurable placement and width, and `open`/`close`/`select` events.
- `WkAvatarStack` now accepts an `avatar` scoped slot (bound with `avatar`, `index`, and `size`) for fully custom avatar rendering per item.

### Changed

- `WkSelect` dropdown panel is now rendered through the shared `WkMenu` portal layer, providing correct z-index stacking, Escape/Tab keyboard dismissal, and automatic trigger-width anchoring.
- `WkSelectOption` now renders with `role="option"`, `aria-selected`, and `aria-disabled` ARIA attributes for improved screen-reader accessibility.
- `WkAvatarStack` items now receive descending z-index values so avatar images overlap in the correct visual order.
- `WkDialog` and `WkTooltip` portal attachment now uses the shared portal-root module instead of appending directly to `document.body`.
- Design tokens in the shared token sheet are remapped from `--color-neutral-*` to the `--color-brand-neutrals-*` palette; notification tokens are renamed from `--positive-500`, `--info-500`, and `--warning-500` to `--green-500`, `--blue-500`, and `--yellow-500`; a new `--sidebar-hover` token is added.

### Fixed

- `WkBadge` destructive variant now renders a red focus ring using `--focus-ring-error` on `:focus-visible` instead of the generic neutral ring.
- `WkSidebarItem` hover background is corrected to use the new `--sidebar-hover` token, the focus-visible ring is widened to `3px`, and the active background is updated to `--sidebar-accent`.

## [1.0.28] - 2026-05-16

### Added

- `WkInput` accepts a new `centered` boolean prop (default `false`); when `true`, the native input field renders its text center-aligned.

### Fixed

- Fixed `WkInput` wrapper incorrectly carrying `position: relative`, which caused unintended stacking-context and offset side effects when the component was placed inside positioned containers.

## [1.0.27] - 2026-05-16

### Fixed

- Fixed `WkInput` wrapper imposing a hardcoded `width: 100%` and `max-width: 320px`, which prevented consumers from controlling the component's width through their own layout or explicit size styles.

## [1.0.26] - 2026-05-16

### Fixed

- Fixed `WkInput` ignoring consumer-supplied `class` on the wrapper element in Vue 3 by explicitly forwarding `$attrs.class` to the wrapper div and stripping it from the `v-bind="$attrs"` spread on the native `<input>`, preventing the class from being applied to the inner input instead of the outer container.

## [1.0.25] - 2026-05-16

### Fixed

- Fixed `WkTabs` `stretchItems` class binding in Vue 2 by removing the erroneous `this.` prefix from the template expression, which caused the binding to be silently ignored in Vue 2.
- Fixed `WkSidebarGroupLabel` horizontal padding by removing the extra `var(--spacing-sm)` side padding so all four sides use the uniform `var(--spacing-xs)` value.

## [1.0.24] - 2026-05-16

### Fixed

- Fixed `WkTabs` `stretchItems` prop having no effect by correcting a misplaced CSS rule: `.ui-tabs__item--stretch` was nested inside `.ui-tabs__item`, making it match only descendants instead of the item element itself, so `flex: 1` was never applied.

## [1.0.23] - 2026-05-16

### Fixed

- Fixed `WkDialog` body content overflowing its container by adding `max-width: 100%` to the body inner element.
- Fixed `WkSidebarGroupLabel` label text typography to use design-token-based `paragraph-mini` font values (size, line-height, letter-spacing) and updated spacing tokens for gap and padding to match the intended design.

## [1.0.22] - 2026-05-16

### Added

- `WkTabs` accepts a new `stretchItems` boolean prop (default `false`); when `true`, each tab item expands to fill an equal share of the tab bar width via `flex: 1`.

## [1.0.21] - 2026-05-16

### Added

- `WkTabs` tab items now support an `icon` property (a Vue component reference) on each tab data object; the icon is rendered automatically via `<component :is="tab.icon" />` without requiring a slot.
- `WkTabs` exposes a new `label` scoped slot (bound with `tab`) that wraps the full tab content (icon, label, and counter), enabling complete custom rendering per tab.
- `WkTabs` exposes a new `icon` scoped slot (bound with `tab`) for overriding how a tab's icon component is rendered while keeping the default label and counter.

### Changed

- `WkTabs` tab icon slot is renamed from `tab-icon` to `icon`; update any `<template #tab-icon="{ tab }">` usage to `<template #icon="{ tab }">`.

### Fixed

- Fixed `WkTabs` tab item layout by separating the outer button element (block `flex`, fills available width) from a new inner wrapper (`inline-flex`, sizes to content), correcting stretch and alignment behavior.
- Fixed `WkTabs` icon container not constraining nested SVG elements to the expected 20×20 px dimensions.

## [1.0.20] - 2026-05-15

### Fixed

- Fixed `WkiBottomLeft` icon not being importable via `webcake-ui-kit/src/icons` by adding its missing named export to `src/icons/index.js`.

## [1.0.19] - 2026-05-15

### Added

- New icon components `WkiBottom`, `WkiBottomRight`, `WkiCreateBom`, `WkiLeft`, `WkiLine`, `WkiRectangleDot`, `WkiRight`, `WkiSmallDot`, `WkiTop`, `WkiTopLeft`, and `WkiTopRight` added to `src/icons/`, each accepting `size` (Number, default `16`) and `color` (String, default `currentColor`) props and exported from `webcake-ui-kit/src/icons`.

## [1.0.18] - 2026-05-14

### Added

- New `WkAvatar` component with `size` (regular/small/tiny/extra-tiny), `roundness` (round/roundrect), `src`, `alt`, `name`, and `online` props; falls back to a name initial or slot content when the image fails to load.
- New `WkAvatarStack` component for displaying a row of overlapping avatars from an `items` array, with a `max` prop to cap the visible count and a customizable overflow badge showing the remaining count.
- New `WkEmpty` component for empty-state layouts supporting `default`, `outline`, `background`, and `outline-dashed` variants, with `title`, `description`, `media`, and default action slots.
- New `WkEmptyIcon` component for use inside empty states; wraps slotted content in a 40×40 px rounded container and normalizes inner SVG icons to 24×24 px.
- New `WkField` component for form field composition, supporting `vertical` and `horizontal` layouts, `label`, `helpText`, `errorText`, `required`, and `error` props, with `label`, `message`, and `message-icon` slots.
- New `WkTooltip` component with configurable `side` (top/right/bottom/left), `color`, `title`, `arrow`, and `maxWidth` props; tooltip is triggered by hover or focus on the slotted trigger element.

### Fixed

- Fixed `WkButton` icon SVG sizing in Vue 2: replaced `:deep(svg)` with `::v-deep svg` in the size-variant CSS rules (xs, sm, md, lg, xl), restoring correct icon dimensions in Vue 2 builds.
- Fixed `WkDivider` vertical variant incorrectly stretching to fill its flex container's cross axis by removing the `align-self: stretch` rule.

## [1.0.17] - 2026-05-14

### Fixed

- Fixed `WkButton` icon-only size variants (`xs`, `sm`, `md`, `lg`, `xl`) incorrectly using `min-width` instead of `width`, which allowed the button to grow wider than its intended fixed dimension.

## [1.0.16] - 2026-05-14

### Fixed

- Fixed `WkiPadding` icon not being importable via `webcake-ui-kit/src/icons` by adding its missing named export to `src/icons/index.js`.

## [1.0.15] - 2026-05-14

### Added

- New `Padding` icon SFC added at `src/icons/Padding.vue`, accepting `size` (Number, default `16`) and `color` (String, default `currentColor`) props; available via direct import from `webcake-ui-kit/src/icons/Padding.vue`.

## [1.0.14] - 2026-05-14

### Fixed

- Fixed `WkDialog` width constraint on small viewports by replacing `min()` with equivalent `width` + `max-width` properties, improving compatibility with browsers that do not support the CSS `min()` function.

## [1.0.13] - 2026-05-14

### Changed

- `WkSelect` `size` prop value `"mini"` is renamed to `"xs"`; update `size="mini"` to `size="xs"` in any consumer to avoid the value silently falling back to the default size.
- `WkTabs` `size` prop value `"mini"` is renamed to `"xs"`; update `size="mini"` to `size="xs"` in any consumer.
- `WkAccordionItem`, `WkBreadcrumb`, `WkCheckbox`, `WkDialog`, `WkPagination`, `WkSelect`, `WkSidebarGroupLabel`, and `WkSpinner` now render their icons via a new shared icon component system instead of per-component inline SVGs, standardising stroke-width (1.75) and sizing across the library.

### Fixed

- Fixed `WkCheckbox` checkmark alignment: removed a 1 px top/left offset on the inner box element that caused the check icon to appear visually mispositioned.

## [1.0.12] - 2026-05-13

### Fixed

- Fixed `WkTabs` tab items not stretching to fill available width by adding `flex: 1` to the item element.

## [1.0.11] - 2026-05-13

### Fixed

- Fixed `WkSidebarItem` hover style: both collapsed and expanded items now show a unified background highlight (`--color-brand-neutrals-50`) on hover, replacing the previous split behavior of a background fill for collapsed and a box-shadow ring for expanded.

## [1.0.10] - 2026-05-13

### Added

- New `WkiImageMarquee` icon component exported from `src/icons/`.

### Changed

- `WkiButton`, `WkiSection`, `WkiSurvey`, and `WkiTab` icons now accept `size` (Number, default `16`) and `color` (String, default `currentColor`) props, replacing previously hardcoded pixel dimensions and fill colors.

### Fixed

- Storybook story titles for all components now use a flat two-level path (e.g., `Forms/Button`) instead of the incorrect three-level `Components/Forms/Button` prefix.

## [1.0.9] - 2026-05-13

### Fixed

- Fixed `WkSidebarItem` hover styles: collapsed items now show a background highlight on hover; expanded items show a box-shadow outline ring instead of a background fill.
- Fixed `WkSidebarItem` active state: background now uses `--color-brand-neutrals-200` and no longer overrides text color or font weight; default text color and collapsed icon color now use direct neutral tokens instead of deprecated sidebar-scoped tokens.

## [1.0.8] - 2026-05-12

### Fixed

- Fixed `WkSidebarItem` vertical padding (corrected token from `--spacing-5` to `--spacing-2xs`), enforced a fixed height of 32 px, and corrected the icon size from 16×16 px to 20×20 px.

## [1.0.7] - 2026-05-12

### Added

- New icon components `WkiButton` and `WkiTab` exported from `src/icons/index.js`.

## [1.0.6] - 2026-05-12

### Added

- New icon components `WkiSection` and `WkiSurvey` exported from `src/icons/index.js`.

### Fixed

- Fixed icon size in the collapsed state of `WkSidebarItem` (corrected from 18×18 px to 20×20 px).

## [1.0.4] - 2026-05-12

### Added

- New `WkTypography` component for rendering semantic text with design-system type styles; supports `variant` (heading-1–4, paragraph-large/regular/small/mini, caption, caption-mini, monospaced), `as` (tag override), `weight`, `color`, and `align` props, plus a default slot.
- Typography CSS utility classes (`wk-heading-1`, `wk-paragraph-regular`, etc.) and weight modifiers (`wk-weight-medium`, `wk-weight-bold`) are now included in `src/styles/typography.css` for use without the component.

### Fixed

- Fixed icon size inside `WkTabs` tab items being too small (16×16 px corrected to 20×20 px).

## [1.0.2] - 2026-05-12

### Fixed

- Fixed layer color token in components.

### Added

- Storybook now includes a Changelog docs page sourced from `CHANGELOG.md`.

### Internal

- Release script (`scripts/release.js`) is now idempotent (safely resumes after a failed publish) and prompts for npm 2FA OTP; auto-creates a GitHub Release on publish.

## [1.0.1] - 2026-05-12

### Added

- New components: `WkPagination`, `WkSelect` / `WkSelectOption`, `WkDivider`, `WkRadio` / `WkRadioGroup`, `WkRichSwitchGroup`, `WkSidebarGroupLabel`, `WkSidebarItem`, `WkSlider`, `WkSpinner`, `WkSwitch` / `WkSwitchGroup`, `WkTabs`, `WkTag`.
- GitHub Actions workflow for CI/CD deploy (`.github/workflows/deploy.yml`).

### Changed

- All public exports are now prefixed with `Wk` (e.g. `Accordion` → `WkAccordion`, `Button` → `WkButton`). Update imports accordingly.
- Renamed component folders to kebab-case (`radio_group` → `radio-group`, `switch_group` → `switch-group`, `sidebar_item` → `sidebar-item`, `select_option` → `select-option`, `rich_switch_group` → `rich-switch-group`, `sidebar_group_label` → `sidebar-group-label`).
- Refined `Button`, `Select`, and `Spinner` styles.

### Fixed

- Vue 2 / Vue 3 playgrounds updated to register the new components and exercise them in showcase pages.
