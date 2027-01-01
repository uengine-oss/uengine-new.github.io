# Run a process — to-dos moving between people and agents

> Minji Kim claims her travel expenses for the site survey at Moonlight Coffee Store #2. The expense review agent checks the claim against the policy, and an approval card appears on the Home of the approver, team lead Jinyoung Jang. Along the way you'll see role assignment, notifications, progress, outputs and the rule that "only the people involved can see it."

## What happens when a process runs

In [Chapter 17](process-create.html) you made the **Moonlight Coffee new store proposal** process **definition** (the blueprint). Each time you start a definition, you get an **instance** (one run). If "Travel expense settlement" is the definition, "Travel expense settlement · Seongsu-dong, Seoul · Moonlight Coffee Store #2 site" is an instance.

| What you get | Where you see it |
|---|---|
| To-dos | Each step goes to the person (or agent) who holds that step's role. A person's to-do shows up as a Home card and a notification |
| Progress | The instance screen in the **Projects** tab — the step timeline, a progress bar and the diagram |
| Outputs | The reports and files the steps leave behind. **Outputs** at the bottom of the instance screen |
| Records | Who submitted what, and when. Later this feeds the bottleneck analysis ([Chapter 20](bottleneck.html)) |

The Moonlight Coffee new store proposal has many steps, and its agent steps take a while, so this chapter's exercise uses the example definition **Travel expense settlement**. It's a short flow — person → agent → person — that's good for seeing one full round. Minji Kim is claiming the expenses for her trip to survey the Moonlight Coffee Store #2 site. If you install with the `full` profile, this definition is loaded at install time. If Travel expense settlement isn't in your process list, you can build the same flow by chatting, as in [Chapter 17](process-create.html) (submit travel expenses → the expense review agent checks the policy → approval).

| Step | Role | Type |
|---|---|---|
| Submit travel expenses | Requester | Person (start form) |
| Policy review (expense review agent) | Expense review agent | Agent |
| Approval | Approver | Person |

## Try it 1 — Assign the roles

Steps are tied to **roles**, not to people. Who holds a role is set under **Role owners** in **Settings › Team & roles**, and **only admins** can change this screen. In the admin account (the first admin you entered at install, [Chapter 25](admin.html)), type `Travel` in the search box (in the current version the search is case-sensitive, so `travel` finds nothing) and set Approver to Jinyoung Jang. Leave Requester as **Whoever started it**. If team lead Jinyoung Jang entered her own email as the first admin during install, just do this in her account.

![Role owners — searching Travel shows the two roles of Travel expense settlement, with Approver set to Jinyoung Jang. A role left as Whoever started it goes to whoever started the work](img/process-run-role.webp)

When someone who isn't an admin opens the same screen, it's read-only. Under the teammate list they see "Only admins can add or remove teammates and assign role owners. If something needs to change, let an admin know." There's no **+ Add teammate** or **Remove**, and clicking a role field doesn't change it.

![Team & roles seen from an account that isn't an admin — the notice and grayed-out role fields](img/process-run-role-readonly.webp)

!!! warning "Role owners are the company-wide default"
    The owner you set here applies to **every process that uses a role with the same name**. If you set Approver to Jinyoung Jang as in the picture above, approvals in any other process with an Approver role ("Draft request, writing & approval", for example, if your company has it) also go to Jinyoung Jang. That's why only admins change this screen. To give a single process a different owner, set a **per-process owner**. The process's owner or an admin can set it, and it takes priority over the company-wide default. The current Lite screens have no field for per-process owners, so ask an admin ([Chapter 25](admin.html)).

## Try it 2 — Minji Kim starts it

In Minji Kim's account, say this in chat:

```text
I'd like to claim my travel expenses
```

The assistant picks the matching process from the registered ones and shows a **process card**. The card has a description, the step count (**3 steps · 2 people · 1 agent**), **View flow**, and the first step's **start form**.

![Start form — Destination, Trip dates, Amount claimed (₩), Expense type, Purpose of the trip and Receipt, filled in as in the table below](img/process-run-form.webp)

The values we entered in our run:

| Field | Value |
|---|---|
| Destination | `Seongsu-dong, Seoul · Moonlight Coffee Store #2 site` |
| Trip dates | `Oct 21–22 (1 night, 2 days)` |
| Amount claimed (₩) | `486000` |
| Expense type | Transport |
| Purpose of the trip | `Site survey of Moonlight Coffee Store #2 and a meeting with the owner (round-trip KTX for 2, taxis on site)` |

Click **Start** and the card changes to **Started · Travel expense settlement**. Click that line to open the instance screen. The instance name ("Travel expense settlement · Seongsu-dong, Seoul · Moonlight Coffee Store #2 site") is made from the first value you entered, the destination.

## Try it 3 — While the agent works

![Agent step — an "Agent working" spinner in the list on the left, and the policy review step with "View actions" in the timeline](img/process-run-agent.webp)

The spinner turns **only while an agent is actually working**. Click **View actions** to see what the agent read and which tools it used. In our run the policy review was done within about 2 minutes. How long it takes depends on the AI model you use.

!!! note "If an agent step stops with an error"
    If an agent step fails because of a brief error, like a dropped database connection or a model that answers too slowly, it retries on its own up to 3 times, at 1-, 2- and 4-minute intervals. Meanwhile, the step in the timeline shows something like "I'll retry automatically in a moment (1/3)." If all three tries fail, or the error is one a retry can't fix, the person who started the instance gets a "The agent step stopped" notification on Home, and the step on the instance screen shows the reason and a **Try again** button. Once you've checked the cause, click **Try again** to carry on from that step.

## Try it 4 — The to-do that reaches the approver

When the policy review is done, the next step (approval) goes to the holder of the Approver role, team lead Jinyoung Jang. A **decision card** appears at the top of Home in her account.

![Jinyoung Jang's Home — the "Decision · Approval" card. It shows which step of which instance it is, along with the gist of the previous step (policy review)](img/process-run-home-card.webp)

On the instance screen, that step shows an orange **Input needed**, and the approval form opens below under **Needs your input**.

![A people step — an orange dot and "Input needed" instead of a spinner. Nothing turns while it waits for a person to check](img/process-run-waiting.webp)

**Check**

- People steps have no spinner. Other participants see only the owner's name and **In progress** (the "Approval · In progress · Jinyoung Jang" in the meeting materials of [Chapter 16](meetings.html)).
- Notifications use Process GPT's notifications as is. The same to-do also shows in the to-do list in the Process GPT screens.

Click **Approve** on the Home card to submit the approval, and a moment later the instance becomes **Done**. **Reject** submits a rejection, and **Details** opens the instance screen.

!!! note "The progress you saw in the Chapter 16 meeting"
    In [Chapter 16](meetings.html), when team lead Jinyoung Jang asked during the meeting, "How far along is the travel expense settlement?", the helper brought up an instance like this one (Minji Kim's earlier claim, "Travel expense settlement · Moonlight Coffee Store #2 site, Busan", which you can also see in the Projects list). At that point the approval step was **In progress · Jinyoung Jang**.

## Try it 5 — Outputs and completion

Open the instance again in Minji Kim's account. Every step has turned green, and **Outputs** has appeared at the bottom.

![Outputs — the "Policy Review Report" written by the expense review agent. Expand it to see the claim details and how they compare with the policy](img/process-run-outputs.webp)

The input box at the bottom of the instance screen (**Ask about this process**) is a conversation just for this instance. If you ask here, the assistant reads this instance's status and outputs before answering.

## Try it 6 — find where work is piling up on the board

The instance screen shows one case. To see how many cases sit at which step, use the **process board**. You don't build a board. Each time you open one, it draws the steps of the process definition as columns and puts every case in progress on its current step. The screens below use made-up data, and most show the Korean app.

<ol class="steps" markdown="1">
<li markdown="1">Press **Processes** in the top menu to open the **list of boards**. Processes with the most cases in progress come first, and each card shows how many cases are in progress and how many are waiting for you. If your company uses the company process map, its processes are listed too, marked **Process map**.</li>
<li markdown="1">Press a process to open its **Kanban** view. Each column shows its number of cases and how long they have stayed. Among columns with two or more cases, the fullest one is marked **Bottleneck**. Use the boxes above to filter by step, state or owner, or to search names and form values.

![Kanban — three of the six cases in progress are at "Prepare quote" (견적서 작성), marked as the bottleneck](img/process-board-kanban.webp)
</li>
<li markdown="1">Press **BPMN** at the top right. The same cases appear as a **heatmap** on the process diagram. Each step shows its number of cases and turns redder as they pile up. Press a step to list its cases beside the diagram, and press it again to close the list.

![BPMN heatmap — the number of cases at each step, with the bottleneck marked](img/process-board-bpmn.webp)
</li>
<li markdown="1">Press a case. Only the cases at the same step stay on the left, and that case's work screen opens on the right. Press another case on the left and only the right side changes. **‹ Board** takes you back with the same filters and view. On a phone, the list and the work screen open one at a time.

![A case opened from the board — the four cases at the contract approval step on the left, the selected case on the right](img/process-board-case.webp)
</li>
</ol>

**Check**: when a case is waiting for you, you see the buttons that step allows, such as approve or reject. When it is someone else's turn, you can read the instructions and the draft but cannot submit for them.

!!! note "What differs on boards for the process map"
    Approving several cases at once and discarding a case are available only for registered processes. A board shows up to the 500 most recently changed cases.

## Try it 7 — keep finished work as company data

The board shows work in progress. The values that come out of finished steps, such as customers, amounts and dates, can be kept under **Data** in the top menu. Each time a step finishes, the values entered in it go into a company table, so nobody has to copy them over. The screens below use a made-up company with three processes: customer onboarding, incident handling and sales opportunity. Where someone asks or requests a change, the AI's replies were prepared in advance for the screenshots.

<ol class="steps" markdown="1">
<li markdown="1">Open **Data** as an admin or as the owner of the process. Press **Add +** at the top right, choose to keep a process's data, and pick a process.</li>
<li markdown="1">Look over the design Lite proposes. It shows which tables will be made and which column each step's value goes to. Tick **Sensitive** for columns that should be hidden, such as phone numbers, and set **Who sees it**. No table is made until you press **Start keeping**.

![The proposal before you start — the table to be made, who sees it, and the column for each step's value](img/data-propose.webp)
</li>
<li markdown="1">As you connect more processes, lines appear between the tables. Incidents and sales leads point to the same customer table, so opening one customer shows the work from both processes.

![The tables — incidents and sales leads both point to customers](img/data-map.webp)
</li>
<li markdown="1">Start a new case from the process board. You don't type the customer: you **pick one from the registered customers**. If the customer isn't there, register them on the spot with **+ Register a new one**.

![A new case — registered customers appear as a list](img/data-pick.webp)
</li>
<li markdown="1">Go back to **Data** and type your question in the box at the top. Below the answer you see what was counted. Press **Save to statistics** to keep an answer you'll look at often. The **Statistics** tab counts it again from current data every time you open it.

```text
Which customer has the most incidents?
```

![The answer — incidents by customer, and where they were counted from](img/data-ask.webp)
</li>
<li markdown="1">To change a table, type what you want in the box under **Just say it** on the right. Check how it will look and press **Make this change**. If you change your mind, press **Undo** in the **History** tab.

```text
Add a notes column to customers
```

![Changing a table by asking — the new column is shown in green](img/data-talk.webp)
</li>
</ol>

**Check**: after you finish a step, open its table. You should find a new row, or a blank filled in on an existing one. Values that need a person to look at them are collected in the **To check** tab.

!!! note "Good to know"
    - If you don't see **Data** in the menu, ask your admin. The menu appears once the data feature is set up on the server ([Chapter 25](admin.html)).
    - Only admins and the owner of the process that keeps a table can change its structure. When anyone else asks for a change, it is saved as a suggestion.
    - It only answers questions that can be counted from recorded values. It doesn't yet answer questions that need it to read long text and judge its meaning.

## Who can see an instance

An instance is visible only to **the people involved**: the person who started it, the people who hold or held a step, and admins.

| Person | Travel expense settlement · Seongsu-dong, Seoul · Moonlight Coffee Store #2 site |
|---|---|
| Minji Kim (started it) | Visible |
| Jinyoung Jang (approval) | Visible |
| Seoyeon Park (not involved) | Not in the **Projects** list, and opening it by address shows "You don't have access to this process." |

The same rule applies to meeting materials. Even when the helper shows progress during a meeting, only participants who can see that instance see it.

!!! tip "Tips for mixing agent steps and people steps"
    - Put a person's check step after an agent step. It's best not to hand "choices a person should make," like approvals and reviews, to an agent.
    - The previous step's outputs are attached as chips to a people step's form. Clicking a chip opens **the reviewer's own copy**, so the step's original stays as it is even if you edit it.

## Next

Travel expense settlement and the **Moonlight Coffee new store proposal** from Chapter 17 were processes whose definitions someone made in advance. But most of the company's proposal work started from a single email without any definition, and each person handled it a little differently. In the next chapter you'll see process mining, which **finds the recurring flow in the records of that ad hoc work and turns it into a formal process** ([Chapter 19](mining.html)).

!!! exercise "Check your understanding"
    1. If you leave the Approver role empty (**Whoever started it**) and Minji Kim starts a travel expense settlement, who gets the approval?
    2. How does the instance screen look different while the expense review agent is working and while the approval is waiting?
    3. What would Seoyeon Park need to do to see this instance?
    4. The "Prepare quote" column on a board is marked **Bottleneck**. What more do you learn by switching to BPMN?

<details class="answer" markdown="1"><summary>Answer</summary>

1. It goes to Minji Kim, who started the work. A people role that no one holds goes to whoever started it (the default when you try things out on your own).
2. While the agent works, you see the **Agent working** spinner and **View actions**. While it waits for a person, there's no spinner — just an orange dot and the owner (**Input needed** if it's your turn).
3. She has to become someone involved in the instance. For example, if she's set as Approver and takes the approval step of a new instance, or if she becomes an admin, she can see it. If you want to share an instance that's already finished, share its output (the policy review report) as in [Chapter 14](sharing.html).
4. You see where that step sits in the flow, which steps come before and after it, and how many cases each one holds. Press the step to list its cases.
</details>
