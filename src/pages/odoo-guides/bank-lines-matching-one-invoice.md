---
layout: "../../layouts/Guide.astro"
title: "How to spot the bank payments that obviously pay one invoice in Odoo"
description: "Some of the bank lines waiting to be reconciled are obvious: the reference names an invoice and the amount is exactly that invoice's balance."
order: 9
tech: "mh_cash_exact_match"
disclosure: "I build this app (Exact Payment Matches, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/BmXp"
odooLabel: "Odoo Accounting page"
---

Some of the bank lines waiting to be reconciled are obvious: the reference names an invoice and the amount is exactly that invoice's balance. Nobody should spend time hunting for those.

## 1. Set a strict rule before you search.
Count a payment as obvious only if all four hold: the whole invoice number is in the payment text, the open amount equals the payment to the cent, the money moves the right way (in for a customer invoice, out for a vendor bill), and exactly one open invoice fits. Two candidates means a person looks.

## 2. Run the rule over the unreconciled lines.
I use a small free app for this (details and disclosure at the end). Accounting > Customers > Exact Payment Matches: New, optionally pick a bank or cash journal, press Find Matches. Each payment that fits is listed with the label, amount, invoice number and partner, plus a Payment button and an Invoice button that open both sides. The scan also reports how many payments it could not match. On made-up data, 12 payments in two journals gave 7 reported and 5 left out (two invoices of the same amount named in one payment, an amount that did not match, a payment with no invoice number, and so on).

## 3. Check the list before anyone reconciles.
Open both sides of each row. The app writes nothing to accounting, so the reconciling itself is still done in Odoo.

## 4. Know the limits.
- It reports only; it never reconciles, posts or writes to a payment or an invoice. It does not handle short payments, deductions, several invoices in one payment, or matches across customers.
- It reads the label and the Reference field only, not the customer name or bank account.
- The customer on the payment is not compared with the invoice's customer.
- Two payments naming the same invoice for the same amount are both reported.
- A bank that writes a dash for a slash, or adds digits to the invoice number, gives no match.
- Foreign-currency journals and invoices were not tested.
- Not tested: Odoo.sh, Enterprise, a real bank feed, a lock date, very large books. A scan of 132 payment lines against 271 open invoice lines took 0.4 s on a test database; time grows with payments times open lines.
- Third-party apps cannot be installed on Odoo Online.
