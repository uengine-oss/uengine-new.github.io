# Skills — save what worked and share it

> To have a conversation that went well happen the same way next time, save it as a skill. You'll run a pre-send quote check once by chatting, turn that method into the `quote-check` skill and use it again, share it with the whole team, and then compare, test and merge an improvement Seoyeon Park proposes.

## What a skill is

In [Chapter 9](email-to-quote.html), right before replying, the assistant told you to double-check the quote's validity period. You need to do this check every time you send a quote. But if you explain "whether the amounts are formulas, whether VAT is 10%, whether there's a validity period…" from scratch every time, items get missed, and each person checks against different standards.

A **skill** is a folder that bundles a document describing how to do one job (`SKILL.md`) with the scripts and examples used for that job. When a request matches a skill's description, the assistant follows its procedure. Lite uses Process GPT agent skills as they are, so skills you make in Lite can also be used in the steps of Process GPT processes.

| Plain conversation | Skill |
|---|---|
| You have to explain every time | One line, `/quote-check`, or picked automatically from "Check this quote" |
| Results differ by person and by day | The same procedure, the same check items |
| Only you know it | Shared with the team, refined together through proposed improvements |
| Can't run at a set time | Runs on a schedule (mission) ([Chapter 11](missions.html)) |

## Try it 1 — first, once by chatting

It's best to start a skill from a conversation that went well. Attach `Moonlight Coffee quote.xlsx` from Chapter 9 (the saved copy with the hall price changed) with the paper clip button in the input box, and type:

```text
Before I send it, check this quote. See whether the amounts, subtotal, VAT and total are formulas, whether VAT is 10% of the supply amount, whether there's a quote date and a validity period, and whether the unit price assumptions are written in the notes. Make a table marking each item as Pass or Needs check.
```

In our run (about 3 and a half minutes), the assistant read the file both as formulas and as stored values and came back with **7 Pass / 1 Needs check**, beginning with "don't send it yet". It found the very slip the reply draft in Chapter 9 had made.

| # | Check item | Result | Details (summary of our run's original) |
|---|---|---|---|
| 1–4 | Whether the line amounts, subtotal, VAT and total are formulas | Pass | `=C×E` on all 10 lines, `SUM(F8:F17)`, `F18*0.1`, `F18+F19` |
| 5 | Whether the displayed values agree with the formulas | **Needs check** | The stored values are stale: displayed total ₩149,600,000, but the formulas compute ₩157,520,000 (understated by ₩7,920,000) |
| 6, 7 | Quote date and validity period | Pass | 29 October 2026, 28 November 2026 (30 days) |
| 8 | Unit price assumptions in the notes | Pass | Notes A24:A29 (draft figures, per-room m² pricing, hall on solid-wood finish …) |

Besides the table, the assistant made a check report (Word) and a recalculated copy of the quote (Excel) as separate files. It didn't edit the original.

![The attached quote (card at the top right), the check result, and the check report and recalculated copy cards](img/skills-ask.webp)

## Try it 2 — make it a skill

Keep going in the same conversation:

```text
Turn the quote check you just did into a skill. Call it quote-check. Given a quote Excel file, it checks the amount, subtotal, VAT and total formulas, VAT at 10%, the quote date and validity period, unit price assumptions in the notes, and whether stored values match the formula results, and reports each item as Pass or Needs check in a table.
```

"Make a skill" is handled by Process GPT's **skill-creator** (a skill that makes skills). skill-creator writes SKILL.md, makes test quotes to actually run the skill (evaluation), fixes it, and runs it again, over and over. That's why it takes a long time. In our run, it took about 33 minutes: it wrote SKILL.md and a check script, built three test quotes (clean, stale stored values, several defects), found and fixed bugs in its own script along the way, and ran the evaluations. Meanwhile, the answer shows short progress lines and a status pill under it (**Writing files**, **Looking through files** …).

!!! note "When making a skill is cut off partway"
    In the current version, a long job like this can be cut off partway by a server error. The SKILL.md, scripts and evaluations it was making stay in the work folder, so ask again with `Finish the quote-check skill you were making earlier`, and it completes only the remaining steps and gives you the draft card.

![The skill draft card — name, description, "5 steps", "View full SKILL.md", the schedule choice (Save only, Every morning at 8…) and "Save as skill"](img/skills-draft.webp)

Click the card's expand button or **View full SKILL.md** to see the whole skill along with the files included in it. The `quote-check` from our run works in two stages. First, a script (`scripts/quote_check.py`) reads the quote's formulas and stored values and pre-judges an 8-item checklist mechanically. Then the assistant spot-checks the script (recomputing one line and the subtotal by hand), resolves what the script couldn't judge, and writes the 8-row table with a **Before sending** list. It also includes an evaluation record (`evals/evals.json`) and the three test quotes it was tested with (`evals/fixtures/quote_A_clean.xlsx`, `quote_B_stale_cache.xlsx`, `quote_C_defective.xlsx`).

![View full SKILL.md — the description, "Quote Check", "Why each check exists", and the files included](img/skills-sheet.webp)

**Check**: The card's name is `quote-check`, and the included files have `SKILL.md` plus the check script and evaluation record (in our run, `scripts/quote_check.py` and `evals/evals.json`).

With **Save only** selected, click **Save as skill**. The card changes.

![The saved skill card — "Saved as your skill. In chat, you can use /quote-check right away." with "Share this skill company-wide?" below (Share company-wide · Only me · Open skill) (earlier screen — the last button read “Open skills folder”; it is now “Open skill”)](img/skills-saved.webp)

A new skill starts as **your skill**. Only its author and the author's assistant use it, and it doesn't appear in anyone else's list. You can also see the same skill and set a schedule for it in **Settings › Skills** ([Chapter 11](missions.html)).

!!! warning "When you edit the top of SKILL.md by hand"
    If you put a colon (:) in the description line, it breaks the header format, and the assistant treats it as a skill with no description and can't pick it. If you use a colon, wrap the whole description in double quotes. In our run, skill-creator itself wrote a description with colons in it (`… Produces a table marking each of 8 check items as Pass or Needs check: (1) …`), so the skill list showed `quote-check` with an empty description. Seoyeon Park fixes it in Try it 4.

## Try it 3 — use it again as a skill

There are two ways to call a saved skill.

| How to call it | Example | When |
|---|---|---|
| Slash | `/quote-check Can I send this quote?` | When you want to make sure this skill is used |
| Just say it | `Check this quote` (with the file attached) | When the description matches the request, the assistant picks the skill |

Even your own skill that you haven't shared yet can be used with an attached file when you call it with a slash. The assistant finds SKILL.md in your skill and checks the attached file by its procedure.

After the skill has done its job well, "'quote-check' worked well. Share this skill company-wide?" appears below the card once more.

## Try it 4 — share with the team and get improvement proposals

### Share it

Click **Share company-wide** on the skill card, and it changes to "Shared company-wide — Now anyone can use 'quote-check' and suggest fixes as variations. Only the author and the owner of the agent that uses this skill can merge them." At this point, the skill is installed as a team skill, so Minji Kim's and Seoyeon Park's assistants can use it too.

| | Your skill | Shared skill |
|---|---|---|
| Who uses it | You and your assistant | The whole team, and agent steps in processes |
| Who changes it | You | Anyone can propose a change as a **variation**; the author and the agent owner merge |
| Where it lives | The skill itself (a kind of knowledge item; formerly a “skill folder” — [Chapter 13](folders.html)) | The same skill + installed as a team skill |

### Seoyeon Park's improvement proposal

While writing a quote, Seoyeon Park nearly sent one that had expired without noticing. She opened the shared skill (`quote-check`), made a **variation**, and edited SKILL.md in the Workroom ([Chapter 23](workroom.html)).

- Added one line to the rules for the table: "Before the table: check whether the validity date (item 7) is earlier than today. If it has passed, write a '⚠ Validity period expired' warning line first, at the top of the checklist."
- Wrapped the broken description line in double quotes

Then she sent **Request merge**. A notification arrives on the Home of team lead Jinyoung Jang, the author.

```text
[Skill] Merge request — quote-check
Seoyeon Park asked you to merge their changes to the 'quote-check' skill: Warning for expired quotes + fixed description line
```

### Compare, test and merge

Click **Review** on the notification, and the variation screen opens. On the left are the changed files (`SKILL.md +2 −1`), and on the right are the lines compared with main (**View main side** · **View variation side**).

![Seoyeon Park's variation. It shows "Waiting to merge" and "Merge requested", the difference where the description line is wrapped in quotes, and "Merge this variation" at the top right](img/skills-variation.webp)

**Run check** runs the same test requests **with main's skill and with the variation's skill** before merging, has a fast AI model score them, and shows the two results side by side. For test requests, it uses the evaluations saved in the skill if there are any (our `quote-check` had `evals/evals.json` with three test quotes). If not, it reads SKILL.md and makes two (one for an existing core behavior and one for a behavior related to this change).

!!! note "The check can take up to 20 minutes"
    The check actually runs the test requests once each with the skill before and after the change, so it takes a few minutes, and up to 20 minutes at most. While it runs, you see the elapsed time, like "Running before and after the change… 5 min so far (up to 20)". If it doesn't finish within 20 minutes, it stops as "Timed out" and you can run the check again. How long it takes depends on the AI model you use. The check is reference material, not a condition for merging, so if you can't wait, read the differences yourself and merge. In our run, it stopped after 20 minutes with "Check failed: Timed out — stopped after 20 min. The scenario was too big or the agent did not answer.", and we merged after reading the differences.

Click **Merge this variation**, and the **Merge all** sheet opens. Choose what to do if there's a conflict (Stop and tell me · Leave it to a resolver agent · Choose a side for each file) and click **Start merge**. "Merged into main — New baseline … · 1 variation is now "merged"" appears.

![The Merge all result — Merged, Merged into main. Behind it, the pre-merge check that timed out](img/skills-merged.webp)

**Check**: The skill's **Contributions** shows Seoyeon Park's **Proposal merged**, and the description line in the installed SKILL.md is wrapped in double quotes.

### After the merge — Minji Kim uses it

Now Minji Kim attaches the same quote too and types `/quote-check Can I send this quote?`. About 2 minutes later, the checklist arrives.

![Minji Kim's chat. Below the /quote-check request, the "Moonlight Coffee Quote Check Report" answer ("I found the quote-check skill…") and the recalculated copy's Excel card](img/skills-use.webp)

The result in our run was "**Not yet — don't send this file as-is.** It fails 1 of 8 checks: the stored (cached) numbers are stale", with the same 8-row table as the skill prescribes (item 5 **Needs check**: total stored 149,600,000 vs computed 157,520,000), a **Before sending** list, and a recalculated copy that passes all 8 checks. The quote was valid until 28 November 2026, so the "⚠ Validity period expired" line Seoyeon Park added stayed out; it appears first only for a quote whose validity date has passed. The improvement is now in everyone's skill.

Only the author (Jinyoung Jang) and the **owner** of the agent that uses this skill can merge. Seoyeon Park's screen has only **Request merge** instead of **Merge this variation**. Once merged, the team skill changes to the new version, so everyone uses the improved skill, and Seoyeon Park gets a contribution record.

## Try it 5 — refine a skill while you work, then pick what to merge

In Try it 4, you made a variation and edited it yourself. You can also refine a skill by saying so in the middle of a chat. The change is saved to **your fork**, a version only you use, and it gathers by itself in the improvement candidates that the skill's author sees. The screens below use made-up people and a quote writing skill, and the AI's replies were prepared in advance. A few labels in the English app are still in Korean.

<ol class="steps" markdown="1">
<li markdown="1">Sign in as someone who uses a company-wide skill, open the chat and say what to improve. When the **Saved to your fork** card appears, it's in.

```text
Refine the quote writing skill: put delivery on its own line and add "Valid for 30 days"
```

![Saved to your fork — the changed files and Back to main](img/skills-fork-card.webp)
</li>
<li markdown="1">Now ask for a quote. From here on, work you ask for in the chat uses your refined skill. Your colleagues keep using the main one.

```text
Write a quote for Ridgeline Tools: 2 inspection units, delivery $300
```
</li>
<li markdown="1">Sign in as the author, open the skill and click the improvement candidates tab (**개선 후보**, the last tab). For each person you see what changed, which files, and how many runs used that version.

![Improvement candidates — who changed what, and how often it was used](img/skills-fork-candidates.webp)
</li>
<li markdown="1">To see the outputs as well, click **Ask to see outputs**. The worker sees a request, and the outputs appear to the author once the worker clicks **Share**. Turning off **Share outputs** later hides them right away.

![The request the worker sees — the worker decides whether to share](img/skills-fork-share.webp)
</li>
<li markdown="1">Tick only the files you want in main, click **Merge chosen files**, then **Start merge**. Files you didn't pick stay as candidates. The person who refined the skill gets a notification.

![Picking files to merge](img/skills-fork-pick.webp)
</li>
</ol>

**Check**: after the merge, when another colleague asks for a quote, delivery is on its own line and the 30-day validity is included.

!!! note "Good to know"
    - If you mention a skill in passing, it first asks whether to save it to your fork. It's saved only when you click **Add**.
    - **Back to main** at the top of the skill's screen returns you to the main skill.
    - Agents running on your own PC, agents in process steps, and scheduled jobs set to a specific skill use the main skill.
    - Sharing outputs shows only the start of the answers and the file names from runs of this candidate. Other conversations and folder permissions don't change.

## Next

A skill runs only when you call it. In the next chapter, you connect outside services for the assistant to use, and make a **scheduled mission** that runs a saved method like this `quote-check` on its own at a set time, like "every Monday at 9" ([Chapter 11](missions.html)).

!!! tip "Watch the video"
    The [skill sharing video](https://youtu.be/KKsUf4BGf7I) shows the flow from sharing → proposing an improvement as a variation → merging. You can see a skill running on a schedule in the [integrations, skills and missions video](https://youtu.be/yVHodTrDwHg).

!!! exercise "Check your understanding"
    1. While using `quote-check`, Seoyeon Park wishes "quotes past their validity period showed a warning at the top." Can Seoyeon Park edit SKILL.md directly?
    2. Right after a new skill is saved, what happens if Minji Kim types `/quote-check` in chat?
    3. Why run **Run check** before merging?

<details class="answer" markdown="1"><summary>Answer</summary>

1. Not directly. Anyone can use a shared skill and make a **variation** to change it, but only the author and the owner of the agent that uses the skill can merge into main (the version everyone uses). Seoyeon Park edits it in a variation and sends **Request merge**.
2. She can't use it. A new skill starts as **your skill**, used only by its author and the author's assistant. The team can use it only after someone clicks **Share company-wide**.
3. To see whether the changed skill broke anything it used to do well. It runs the same test requests with main and with the variation, scores them, and compares the two side by side before you decide to merge.
</details>
