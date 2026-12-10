// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Paying",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content105",
      element: MENU_CONTENT,
      data: {
        key: "docs_paying_menu_content",
        id: "docs_paying_menu_content",
        name: "docs_paying_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Bills and payments",
            key: "md_bills_and_payments",
            id: "bills-and-payments",
            name: "md_bills_and_payments",
            value: "# Bills and payments",
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Print the bill",
            key: "md_print_the_bill",
            id: "print-the-bill",
            name: "md_print_the_bill",
            value: `# Print the bill

**Bill** on the order screen prints the check on the POS Profile's receipt printer. Print it as many times as needed; nothing is charged yet. The table shows **Bill** on the floor plan until the order is paid (or more items are sent).`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Take the payment",
            key: "md_take_the_payment",
            id: "take-the-payment",
            name: "md_take_the_payment",
            value: `# Take the payment

**Pay** opens the payment screen. To charge you need a role with **Charge orders**, the ERPNext cashier roles, a POS Profile that lists you, and your **cash register open** ([Cash register](/Docs/Cash%20Register)).

1. **Tip**: the suggested percentages of the POS Profile, **Custom**, or **No tip**. Tips go to the tips account of the POS Profile.
2. **Split**: with several guests, **Split evenly** divides the total, and each guest pays their part with their own method (*Guest 1 pays $25 with Cash*). **More guests / Fewer guests** changes how many. To split by items instead, use **Divide** on the order screen first.
3. **Loyalty**: if the customer is in an ERPNext loyalty program, the screen shows their points; use some or all of them. The bill earns new points.
4. **Payment method**: Cash, Card… For cash, **Exact** or type what the guest gives and the screen shows the **Change**. Only cash can be more than the total.
5. **Charge**. With a card reader, the POS waits for the card on the reader ([Card payments](/Docs/Card%20Payments)).

When it is paid the POS Invoice is created, the receipt prints (if set) and the cash drawer opens for cash. The order closes and the table frees up.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "If something goes wrong",
            key: "md_if_something_goes_wrong",
            id: "if-something-goes-wrong",
            name: "md_if_something_goes_wrong",
            value: `# If something goes wrong

- *Your cash register is closed*: open it from the payment screen or the register button.
- *Your user can't take payments*: your role or your ERPNext roles don't allow charging; ask a manager (see [Staff and roles](/Docs/Staff%20and%20Roles#4-charging)).
- *The card payment was not completed*: the card was declined or cancelled; **Try again** or pick another method.
- **Start over** clears what was entered on the payment screen.`,
          },
        },
      ],
    },
  ],
});
