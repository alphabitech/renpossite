// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Setup Checklist",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content105",
      element: MENU_CONTENT,
      data: {
        key: "docs_setup_checklist_menu_content",
        id: "docs_setup_checklist_menu_content",
        name: "docs_setup_checklist_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Setup checklist",
            key: "md_setup_checklist",
            id: "setup-checklist",
            name: "md_setup_checklist",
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

# Setup checklist

Follow these steps in order the first time. Each one links to its guide. Most of it is done once; the menu and the staff change over time.

<figure class="rh-figure">
<svg viewBox="0 0 760 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Setup steps">
<path d="M50 50 H710" class="line"/>
<g>
<circle cx="50" cy="50" r="20" class="blue"/><text x="45" y="55" class="b t-blue">1</text>
<text x="50" y="92" class="sm" text-anchor="middle">Restaurant</text>
</g>
<g>
<circle cx="160" cy="50" r="20" class="green"/><text x="155" y="55" class="b t-green">2</text>
<text x="160" y="92" class="sm" text-anchor="middle">POS Profile</text>
</g>
<g>
<circle cx="270" cy="50" r="20" class="purple"/><text x="265" y="55" class="b t-purple">3</text>
<text x="270" y="92" class="sm" text-anchor="middle">Staff and roles</text>
</g>
<g>
<circle cx="380" cy="50" r="20" class="blue"/><text x="375" y="55" class="b t-blue">4</text>
<text x="380" y="92" class="sm" text-anchor="middle">Floor plan</text>
</g>
<g>
<circle cx="490" cy="50" r="20" class="orange"/><text x="485" y="55" class="b t-orange">5</text>
<text x="490" y="92" class="sm" text-anchor="middle">Production</text>
<text x="490" y="108" class="sm" text-anchor="middle">centers</text>
</g>
<g>
<circle cx="600" cy="50" r="20" class="box"/><text x="595" y="55" class="b">6</text>
<text x="600" y="92" class="sm" text-anchor="middle">Menu</text>
</g>
<g>
<circle cx="710" cy="50" r="20" class="box"/><text x="705" y="55" class="b">7</text>
<text x="710" y="92" class="sm" text-anchor="middle">Printers</text>
</g>
</svg>
</figure>`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Before you start (ERPNext)",
            key: "md_before_you_start_erpnext",
            id: "before-you-start-erpnext",
            name: "md_before_you_start_erpnext",
            value: `# Before you start (ERPNext)

You need a working ERPNext company with:

- **Items** for what you sell, in **Item Groups** that make sense for the kitchen (Food, Drinks, Desserts…). The production centers use the item groups to know what to prepare.
- A **selling Price List** with a price for each item.
- **Taxes** (Sales Taxes and Charges Template) and a **Warehouse** if you track stock.
- **Modes of Payment** (Cash, Credit Card…) with their accounts.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Set up Ren POS",
            key: "md_set_up_ren_pos",
            id: "set-up-ren-pos",
            name: "md_set_up_ren_pos",
            value: `# Set up Ren POS

1. **[Restaurant](/Docs/Restaurant)**: create it, set its company, default customer and table policy.
2. **[POS Profile](/Docs/POS%20Profile)**: create one for the restaurant (price list, taxes, payment methods) and list the cashiers.
3. **[Staff and roles](/Docs/Staff%20and%20Roles)**: add every person who works there with their role and what they work.
4. **[Floors, rooms and tables](/Docs/Floor%20Plan)**: draw the dining room on the POS.
5. **[Production centers](/Docs/Production%20Centers)**: one per station that prepares food or drinks, with its item groups and flow.
6. **[Menus and items](/Docs/Menus%20and%20Items)**: build the menu and set it as the restaurant's active menu. Add [options and combos](/Docs/Options%20and%20Combos) where you need them.
7. **[Printers](/Docs/Printers)**: kitchen tickets, bills and the cash drawer (optional: the browser can print too).
8. Optional, when you need them: [card payments](/Docs/Card%20Payments), [delivery](/Docs/Delivery), [online and QR ordering](/Docs/Online%20Ordering), [reservations](/Docs/Reservations%20Setup) and [recipes](/Docs/Recipes).`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Try it",
            key: "md_try_it",
            id: "try-it",
            name: "md_try_it",
            value: `# Try it

Log in as a waiter, open the cash register if you charge, tap a table, add a few items and **Send**. Open the kitchen screen from the production column on the right and move the items along. Then **Pay**. See [Taking orders](/Docs/Taking%20Orders).

> The **Restaurant** workspace in the Desk has an onboarding panel with these same steps; it ticks them off as you go.`,
          },
        },
      ],
    },
  ],
});
