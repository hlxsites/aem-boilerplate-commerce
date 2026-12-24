# Targeted Block

## Overview

The Targeted Block conditionally displays fragment or inline content using the storefront personalization drop-in. Content can be targeted by customer segments, customer groups, and cart rules.

## Integration

### Block Configuration

| Configuration Key | Description |
|-------------------|-------------|
| `fragment` | Optional fragment URL or path to load with `loadFragment()`. When omitted, the block's last row is used as inline content. |
| `type` | Optional value passed unchanged to the personalization drop-in for its additional type-based eligibility check. |
| `customer-segments` | Optional comma-separated list of customer segment IDs. |
| `customer-groups` | Optional comma-separated list of customer group IDs. |
| `cart-rules` | Optional comma-separated list of cart rule IDs. |

Provide raw IDs, not Base64-encoded values. The block trims each ID and Base64-encodes it before passing it to the drop-in. Omitted targeting lists become empty arrays.

### Authoring Example

| Targeted Block | |
|----------------|---|
| fragment | /fragments/member-offer |
| customer-groups | 1, 2 |
| cart-rules | 10 |

This example displays the fragment when the customer's group matches either `1` or `2` and cart rule `10` matches, subject to the drop-in's type-based eligibility check.

For inline content, omit `fragment` and place the content in the final row, after all configuration rows.

### Events

The personalization drop-in listens for `personalization/updated` and re-evaluates whether to display the content. The block itself does not emit events.

## Behavior Patterns

### Targeting

- At least one ID must match within each configured segment or cart rule list.
- Customer group targeting compares the customer's first group against the configured group list.
- All configured targeting categories must match; omitted categories impose no restriction.
- The drop-in also applies its type-based eligibility check.

### Content Loading

1. The block reads its configuration and loads the fragment, or selects its last row as inline content.
2. It converts the configured targeting IDs and renders the drop-in's `TargetedBlock` container.
3. When eligible, the drop-in invokes the `Content` slot, which places the selected content inside a new `div`.

Fragment content is loaded before eligibility is evaluated, not only when the visitor matches.

### Error Handling

The block does not implement its own error handling or fallback content. Avoid empty targeting values or trailing commas: these produce empty IDs rather than omitting the targeting category.
