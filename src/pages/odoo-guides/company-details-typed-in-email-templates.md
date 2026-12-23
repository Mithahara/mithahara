---
layout: "../../layouts/Guide.astro"
title: "How to find company names and phone numbers typed into Odoo email templates"
description: "You run two companies in one Odoo database, or you copied a template from one company to another."
order: 13
tech: "mh_template_text_check"
disclosure: "I build this app (Template Text Check, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/lkZR"
odooLabel: "Odoo Discuss page"
---

You run two companies in one Odoo database, or you copied a template from one company to another. Then a customer of company B gets an email that names company A and shows A's phone number. The text was typed into the template instead of a placeholder.

## 1. Know what to look for.
In the subject, the sender, To, Cc, Reply To and the body: the company name, email address, phone number or website, written out instead of coming from `{{ object.company_id.name }}` or a `t-out` placeholder.

## 2. Search by hand first.
Odoo's Email Templates screen (Settings, Technical, Email, Email Templates) searches by name, subject and To. It does not search the body and has no check for company details typed into a template. So for the body you open each template, or search the database.

## 3. Scan them all in one pass.
I use a small free app for this (details and disclosure at the end). Turn developer mode on and open Settings, Technical, Email, Template Text Check. It reads every active template in every active language and lists each hit: template, field, what was found (company name, email, website or phone), which company, and the text around it. Filter by kind, group by template or company, and open the template from the row. It matches the real details of the companies you can access, so a mention of a customer or another brand is not flagged. Anything Odoo fills in when the email is sent is left alone, including the sample text inside a `t-out`. In my test, Odoo's own active templates gave 0 hits.

## 4. Fix the hits yourself.
The app only lists. It edits nothing, makes no copy per company and does not choose a template when an email is sent. Replace the typed text with a placeholder, or give each company its own template, and scan again. Nothing is sent by the scan.

## 5. Know the limits.
- Exact spellings only: "Harbor & Pine Outfitters Inc." is found, "Harbour and Pine" is not.
- A company phone written with an extension never matches.
- A company named by a common word flags every use of that word.
- A name split by a tag, or in a data attribute, is not found. A name typed as a string inside `{{ ... }}` is not found.
- Not scanned: attachments, report PDFs, To (Partners), the mail layout, and a language that is switched off.
- It reads only active templates and the companies you are allowed in. Results are private to the user who scanned.
- The menu is under Settings, Technical, so a user with only the Email Template Editor right has no menu path (the link works).
- Tested on Odoo 19 Community. Not tested: Odoo.sh, Enterprise.
- Third-party apps cannot be installed on Odoo Online.

## 6. Try it once.
Scan a test database, open one hit and compare it with the template.
