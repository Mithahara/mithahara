---
layout: "../../layouts/Guide.astro"
title: "How to find the incoming emails Odoo silently lost"
description: "A customer says \"I emailed you last week\", and nothing is in Odoo."
order: 12
tech: "mh_lost_messages_routing"
disclosure: "I build this app (Lost Messages Routing, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/lkZR"
odooLabel: "Odoo Discuss page"
---

A customer says "I emailed you last week", and nothing is in Odoo. No record, no chatter message, no bounce. Where did it go?

## 1. Know what stock Odoo does with a mail it cannot process.
When Odoo fails to route or process an incoming email, the fetch job writes the error to the server log and marks the mail as read on the mail server. The mail is not stored in the database and there is no screen to review it. Some mail is also dropped with no error at all: treated as a bounce, rejected by the alias contact settings, sent straight to the catchall address, over the loop limit, a reply to a loop-detection bounce, a duplicate Message-Id, or a reply to a deleted record.

## 2. Check the server log for the time window.
Search the log for the failed processing around the date the customer gives you. This only helps for errors, not for the silent drops in step 1, and only while the log is kept.

## 3. Keep a record from now on.
I use a small free app for this (details and disclosure at the end). It keeps one row per mail Odoo could not route or dropped: date, reason, From, To, Subject, the error text and the full raw source. A mail that fails keeps its row and the original error still propagates. Odoo's own handling is not changed. The list can be filtered or grouped by reason (a failed mail with its error, plus the seven silent ones above). A delivered mail leaves no row.
Menu: Settings, Technical, Discuss, Lost Messages.

## 4. Mind the personal data.
The stored raw source holds the sender, recipients, body and attachments. By default a daily job blanks it after 30 days (a setting changes the number of days; 0 keeps it). Date, reason, From, To, Subject and the error text stay after that, and the only way to remove them is to delete the row by hand. Whether that suits your own data rules is for you to decide; I make no legal claim.

## 5. Know the limits.
- It records only. It does not route a stored mail, retry it or create a record from it.
- Only administrators can read or delete the rows.
- A mail with no Message-Id header is never seen as a duplicate (Odoo does not catch those either).
- The raw source is stored as UTF-8 with replacement characters, so a mail in another encoding, or with NUL bytes, is not byte-exact.
- A large mail is stored whole until the purge (a 14.2 MB test mail gave a 14 MB row).
- Tested on Odoo 19 Community, with test mails sent through Odoo's mail processing call (the one the fetch job uses). Not tested: a real IMAP or POP fetch, Odoo.sh, Enterprise, several companies, migrated databases.
- Third-party apps cannot be installed on Odoo Online.

## 6. Try it on one mail.
Install it on a test database, send an email to an address Odoo cannot route, and open the Lost Messages list.
