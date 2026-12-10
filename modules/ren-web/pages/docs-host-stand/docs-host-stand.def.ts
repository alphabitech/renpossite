// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Docs Host Stand",
  module: "ren-web",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "menu_content107",
      element: MENU_CONTENT,
      data: {
        key: "docs_host_stand_menu_content",
        id: "docs_host_stand_menu_content",
        name: "docs_host_stand_menu_content",
      },
      elements: [
        {
          node: "markdown101",
          element: MARKDOWN,
          data: {
            label: "Host stand",
            key: "md_host_stand",
            id: "host-stand",
            name: "md_host_stand",
            value: `# Host stand

The host stand runs reservations, the waitlist and seating. Open it with the **calendar** button at the top right of the floor plan; your role needs **Manage reservations and waitlist**.`,
          },
        },
        {
          node: "markdown102",
          element: MARKDOWN,
          data: {
            label: "The day",
            key: "md_the_day",
            id: "the-day",
            name: "md_the_day",
            value: `# The day

- **Reservations** for the chosen day (**Today**, or move between days), with party size, time, table, notes and the guest's history (visits, no-shows). Late arrivals are flagged after the grace time.
- **Timeline**: the tables and their bookings along the evening, to spot free gaps.
- **Waitlist**: walk-ins waiting for a table, with how long they were quoted.
- **Search** by name, phone or reservation ID.`,
          },
        },
        {
          node: "markdown103",
          element: MARKDOWN,
          data: {
            label: "Book",
            key: "md_book",
            id: "book",
            name: "md_book",
            value: `# Book

**+ Reservation** opens the booking form: date, party size, a time from the available slots, the guest (pick a customer or type the name and phone) and notes. The slots respect the reservation hours, table times and the pacing limit ([Reservations setup](/Docs/Reservations%20Setup)). Online bookings from \`/reserve\` appear here by themselves.`,
          },
        },
        {
          node: "markdown104",
          element: MARKDOWN,
          data: {
            label: "Seat",
            key: "md_seat",
            id: "seat",
            name: "md_seat",
            value: `# Seat

**Seat** on a reservation (or a waitlist party) asks for a free table and opens the table's order with the party size, so the server can start right away. A large party can take several tables.

From the table's reserved time minus *Hold Table Before*, its card on the floor plan shows **Reserved** with the guest's name.`,
          },
        },
        {
          node: "markdown105",
          element: MARKDOWN,
          data: {
            label: "Waitlist",
            key: "md_waitlist",
            id: "waitlist",
            name: "md_waitlist",
            value: `# Waitlist

**Add to Waitlist**: name, party size, phone and the **Quoted wait**. When a table frees up, **Text: table ready** sends the *Table Ready Message* by SMS (if SMS is set up), then **Seat**.`,
          },
        },
        {
          node: "markdown106",
          element: MARKDOWN,
          data: {
            label: "Other actions",
            key: "md_other_actions",
            id: "other-actions",
            name: "md_other_actions",
            value: `# Other actions

**Edit**, **Cancel reservation** (with a reason), **No Show**, **Reinstate** a cancelled one, and **Complete** when the party leaves. Reservations not seated in time become *No Show* by themselves if the settings say so.`,
          },
        },
      ],
    },
  ],
});
