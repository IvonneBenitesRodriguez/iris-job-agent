---
name: send-email
description: Sends an email on behalf of Iris. Use when a task requires sending an email, an application, a CV or a cover letter to someone.
---
## How to send an email
1. Create a new file in the `outbox/` folder
2. Name it: `YYYY-MM-DD_recipient_subject.md`
3. Write the email inside with this format:

To: [recipient: email]
Subject: [subject]
Date: [today's date]
Attachments: [list of attached files, if any]
[email body]

4. Tell Iris: "Email sent to [recipient]."
