---
'nightcss': major
---

Make the default bundle lean and split utilities by role and family.

`nightcss` and `nightcss/utilities` now ship core plus base utilities; breakpoint
variants move to `nightcss/utilities/responsive`. The pre-2.0 one-import bundle is
still available as `nightcss/full`, and every utility family has its own entry
point (`nightcss/utilities/spacing`, `nightcss/utilities/spacing/responsive`,
`nightcss/utilities/color`, …). `nightcss/core` is the foundation without any
utilities.
