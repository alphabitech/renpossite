// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Delivery",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content105",
      element: MENU_CONTENT,
      data: {
        key: "docs_delivery_menu_content",
        id: "docs_delivery_menu_content",
        name: "docs_delivery_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Delivery and phone orders",
            key: "md_delivery_and_phone_orders",
            id: "delivery-and-phone-orders",
            name: "md_delivery_and_phone_orders",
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

# Delivery and phone orders

Delivery orders, taken by phone or placed online, go to the branch that covers the customer's ZIP code. Each branch decides where it delivers, for how much and how fast.

<figure class="rh-figure">
<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Delivery zones pick the branch">
<defs><marker id="dz-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="arrow"/></marker></defs>
<rect x="10" y="90" width="150" height="70" rx="10" class="box"/>
<text x="26" y="116" class="b">Phone call</text>
<text x="26" y="136" class="sm">ZIP code 02128</text>
<text x="26" y="152" class="sm muted">or the online page</text>
<path d="M160 125 L214 125" class="line" marker-end="url(#dz-a)"/>
<rect x="218" y="20" width="250" height="210" rx="12" class="soft"/>
<text x="234" y="44" class="b">Delivery zones</text>
<rect x="234" y="58" width="218" height="72" rx="8" class="green"/>
<text x="248" y="80" class="sm b">Downtown · Eastie</text>
<text x="248" y="98" class="sm">02128 · fee $3 · min $15</text>
<text x="248" y="116" class="sm muted">exact ZIP: chosen first</text>
<rect x="234" y="140" width="218" height="72" rx="8" class="box"/>
<text x="248" y="162" class="sm b">Uptown · Boston</text>
<text x="248" y="180" class="sm">021* · fee $5 · 30 min</text>
<text x="248" y="198" class="sm muted">prefix: any ZIP 021…</text>
<path d="M468 94 L520 94" class="line" marker-end="url(#dz-a)"/>
<path d="M468 176 L520 176" class="dash" marker-end="url(#dz-a)"/>
<rect x="524" y="58" width="226" height="72" rx="10" class="blue"/>
<text x="540" y="82" class="b t-blue">Order at Downtown</text>
<text x="540" y="102" class="sm">on its Delivery table, with</text>
<text x="540" y="120" class="sm">fee, minimum and ETA</text>
<rect x="524" y="140" width="226" height="72" rx="10" class="box"/>
<text x="540" y="164" class="b">Or another branch</text>
<text x="540" y="184" class="sm">the agent can pick it;</text>
<text x="540" y="202" class="sm">out of its zones: no fee</text>
</svg>
</figure>`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Set up a branch for delivery",
            key: "md_set_up_a_branch_for_delivery",
            id: "set-up-a-branch-for-delivery",
            name: "md_set_up_a_branch_for_delivery",
            value: `# Set up a branch for delivery

In the **Restaurant** (Delivery section):

- **Take delivery orders**: turns delivery on for this branch.
- **Delivery orders go to**: a table that holds them, for example *Delivery* in a counter room. Create it first on the [floor plan](/Docs/Floor%20Plan).
- **Guests order delivery online**: also offer delivery on the online ordering page.
- **Delivery fee account**: the income account the fee is booked to. The fee is a charge on the invoice, like the tip.
- **Delivery zones**, one row per zone:
  - **Zone**: a name (Downtown, Eastie).
  - **ZIP codes**: separated by commas or spaces. A trailing \`*\` covers a prefix: \`021*\` is every ZIP code that starts with 021.
  - **Delivery fee**, **Minimum order**, **Delivery time** (minutes).
  - **Active**.

When two branches cover a ZIP code, the one with the exact ZIP code comes before one that covers it with a prefix.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Taking a phone order",
            key: "md_taking_a_phone_order",
            id: "taking-a-phone-order",
            name: "md_taking_a_phone_order",
            value: `# Taking a phone order

On the POS, tap **Delivery** at the top. People who take orders see it when a branch they work at delivers.

1. Type the **ZIP code**. Ren POS shows the branches that deliver there, with fee, minimum and time. The first one is suggested; you can pick another one, even one whose zones don't cover the ZIP code (then it has no fee).
2. Type the **phone**: a known customer comes up with their saved addresses. Otherwise type the name to create the customer.
3. Choose or type the **address**, with **Save address** to keep it on the customer, and add **notes** (gate code, ring twice).
4. Create the order. It opens on the branch's delivery table, ready to add items. If it is another branch you work at, the POS switches to it.

The order shows a banner with the address, zone, fee, delivery time and how much is still missing to reach the minimum. Charge it as usual; the fee is added to the bill.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Getting it out the door",
            key: "md_getting_it_out_the_door",
            id: "getting-it-out-the-door",
            name: "md_getting_it_out_the_door",
            value: `# Getting it out the door

Use a production center that **waits for the whole order** with a status that **asks who delivers**, so the driver is recorded when the order leaves. See [Dispatch and drivers](/Docs/Dispatch).`,
          },
        },
      ],
    },
  ],
});
