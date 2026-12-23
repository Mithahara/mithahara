---
layout: "../../layouts/Guide.astro"
title: "How to list who can post to each journal in Odoo Community"
description: "Odoo Community has no per-journal restriction."
order: 11
tech: "mh_journal_access_report"
disclosure: "I build this app (Journal Access Report, free, Odoo 19 and 20). The Odoo link in this post is an affiliate link: if you start an Odoo trial or subscription through it, I may earn a commission at no cost to you. The method works with or without the app."
odooUrl: "https://www.odoo.com/r/BmXp"
odooLabel: "Odoo Accounting page"
---

Odoo Community has no per-journal restriction. Anyone with accounting access reaches every journal of their companies, so most people have never actually looked at who that is. Odoo shows accounting access one user at a time, on each user's Access Rights tab; no screen lists the users behind a journal.

## 1. Decide which groups count.
In my tests, a user who holds Invoicing or Show Full Accounting Features could post a real entry in a bank journal. A group that implies one of them (Accounting: Administrator, Basic) counts too. A read-only accountant, a user with no accounting group, an archived user and a portal user were not counted.

## 2. Get the list in one screen.
I use a small free app for this (details and disclosure at the end). Invoicing > Accounting > Journal Access Report: New, press Run Report. Every journal of the company is listed with the active internal users who can post to it, with a headline figure for the widest access on any single journal. Users on a line opens the users behind that journal.

## 3. Test one name for real.
Log in as one of the listed users and try to post a test entry in a journal. In my test, the four accounts that were counted could post, and the accounts that were not counted could not.

## 4. Know the limits.
- It reports only. It does not restrict a journal, add an allow-list, change any group or rule, or block anyone.
- Every journal lists the same users, because Community lets no journal differ from another.
- It is a snapshot: a group given to a user afterwards shows up only after you press Run Report again.
- Archived journals and journals of other companies are not listed.
- Only administrators can open the report.
- It does not read other apps' journal restrictions or record rules.
- Not tested: Odoo.sh, Enterprise, parent and child companies, a company with thousands of users (304 users on 30 journals were read in 0.2 s), other languages.
- Third-party apps cannot be installed on Odoo Online.
