// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Stations",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content106",
      element: MENU_CONTENT,
      data: {
        key: "docs_stations_menu_content",
        id: "docs_stations_menu_content",
        name: "docs_stations_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Production centers",
            key: "md_production_centers",
            id: "production-centers",
            name: "md_production_centers",
            value: `<style>
.rh-figure{margin:16px 0 24px}
.rh-figure svg{width:100%;height:auto;display:block;font-family:inherit;overflow:visible}
.rh-figure text{fill:hsl(var(--foreground));font-size:13px}
.rh-figure text.sm{font-size:11.5px}
.rh-figure text.lg{font-size:15px;font-weight:600}
.rh-figure text.b,.rh-figure tspan.b{font-weight:600}
.rh-figure .muted{fill:hsl(var(--muted-foreground))}
.rh-figure .box{fill:hsl(var(--card));stroke:hsl(var(--border));stroke-width:1.2}
.rh-figure .soft{fill:hsl(var(--muted));stroke:none}
.rh-figure .line{fill:none;stroke:hsl(var(--muted-foreground));stroke-width:1.4}
.rh-figure .dash{fill:none;stroke:hsl(var(--muted-foreground));stroke-width:1.2;stroke-dasharray:4 4}
.rh-figure .arrow{fill:hsl(var(--muted-foreground))}
.rh-figure .blue{fill:rgb(37 99 235 / .14);stroke:#2563eb;stroke-width:1.4}
.rh-figure .green{fill:rgb(22 163 74 / .14);stroke:#16a34a;stroke-width:1.4}
.rh-figure .orange{fill:rgb(234 88 12 / .14);stroke:#ea580c;stroke-width:1.4}
.rh-figure .red{fill:rgb(220 38 38 / .14);stroke:#dc2626;stroke-width:1.4}
.rh-figure .purple{fill:rgb(124 58 237 / .14);stroke:#7c3aed;stroke-width:1.4}
.rh-figure .t-blue{fill:#3b82f6}.rh-figure .t-green{fill:#22c55e}.rh-figure .t-orange{fill:#f97316}
.rh-figure .t-red{fill:#ef4444}.rh-figure .t-purple{fill:#8b5cf6}
.rh-figure .s-blue{stroke:#2563eb}.rh-figure .s-green{stroke:#16a34a}
</style>

# Production centers

A **production center** (Ren Station) is any place that prepares or hands out items: the kitchen, the grill, the bar, a coffee station, an expo or dispatch counter. Each one has its own screen and, optionally, its own ticket printer.

<figure class="rh-figure">
<svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Production centers sharing the status of each line">
<defs><marker id="sf-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="arrow"/></marker></defs>
<!-- waiter -->
<rect x="10" y="110" width="110" height="64" rx="10" class="blue"/>
<text x="24" y="136" class="b t-blue">Send</text>
<text x="24" y="156" class="sm">burger + soda</text>
<!-- kitchen -->
<rect x="160" y="20" width="330" height="110" rx="12" class="orange"/>
<text x="176" y="44" class="b t-orange">Kitchen</text>
<text x="400" y="44" class="sm muted">Food</text>
<rect x="176" y="60" width="86" height="34" rx="17" class="box"/><text x="196" y="82" class="sm">Sent</text>
<rect x="282" y="60" width="98" height="34" rx="17" class="box"/><text x="296" y="82" class="sm">Processing</text>
<rect x="400" y="60" width="80" height="34" rx="17" class="green"/><text x="410" y="82" class="sm">Completed</text>
<path d="M262 77 L280 77" class="line" marker-end="url(#sf-a)"/>
<path d="M380 77 L398 77" class="line" marker-end="url(#sf-a)"/>
<text x="176" y="118" class="sm muted">burger: Start → Complete</text>
<!-- bar -->
<rect x="160" y="152" width="330" height="110" rx="12" class="blue"/>
<text x="176" y="176" class="b t-blue">Bar</text>
<text x="400" y="176" class="sm muted">Drinks</text>
<rect x="176" y="192" width="86" height="34" rx="17" class="box"/><text x="196" y="214" class="sm">Sent</text>
<rect x="400" y="192" width="80" height="34" rx="17" class="green"/><text x="410" y="214" class="sm">Completed</text>
<path d="M262 209 L398 209" class="line" marker-end="url(#sf-a)"/>
<text x="176" y="250" class="sm muted">soda: one tap</text>
<!-- expo -->
<rect x="530" y="80" width="220" height="130" rx="12" class="purple"/>
<text x="546" y="104" class="b t-purple">Expo · whole order</text>
<rect x="546" y="118" width="88" height="34" rx="17" class="green"/><text x="556" y="140" class="sm">Completed</text>
<rect x="652" y="118" width="86" height="34" rx="17" class="box"/><text x="664" y="140" class="sm">Delivered</text>
<path d="M634 135 L650 135" class="line" marker-end="url(#sf-a)"/>
<text x="546" y="176" class="sm">sees the order from the start,</text>
<text x="546" y="194" class="sm">acts when every item is ready</text>
<!-- wires -->
<path d="M120 130 C 140 130, 140 77, 172 77" class="line" marker-end="url(#sf-a)"/>
<path d="M120 156 C 140 156, 140 209, 172 209" class="line" marker-end="url(#sf-a)"/>
<path d="M490 77 C 512 77, 512 120, 528 125" class="dash" marker-end="url(#sf-a)"/>
<path d="M490 209 C 512 209, 512 170, 528 160" class="dash" marker-end="url(#sf-a)"/>
</svg>
</figure>`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Add one",
            key: "md_add_one",
            id: "add-one",
            name: "md_add_one",
            value: `# Add one

On the POS, tap the **pencil**, then **+ Production center** in the right column. Open its settings from the same column. A production center belongs to a floor; that is only where it is listed, it can receive orders from any room unless you limit it.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Settings",
            key: "md_settings",
            id: "settings",
            name: "md_settings",
            value: `# Settings

- **Description** and **Color**: how it shows in the production column and on its screen.
- **Item Group**: what it prepares. A group includes its subgroups. The burger goes to the station of *Food*, the soda to the one of *Drinks*.
- **Status Flow**: the statuses its items go through, in order. The first is how items arrive (normally *Sent*); each tap moves them to the next one; at the last one they leave the station. Examples:
  - Kitchen: *Sent → Processing → Completed*
  - Bar: *Sent → Completed*
  - Expo or dispatch: *Completed → Delivered*

  Statuses where the waiter can still edit the item (such as *Pending*) can't be part of a flow. See [Order statuses](/Docs/Order%20Statuses).
- **Group Items By Order**: on, one ticket per order with all its items (they move together); off, each item is its own card.
- **Only some rooms or tables**: the station only gets orders from those rooms or tables. For example a terrace bar.
- **Wait for the whole order**: for expo and dispatch. The order shows up as soon as it is sent, with the progress of every item, and its button only works when everything has reached this station. See [Dispatch and drivers](/Docs/Dispatch).
- **Kitchen Ticket Printer**: the items this station prepares print there when they are sent. See [Printers](/Docs/Printers).`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Stations share the status of each item",
            key: "md_stations_share_the_status_of_each_item",
            id: "stations-share-the-status-of-each-item",
            name: "md_stations_share_the_status_of_each_item",
            value: `# Stations share the status of each item

An item has one status, shared by every station that handles it. That is how stations chain: the kitchen takes the burger from *Sent* to *Completed*, and the expo, whose flow starts at *Completed*, picks it up from there.

Combos can split too: with **Send components to their stations** on the item, the burger of a combo goes to the kitchen and its drink to the bar, each with its own status. See [Options, combos and sizes](/Docs/Options%20and%20Combos).`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Who sees a station",
            key: "md_who_sees_a_station",
            id: "who-sees-a-station",
            name: "md_who_sees_a_station",
            value: `# Who sees a station

People see the screens of the stations assigned to them in [Ren Staff](/Docs/Staff%20and%20Roles), or all of them if their role has **Every production center**. Managers see all of them.`,
          },
        },
      ],
    },
  ],
});
