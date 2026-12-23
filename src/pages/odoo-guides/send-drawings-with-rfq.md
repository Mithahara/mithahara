---
layout: "../../layouts/Guide.astro"
title: "How to make Odoo send the right drawing with every RFQ"
description: "If you buy made-to-drawing parts, you know the failure: the RFQ goes out, the vendor quotes from last year's drawing, or asks for the datasheet you forgot to attach."
order: 1
tech: "mh_purchase_product_docs"
disclosure: "I build this app (Purchase Product Docs, $29, Odoo 19 and 20; it needs only the Purchase app). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The tutorial works with or without the app."
odooUrl: "https://www.odoo.com/r/4XHq"
odooLabel: "Odoo Purchase page"
---

If you buy made-to-drawing parts, you know the failure: the RFQ goes out, the vendor quotes from last year's drawing, or asks for the datasheet you forgot to attach. Nobody forgets on purpose. In Odoo the attachment step is manual, so it is the step that gets skipped.

Here is how to stop relying on memory.

## 1. Decide which documents travel with a part.
Open the product and go to its Documents. Pick the drawing, the datasheet, the terms. Those are the files that should reach the vendor every time this part is ordered.

## 2. Make "send it" a property of the document, not a habit of the buyer.
Odoo's Send by Email dialog attaches the order PDF; anything else is added by hand. The fix is to flag the document once, on the product, and let every RFQ for that part pick it up. I use a small app for this (details and disclosure at the end). With it, each product document gets a Purchase setting: Hidden, On RFQ and PO, or On confirmed PO only. Open Send by Email on an RFQ and the flagged files of the ordered products are already in the dialog.

## 3. Put critical pages inside the PDF itself.
A vendor can ignore a separate attachment. Pages inside the order PDF are harder to miss. A flagged PDF can be appended to the order PDF, both when you print and in the email attachment. Scanned drawings that arrive as PNG or JPEG go as separate attachments unless you switch on the optional setting that appends images too.

## 4. Know the limits before you rely on it.
- A web link has no file, so it is skipped. An archived document is not sent.
- A message typed in the chatter, a mass send of several orders and the automatic receipt reminder do not bring the files. Send by Email and the Receipt reminder dialog do.
- Word and Excel files go as separate attachments, not appended.
- It attaches files; it does not check that a file is the current revision.
- Third-party apps need Odoo.sh or on-premise. They cannot be installed on Odoo Online.

## 5. Check before you trust.
Run a few real orders. I checked this one against the raw database tables on 40 made-up orders and the files and page counts matched on every one, which is a check you can repeat on your own data.
