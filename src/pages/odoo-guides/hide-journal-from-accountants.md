---
layout: "../../layouts/Guide.astro"
title: "How to hide a journal (payroll, owner draws) from most of your accountants in Odoo"
description: "Odoo gives every Accountant the same journals."
order: 3
tech: "mh_accounting_journal_control"
disclosure: "I build this app (Journal Control, $39, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The tutorial works with or without the app."
odooUrl: "https://www.odoo.com/r/BmXp"
odooLabel: "Odoo Accounting page"
---

Odoo gives every Accountant the same journals. If one journal should be seen by two people, say Payroll Bank, you have two options: trust everyone, or build record rules by hand.

## 1. List who may see the journal.
Write the names. Everyone else with the Accountant role should not see it.

## 2. Put the list on the journal.
I use a small app for this (details and disclosure at the end). The journal form gets an Access Restriction tab with a Restricted To field. Empty means no restriction. A listed user sees the journal; an unlisted Accountant does not. An Accounting Administrator who is not also an Accountant still sees every journal.

## 3. Test with a real unlisted user.
Log in as an Accountant who is not on the list and open the journal menu. Do not trust the setting screen alone.

## 4. Know the limits.
- By default the restriction is a visibility filter, not a lock. An unlisted accountant can still create entries in the journal through some routes. An optional posting lock was added in 1.1.0 and is off by default; read its behaviour in the listing before relying on it.
- A user with only the Billing group still sees the restricted journal.
- A user who holds both Accountant and Accounting Administrator is restricted too.
- Not tested: Odoo.sh, Enterprise. Third-party apps cannot be installed on Odoo Online.

The same app also adds a processing fee on payments (posted as its own entry) and an internal transfer wizard between bank journals. This post only covers the restriction.
