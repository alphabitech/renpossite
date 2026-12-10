// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Card Payments",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content105",
      element: MENU_CONTENT,
      data: {
        key: "docs_card_payments_menu_content",
        id: "docs_card_payments_menu_content",
        name: "docs_card_payments_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Card payments",
            key: "md_card_payments",
            id: "card-payments",
            name: "md_card_payments",
            value: `# Card payments

Ren POS charges cards on **Stripe Terminal** readers (BBPOS WisePOS E, Stripe Reader S700) from the payment screen. The amount goes to the reader, the guest taps or inserts the card, and the payment is recorded on the invoice by itself.`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "Set it up",
            key: "md_set_it_up",
            id: "set-it-up",
            name: "md_set_it_up",
            value: `# Set it up

1. In your Stripe account, register the readers (**Terminal → Readers**) and note each reader's ID (\`tmr_…\`).
2. In **Ren Settings → Card Payments**:
   - **Enable Stripe Terminal**.
   - **Stripe Secret Key**: \`sk_live_…\`, or \`sk_test_…\` to try it out. A restricted key with *Terminal* and *PaymentIntents* write access is enough.
   - **Readers**: one row per reader with a **Label** (Front register, Bar), its **Stripe Reader ID**, the **POS Profile** where it is used (empty: all) and the **Mode of Payment** that records the charge (for example *Credit Card*).

The key is stored encrypted and never reaches the browser.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Charging",
            key: "md_charging",
            id: "charging",
            name: "md_charging",
            value: `# Charging

On the payment screen choose the card mode of payment and **Charge**: the POS shows *Waiting for card on Front register* until the guest pays. If the card is declined or the guest cancels, choose **Try again** or another method.

With a test key, use Stripe's simulated reader (from the Stripe Dashboard) to try it without a real card.

Every attempt is logged in **Card Payments** (Ren Card Payment), with its amount, reader and result.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Without Stripe",
            key: "md_without_stripe",
            id: "without-stripe",
            name: "md_without_stripe",
            value: `# Without Stripe

Cards charged on a stand-alone terminal are recorded by choosing the card mode of payment and entering the amount, like cash.`,
          },
        },
      ],
    },
  ],
});
