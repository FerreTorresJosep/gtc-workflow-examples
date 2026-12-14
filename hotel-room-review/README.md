# When should reception review a room change twice?

[العربية](README.ar.md) · [View the JavaScript](room-review.mjs) · [All GTC examples](../README.md)

Reception has reviewed a proposal to move a booking from room 301 to 302. Final approval is still pending. If another booking takes 302, the old plan needs to change. What if someone simply assigns a cleaner to 303?

This standalone example compares two rules. **Whole record** compares everything in the sample. **Focused** compares the booking and destination room, and pauses if room status is unavailable.

## Run the five cases

Use Node.js 18 or later. Save [room-review.mjs](room-review.mjs) and run this command in the folder containing the file.

```sh
node room-review.mjs
```

Each case starts with the same fictional booking. The script checks the two results for each case and prints the comparison if all ten assertions pass.

| Change before approval | Whole record | Focused |
| --- | --- | --- |
| No change | retain | retain |
| Another booking takes 302 | review again | review again |
| A cleaner is assigned to 303 | review again | retain |
| The rate changes from AED 640 to AED 700 | review again | review again |
| Room 302 status is unavailable | review again | hold |

- **retain** keeps the proposal open for a human to approve or reject.
- **review again** asks reception to reconsider the proposal against the updated facts.
- **hold** pauses the decision until the missing status is available.

## What the comparison shows

The third row depends on an assumption. The cleaner assigned to 303 has no bearing on whether 302 is ready. If that person also has to prepare 302, include that dependency in the check. A useful pilot tests both a change that must stop the decision and a change that should leave it alone.

This is a teaching example. It makes no bookings, changes no live records and uses no AI model. A real reservation system must also check permissions and room availability when it records a move.

## Further reading

- [GTC’s interactive hotel simulation](https://garrichtorresconsultants.com/en/demos/company-ai-brain/#brain-workspace) demonstrates the wider workflow. The five cases here run independently.
- [GTC’s integration guide](https://garrichtorresconsultants.com/en/insights/crm-hrm-erp-ai-integration/#proposal) explains how to separate a proposed action, human approval and execution.
- [Google AX runner documentation](https://github.com/google/ax/blob/66849e5d2a5c250d1260f0d133e64d2684be3d3e/docs/runner.md#L38-L40) inspired the question about resuming work after a pause. This script uses only built-in Node.js modules.
