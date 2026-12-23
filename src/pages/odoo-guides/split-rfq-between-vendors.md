---
layout: "../../layouts/Guide.astro"
title: "How to split one RFQ between two vendors in Odoo"
description: "You raise one RFQ with ten lines, then the vendor can only supply six."
order: 4
tech: "mh_purchase_split"
disclosure: "I build this app (Split Purchase Orders, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you."
odooUrl: "https://www.odoo.com/r/4XHq"
odooLabel: "Odoo Purchase page"
---

You raise one RFQ with ten lines, then the vendor can only supply six. Odoo has no clean way to move lines to another RFQ, so people retype them.

## 1. Decide what moves.
Mark the lines the first vendor cannot supply.

## 2. Move the lines, not copies.
I use a small free app for this (details and disclosure at the end). On the RFQ form, a Split Lines button opens a wizard with three modes: Split moves the ticked lines to a new RFQ, Extract copies them to a new RFQ, Move sends them to an existing RFQ. Nothing is ticked when it opens. Quantity, unit, price, discount, taxes, analytic distribution, expected date and description stay unchanged on a split to the same vendor. The button also works from the RFQ list on several selected RFQs.

## 3. Know what it refuses.
It refuses RFQs that are not in Draft or RFQ Sent, lines already received or billed, lines on a stock move, a split that would leave the source empty, and a destination that is also a source. Nothing is created or changed when it refuses.

## 4. Know the limits.
- Not tested: Odoo.sh, Enterprise, purchase agreements and blanket orders, dropship RFQs, very large RFQs, other languages and browsers other than Chrome.
- Third-party apps cannot be installed on Odoo Online.
