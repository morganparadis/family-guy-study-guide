# Setting up the correction form

This small program lets the site's correction form create GitHub issues without visitors needing an account. Until it is set up, the form opens GitHub with the note filled in.

You, the site owner, must do the account and token steps yourself. Never put the token in a file, a commit, or a chat.

## 1. Make a GitHub token

1. On GitHub, open your profile picture, then **Settings**, **Developer settings**, **Personal access tokens**, **Fine-grained tokens**, and **Generate new token**.
2. Name it "Study guide corrections" and choose an expiration date. The form stops sending when the token expires, so set a reminder.
3. Under **Repository access**, choose **Only select repositories** and pick `family-guy-study-guide`.
4. Under **Permissions**, add the repository permission **Issues** and set it to **Read and write**. Add nothing else.
5. Generate the token and copy it. GitHub shows it only once.

## 2. Make a Cloudflare account

Sign up for a free account at https://dash.cloudflare.com/sign-up.

## 3. Put the program online

You need Node.js 22.19 or newer from https://nodejs.org (`node -v` shows yours). In a terminal, starting in the project folder:

```
cd worker
npx wrangler login
npx wrangler deploy
```

The first command that uses Wrangler may ask to install it. If asked, choose a workers.dev name. The deploy ends by showing an address like `https://family-guy-corrections.YOUR-NAME.workers.dev`. Copy it.

## 4. Add the token

```
npx wrangler secret put GITHUB_TOKEN
```

Paste the token when asked. Cloudflare stores it as a secret, and it takes effect right away.

## 5. Connect the form

In `corrections.js` in the main project folder (not the one in `worker`), paste the address between the quotes:

```
const CORRECTIONS_URL = 'https://family-guy-corrections.YOUR-NAME.workers.dev';
```

Run `node scripts/stamp.mjs`, publish the site, and send yourself a test note. It should appear under Issues with the label "correction".

## If it stops working

- The token may have expired. Make a new one and repeat step 4.
- In the `worker` folder, run `npx wrangler tail` and send a note to see the error. A 401 means a bad or expired token. A 403 or 404 usually means the token lacks access to this repo or to Issues.
- For spam, set `CORRECTIONS_URL` back to `''` and publish, then run `npx wrangler delete` to turn the program off.
