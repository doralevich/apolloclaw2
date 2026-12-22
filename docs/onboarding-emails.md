# Onboarding emails

Everything except the password receipt is now sent by hand from Sendy. This app sends no
onboarding sequence, runs no cron for it, applies no tags and triggers no journeys. The three
onboarding emails live as Sendy templates (ids 8, 9, 10) that David sends manually when it makes
sense. This document keeps the copy.

Every contact the site collects (newsletter signup, booking, intake, setup, checkout, seat
acceptance) is added to the Sendy list "Apollo Claw: The AI Edge" by `lib/sendy.ts`. That is the
only marketing-side sync.

## What this app still sends

One email, from the Stripe webhook, over SMTP (lib/email.ts), at the moment somebody pays:

> **Your ApolloClaw account is ready** — carries a set-your-password link.

That is the entire list.

### Why this one did not move

It is not a marketing email, it is the key to the account. The link is the only way into
something the customer has just paid for.

As a marketing email it would inherit marketing behaviour, and one part of that is fatal:
a marketing platform will not deliver to a contact who has ever unsubscribed. Somebody who opted
out of a newsletter last year would pay and then never receive their way in, with no error
anywhere. Moving it is a customer-lockout bug, not a preference. Leave it where it is.

## Sending the rest from Sendy

Manual, by design. Use the three Sendy templates (ids 8, 9, 10) against the AI Edge list, or a
segment of it, when you want to nudge people. Nothing in this codebase sends them automatically.

Because nothing knows whether a customer signed in or finished the questionnaire, check who still
needs a nudge before sending, so email 2 does not go to people who already finished it.

## The copy

Send times are from purchase.

---

### 1. After 1 hour — "Here is what happens next"

Deliberately an hour behind the receipt rather than alongside it. Two emails landing together
get read as one, and the one that survives is the receipt.

> **Welcome, \*|FNAME|\*.**
>
> Your agent is being set up. There are three things between here and it being useful, and only
> the first one needs you today.
>
> **1. Tell it about your business.**
> This is the questionnaire. It is the longest part and it is the part everything else is built
> from, so it is worth doing properly rather than quickly. Twenty minutes, and you can leave and
> come back.
>
> **2. Connect the apps it works in.**
> Gmail, Calendar, Drive, whatever you live in. An agent with no connections can talk about your
> work. One with connections can do it.
>
> **3. Ask it something real.**
> Not a test question. Something you were going to have to do anyway. That is the fastest way to
> find out where it helps.
>
> [Start the questionnaire] → `https://apolloclaw.ai/onboard`
>
> Stuck at any point, reply to this email.

---

### 2. After 2 days — "Your agent is waiting on one thing"

> **One thing left, \*|FNAME|\*.**
>
> Your agent is provisioned and running, but it has not been told anything about your business
> yet, so it is a general assistant rather than yours.
>
> The questionnaire is what changes that. It asks how you work, who you serve, how you sound in
> writing, and what you want taken off your plate. Everything the agent does afterwards is built
> from those answers.
>
> [Pick up where you left off] → `https://apolloclaw.ai/onboard`
>
> If something in it did not make sense, tell me which question and I will answer it directly.
> That is usually faster than guessing.

---

### 3. After 3 days — "You have not been able to get in yet"

Written for someone whose receipt link expired. Since nothing tells the list who has signed in,
it can reach everyone — so it is worded as an offer rather than an accusation. Keep it that
way.

> **Let us get you into your dashboard.**
>
> Your account is paid for and ready. If you have not signed in yet, that usually means the
> password link in your receipt expired before you got to it — it is short-lived on purpose.
>
> Getting a fresh one takes a moment: go to the login page and choose **Forgot password?**. It
> will email you a new link straight away.
>
> [Go to the login page] → `https://apolloclaw.ai/login`
>
> If that does not work, reply to this email and I will sort it out manually. You should not
> have to fight for something you have paid for.

---

### 4. After 7 days — "Three things people forget their agent can do"

> **You are set up. Now the useful part.**
>
> Most people use an agent for about a third of what it can do, because the other two thirds are
> not obvious. These are the three that surprise people most.
>
> **It can message you first.**
> Scheduled skills mean it can open the conversation, not just answer. A morning brief, an
> end-of-day summary, a weekly plan.
>
> **It can work where you already are.**
> It does not have to live in the dashboard. Connect a chat channel and it answers where you
> already spend your day.
>
> **It reads your actual files and mail.**
> Once Drive and Gmail are connected, "what did we agree with them in March" stops being a search
> and starts being a question.
>
> [Open the guide] → `https://apolloclaw.ai/dashboard/guide`
>
> If it is not earning its keep yet, reply and tell me what you were hoping it would take off
> you. That is useful to me either way.

---
