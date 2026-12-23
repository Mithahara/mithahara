---
layout: "../../layouts/Guide.astro"
title: "How to see how much cash each salesperson collected last month in Odoo"
description: "Odoo's invoice analysis shows what each salesperson invoiced."
order: 10
tech: "mh_collections_by_salesperson"
disclosure: "I build this app (Collected by Salesperson, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/BmXp"
odooLabel: "Odoo Accounting page"
---

Odoo's invoice analysis shows what each salesperson invoiced. It has no payment date and no column for what customers actually paid, so "cash collected per salesperson last month" has no screen.

## 1. Decide the rules first.
Date = the payment's date (not the invoice date). Salesperson = the one on the invoice. A partly paid invoice counts only the part each payment cleared, on each payment's date. A credit note set against an invoice is not cash. Money paid back against a credit note is negative.

## 2. Read the matches Odoo already keeps.
I use a small free app for this (details and disclosure at the end). It adds Invoicing > Reporting > Management > Collections by Salesperson: one row per match between a customer payment (or bank statement line) and a customer invoice, with salesperson, customer, invoice, payment, payment date, journal and amount in company currency. Pivot by salesperson and month, list, or graph. Filters include Cash received and Paid back on credit notes. It stores nothing of its own.

## 3. Check one salesperson by hand.
Pick one salesperson and one month, add up their customers' payments, and compare with the pivot. On my made-up data, adding 40 customer payments outside the app gave 231,478.00, equal to the app's total.

## 4. Know the limits.
- It reports only. No commission, no rates, no PDF, no split by product or sales team.
- Any Billing or Read-only user sees every salesperson; there is no rule by salesperson.
- Early-payment discounts and written-off balances are not counted as cash; tax is part of the amount; an instalment term gives one row per instalment.
- A payment dated in the future counts on its date, and a reversed payment entry stays counted, as the invoice stays Paid in Odoo.
- An overpayment counts only the part matched to the invoice.
- The salesperson is the one on the invoice now: change it and the history follows.
- With several companies in different currencies, totals are converted by Odoo's pivot to the current company's currency.
- Not tested: Odoo.sh, Enterprise, more than two companies, point-of-sale payments, cash-basis taxes, write-offs made in the bank reconciliation screen, payments in a third currency, other languages.
- Third-party apps cannot be installed on Odoo Online.
