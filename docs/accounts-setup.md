# Turn on user accounts

This lets each person make an account (email and password) so their answers, Dashboard stats,
flashcards, notes and exam date are saved online and follow them between devices.
It uses the same free Supabase project as the shared answer statistics, so there's nothing new to sign up for.
Setup takes about 5 minutes. Until it's done, sign-in won't work, but the rest of the app (including the
Dashboard, which then uses this browser's history) works as before.

## 1. Create the account tables

1. Go to https://supabase.com/dashboard and open the **step1-study-app** project.
2. In the left sidebar, click **SQL Editor**.
3. Open [`supabase/accounts.sql`](../supabase/accounts.sql) from this repository, select all the text and copy it.
4. Paste it into the big editor box in Supabase (replace anything already there).
5. Click **Run** (bottom right). It should say **Success. No rows returned**.

## 2. Turn off "Confirm email"

Supabase's built-in email sender only delivers to members of your own Supabase team, so confirmation
emails would never reach classmates. Turning confirmation off lets people sign in right after making an account.

1. In the left sidebar, click **Authentication**.
2. Click **Sign In / Providers** (under *Configuration*).
3. Under **Email**, make sure **Enable Email provider** is on.
4. Turn **Confirm email** off.
5. Click **Save**.

While you're on that page, check that **Allow new users to sign up** (under *User Signups*) is on.

## 3. Try it

1. Open the app and click **Sign in** under the title.
2. Click **Create account**, type an email and a password (8+ characters) and click **Create account**.
3. Answer a few questions, then open the same app on your phone and sign in with the same email and password.
   Your answers and the **Dashboard** tab should match.

To see accounts, go to **Authentication > Users** in Supabase. To see saved answers, go to **Table Editor > user_attempts**.

## Good to know

- **Password reset:** "Forgot password" emails need an email sender, which isn't set up. To add one later,
  sign up for a free sender such as Brevo or Resend and enter its details under **Authentication > Emails > SMTP Settings**.
  Until then, you can delete a user who is locked out under **Authentication > Users** so they can sign up again
  (this deletes their saved stats).
- **Privacy:** each person can only read and change their own rows (row level security). The app's public key cannot
  read anyone's answers. People can delete their account and everything in it from the Account window.
- **Free plan pauses** after about a week with no use. Answers wait on each device and upload once it's restored.
- **Fake sign-ups:** anyone with the link can make accounts. If that becomes a problem, turn on CAPTCHA under
  **Authentication > Attack Protection**, or turn off **Allow new users to sign up**.
