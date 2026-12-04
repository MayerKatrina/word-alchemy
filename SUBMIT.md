# SUBMIT.md — submission checklist

Everything in this folder is ready to push. The steps below need the
user's own GitHub account and make.fun login — Muse cannot do them.

## 1. Create the repo (on GitHub, under the user's account)

- Create a **new public** repository (any name, e.g. `word-alchemy`).
- It must be created **after** the bounty opened (2026-12-02 19:40 UTC) —
  creating it now satisfies that.
- Push everything in this folder (`~/workspace/goals/make-fun/word-game/`)
  to the repo's default branch, as **one commit**.
- Add the OSI license: `LICENSE` (MIT) is already at the root.
- Repo settings (GitHub → About): add a short description and the topic
  if asked; the kit's README template in the bounty page lists the exact
  fields — check them against the repo before submitting.

## 2. Check the build locally first (optional but recommended)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# expect: "dossier.json written to out", exit code 0
# run it twice and diff the two outputs — they must be identical
node serve.ts   # open http://localhost:8080 and play a round
```

## 3. Submit on make.fun

- Log in to make.fun (GitHub login is the simplest — it also links the
  GitHub account that owns the repo).
- Open the bounty page:
  https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
- Submit the repo URL with the official kit/API/CLI flow.
- Upload the **AI session transcripts** for this build (proof the agent
  wrote the game). See `BUILDLOG.md` in this folder for the build notes;
  the full transcripts come from the Muse session that built it.
- Limits: max 10 submissions/day, 20 total per account; the **latest**
  entry before the deadline counts as final.

## 4. Dates (Beijing time)

- **Round 2 closes: Sat Dec 5, 19:53** — aim to submit well before this.
- **Deadline: Mon Dec 7, 04:00.**
- Winners claim USDC to the wallet linked to the make.fun account, after
  a 24-hour challenge window. A Solana wallet (e.g. Phantom on iPhone)
  is only needed at claim time — **never share its seed phrase with
  anyone, including Muse.**

## 5. After submitting

- Leaderboard for this bounty appears within 7 days after the Dec 7
  close — check **Wed Dec 9**, re-check if still pending.
- Top-10 games get hosted on makefun.gg.
