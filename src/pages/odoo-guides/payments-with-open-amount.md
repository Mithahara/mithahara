---
layout: "../../layouts/Guide.astro"
title: "How to find customer payments that were never fully applied in Odoo"
description: "A customer pays 1,500 against a 1,000 invoice, or pays before there is an invoice at all."
order: 8
tech: "mh_unapplied_payments"
disclosure: "I build this app (Unapplied Payments, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/BmXp"
odooLabel: "Odoo Accounting page"
---

A customer pays 1,500 against a 1,000 invoice, or pays before there is an invoice at all. The extra sits on the receivable account as a payment that was never fully applied. Odoo's Payments list has no column for how much of a payment is still open.

## 1. Decide what "still open" means.
For each posted payment it is the open balance of the payment's own journal item on the receivable (customer) or payable (vendor) account. That is the number Odoo reconciles with.

## 2. Get a list of only those payments.
I use a small free app for this (details and disclosure at the end). It adds Reporting > Management > Unapplied Payments in the Invoicing app. One row per posted customer or vendor payment with an amount left, showing partner, payment date, payment amount, unapplied amount and days open. The list opens grouped by Type and then Partner. Filters: Customer Payments, Vendor Payments, Older than 30 days, Older than 90 days. A row opens the payment itself. For a foreign-currency payment it shows the amount in the payment currency and in the company currency.

## 3. Cross-check one row by hand.
Open a listed payment and look at its receivable line. The open balance should match the Unapplied column. In my test database the listed payments were exactly the ones Odoo itself calls not reconciled (20 of 20 on made-up data).

## 4. Know the limits.
- It only lists. It does not apply, allocate or reconcile anything and changes no amount.
- It does not look at bank statement matching: a payment can be applied to an invoice and still be waiting for the bank line, or the reverse.
- It does not tell an invoice from a credit note or a manual entry; a payment matched to any of them counts as applied for the part matched.
- The direction is not shown: a refund paid to a customer reads "Customer".
- A payment applied to an invoice that is later set back to draft stays applied.
- With several companies that use different currencies, a group total adds their company currencies as one number. Group by Company.
- Days open are counted to the server date.
- Not tested: Odoo.sh, Enterprise (and its Accounting app), a migrated database, batch payments, bank statement matching, languages other than English.
- Third-party apps cannot be installed on Odoo Online.
