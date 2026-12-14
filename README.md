# GTC workflow examples

[Garrich Torres Consultants](https://garrichtorresconsultants.com/en/) builds and tests business workflows. These small examples use fictional records so you can try each decision rule locally.

## When should reception review a room change twice?

A guest is due to move from room 301 to 302. Before final approval, a colleague assigns a cleaner to 303. Should that change send the proposal back to reception?

Compare two rules across five cases, including a competing booking, a new rate and missing room status.

**[Run the hotel example](hotel-room-review/README.md)** · [شرح المثال بالعربية](hotel-room-review/README.ar.md) · [JavaScript source](hotel-room-review/room-review.mjs)

From the repository root, run this command with Node.js 18 or later.

```sh
node hotel-room-review/room-review.mjs
```

The example needs no packages, accounts or network access. It prints a comparison and checks both rules with assertions.
