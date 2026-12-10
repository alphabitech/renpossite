// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Manager Tasks",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content106",
      element: MENU_CONTENT,
      data: {
        key: "docs_manager_tasks_menu_content",
        id: "docs_manager_tasks_menu_content",
        name: "docs_manager_tasks_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Approvals, voids and 86",
            key: "md_approvals_voids_and_86",
            id: "approvals-voids-and-86",
            name: "md_approvals_voids_and_86",
            value: "# Approvals, voids and 86",
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Approving with a PIN",
            key: "md_approving_with_a_pin",
            id: "approving-with-a-pin",
            name: "md_approving_with_a_pin",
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

# Approving with a PIN

When someone tries something their role doesn't allow (a bigger discount, a price change, voiding something already sent, working on someone else's table), the POS asks for a **manager's PIN** right there. The manager types it on the same device and the action goes through, once.

<figure class="rh-figure">
<svg viewBox="0 20 760 125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Approving an action with a manager PIN">
<defs><marker id="ap-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="arrow"/></marker></defs>
<rect x="10" y="30" width="200" height="100" rx="12" class="box"/>
<text x="26" y="56" class="b">Server: 20 % off</text>
<text x="26" y="78" class="sm">their role allows 0 %</text>
<text x="26" y="98" class="sm muted">the POS asks for</text>
<text x="26" y="114" class="sm muted">a manager's PIN</text>
<path d="M210 80 L270 80" class="line" marker-end="url(#ap-a)"/>
<rect x="274" y="30" width="200" height="100" rx="12" class="purple"/>
<text x="290" y="56" class="b t-purple">Manager types PIN</text>
<text x="290" y="78" class="sm">on the same screen</text>
<text x="290" y="98" class="sm muted">their role must allow</text>
<text x="290" y="114" class="sm muted">it and Approve with PIN</text>
<path d="M474 80 L534 80" class="line" marker-end="url(#ap-a)"/>
<rect x="538" y="30" width="212" height="100" rx="12" class="green"/>
<text x="554" y="56" class="b t-green">Done, once</text>
<text x="554" y="78" class="sm">the discount is applied</text>
<text x="554" y="98" class="sm muted">logged with who asked</text>
<text x="554" y="114" class="sm muted">and who approved</text>
</svg>
</figure>

- Whoever approves needs a PIN (staff menu → **Set my PIN**) and a role with **Approve with PIN** that allows the action itself.
- Wrong PINs are limited: after several tries the POS waits before accepting more.
- Every approval is recorded in the **Audit Log** with who asked and who approved.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Voids",
            key: "md_voids",
            id: "voids",
            name: "md_voids",
            value: `# Voids

Voiding lines or orders already sent to the kitchen needs a **reason** (Ren Void Reasons: Guest changed mind, Kitchen error, Wrong item… Reasons marked *Requires a note* ask for an explanation). The kitchen sees it on its screen and gets a VOID ticket if it prints. Every void is in the **Void Log**: what, how much, who, why, and who approved it.

Lines not sent yet are simply deleted; they never reached the kitchen.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Sold out (86)",
            key: "md_sold_out_86",
            id: "sold-out-86",
            name: "md_sold_out_86",
            value: `# Sold out (86)

The **86** button on the order screen marks an item as sold out on every screen and on online ordering until it is **Available again**. A single option can be made unavailable from the item editor. Needs *Mark items sold out (86)*.`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Other manager tools",
            key: "md_other_manager_tools",
            id: "other-manager-tools",
            name: "md_other_manager_tools",
            value: `# Other manager tools

- **Staff**: add people, roles and access ([Staff and roles](/Docs/Staff%20and%20Roles)). Changes reach open screens immediately.
- **Register this terminal** in the staff menu, for PIN login on shared devices.
- **Edit the floor plan** and the **Menu Manager** from the pencil on the POS.
- Reports in ERPNext: sales by item, POS Invoices, register closings, and the **Ingredient Usage Variance** report.`,
          },
        },
      ],
    },
  ],
});
