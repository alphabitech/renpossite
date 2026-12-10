// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Pos Profile",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content105",
      element: MENU_CONTENT,
      data: {
        key: "docs_pos_profile_menu_content",
        id: "docs_pos_profile_menu_content",
        name: "docs_pos_profile_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "POS Profile and charging",
            key: "md_pos_profile_and_charging",
            id: "pos-profile-and-charging",
            name: "md_pos_profile_and_charging",
            value: `# POS Profile and charging

The **POS Profile** is ERPNext's: it defines how an order is charged. Ren POS doesn't use it for access (that is [Ren Staff](/Docs/Staff%20and%20Roles)); it uses it for prices, taxes and payments.`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Create the POS Profile",
            key: "md_create_the_pos_profile",
            id: "create-the-pos-profile",
            name: "md_create_the_pos_profile",
            value: `# Create the POS Profile

**Restaurant workspace → POS Profile → New** (or Selling → POS Profile):

- **Company**, **Customer** (fallback walk-in customer), **Warehouse**, **Selling Price List**, **Taxes and Charges**, **Write Off** account and cost center: as in any ERPNext POS Profile.
- **Restaurant**: the Ren Restaurant this profile belongs to.
- **Payment methods**: the modes of payment the cashier can use (Cash, Credit Card…). Mark one as default.
- **Applicable for Users**: the cashiers who charge with this profile. Mark the default profile for someone who is listed in several.
- **Update Stock**: on, if stock items should leave the warehouse when sold. Dishes with a recipe use their own rule, see [Recipes and stock](/Docs/Recipes).
- **Tax Inclusive**: prices already include tax.

A restaurant can have several POS Profiles, for example one per register or one for the bar. The restaurant's **POS Profile for orders** prices the orders of people who don't charge.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "The Restaurant tab",
            key: "md_the_restaurant_tab",
            id: "the-restaurant-tab",
            name: "md_the_restaurant_tab",
            value: `# The Restaurant tab

At the end of the POS Profile form:

## Tips

- **Tips Account**: a liability account (for example *Tips Payable*) where tips are recorded. Empty: tips are off.
- **Suggested Tips (%)**: the buttons on the payment screen, for example \`18, 20, 22\`.
- **Calculate Tip On**: the subtotal or the total with tax.

## Printing

- **Receipt Printer**: bills, receipts and the cash drawer. Kitchen tickets go to each production center's printer.
- **Print Kitchen Tickets on Send**.
- **Print Receipt After Payment**.
- **Open Cash Drawer on Cash Payments**.

See [Printers](/Docs/Printers).`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Who can charge",
            key: "md_who_can_charge",
            id: "who-can-charge",
            name: "md_who_can_charge",
            value: `# Who can charge

To charge, a person needs all of these:

1. A role with **Charge orders** ([Staff and roles](/Docs/Staff%20and%20Roles)).
2. The ERPNext roles **Accounts User** and **Sales Manager**.
3. To be listed in **Applicable for Users** of a POS Profile of the restaurant.
4. Their **cash register open** for that profile ([Cash register](/Docs/Cash%20Register)).

The Ren Staff form warns when 2 or 3 is missing.`,
          },
        },
      ],
    },
  ],
});
