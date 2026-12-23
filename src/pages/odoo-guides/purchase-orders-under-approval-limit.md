---
layout: "../../layouts/Guide.astro"
title: "How to find vendors whose purchase orders each stay under the approval limit but add up to it"
description: "Odoo asks a manager to approve a purchase order only when that one order reaches the approval amount."
order: 5
tech: "mh_near_threshold_orders"
disclosure: "I build this app (Near-Threshold Orders, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/4XHq"
odooLabel: "Odoo Purchase page"
---

Odoo asks a manager to approve a purchase order only when that one order reaches the approval amount. It checks one order's total and nothing else. So five orders of 1,900 against a 5,000 threshold all go through without anyone looking, although together they are 9,500. Often that is innocent (weekly standing orders). Sometimes it is worth a second look.

## 1. Decide the window.
Pick how many days of orders from one vendor count as "together": 7 is a reasonable start. Write down your approval amount (Purchase settings, Purchase Order Approval, Minimum Amount).

## 2. Do it by hand with stock Odoo.
Open the confirmed purchase orders, filter the date range, group by vendor, and add up the totals of orders that are each under the threshold. It works, but it is a spreadsheet job, and it is easy to miss orders that sit close together across a month boundary.

## 3. Or let a small free app do the adding.
I use a free app for this (details and disclosure at the end). Open Purchase > Reporting > Near-Threshold Orders and press Find Orders. For each vendor it takes the confirmed orders that are each below the threshold, adds up those confirmed within the window (7 days by default, editable) and lists every vendor where the sum reaches the threshold. Each row shows the vendor, the number of orders, the added-up total and the first and last confirmation, with a View Orders button that opens exactly those orders. Totals include taxes, as Odoo's own check does, and are converted to the company currency at the order date. An order at or over the threshold is left out, because it already needed a manager.

## 4. Know the limits.
- It reports only. It does not block, delay or flag any order, add approval tiers or change Odoo's threshold. It does not say anyone split an order on purpose.
- Only confirmed orders count (not drafts, To Approve or cancelled). An order with no confirmation date, for example from an import, is left out.
- It does not look at who confirmed an order: Odoo waives its own check for Purchase Managers, and the report treats those orders like any other.
- Overlapping windows give overlapping rows: the same order can appear in two rows, and the footer total then counts it twice.
- A vendor is the partner on the order, so two contacts of one company are two vendors and are not added together.
- Confirmed From / To are cut at midnight UTC, not in your time zone.
- Typing a new threshold does not refresh the rows until you press Find Orders again.
- If two-step approval is off for the company, it asks you to type the amount.
- It checks one company at a time. It makes no legal, audit or compliance claim: whether adding up orders matches your own purchasing policy is your decision.
- Not tested: Odoo Enterprise, Odoo.sh, very large numbers of orders, several companies in real use, other languages, browsers other than Chrome, uninstall, purchase agreements and dropship flows.
- Third-party apps cannot be installed on Odoo Online.

## 5. Check before you trust.
Run it on a month you already know and compare a row with its View Orders list.
