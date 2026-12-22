# Native forms design system — review draft
22 December 2026 · ChatGPT

**Pending Levi's visual approval. No live site changes.**

- `css/native-forms.css`: shared tokens, layout, labels, fields and choice styles, scoped only to native forms explicitly registered by the script. Existing Friday candle art retained.
- `js/native-forms.js`: explicit form ID registry and safe row mappings; optional progressive native date select enhancement (not enabled on Friday in this draft). No submission handler, payment code, prices, personal data or third-party calls.
- `preview/friday-night-dinner.html`: non-submitting design example using the Friday visitor path observed live on 22 December. Dates are the native options seen at that moment; the actual native form remains the source of truth. No real registration or upload. Category controls are visual only and do not simulate production conditions.

## Production implementation (after approval)
1. Confirm production URLs, deploy approved version from main and verify both asset files are actually served by GitHub Pages; no changes to `css/site.css` or existing forms until verified.
2. Back up exact ChabadOne custom header and footer. Keep all existing settings and footer verbatim. Preview the following new snippet, then obtain explicit publication authorization:

```html
<link rel="stylesheet" type="text/css" href="https://levibraun770-coder.github.io/chabad/css/native-forms.css?v=1" />
<script type="text/javascript" src="https://levibraun770-coder.github.io/chabad/js/native-forms.js?v=1" defer="defer"></script>
```

3. Confirm the Friday form is the only one activated and preserve fields, dates, validation, conditions, guest counts and billing/payment settings. Inspect all category branches and guest counts, keyboard navigation and native date selection. Verify desktop and phone, without registration submission or charge.
4. If any verification fails, remove the new snippet (or revert the release) and restore the saved header. If GitHub assets fail, the native form must remain usable; don't hide any original input unless enhancement has completed.
5. For each additional form, first inspect native IDs and every visible conditional branch. Register that form and its safe rows in the shared script, then verify the exact live form; no blanket selectors on payment, address or card controls. Camp's existing footer rules must be reviewed and migrated only with approval; preserve its wording, children, dates, prices, and native logic. Keep new visual code in GitHub and not in per-form HTML.
6. Maintain a release history, version bump only for approved release, and a rollback reference. Check the header connection and actual asset loading after template or site-level updates.

The native form remains authoritative. Local design preview is not a ChabadOne live test.

## Gan Yisroel reference refinement (22 December 2026)
Levi confirmed Gan Yisroel as the visual master, particularly the country selector and date-of-birth picker. Exact live page `https://www.chabadbologna.com/7741737` inspected: `#input_24` native select lists the country/territory list observed live, default Italy +39; mobile is a separate native text field, date of birth is `#gy-camp-dob`, native `input[type=date]`. Computed common styles: #fffdf9 field fill, #dfd0c0 border, #173b45 text, 12px radius, 44px minimum height, 8px 11px padding, Arial 16px field text; Muli 16px labels. Use these shared visual tokens for nonpayment controls. On Friday the event date remains a native dropdown restricted to native offered dates, not a calendar allowing arbitrary days. Use native date controls for genuine dates/birthdays, matching the same field style; native calendar overlay varies by device. No birthday field is added to Friday.
The old Friday phone has three required native inputs (country code, area code and phone). The two-part phone in the standalone preview is an illustration, not a production mapping. Never hide, delete, fake or automatically split the original area code. Before deploying this feature, verify the supported builder configuration/native field representation, international numbering and actual submission mapping; obtain approval for any required structural changes. Preserve original registration data, security and payments. The country option labels in the preview are from verified live Gan Yisroel; no phone data is collected. 
