---
layout: "../../layouts/Guide.astro"
title: "How to check what your Odoo purchase approval control really covers"
description: "Odoo Community has one purchase approval control: a single amount threshold."
order: 7
tech: "mh_purchase_approval_exposure"
disclosure: "I build this app (Approval Exposure, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/4XHq"
odooLabel: "Odoo Purchase page"
---

Odoo Community has one purchase approval control: a single amount threshold. A buyer who confirms an order below it sends it straight through. At or above it, the order waits in To Approve until a Purchase Administrator approves it. A Purchase Administrator who confirms an order is never asked at all. There is no second tier. It is worth knowing how that looks on your own data.

## 1. Read the setting.
In Purchase settings, see whether Purchase Order Approval is on and what the Minimum Amount is. If it is off, every confirmed order cleared a single check whatever its value.

## 2. Count who can approve.
Open the users and look at who holds Purchase Administrator, including users who hold it only through another group that includes it. Do not count archived users or buyers (Purchase User only). Stock Odoo has no screen that lists this count for you.

## 3. Count the orders that reached the threshold.
Filter confirmed orders at or above the threshold (an order exactly at it counts, as in Odoo's own check). For foreign-currency orders Odoo compares the threshold in the order's own currency, so a raw total can mislead. Add them up in company currency.

## 4. Or let a small free app do the three counts.
I use a free app for this (details and disclosure at the end). Create a report under Purchase > Configuration > Approval Exposure and press Run Report. It shows whether the second approval is on and the threshold, how many users can approve, how many confirmed orders reached the threshold and what they came to in company currency, and the largest order. View Orders and View Approvers open exactly what was counted so you can check the figures. If the second approval is off, it says so instead of reporting a misleading "0 orders above the threshold".

## 5. Know the limits.
- It reports only. It does not add approval tiers, block or delay anything, keep an approval log or change the threshold. No export, schedule or email.
- It cannot say who approved an order or whether a second person looked. Odoo keeps no approver field, so an order a Purchase Administrator confirmed in one click is counted with the ones a second person approved.
- Saved figures are fixed when you press Run Report. Change the dates afterwards and the old figures stay on screen. They can be edited or deleted through the API by any Purchase Administrator, so a saved report is not evidence against the people it covers.
- A date range uses the approval date, so a confirmed order with none (for example imported already confirmed) is left out by any date range.
- The built-in Administrator user counts among those who can approve.
- It shows a sticky review prompt to every backend user of the browser, 14 days after install, until answered.
- It makes no compliance, legal or security claim.
- Not tested: Odoo Enterprise, Odoo.sh, several companies in real use, time zones other than the server's, other languages, a company currency other than USD, uninstall, more than about 1,000 orders in one report.
- Third-party apps cannot be installed on Odoo Online.

## 6. Check before you trust.
Compare the order count with View Orders, and the approver count with View Approvers.
