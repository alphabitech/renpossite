// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Kitchen Screen",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content106",
      element: MENU_CONTENT,
      data: {
        key: "docs_kitchen_screen_menu_content",
        id: "docs_kitchen_screen_menu_content",
        name: "docs_kitchen_screen_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Kitchen screen",
            key: "md_kitchen_screen",
            id: "kitchen-screen",
            name: "md_kitchen_screen",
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

# Kitchen screen

Every production center has a screen with what it has to prepare, oldest first. Open it from the **production column** on the right of the floor plan (on phones, the **Production** bar at the bottom). Kitchen staff who only have stations open the POS straight on them. A tablet on the wall, a screen over the pass, or a phone all work.

<figure class="rh-figure">
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The kitchen screen">
<rect x="10" y="10" width="740" height="280" rx="12" class="box"/>
<rect x="10" y="10" width="740" height="40" rx="12" class="soft"/>
<text x="26" y="35" class="b">Kitchen</text><text x="96" y="35" class="sm muted">· 3 orders</text>
<text x="560" y="35" class="sm">🔔  Recall  ⟳  ✕</text>
<!-- ticket 1 -->
<rect x="26" y="64" width="220" height="210" rx="10" class="orange"/>
<text x="40" y="88" class="b">T-2 · #00023</text><text x="196" y="88" class="sm b t-orange">12′</text>
<text x="40" y="106" class="sm muted">Main · 4 guests · Ana</text>
<text x="40" y="134" class="sm b">2 × Wings</text>
<text x="40" y="156" class="sm b">1 × Burger</text>
<text x="52" y="174" class="sm t-blue">NO Tomato · Medium</text>
<text x="40" y="196" class="sm muted">Processing</text>
<rect x="40" y="220" width="192" height="40" rx="8" class="box"/>
<text x="100" y="245" class="b">Complete</text>
<!-- ticket 2 -->
<rect x="270" y="64" width="220" height="210" rx="10" class="box"/>
<text x="284" y="88" class="b">T-5 · #00024</text><text x="446" y="88" class="sm muted">3′</text>
<text x="284" y="106" class="sm muted">Terrace · Round 2</text>
<text x="284" y="134" class="sm b">1 × Caesar</text>
<text x="284" y="156" class="sm b">1 × Fries Large</text>
<text x="284" y="196" class="sm muted">Waiting</text>
<rect x="284" y="220" width="192" height="40" rx="8" class="blue"/>
<text x="358" y="245" class="b t-blue">Start</text>
<!-- voided -->
<rect x="514" y="64" width="220" height="104" rx="10" class="red"/>
<text x="528" y="88" class="b t-red">Voided — stop preparing</text>
<text x="528" y="112" class="sm">1 × Burger · T-9</text>
<text x="528" y="132" class="sm muted">Kitchen error · Marta</text>
<text x="514" y="196" class="sm muted">The button shows the action of the</text>
<text x="514" y="214" class="sm muted">next status: Start → Processing,</text>
<text x="514" y="232" class="sm muted">Complete → Completed.</text>
</svg>
</figure>`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "The steps bar",
            key: "md_the_steps_bar",
            id: "the-steps-bar",
            name: "md_the_steps_bar",
            value: `# The steps bar

The top bar shows the station's flow as steps, with how many items are at each: *Waiting 3 — Cooking 1 — Ready 2*. Tap a step to see only its tickets; tap it again (or **Show all**) to see everything. The last step counts what left the screen in the last 30 minutes and opens **Recall**.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Tickets",
            key: "md_tickets",
            id: "tickets",
            name: "md_tickets",
            value: `# Tickets

- One card per order (with **Group Items By Order**) or per item, with the table, room, guests, server and how long it has been waiting.
- The items, their options (*NO Tomato · Medium*) and notes, as the waiter entered them.
- **Round 2, 3…**: items sent later for the same order arrive as a new round.
- The status and a button with the **action of the next status**: *Start* moves the items to *Processing*, *Complete* to *Completed*. At the last status of the station's flow the ticket leaves the screen.

Tap the button once: if another screen already moved the ticket, it refreshes instead of moving it twice.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Other tools",
            key: "md_other_tools",
            id: "other-tools",
            name: "md_other_tools",
            value: `# Other tools

- **Recall**: the last moves at this station. **Undo** puts a ticket back to its previous status (only the latest move of each item, and only from the station that made it).
- **Voided — stop preparing**: when a waiter voids something already sent, it shows in red for a while, with the reason and who voided it.
- **Sound on new tickets**: the bell icon mutes or unmutes the chime.
- The screen updates by itself as orders are sent and moved; **Refresh** forces it.`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "What reaches this screen",
            key: "md_what_reaches_this_screen",
            id: "what-reaches-this-screen",
            name: "md_what_reaches_this_screen",
            value: `# What reaches this screen

The items of the station's **item groups**, from the rooms or tables it is limited to, in the statuses of its flow. A combo's parts can go to different stations. See [Production centers](/Docs/Production%20Centers). If something is missing, see [Troubleshooting](/Docs/Troubleshooting#nothing-reaches-a-kitchen-screen).`,
          },
        },
      ],
    },
  ],
});
