# Knowledge — the material the team works from and refines

> Gather Moonlight Coffee Store #2's floor plan, quote and requirements in a team knowledge item (the **Knowledge (formerly Folders)** tab) and bring in Minji Kim and Seoyeon Park as members. When the assistant edits a document in the knowledge item, it leaves the original (main) alone and works in a **variation**, and team lead Jinyoung Jang merges only the variations she picks, all at once. The video and some screenshots still show the earlier name, Folders.

## Why Knowledge {#why-shared-folders}

So far, outputs have lived inside each person's chat. The floor plan and quote the assistant made in [Chapter 9](email-to-quote.html) are only in team lead Jinyoung Jang's chat. Just as the panel app data in [Chapter 12](panel-apps.html) was kept as a single copy in a knowledge item, once you start working as a team, your files need three things too.

- **One place for everything** — Keep one customer's materials (floor plan, quote, requirements notes) in one knowledge item, like a drive.
- **Who can do what** — The designer can edit; Finance can only view.
- **Combining edits safely** — Neither people nor the assistant overwrite the original directly. They make an edited version separately, and a person picks what to merge.

Inside, a Lite knowledge item is a git repository. That's why every edit stays in the history, and you can compare edited versions (variations) side by side and pick which to combine. You don't need to know git. On screen, you only need to look at "main" and "variations."

| Term | Meaning |
|---|---|
| main | The latest version the team currently trusts. What you see in the file list is main |
| Variation | An edited version that branched off from main. When the assistant edits a knowledge document, it always works in a variation |
| Merge all | Combines the selected variations one by one and changes main in one go. If even one clashes, it stops and main stays as it was |
| Index | Makes a one- or two-sentence summary (document card) for each document in the knowledge item, used when people and AI (the assistant and agents) search |

## Knowledge, skills and work kits — the type is set when you register

The tabs above the knowledge list are **Knowledge · Skills · Work Kits · Trash**, in that order. Knowledge, skills and work kits (formerly Templates) aren't separate stores; they're the **type** of one and the same item. When the type changes, the item keeps its address, history, members and variations. Only the tab it appears in, the band at the top of its screen and the rules for that type change.

| Type | What it is | How it's decided |
|---|---|---|
| Work kit | A set of agents, skills and commands you start work from (full chapter [in Korean](../../../docs/process-gpt-lite/template-folders.html)) | At least one of `.claude/agents` · `.claude/skills` · `.claude/commands` is at the top. It's still a work kit if a `SKILL.md` is at the top too |
| Skill | One way of working that an agent follows ([Chapter 10](skills.html)) | Not a work kit, and a `SKILL.md` is at the top |
| Knowledge | Material you refer to while you work | Everything else. A `SKILL.md` only in a subfolder, or just a `CLAUDE.md` or `AGENTS.md` at the top, is still knowledge |

"The top" means the folder you upload itself (for GitHub, the root of the repository). Only file names and locations count; file contents are never interpreted. Skills under `.codex/skills` or `.agents/skills` count the same as `.claude/skills`.

- **When you drop a folder** — Drag a folder from your computer onto the knowledge list or the **New knowledge** window, and the preview's **Type** row shows the type and the reason, such as "It's a work kit — Agents 1 · Skill 2". Below it you can pick **Knowledge**, **Skill** or **Work kit** instead. **Skill** can be picked only when a `SKILL.md` is at the top ("A skill needs a SKILL.md at its top"). If you upload a work kit, the skills inside are listed unchecked under "… skills in the kit — used when you work with this kit", and only the ones you check are also registered as separate skills. The same preview opens whichever tab you drop on. Dropping onto an existing item's files just adds them; its type stays.
- **When the files arrive later** — A new knowledge item from a GitHub address, or a PC folder uploaded from the desktop app, gets its type by the same rule when its first content arrives. With a GitHub address, **Decide from its contents** is picked by default; you can choose **Keep as knowledge** instead. An empty item made with **New knowledge** starts as knowledge.
- **Changing it later** — Change the type in place from the item's ⋯ menu › **Type**: **Change to work kit** or **Change type to skill** on knowledge, **Change to knowledge** on a work kit, and **Turn back into knowledge** on a skill. The owner changes the type, and a skill's author turns it back into knowledge. If a change isn't possible, the menu item is greyed out with the reason. To go between a skill and a work kit, change it to knowledge first.
- **Knowledge you already have** — If some of your knowledge items are shaped like skills or work kits, you, as their owner, see a line like "By their structure, N of your knowledge items are work kits and N are skills" with **Take a look** above the Knowledge tab. Change them one at a time, or press **Keep as knowledge**; nothing changes all at once.

![The knowledge list's tabs, Knowledge · Skills · Work Kits · Trash — a kit in the Work Kits tab with its “Work kit” badge and composition (Agents 1 · Skill 2 · Instructions 1; a made-up company)](img/folders-type-kits-tab.webp)

## Try it 1 — make a knowledge item and upload materials {#try-it-1-make-a-folder-and-upload-materials}

Do this from team lead Jinyoung Jang's account.

1. Click the **Knowledge** tab at the top, then click **New knowledge**.
2. Enter the name `Moonlight Coffee Store 2` and the description `Proposal team · floor plan, proposal, quote and customer requirements`, then click **Create**.

![New knowledge — just enter a name and a description (earlier screen — now “Knowledge”)](img/folders-new.webp)

3. When the knowledge item opens, upload files with **Upload**. You can also drag files onto its screen. Upload `Moonlight Coffee Store 2 floor plan.dxf` and `Moonlight Coffee Store 2 quote.xlsx` from Chapter 9, plus `customer_requirements.md`, which sums up the email (in the screenshots, the spaces in the file names were replaced with underscores when uploading).

Here's what's in `customer_requirements.md`. Make it in a text editor and upload it.

```text
# Moonlight Coffee Store #2 requirements

- Location: Seongsu-dong, Seongdong-gu, Seoul, ground-floor retail space, 96㎡ (12 m wide × 8 m deep)
- Seats: 28 or more
- Layout: hall, bar counter, kitchen, storage, restroom
- Entrance: center of the south side
- Concept: warm wood tones, soft indirect lighting in the evening
- Schedule: hoping to open in mid-December
- Budget: around ₩60,000,000 (VAT excluded)
```

**Check**: The uploaded files appear in the file list, and **Last edited** shows who uploaded them and when. After a moment, a green **Card** mark appears next to each document (the index). The floor plan drawing (`.dxf`) isn't a document, so it doesn't get one.

## Try it 2 — members and access

Click **Share** in the knowledge header, pick teammates and access levels under **Invite**, and click **Invite**.

| Access | What they can do | In this exercise |
|---|---|---|
| Owner | Manage members and knowledge, merge | Jinyoung Jang |
| Edit | Upload to main, merge variations | Minji Kim |
| Run | Create variations, run agents | — |
| View | View and download | Seoyeon Park |

![Share — Minji Kim has Edit and Seoyeon Park has View. If you're not a member, you won't see the knowledge item in lists, search results or agent tools (earlier screen — now “Knowledge”)](img/folders-share.webp)

Access widens in the order View ⊂ Run ⊂ Edit ⊂ Owner. Seoyeon Park (View) can open and download files but can't upload or create variations.

## Try it 3 — have the assistant edit a knowledge document {#try-it-3-have-the-assistant-edit-a-folder-document}

Minji Kim wants to add what she heard on a call with the owner of Moonlight Coffee to the requirements. In the chat on Minji Kim's account, she asks, including the knowledge name and file name.

```text
Update customer_requirements.md in the Moonlight Coffee Store 2 knowledge with what the owner said on the phone: put 6 bar seats along the window, make it 34 seats or more in total, and the opening is confirmed for December 12.
```

The assistant finds the knowledge item, makes a **variation**, and edits only inside it. In our run it took about a minute and a half. The chat gets a summary of the edits along with a **Moonlight Coffee Store 2 · New variation** card. Click the card, and a screen comparing it with main opens.

![The variation screen — the "Changes" summary, the list of changed files, and line-by-line differences. At the top right you choose Workroom, Hand over or Merge this variation (earlier screen — now “Knowledge”)](img/folders-variation.webp)

**Check**

- In the **Variations** list on the right side of the knowledge screen, the new variation shows as **Waiting to merge**. The holder is Minji Kim, and the source is **Chat**.
- `customer_requirements.md` in the file list (main) is still **exactly as it was**.

Minji Kim asks for one more thing the same way (`Add a new file design_concept.md to the Moonlight Coffee Store 2 knowledge. Content: warm wood tones (natural oak with walnut accents), 2700K indirect lighting…`). Another variation appears.

![A knowledge item with variations piling up — while the assistant works, it shows "Working", and when it's done, "Waiting to merge" (earlier screen — now “Knowledge”)](img/folders-files.webp)

!!! note "When a chat request works in a knowledge item"
    A chat request works in a knowledge item when it names a knowledge item you're a member of and asks for a change: add, update, fix, edit, write and similar words. In the current version, "make a new file …" isn't recognized as a knowledge edit (in our run the assistant only answered as if it had made the file), so say "add a new file …". Variations made this way also don't change main until a person merges them.

## Try it 4 — merge only the variations you pick

Open the knowledge item from team lead Jinyoung Jang's account.

1. Click the checkbox to the left of each variation you want to merge. Pick Minji Kim's two variations.
2. Click **Merge all** at the bottom. A window opens where you pick the merge order and what to do if there's a conflict.

![Merge all — combines them one by one from the top, and changes main in one go only if they all merge cleanly](img/folders-merge.webp)

| If there's a conflict | What happens |
|---|---|
| Stop and tell me (default) | Shows the clashing files and lines and stops. main stays as it was |
| Leave it to a resolver agent | An agent reads both sides and makes a combined version |
| Choose a side for each file | For each file, you pick either the main side or the variation side. Documents like Hangul and Excel files, and pictures, can't be combined line by line, so only this option works for them |

3. Click **Start merge**.

![Merge done — the two variations show "Merged", main gets a new baseline number, and the index and document cards are rebuilt](img/folders-merged.webp)

**Check**: `design_concept.md` appears in the file list, and **Last edited** for `customer_requirements.md` changes to Minji Kim. In the **History** tab, you can see who merged what and when. Merged variations fold into past variations.

![The knowledge item after merging — four files in main, and no variations left in progress. The two merged ones are counted under past variations (earlier screen — now “Knowledge”)](img/folders-after.webp)

## Try it 5 — find things with the index

Type `wood` in the search box at the top of the knowledge list screen.

![Search — it found the document from its document card (summary), not the file name. Agents also pick knowledge items and files with the same index (earlier screen — now “Knowledge”)](img/folders-search.webp)

The index moves up a level as the knowledge item grows.

| Level | When | What it searches |
|---|---|---|
| File list | Always | Knowledge names, file paths |
| Document cards | For each document (when it's uploaded or merged) | One- or two-sentence summaries and keywords |
| Full-text index | Automatically, when there are more than 200 documents or the card summaries and text get large (cards about 12k tokens, text 5MB) | Document text |

In the knowledge item's **Index** tab, you can see exactly the list the agent sees (files and card summaries).

![The Index tab — the agent reads this list first and opens only the files it needs](img/folders-index.webp)

## Try it 6 — set project goals and see them as levels

A milestone tells you the date. A **goal** tells you what has to be in place by then. Goals sit in the list on the right of a project room, between the principles and the milestones. The project owner sets them; the other members can read them.

The screens in this section come from a made-up project, "Smart factory quote automation pilot," owned by Hayoon Jung. They show the Korean app, except the one with the levels. The AI's questions and answers were prepared for the test, so the wording you get will differ.

<ol class="steps" markdown="1">
<li markdown="1">Under **Goals**, press **Set goals**. Four questions appear one at a time. If the conversation already holds an answer, it is filled in for you with the evidence. Edit it, or press **Skip**. If you see "I found draft goals in the conversation," you can press **Take a look** and start from the draft.

![Question 1 of 4 — the evidence found in the conversation sits under the pre-filled answer](img/project-goals-question.webp)
</li>
<li markdown="1">In **This is what I understood**, check the goals and KPIs (baseline, now, target), the people to satisfy, and the level of each line. Make your edits, then press **Set these goals**. Nothing is saved before this point.

![The check before setting — two goals with a KPI, and the levels of the seven lines](img/project-goals-recap.webp)
</li>
<li markdown="1">In the list on the right, see where you stand for the next milestone. **Reached** lines are at the level the milestone needs, and lines **to go** are not there yet. A line that is not there yet and has had no change in its checks for 7 days or more is **stuck**.

![Three reached, three to go, one stuck — the stuck line, Opportunity, comes first](img/project-goals-panel.webp)
</li>
<li markdown="1">Press **Show all**. Black beads are the levels reached, and the blue ring is the level the next milestone needs. Press a line to see, on the right, the facts to confirm for the next level. If the evidence the AI found is right, press **Confirm**; if not, press **No**. The owner can also press **Check it myself** without evidence.

![All goals — levels by line on the left, the facts to confirm for the selected line on the right](img/project-goals-levels.webp)
</li>
<li markdown="1">On a line that has not reached the level it needs, press **Find a skill**. Matching skills from your company appear with the reason for each. **Try it** only fills the message box with a request; you read it and send it yourself.</li>
<li markdown="1">If your company's skills are not enough, press **Search outside too**. Check the words to send, then press **Search with these words**. Only those words go out to GitHub search. Look at the source and license of a skill before you press **Import**.

![Before searching outside — you can edit the words to send](img/project-goals-skill.webp)
</li>
</ol>

**Check**: if even one fact at a lower level is unconfirmed, the line does not move past that level. Changes stay in **History**, and you can take them back with **Undo**.

!!! warning "Look before you import an outside skill"
    A search that contains your company, project or team members' names is blocked, but customer names are not. Check the words yourself before sending. A skill with no license shown cannot be imported. Importing does not run any scripts, but the material has not been checked by your company. An administrator can turn outside search off with the server setting `PRO_GOALS_OUTSIDE=0` (`GOALS_OUTSIDE=0` for a Compose install).

!!! note "Not there yet"
    When you chat, the assistant reads the project's principles but not its goals yet. The level each line needs and the wording of the facts cannot be edited on screen. AI suggestions and outside search were tested with prepared data. They have not yet been tested against real GitHub search results.

## More to try

| Feature | Where |
|---|---|
| Hand a variation over to a person or agent | **Hand over** on the variation screen — take it over as is, or start a new branch from this point |
| Edit a variation yourself | **Workroom** on the variation screen — files and a terminal ([Chapter 23](workroom.html)) |
| Discard a variation | The trash can at the top right of the variation screen — discarded variations are kept for the retention period |
| Connect an existing git repository | **Connect repository** in the knowledge list — it shows the list without changing what's in the repository |

In the next chapter, you'll see the step before putting things in a knowledge item: **sharing and @mentions**, which hand a chat output straight to one teammate ([Chapter 14](sharing.html)).

!!! exercise "Check your understanding"
    1. Open the knowledge item from Seoyeon Park's account. Do you see **Upload** and **New variation**? Why or why not?
    2. If team lead Jinyoung Jang edited the same line directly in main and uploaded it before one of Minji Kim's variations was merged, what happens when you merge with **Stop and tell me**?
    3. If you type `VAT` in the knowledge search, which file comes up? Where in that file was it found?
    4. In Hayoon Jung's project, every level 2 fact on the **Stakeholders** line is confirmed, but one level 1 fact is not. What level is the line at?

<details class="answer" markdown="1"><summary>Answer</summary>

1. You don't. Seoyeon Park has **View** access, so she can only open and download. Uploading needs Edit or higher, and creating variations needs Run or higher.
2. That file has a conflict and the merge stops. It shows which line of which file was edited differently on each side, and main stays as it was. You can stop there, pick a side, or leave it to a resolver agent.
3. `Moonlight Coffee Store 2 quote.xlsx` comes up. The Excel file's name doesn't contain "VAT," but it was found in its document card summary ("…quantities, units, unit prices, amounts, VAT, and total").
4. It has not reached the first level. A line rises only as far as every level from the bottom up is confirmed. Confirm the remaining level 1 fact and it goes straight to level 2.
</details>
