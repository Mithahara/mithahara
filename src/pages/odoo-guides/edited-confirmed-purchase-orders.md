---
layout: "../../layouts/Guide.astro"
title: "How to see which confirmed purchase orders were edited after confirmation in Odoo"
description: "A purchase order is confirmed and the vendor is told the price."
order: 6
tech: "mh_post_confirm_po_edits"
disclosure: "I build this app (Post-Confirm PO Edits, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/4XHq"
odooLabel: "Odoo Purchase page"
---

A purchase order is confirmed and the vendor is told the price. Later somebody opens it and changes a line. Odoo does note the change: the Untaxed Amount is a tracked field, so each change is a line in that order's chatter with the user and the time. What stock Odoo does not give you is one list across all orders.

## 1. Know what stock Odoo gives you.
Open any confirmed order and read its chatter. You will see "Untaxed Amount" before and after, who changed it and when. That is per order. A changed ordered quantity is also noted by product line.

## 2. Decide what you want to review.
Typically: which confirmed orders moved this month, which went up, and who changed them. Without an app you check order by order, or build a custom view on the messages (I did not test whether Settings > Technical > Discuss > Messages can filter amount changes).

## 3. Or log one line per edit and list them all.
I use a free app for this (details and disclosure at the end). It writes one row every time the untaxed amount of a confirmed order changes: the order, the vendor, the amount before, the amount after, the difference, who changed it and when. Purchase > Reporting > Post-Confirm PO Edits shows them as a list and a pivot, with filters (Amount Went Up, Amount Went Down, This Month) and grouping by order, vendor, user or month. Rows in different currencies are added up in company currency at the order rate. A row keeps the vendor and currency the order had when the edit was made, even if the order is cancelled, set back to draft and given another vendor later. Two saves are two rows; two lines changed in one save are one row.

## 4. Know the limits.
- It records only from the day you install it. Nothing from before is in the list; orders confirmed earlier are watched from install.
- It records the untaxed total only. It cannot tell which line changed, and a rise on one line offset by a fall on another in one save leaves the total unchanged and no row. Taxes alone are not listed (with a tax-included price, a tax change that moves the untaxed amount is).
- It does not block, approve or reverse an edit, and keeps no old versions of an order or its lines.
- Orders in draft, To Approve or cancelled are not tracked while they are not confirmed. Orders put in the Purchase Order state without an approval date are not tracked.
- The user shown is the user whose environment recomputes the amount, so a script that runs as the superuser shows OdooBot.
- A locked order saved through the web client's save route is logged, not refused.
- It makes no legal, tax or audit claim. The list is not verified as an audit trail for any regulation or standard.
- Not tested: Odoo Enterprise, Odoo.sh, large numbers of orders, purchase agreements and blanket orders, receipts and returns, other languages, browsers other than Chrome, uninstall.
- Third-party apps cannot be installed on Odoo Online.

## 5. Check before you trust.
Edit one test order, then compare the new row with that order's chatter line.
