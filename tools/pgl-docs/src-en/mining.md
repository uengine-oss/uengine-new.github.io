# Process mining — from ad hoc work to a formal process

> Work that starts from an email and passes between people and agents leaves handover records. Once the same flow has piled up a few times, process mining finds the pattern and tells an admin. When the admin brings that flow into the company process map as a process and adopts it, the process starts on its own from the next similar email, and each step goes to the right person or agent.

## Drawing from the top vs. finding from the bottom

In [Chapter 17](process-create.html) you **drew a process from the top**. Team lead Jinyoung Jang described the flow in words, and the assistant turned it into BPMN. The travel expense settlement in [Chapter 18](process-run.html) was also a definition someone had drawn in advance. That works well when you already know the flow.

But most work doesn't start as a process. The Moonlight Coffee Store #2 job also began with one email and was handled case by case through [Chapter 9](email-to-quote.html)–[Chapter 16](meetings.html). Process mining means **finding the recurring flow from the bottom, in the records of that ad hoc work**.

| | Create by chatting (Chapter 17) | Mining (this chapter) |
|---|---|---|
| Starting point | The flow people know | The records of the work actually done |
| Step names | As you said them | As they were recorded |
| Owners | You have to set the roles | By default, the people who actually did each step |
| Good for | New work, work with set rules | Work your team already knows by heart but has never written down |

## What gets recorded — handover records

Lite groups work that started from an email into **one case**, and inside that case it writes one handover record line each time the work moves on. The format is the same as Process GPT's handover records.

| When | Step recorded | Receiver |
|---|---|---|
| A customer email asks for documents | Receive request mail | The person who got the email |
| The assistant makes a draft | Draw floor plan · Write proposal · Prepare quote | The drawing, proposal and quote agents |
| The draft is shared with a teammate ([Chapter 14](sharing.html)) | A review named for the receiver's role (Finance → Finance review, Designer → Design review, anyone else → "(role) review") | The teammate who received it |
| You reply to the customer | Reply to customer | The person who replied |
| Materials are shown or work is assigned in a meeting ([Chapter 16](meetings.html)) | Meeting material shared · Tasks assigned during the meeting | The person or agent who received it |

Each handover record line holds who → to whom, what work, when, and which tool (CADCraft, Word, Excel) and skill was used.

!!! note "Names of share steps, and where a case ends"
    A share step is named after the receiver's role (**Settings › Team & roles**). If the receiver has no role, the name comes from the share note ("drawing…" means Design review, "quoted amount…" means Finance review). That's why the designer's review and Finance's review are recorded as different steps. Replying to the customer ends the case, so **anything shared after the reply isn't added to the case.** **How are cases grouped?** on the mining screen states the same rules.

## Try it 1 — Build up past records

Mining needs **at least 4 cases** before it looks for a pattern. The screens in this chapter were captured after loading, as practice data, the handover records of three similar requests Jinyoung Jang's team handled earlier in October, plus one real case: the Moonlight Coffee Store #2 practice mail of [Chapter 9](email-to-quote.html), whose drafts were shared with Seoyeon Park (Finance) and then answered. In a real company, these records pile up on their own over a few weeks.

| Case | Customer · request |
|---|---|
| Oct 5 | Hanbit Dental — interior design proposal and quote for the Seohyeon clinic |
| Oct 12 | Onsaemiro Bakery — design proposal and quote for the Mangwon store |
| Oct 19 | GreenFit Pilates — floor plan, proposal and quote for the Pangyo studio |
| Oct 29 | Moonlight Coffee — design proposal and quote for Store #2 (the live case) |

All four went in the same order:

```text
Receive request mail (Jinyoung Jang) → Draw floor plan (drawing agent) → Write proposal (proposal agent) → Prepare quote (quote agent)
  → Finance review (Seoyeon Park) → Reply to customer (Jinyoung Jang)
```

!!! tip "For instructors and admins (optional) — load practice cases"
    An admin who can work in the server folder can use the practice-data script that comes with Lite to load three past cases (Receive request mail → Draw floor plan, Write proposal, Prepare quote → Finance review → Reply to customer) and set up the admin: `node server/scripts/seed-mining-demo.mjs <sales account email> <finance account email> <admin account email>` (with the install bundle, from the `install/` folder: `docker compose exec -w /app/server server node scripts/seed-mining-demo.mjs …`). For the English cases, use `--lang en` (it loads them into the English demo tenant, `en-demo`, so with the install bundle also add `--tenant lite`). Add the one email you handled yourself in [Chapter 9](email-to-quote.html) — drafts, a share with Finance, and the reply — and you have 4, as in this chapter's screens. If you can't use the script, read along with the screenshots in this chapter to learn the flow.

## Try it 2 — The miner finds the pattern

Every minute, the Lite server asks Process GPT's process miner (a calculation service that finds recurring flows), "Is there a recurring flow?" (only on a server connected to the company process map — on a server without it, the search is off) The miner finds flows with fixed calculations and no AI model, so the same records always give the same answer.

1. It builds the set of activities for each case and groups cases whose sets overlap by 60% or more (so that different kinds of work don't merge into one model).
2. Within a group, it treats the activities that appear in at least half of the cases as **core activities**, and takes the most common order as the **main flow**.
3. For each step, it counts who handled it (role and owner), the share handled by agents, and the tools and skills used.

If a case is still in progress (it hasn't reached the last step, or it just moved), the miner waits. Suggesting a flow from a case in progress would leave out the later steps.

In our run, this suggestion appeared within a minute of the reply that closed the live case (the name and summary come from an AI model, so they may differ from run to run). Two Store #2 practice mails had been handled by then — one replied to after a Finance share, one replied to without a share — so the suggestion counts 5 cases.

| Item | Value |
|---|---|
| Name | Design proposal & quote |
| Summary | This flow handles a customer request for an interior floor plan, design proposal, and quote. |
| Evidence | 5 cases, 29 handover records, 52% handled by agents |
| Steps | 6 (four cases in the same order; one went from Prepare quote straight to Reply to customer without Finance review) |
| Roles | Sales (Jinyoung Jang), drawing, proposal and quote agents, Finance (Seoyeon Park) |
| Clues for recognizing the next email | Formats dxf, docx, xlsx; words interior, design, proposal, quote, floor, plan |

!!! tip "Watch the video"
    The [process mining demo video](https://youtu.be/RFZOcq9Pj9E) shows the whole run in one go: email work records → suggestion → registration → the next email starting as a process (the video shows the screens from before the mining screen was merged into the company process map; the demo accounts and customer names differ from this chapter).

## Try it 3 — Open the admin's suggestion on the company process map

Suggestion **notifications** go **only to admins**, who decide whether to make it a process. The admin's Home shows the notification card "I found a recurring flow: Design proposal & quote." The card description says how many cases were handled and in what order, and asks the admin to decide on the company process map whether to make it a process.

> The last 5 mail jobs were handled in the same order (Receive request mail → Draw floor plan → Write proposal → Prepare quote → Finance review → Reply to customer). Decide on the company process map whether to make it a process.

![The admin's Home (Jinyoung Jang) — the "Suggestion" card (taken before its description changed). Clicking it opens the company process map](img/mining-notice.webp)

There is no separate mining screen. The flows mining finds are shown on the **company process map in the Process tab** — the map already covers flows, evidence, adoption and BPMN, so in December 2026 the mining screen was merged into it. Click the notification card and the **＋ New process** panel opens on the left of the map, with the suggestion already chosen as material in its **Mining suggestions** tab. The panel opens even when the map is still empty or being counted. Old addresses (starting with `/mining`) open the map too.

![The map opened from the notification card — in the ＋ New process panel on the left, the "Mining suggestions" tab has the suggestion chosen as material. Click "Draw on the map" to see its flow drawn on the map](img/map-mining-panel.webp)

Under the source line at the top of the map are two source filters, **Mail** and **Projects**. Each button shows how many flows and cases came from that source. Turn one off and the flows that came only from that source leave the chip row and **New**. Both are on at first, the choice is remembered per person on that device, and the last one that's on can't be turned off. A flow opened from a link stays on the map even when its source is off.

![The company process map — the source filters "Mail 2 flows · 9" and "Projects 1 flow · 3" under the source line, with two flows found in mail and one found in projects on the chip row](img/map-sources-filter.webp)

People who aren't admins see the same map, filters and evidence. Only admins change a process's stage (adoption) and **Recount**. In the evidence, another person's email subject and text are shown only to that mailbox's owner, and a project's steps and the people who did them only to that project's owner.

![The map for someone who isn't an admin — clicking the step "Merge" of a project flow shows "Only the project's owner can see this" in the evidence](img/map-member-evidence.webp)

| What you want | On the map |
|---|---|
| See a flow found | Click its chip — the map draws its steps, owners and case counts; click a step to open its panel |
| See the evidence | The step panel's **Evidence** — each email and handover read as that step |
| Make it a process | **＋ New process** → choose material in **Mining suggestions** → **Draw on the map** |
| Decide (formerly register · on hold) | **Manage ▾** › **This process's stage** — Watch · Proposal · Auto (admins) |
| Search again now | **Manage ▾** › **Recount** (admins) |

!!! note "A server without the company process map"
    Lite uses the company process map (an Ontological DB) by default. On a server where it isn't connected, the recurring-work search and suggestion notifications are off, and the Process tab's process list shows one line: "Connect the company process map and recurring work will be found for you."

## Try it 4 — Bring it into the map and adopt it

Click **Draw on the map** in the panel and the suggested flow is drawn on the map as a preview. Apply the preview and the flow goes onto the map as a new process. The admin then sets its stage under **Manage ▾** › **This process's stage**.

| Stage | When the next similar email arrives |
|---|---|
| Auto (adopted) | The process starts on its own, and people watch |
| Proposal | It asks before starting, and people decide at each step |
| Watch (formerly "On hold") | It doesn't start; it only watches |

The owner role, agent steps, forms and skills of each step are set with the map's **Edit ▾** and the step panel. Before adopting, the simulation and the pre-adoption check show any warnings.

!!! note "Flows registered before"
    Flows registered on the old mining screen before December 2026 still take their email (only the emails the map didn't take). To change or stop one, bring it into the map through **＋ New process** › **Mining suggestions** and decide there.

## Try it 5 — The next email becomes a process

The pictures in this section were taken before the mining screen was merged into the company process map, when flows were registered on the mining screen. Now a process adopted (Auto) on the map takes the next email the same way (the chat text and card may look different), and a flow registered before takes only the emails the map didn't take.

Once the process is adopted (or was registered before), when a new design request email comes in, the assistant starts that process instead of making ad hoc drafts. The chat of the person who got the email shows this:

> I'll handle the … mail with the registered 'Design proposal & quote' process. The step agents make the floor plan, proposal and quote, and the finance review goes to Finance.

A process card is attached below it, and from there it's the same as [Chapter 18](process-run.html). In our run, when a new email ("[Onyu Clinic] Request for an interior design proposal and quote for our Pangyo clinic") arrived in team lead Jinyoung Jang's inbox, the formal process started within seconds of the mail being read.

![Jinyoung Jang's chat — "I'll handle the Onyu Clinic mail with the registered 'Design proposal & quote' process." and the process card ("9 steps · 3 people · 3 agents", Started)](img/mining-routed.webp)

![The started instance — Receive request mail was filled in from the email and finished, Draw floor plan (drawing agent, cadcraft-floor-plan) and Write proposal (proposal agent, docx-proposal) are done, and Prepare quote (quote agent, xlsx) is running. Split, Finance review and Reply to customer follow](img/mining-instance.webp)

When the three agent steps finished (about 17 minutes in our run), the Finance review went to Seoyeon Park. Her Home shows a **Decision · Finance review** card with the gist of the quote step and chips for the previous steps' outputs (floor plan, Word proposal, quote).

![Seoyeon Park's Home — the Finance review to-do from the formal process, with Approve / Request changes. Clicking a chip opens her own copy. The card below it is the Gwanghwamun Store #53 review from Part 6](img/mining-minji-todo.webp)

**Check**: each step has an owner. In our run, the instance's to-dos were assigned like this: Receive request mail and Reply to customer → Jinyoung Jang; Draw floor plan, Write proposal and Prepare quote → the three agents; Finance review → Seoyeon Park.

!!! note "Registration applies to the whole company"
    A registered process picks up **any email, no matter who received it**, when the clues match. This is so that the same work follows the same procedure regardless of who receives it. If several people share a practice server, keep in mind that after you register, other people's practice design request emails ([Chapter 9](email-to-quote.html)) will also start this process instead of making ad hoc drafts. If several processes are registered, the most recently registered one is checked first.

## Next

Once formal processes start running, instead of handover records you get **run records that keep the exact start and end time of every step**. In Part 6, "Improving processes," you'll use these records to find and fix where work piles up ([Chapter 20](bottleneck.html)), how much time adds value and how much is spent waiting ([Chapter 21](value-stream.html)), and which path sets the total duration ([Chapter 22](critical-path.html)).

!!! exercise "Check your understanding"
    1. If one of the four cases went only "Prepare quote → Reply to customer" and ended, would that case be grouped into the same pattern?
    2. What happens if, after the admin puts the suggestion **On hold**, ten more email tasks with the same flow pile up?
    3. After registration, an email arrives saying "Please send a quote for event refreshments (Excel)." Will it start this process?

<details class="answer" markdown="1"><summary>Answer</summary>

1. No. That case's activity set (roughly Receive request mail, Prepare quote and Reply to customer) overlaps the 6-step set by less than 60%, so it goes into a different group. If 4 or more such cases pile up, they're suggested separately as a "quote-only flow."
2. The same pattern isn't suggested again. Only the suggestion's evidence (the number of cases) grows, and the decision (on hold) stays the same.
3. No. Of the format clues, only xlsx matches (2 or more needed), and of the word clues (interior, design, proposal, quote, floor, plan), only "quote" matches (2 or more needed). This email is handled as usual with ad hoc drafts.
</details>
