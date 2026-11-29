# Design exceptions

An exception is valid only when it is specific and reviewable. “It looks better” is not a reason.

| Page/route | Rule | Reason | Evidence | Reviewer | Scope | Expires |
|---|---|---|---|---|---|---|
| | | | | | | |

Rules:

- HARD rules (permissions, state semantics, accessibility, version integrity) cannot be exempted by design preference.
- An exception applies to one page/state, not the whole product.
- Re-review at expiry; an expired exception is a failure.
- If the same exception recurs across products, change the system rule instead of stacking exceptions.
