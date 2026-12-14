# Turn on shared answer statistics

This lets answers from everyone who uses the app (you and your classmates) combine, so the app can show
"% of users got this right" after each question, rate questions easy, medium or hard from real results,
and flag questions that look wrong.

It uses [Supabase](https://supabase.com), which has a free plan. Setup takes about 10 minutes.
Until it's done, the app works exactly as before and uses estimated difficulty.

## 1. Make a free Supabase account and project

1. Go to https://supabase.com and click **Start your project**.
2. Click **Continue with GitHub** and sign in with the same GitHub account you use for this app.
3. Click **New project**.
4. Fill in the form:
   - **Name:** `step1-study-app`
   - **Database password:** click **Generate a password**, then save it somewhere safe (you won't need it for the app).
   - **Region:** pick the one closest to you (for example *East US*).
5. Click **Create new project** and wait a minute or two until it says the project is ready.

## 2. Create the answer table

1. In the left sidebar, click **SQL Editor**.
2. Open [`supabase/setup.sql`](../supabase/setup.sql) from this repository, select all the text and copy it.
3. Paste it into the big editor box in Supabase.
4. Click **Run** (bottom right). It should say **Success. No rows returned**.

## 3. Copy two values

1. Click the **Connect** button at the top of the page (or go to **Project Settings**, then **API Keys**).
2. Copy the **Project URL**. It looks like `https://abcdefghijkl.supabase.co`.
3. Copy the **Publishable key**. It starts with `sb_publishable_`.
   If you only see the older keys, copy the one labeled **anon public** instead.

**Never copy the secret key** (starts with `sb_secret_`, or labeled **service_role**). It must stay private.
The two values above are safe to share: the app's public code includes them, and the database only
lets them add answers and read totals.

Send those two values in the project chat, and they'll be added to `config.js`.

## Good to know

- **Free plan pauses:** Supabase pauses a free project after about a week with no use. The app keeps working
  while it's paused (answers wait on each device), and you can restore it from the Supabase dashboard.
- **What is stored:** a random ID made by each browser, the question ID, the choice picked, whether it was right,
  and the time. Only a person's first answer to each question counts. No names, emails or accounts.
- **Turning it off:** anyone can switch off sharing on the Progress tab. To turn it off for everyone, empty the
  two values in `config.js`.
- **Limits:** because the public key is public, someone determined could send fake answers. The database ignores
  repeat answers from the same browser ID, and difficulty needs 30 answers before it changes, but treat the
  numbers as a guide, not proof. If questions are rewritten so the right answer moves to a different choice,
  their old statistics should be cleared.
