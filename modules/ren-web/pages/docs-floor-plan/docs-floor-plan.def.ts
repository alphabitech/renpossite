// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Floor Plan",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content108",
      element: MENU_CONTENT,
      data: {
        key: "docs_floor_plan_menu_content",
        id: "docs_floor_plan_menu_content",
        name: "docs_floor_plan_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Floors, rooms and tables",
            key: "md_floors_rooms_and_tables",
            id: "floors-rooms-and-tables",
            name: "md_floors_rooms_and_tables",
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

# Floors, rooms and tables

The floor plan is drawn on the POS itself (**Restaurant workspace → Ren POS**). Only people whose role has **Edit the floor plan**, and managers, can change it.

<figure class="rh-figure">
<svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The floor plan screen">
<rect x="10" y="10" width="740" height="360" rx="12" class="box"/>
<!-- top bar: rooms -->
<rect x="10" y="10" width="740" height="44" rx="12" class="soft"/>
<rect x="22" y="18" width="30" height="28" rx="6" class="box"/>
<path d="M30 38 L42 26 L45 29 L33 41 L29 42 Z" class="line"/>
<rect x="64" y="18" width="130" height="28" rx="6" class="soft"/><text x="98" y="37" class="sm b">Main room</text>
<path d="M176 18h12a6 6 0 0 1 6 6v10h-12a6 6 0 0 1-6-6z" class="orange"/><text x="181" y="31" class="sm b t-orange">3</text>
<text x="232" y="37" class="sm">Terrace</text>
<text x="330" y="37" class="sm">Bar</text>
<text x="482" y="37" class="sm">Delivery</text>
<rect x="548" y="18" width="28" height="28" rx="6" class="box"/>
<rect x="584" y="18" width="28" height="28" rx="6" class="box"/>
<rect x="620" y="18" width="120" height="28" rx="6" class="box"/><text x="636" y="37" class="sm">Staff menu ▾</text>
<!-- floor rail -->
<rect x="10" y="54" width="44" height="316" class="soft"/>
<rect x="18" y="70" width="28" height="26" rx="6" class="blue"/><text x="28" y="88" class="sm b t-blue">1</text>
<rect x="18" y="104" width="28" height="26" rx="6" class="box"/><text x="28" y="122" class="sm">2</text>
<!-- tables: their own color stays; the state is drawn on top -->
<rect x="90" y="90" width="90" height="60" rx="8" class="green"/><text x="118" y="118" class="b">T-1</text><text x="112" y="138" class="sm muted">4 seats</text>
<rect x="205" y="85" width="100" height="70" rx="11" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
<rect x="210" y="90" width="90" height="60" rx="8" class="green"/><text x="238" y="118" class="b">T-2</text><text x="232" y="138" class="sm">2 orders</text>
<circle cx="375" cy="120" r="34" class="green"/><text x="362" y="125" class="b">T-3</text>
<rect x="85" y="185" width="160" height="80" rx="11" fill="none" stroke="#f43f5e" stroke-width="2.5"/>
<rect x="90" y="190" width="150" height="70" rx="8" class="blue"/><text x="140" y="222" class="b">T-4</text><text x="140" y="242" class="sm t-red b">Bill</text>
<rect x="265" y="185" width="100" height="70" rx="11" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="270" y="190" width="90" height="60" rx="8" class="green"/><text x="294" y="214" class="b">T-5</text><text x="280" y="236" class="sm">8:30 · Lee</text>
<!-- tools -->
<rect x="440" y="66" width="92" height="30" rx="6" class="box"/><text x="452" y="86" class="sm">Plan | List</text>
<rect x="440" y="102" width="92" height="30" rx="6" class="box"/><text x="448" y="122" class="sm">Reservations</text>
<!-- production column -->
<rect x="540" y="54" width="210" height="316" class="soft"/>
<text x="556" y="80" class="sm b muted">PRODUCTION · Floor 1</text>
<rect x="554" y="92" width="182" height="54" rx="8" class="box"/>
<rect x="554" y="92" width="5" height="54" class="orange"/>
<text x="568" y="114" class="b">Kitchen</text><text x="568" y="134" class="sm muted">3 waiting · 7′</text>
<rect x="554" y="154" width="182" height="54" rx="8" class="box"/>
<rect x="554" y="154" width="5" height="54" class="blue"/>
<text x="568" y="176" class="b">Bar</text><text x="568" y="196" class="sm muted">Nothing waiting</text>
<!-- callouts -->
<text x="70" y="300" class="sm muted">✎ Edit: add rooms and tables, drag and resize them, set shapes.</text>
<text x="70" y="320" class="sm muted">Left: floors · Top: rooms · Right: production centers of the floor.</text>
<text x="70" y="340" class="sm muted">States: free (outlined) · seated (amber ring) · reserved (dashed) · bill asked (red ring).</text>
</svg>
</figure>`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "The screen",
            key: "md_the_screen",
            id: "the-screen",
            name: "md_the_screen",
            value: `# The screen

- **Left rail**: the floors of the restaurant. **+** at the bottom adds one.
- **Top bar**: the rooms of the floor (Main room, Terrace, Bar…). The badge in a room's corner is how many orders are open there.
- **Center**: the tables of the room. Switch between **Plan** (the drawing) and **List** (cards with search and filters: All, Free, Seated, Reserved, Bill). Phones open in List.
- **Right column**: the production centers of the floor with how many tickets wait and for how long. Tap one to open its screen. See [Production centers](/Docs/Production%20Centers).`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Table states",
            key: "md_table_states",
            id: "table-states",
            name: "md_table_states",
            value: `# Table states

Each table keeps its own **color** (from its settings); its state is drawn on top of it:

- **Free**: outlined in its color.
- **Seated**: filled, with an amber ring and the number of open orders.
- **Reserved**: a dashed outline, with the time, the guest and the party size of the reservation it is held for.
- **Bill**: the bill was printed after the last round, so the guests are waiting to pay. Red ring that pulses. It clears when the order is paid, or when more items are sent.

The legend at the bottom of the plan counts the tables in each state.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Edit the plan",
            key: "md_edit_the_plan",
            id: "edit-the-plan",
            name: "md_edit_the_plan",
            value: `# Edit the plan

Tap the **pencil** at the top left. In edit mode:

- **+** in the rooms bar adds a room. **Edit** lets you rename the room or give it its own **menu**.
- **+ Table** (top left of the plan) places a new table in the room. Drag it where it goes and pull its corner to resize it.
- Each table has buttons to change its **shape** (square or round), open its **settings** and delete it.
- **+ Production center** in the right column adds a station to the floor.
- At the top right of the plan, **Edit** and **Delete** change the current room and **Menu** opens the [Menu Manager](/Docs/Menus%20and%20Items).

Tap the pencil again to finish. Changes are saved as you go and appear on every open screen.`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Table settings",
            key: "md_table_settings",
            id: "table-settings",
            name: "md_table_settings",
            value: `# Table settings

- **Description**: the name shown on the table (T-1, 12, Patio 3). It must be unique within the restaurant; another branch can reuse it.
- **No of Seats** and **Minimum Seating**: used to suggest tables for reservations.
- **Color**.
- **Customer**: a regular or a house account that the table's orders use instead of the walk-in customer.`,
          },
        },
        {
          node: "markdown106",
          element: MARKDOWN,
          data: {
            label: "Special tables",
            key: "md_special_tables",
            id: "special-tables",
            name: "md_special_tables",
            value: `# Special tables

Create tables for orders that don't sit anywhere, usually in a *Counter* or *Delivery* room:

- **Delivery**: where phone and online delivery orders land ([Delivery](/Docs/Delivery)).
- **Pickup**: where online pickup orders land ([Online ordering](/Docs/Online%20Ordering)).
- **Bar tabs**, **To go**: any table you need.`,
          },
        },
        {
          node: "markdown107",
          element: MARKDOWN,
          data: {
            label: "Table QR codes",
            key: "md_table_qr_codes",
            id: "table-qr-codes",
            name: "md_table_qr_codes",
            value: `# Table QR codes

Each table has a QR code that opens its ordering page on the guest's phone. Managers print them all from **Restaurant workspace → Table QR Codes**. See [Online and QR ordering](/Docs/Online%20Ordering).`,
          },
        },
      ],
    },
  ],
});
