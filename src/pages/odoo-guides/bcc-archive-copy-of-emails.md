---
layout: "../../layouts/Guide.astro"
title: "How to keep an archive copy of every customer email in Odoo, without Bcc-ing it by hand"
description: "Many teams must keep a copy of what they send: an accounting mailbox, a compliance archive, a manager who wants a silent copy of quotes."
order: 2
tech: "mh_email_cc_bcc"
disclosure: "I build this app (Email Bcc Rules, $39, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/lkZR"
odooLabel: "Odoo Discuss page"
---

Many teams must keep a copy of what they send: an accounting mailbox, a compliance archive, a manager who wants a silent copy of quotes. In Odoo the usual answer is "remember to add the address", and that is the step people forget.

## 1. Decide which records need a copy.
Write down the document types (contacts, sales orders, invoices) and, for each, the condition. For example: contacts that are companies, not the people under them.

## 2. Make the copy a rule, not a habit.
Odoo's composer has no Bcc box. I use a small app for this (details and disclosure at the end). It adds a Bcc field to the composer and to email templates, and a list of standing rules: a model, an address and an optional filter. A rule adds its Bcc to the notification mail of any message posted on a matching record, including a chatter post that notifies a follower, not only messages sent from the composer.

## 3. Check what the recipient can see.
In my test the Bcc address went to the mail server in the SMTP envelope and was left out of every header Odoo sent. The Bcc goes out once, not once per recipient. A Bcc alone never sends a message. Followers and recipients are untouched.

## 4. Know the limits.
- By default a Bcc typed in the composer replaces the standing rules instead of adding to them. A setting (since 1.1.0) keeps the rules. If you need a guaranteed archive copy, switch it on and test it.
- Anyone who can open the composer can type a Bcc.
- The template Bcc field and the rules menu show in developer mode only.
- I tested delivery against a local SMTP server I wrote, not a real mail provider. How your provider treats Bcc is yours to confirm.
- Not tested: Odoo.sh, Enterprise, multi-company, automated actions that send a template.
- Third-party apps cannot be installed on Odoo Online.

## 5. Try it on one rule first.
Create one rule on one model, post a message, and read the delivered headers.
