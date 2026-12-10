// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Ren Getting Started",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content107",
      element: MENU_CONTENT,
      data: {
        key: "getting_started_menu_content",
        id: "getting_started_menu_content",
        name: "getting_started_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Welcome to Ren",
            key: "md_welcome_to_ren",
            id: "welcome-to-ren",
            name: "md_welcome_to_ren",
            value: `# Welcome to Ren

Ren is a restaurant point of sale that runs inside **Frappe / ERPNext v16**. Servers, cooks, hosts and cashiers use a fast touch screen; managers keep using the ERPNext Desk for setup, reports and accounting.

| Who | Uses |
|---|---|
| Servers | Floor plan or table list, orders, sending to the kitchen |
| Cooks & bartenders | Production center screens and printed tickets |
| Hosts | Reservations, waitlist and seating |
| Cashiers | Payments, tips, split checks, cash register |
| Managers | Setup, approvals with PIN, voids, reports, everything above |
`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Requirements",
            key: "md_requirements",
            id: "requirements",
            name: "md_requirements",
            value: `# Requirements

- Frappe and ERPNext **version 16** (Python 3.14, Node 24).
- A company with a chart of accounts, a warehouse and a selling price list.
- Optional: thermal printers on the local network (ESC/POS, port 9100) and Stripe card readers (WisePOS E or S700).
`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Installation",
            key: "md_installation",
            id: "installation",
            name: "md_installation",
            value: `# Installation

\`\`\`bash
bench get-app https://github.com/alphabit-technology/erpnext-restaurant --branch develop
bench --site mysite install-app restaurant_management
bench build --app restaurant_management
bench --site mysite migrate
\`\`\`

After installing, a **Restaurant** app appears on the Desk with its own sidebar.
`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "How Ren is organized",
            key: "md_how_ren_is_organized",
            id: "how-ren-is-organized",
            name: "md_how_ren_is_organized",
            value: `# How Ren is organized

Everything hangs from the **restaurant**:

1. **Restaurant**: the place (it belongs to a company). It has the active menu, the price list and the reservation rules.
2. **POS Profile**: the till configuration (warehouse, taxes, payment methods, printers). Its **Restaurant** field links it to the restaurant, and its user list says **who works there**.
3. **Each person in the POS Profile** gets a **role** and the **floors, rooms, tables and production centers** they can use (the *Restaurant Permission* button on their row).
4. **Floors** hold **rooms** (with tables) and **production centers** (kitchen, bar, coffee…).

When someone opens Ren, it uses their default POS Profile, and from it, the restaurant. Grants from every POS Profile of the same restaurant add up. The **My access** option in the staff menu shows all of this for the person logged in.
`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Guided setup",
            key: "md_guided_setup",
            id: "guided-setup",
            name: "md_guided_setup",
            value: `# Guided setup

Open **Restaurant** on the Desk. The **Getting Started** panel walks you through:

1. **Create your restaurant**: company and default customer.
2. **Set up the POS profile**: restaurant, price list, warehouse, taxes, payment methods and users.
3. **Create the menu** and star it as the restaurant's menu.
4. **Set up options** (optional): components, cooking points, sizes and combos on each item.
5. **Add a printer** (optional).
6. **Design floors, rooms and tables** and add your **production centers**.
7. **Give each person a role** and the areas they work in.
8. **Review restaurant settings**: statuses, staff rules, card payments, reservations.
9. **Take your first order**.
`,
          },
        },
        {
          node: "markdown106",
          element: MARKDOWN,
          data: {
            label: "Roles at a glance",
            key: "md_roles_at_a_glance",
            id: "roles-at-a-glance",
            name: "md_roles_at_a_glance",
            value: `# Roles at a glance

Ren uses **Restaurant Roles** (Server, Bartender, Host, Cashier and Manager come installed, and you can edit them or add your own). A role is a list of things the person may do: discounts up to a percentage, change prices, void items, take payments, manage reservations, edit the floor plan or the menu, approve with a PIN…

Users with **Restaurant Manager** or **System Manager** can do everything. See **Permissions** for the details.
`,
          },
        },
      ],
    },
  ],
});
