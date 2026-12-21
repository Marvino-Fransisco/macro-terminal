# Bokman UI component roadmap

Proposed additions to Bokman UI, based on Macro Terminal’s needs. The component names and TSX examples are API proposals, not documentation of shipped features.

## Recommended build order

Start with the application layout, then build the controls and data displays needed for the terminal. Extend existing primitives where possible.

## P0 — First 10 components

Listed in recommended build order. The IDs stay stable even if priorities change.

| Order | ID | Component | What it should support |
| ---: | --- | --- | --- |
| 1 | C3 | `Container` | Consistent maximum widths, responsive gutters and alignment across headers and pages. |
| 2 | C1 | `Navbar` | Branding, navigation links, active states, actions, optional sticky positioning and a mobile menu. |
| 3 | C2 | `Sidebar` | Collapsible desktop navigation and a mobile drawer using `Sheet`. |
| 4 | C4 | `InputGroup` | Leading icons, prefixes, suffixes and trailing actions that share an input’s border and focus state. |
| 5 | C5 | `Stat` | A label, value, change, direction and supporting text. |
| 6 | C6 | `Sparkline` | Compact historical trends with an accessible summary, suitable for indicator cards. |
| 7 | C7 | `SegmentedControl` | Single selection among time ranges, markets or chart modes. Build on `ToggleGroup`. |
| 8 | C9 | `Command` | Keyboard-driven search, grouped results, shortcuts, navigation and an empty state. |
| 9 | C10 | `DataTable` | Sorting, filtering, pagination, column visibility and row selection using the existing table components. |
| 10 | C8 | `EmptyState` | A title, description, optional illustration and action for missing data, unavailable content or no results. |

## P1 — Forms, navigation and feedback

| ID | Component | What it should support |
| --- | --- | --- |
| C11 | `Combobox` | Searchable single selection for indicators, countries and providers. |
| C12 | `MultiSelect` | Multiple selections with removable items for comparisons. |
| C13 | `DatePicker` | Selecting an observation date by keyboard, text entry or calendar. |
| C14 | `DateRangePicker` | Historical date ranges, presets and validation of start and end dates. |
| C15 | `InputOTP` | Verification codes with paste and one-time-code autofill. |
| C16 | `PasswordInput` | Accessible password visibility toggle and validation feedback. |
| C17 | `Kbd` | Keyboard shortcut labels such as `⌘ K` and `Ctrl K`. |
| C18 | `HoverCard` | Short previews, such as indicator definitions, available on focus as well as hover. |
| C19 | `ResizablePanel` | Adjustable workspace panes with minimum sizes and keyboard controls. |
| C20 | `Timeline` | Ordered events, releases and revisions. |
| C21 | `Banner` | Application-wide notices, including stale-data warnings, with optional actions. |
| C22 | `Stepper` | Progress through registration, onboarding and other multi-step workflows. |
| C23 | `Pagination` extensions | Page-size selection and total result count in the existing component. |
| C24 | `CopyButton` | Copy values and identifiers with success and failure feedback. |

## P2 — Charts and visualizations

Build on `LineChart` where possible. Share scales, formatting, interaction patterns and accessibility behavior rather than duplicating them across charts.

| ID | Component | Macro Terminal example |
| --- | --- | --- |
| C25 | `AreaChart` | Long-term economic trends. |
| C26 | `BarChart` | Monthly employment gains and losses. |
| C27 | `StackedBarChart` | Contributions to GDP growth. |
| C28 | `ScatterChart` | Relationships between two indicators. |
| C29 | `Heatmap` | Country comparisons and correlation matrices. |
| C30 | `RangeBar` | A current reading against a forecast range or thresholds. |
| C31 | `ChartLegend` | Toggle individual series and identify them without relying on color alone. |
| C32 | `ChartTooltip` | Consistent inspection of dates, units and values across series. |

## Proposed component APIs

### C1 — Navbar

Keep navigation destinations and brand content in the application. The library handles responsive layout, menu disclosure, keyboard navigation and focus restoration.

```tsx
<Navbar>
  <NavbarBrand>
    <Logo />
  </NavbarBrand>
  <NavbarContent>
    <NavbarLink href="/macro">Macro</NavbarLink>
    <NavbarLink href="/pricing">Pricing</NavbarLink>
  </NavbarContent>
  <NavbarActions>
    <NavbarLink href="/login" variant="ghost">Log in</NavbarLink>
    <NavbarLink href="/signup" variant="solid">Join for free</NavbarLink>
  </NavbarActions>
</Navbar>
```

### C4 — InputGroup

Keep a visible label associated with the input. Decorative icons should not be announced, and icon-only actions need an accessible name.

```tsx
<Label htmlFor="email">Email address</Label>
<InputGroup>
  <InputGroupAddon>
    <Mail aria-hidden="true" />
  </InputGroupAddon>
  <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" />
  <InputGroupAction type="submit" aria-label="Continue">
    <ArrowRight aria-hidden="true" />
  </InputGroupAction>
</InputGroup>
```

### C5 and C6 — Stat and Sparkline

Keep `direction` separate from `tone`. Falling inflation and falling employment can have different implications. The application decides how to interpret each change.

```tsx
<Card>
  <Stat>
    <StatLabel>U.S. inflation</StatLabel>
    <StatValue>2.90%</StatValue>
    <StatChange direction="down" tone="success">0.20 pp</StatChange>
    <StatDescription>Previous: 3.10%</StatDescription>
  </Stat>
  <Sparkline data={history} label="U.S. inflation over the past year" />
</Card>
```

### C7 — SegmentedControl

Use a single-selection `ToggleGroup` for changing a setting. Use a link when a choice navigates to another URL, and `Tabs` when it switches between panels.

```tsx
<SegmentedControl aria-label="Chart range" value={range} onValueChange={setRange}>
  <SegmentedControlItem value="1m">1M</SegmentedControlItem>
  <SegmentedControlItem value="3m">3M</SegmentedControlItem>
  <SegmentedControlItem value="1y">1Y</SegmentedControlItem>
  <SegmentedControlItem value="5y">5Y</SegmentedControlItem>
</SegmentedControl>
```

### C30 — RangeBar

Show an interval, reference points and a current reading. Keep the values and labels available as text. Define how the marker behaves when a reading falls outside the displayed range.

```text
Inflation outlook

Low             Base                 High
1.5%            2.5%                 4.0%
├───────────────┼─────●─────────────────┤
                      2.9% now
```

## Design system

### Three surface layers

The application canvas is the darkest layer in both themes. Cards sit one level above it, and nested surfaces use the lightest layer. `transparent` inherits the visual context without adding a fourth layer.

| Proposed `elevation` | CSS token | Bokman utility | Typical use |
| --- | --- | --- | --- |
| `background` | `--bg-background` (aliased to `--bg-dark` in Macro Terminal) | `bg-background` | Application canvas |
| `base` | `--bg` | `bg-base` | Cards, navbar and sidebar |
| `light` | `--bg-light` | `bg-light` | Nested cards, inputs and selected controls |
| `transparent` | Inherited surface | `bg-transparent` | Groups that need no additional background |

```tsx
<Card elevation="base">
  <Card elevation="light">
    <StatValue>2.90%</StatValue>
  </Card>
</Card>
```

### Shared properties

Use consistent names where the properties apply. Keep existing component-specific options and the globally configured default radius.

| Property | Suggested shared values |
| --- | --- |
| `size` | `sm`, `md`, `lg`, `xl` |
| `radius` | `default`, `none`, `sm`, `md`, `lg`, `xl`, `full` |
| `tone` | `default`, `success`, `warning`, `error`, `confirmation` |
| `elevation` | `background`, `base`, `light`, `transparent` |

### Acceptance checks

- Verify light and dark themes, including text contrast on each surface and visible focus states.
- Test narrow and wide layouts. Keep navigation actions reachable without horizontal overflow.
- Support keyboard navigation and accessible names. Pair status colors with text or symbols.
- Include Storybook examples for applicable variants, interaction states and empty or unavailable data.
- Reuse existing Bokman UI primitives and interaction behavior before introducing new dependencies.

## What stays in Macro Terminal

Bokman UI owns reusable layout, rendering and interaction. Macro Terminal owns data fetching, economic interpretation, product copy and business rules.

| Application component | Reusable building blocks |
| --- | --- |
| `MacroIndicatorCard` | `Card`, `Stat`, `Sparkline` |
| `InflationChart` | `LineChart`, `ChartLegend`, `ChartTooltip` |
| `EconomicCalendar` | `DateRangePicker`, `Timeline`, `DataTable` |
| `ScenarioCard` | `Card`, `Badge`, `RangeBar` |
| `MarketOutlook` | `Stat`, `RangeBar`, `Timeline` |
| `SignalCard` | `Card`, `Stat`, `Badge`, `Sparkline` |
