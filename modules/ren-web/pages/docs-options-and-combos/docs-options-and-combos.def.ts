// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Options And Combos",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content107",
      element: MENU_CONTENT,
      data: {
        key: "docs_options_and_combos_menu_content",
        id: "docs_options_and_combos_menu_content",
        name: "docs_options_and_combos_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Options, combos and sizes",
            key: "md_options_combos_and_sizes",
            id: "options-combos-and-sizes",
            name: "md_options_combos_and_sizes",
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

# Options, combos and sizes

Three different things are often called "modifiers". Ren POS keeps them apart, so prices, stock and kitchen tickets come out right:

<figure class="rh-figure">
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sizes, components and instructions">
<!-- item -->
<rect x="10" y="20" width="220" height="260" rx="12" class="box"/>
<text x="26" y="46" class="lg">Classic Burger</text>
<text x="26" y="66" class="sm muted">ERPNext Item · $11.00</text>
<rect x="26" y="82" width="188" height="56" rx="8" class="soft"/>
<text x="38" y="104" class="sm b">Ingredients</text>
<text x="38" y="124" class="sm">Patty · Tomato · Cheese</text>
<rect x="26" y="146" width="188" height="56" rx="8" class="soft"/>
<text x="38" y="168" class="sm b">Cooking point · choose 1</text>
<text x="38" y="188" class="sm">Rare · Medium · Well done</text>
<rect x="26" y="210" width="188" height="56" rx="8" class="soft"/>
<text x="38" y="232" class="sm b">Sauces · 2 free</text>
<text x="38" y="252" class="sm">Ketchup · Mayo · BBQ +0.50</text>
<!-- three ideas -->
<rect x="260" y="20" width="240" height="78" rx="10" class="blue"/>
<text x="276" y="44" class="b t-blue">Sizes = variants</text>
<text x="276" y="64" class="sm">what the product is: its own</text>
<text x="276" y="82" class="sm">price, stock and recipe</text>
<rect x="260" y="111" width="240" height="78" rx="10" class="orange"/>
<text x="276" y="135" class="b t-orange">Components = items</text>
<text x="276" y="155" class="sm">what it is made of: Included</text>
<text x="276" y="173" class="sm">(can be removed) or Optional</text>
<rect x="260" y="202" width="240" height="78" rx="10" class="green"/>
<text x="276" y="226" class="b t-green">Instructions = text</text>
<text x="276" y="246" class="sm">how to make it, no stock:</text>
<text x="276" y="264" class="sm">Medium, No salt, No ice</text>
<!-- ticket -->
<rect x="530" y="60" width="220" height="180" rx="10" class="box"/>
<text x="546" y="86" class="b">Order line</text>
<path d="M546 96 H734" class="dash"/>
<text x="546" y="120" class="b">1 × Classic Burger</text>
<text x="556" y="142" class="sm">NO Tomato</text>
<text x="556" y="162" class="sm">EXTRA Cheese  +1.00</text>
<text x="556" y="182" class="sm">Medium</text>
<text x="556" y="202" class="sm">Ketchup, Mayo</text>
<text x="546" y="228" class="sm muted">kitchen ticket shows the same</text>
</svg>
</figure>

| What changes | How | Example |
|---|---|---|
| **What the product is** (its price, stock or recipe) | **Sizes**: ERPNext item variants | Fries Small / Large, Soda S / M / L |
| **What it is made of** | **Components**: other items, *Included* or *Optional* | NO Tomato, Cheese ×2, Onion rings instead of fries |
| **How to make it** (no stock effect) | **Instructions**: an option without an item | Medium rare, No salt, No ice |

Options are set on the item: in the [item editor](/Docs/Menus%20and%20Items) of the Menu Manager (*Options & combo*), or in the Desk on the Item's **Restaurant** tab.`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Sections",
            key: "md_sections",
            id: "sections",
            name: "md_sections",
            value: `# Sections

Options are grouped in sections, each with its rules:

- **Choose at least / At most**: *Cooking point* requires exactly 1; *Sauces* allows up to 3; 0 means optional or no limit.
- **Free choices**: the first N extras are free (the cheapest ones), for example 2 free sauces.
- **Ingredient modes**: each chosen option also offers **Light / Extra / On the side**. The modes are defined per restaurant in **Modifier Mode**, with how they print (*EXTRA Cheese*), what they charge and how much of the ingredient they use.
- **By size** (price changes with the size): see Sizes below.
- **Shared option list**: a section can use an **Option List** (Cooking point, Sauces, Choose a drink) that many items share; change it once for all of them.

Options without a section go in **Ingredients**.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Each option",
            key: "md_each_option",
            id: "each-option",
            name: "md_each_option",
            value: `# Each option

- **Item** (a component) or just a **text** (an instruction).
- **Included** (comes with it; the waiter can remove it or ask for more) or **Optional** (can be added or chosen).
- **Extra price**, and **Price if removed** for included parts that lower the price when taken out.
- **Up to**: how many of it (Cheese up to ×3).
- **Portion**: how much of the ingredient one unit uses (30 g), for [recipes](/Docs/Recipes).
- **Checked by default** and **Unavailable** (temporarily 86 just this option).`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Combos",
            key: "md_combos",
            id: "combos",
            name: "md_combos",
            value: `# Combos

A combo is an item whose sections are its parts: *Burger* (included), *Side* (choose 1: Fries, Salad, Onion rings +1.50), *Drink* (choose 1).

- A part that is itself a menu item brings its own options one level down: the combo's burger still asks its cooking point and lets the guest drop the tomato.
- A part with sizes asks for its size; the default (or cheapest) size is included and bigger ones charge the difference.
- **Send components to their stations**: the burger goes to the grill and the drink to the bar, each with its own status. The order line stays one (one price, one invoice line).
- **Price from what is chosen** (build your own): the price is the sum of the options chosen; the item's own price is not used. Bowls, salads, pizzas by toppings.`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Sizes",
            key: "md_sizes",
            id: "sizes",
            name: "md_sizes",
            value: `# Sizes

Give the item **Sizes** in the item editor (or make it an ERPNext template with variants). The POS shows the item once ("from $3.49"); the waiter picks the size and the line becomes that variant ("Fries Large").

- Sizes use the options of the item unless a size has its own.
- **Prices change with the size**: a section marked *By size* multiplies its prices by each size's **Option price factor**. Pizza toppings at $2 on a Small (factor 1) cost $3 on a Large (1.5).
- Putting the item on a menu covers all its sizes; 86 on the item blocks all of them.`,
          },
        },
        {
          node: "markdown106",
          element: MARKDOWN,
          data: {
            label: "What the waiter sees",
            key: "md_what_the_waiter_sees",
            id: "what-the-waiter-sees",
            name: "md_what_the_waiter_sees",
            value: `# What the waiter sees

Tapping an item with options opens a dialog with its sections, what is required (*Required · choose 1*), what is free, and the price as it changes. Included parts can be set to **Removed**, **Less**, **Normal** or **More**. The kitchen ticket prints the choices the same way the order line shows them.`,
          },
        },
      ],
    },
  ],
});
