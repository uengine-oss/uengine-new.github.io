# Publishing to Platform

> Put the ontology you built on your PC onto Ontologic Platform so that other people can use it. You publish for the first time, publish only what you changed, and pull data that changed on Platform. Available from Studio 0.1.4.

## Why put it on Platform?

Studio is a program one person uses on one PC. For your colleagues to ask the same ontology questions, use the same apps and approve actions, you need a server. [Ontologic Platform (docs in Korean)](../../../docs/ontological-platform/) is that server.

| Task | Where |
|---|---|
| Build and edit ontologies, apps, actions and Agents | Studio |
| Publish | Studio |
| Import, enter credentials, activate, grant permissions | Platform (administrator) |
| Ask questions, use apps, approve and execute actions | Platform (users) |

## Two kinds of publishing

The word "publish" appears in two places.

- **Publishing an ontology** is what you do in the build chat (chapter 12). It confirms the ontology you reviewed so that you can query it inside Studio.
- **Publishing to Platform** is the subject of this chapter. It uploads confirmed ontologies to a server, one project at a time.

The order matters. An ontology you have not published inside Studio cannot be uploaded to Platform.

## What gets uploaded?

| Uploaded | Not uploaded |
|---|---|
| Ontology definitions (classes, relationships, actions) | Data in the source databases |
| Nodes and relationships stored in the graph | Datasource passwords |
| Dashboards, code apps, Agents | Credentials for business systems |
| Datasource definitions, the list of systems | API keys |

Data behind virtual nodes is not uploaded. Platform connects to the source databases and reads them directly, so a Platform administrator has to enter the connection accounts separately.

## What you need

Ask your Platform administrator for two things.

| Item | Description |
|---|---|
| Supabase URL | Where Platform keeps published packages |
| Token | The service_role (secret) key of that Supabase |

!!! warning "Treat the token like a password"
    A service_role key has wide rights over the whole Supabase. Do not leave it in chats or documents. Studio stores it on your PC only and never shows it again.

## Try it 1 — Publish for the first time

<ol class="steps" markdown="1">
<li markdown="1">Click the project button at the top left and choose **Publish to Platform…**.</li>
<li markdown="1">Under **Destination**, enter the Supabase URL and the token.</li>
<li markdown="1">Check the project key and the publisher, then click **Save**.</li>
<li markdown="1">Under **What is uploaded**, select the ontologies to upload.</li>
<li markdown="1">Click **Publish**.</li>
</ol>

![“Publish to Platform…” in the project menu (Korean UI, dark theme)](img/publish-menu.webp)

![The publish dialog. Choose the project key carefully the first time (Korean UI, dark theme; the publisher name is hidden)](img/publish-form.webp)

| Field | What to enter |
|---|---|
| Supabase URL | The address from your administrator. An `https://` address is recommended |
| Token | The key from your administrator |
| Project key | The name Platform knows this project by. Up to 64 letters, digits, `_` or `-` |
| Publisher | The name shown on Platform |

!!! warning "Do not change the project key once it is set"
    Every project uploaded to the same Supabase needs a different key. If your key matches someone else's, the two projects get mixed. If you change the key after publishing, Platform treats it as a different project. Choose a name that describes the work, such as `supply-chain-ops`.

When publishing finishes, you see the result.

![The result: sequence, size, location and counts (Korean UI, dark theme; the publisher name is hidden)](img/publish-done.webp)

- **Sequence** starts at `s1` and goes up by one each time you publish.
- **Full / Changes only**: the first publish is always full.
- **Counts** show the ontologies, classes, nodes, relationships and apps. Compare them with what you expect.

Now tell your Platform administrator. Users see the project after the administrator imports and activates it.

## Try it 2 — Publish only what you changed

<ol class="steps" markdown="1">
<li markdown="1">Edit an ontology or an app. If you edited an ontology, publish it inside Studio first.</li>
<li markdown="1">Open the project button › **Publish to Platform…**. The destination is already saved.</li>
<li markdown="1">Check the sequence and time under **Last publish**, then click **Publish**.</li>
</ol>

This time the sequence is `s2` and only the changes are uploaded. If nothing changed, you see "Nothing changed — nothing was uploaded."

Platform applies the sequence in order and records each publish time in the history. That is how Platform can answer questions such as "What was this value last month?"

You do not normally need **Upload everything again**. Turn it on when an earlier package was deleted or your administrator asks for a full file.

## Try it 3 — Pull what changed on Platform

On Platform, an Agent can update data on a schedule. Studio does not have those changes. Publishing as is would overwrite them, so Studio blocks the publish and shows **Changed on Platform**.

<ol class="steps" markdown="1">
<li markdown="1">Click **Pull**.</li>
<li markdown="1">If there are no conflicts, you are done. If the same value was edited differently on both sides, a list of conflicts appears.</li>
<li markdown="1">Review the list and click **Take Platform's** or **Keep mine**.</li>
<li markdown="1">Click **Publish**.</li>
</ol>

| Button | Conflicting values | Everything else |
|---|---|---|
| **Take Platform's** | Replaced with Platform's values | Pulled |
| **Keep mine** | This PC's values stay and go up with the next publish | Pulled |

Only nodes and relationships are pulled. Class and app definitions are edited only in Studio, so they do not change.

## When publishing fails

| Message | Cause and fix |
|---|---|
| No token / The token is not valid | Paste the whole key again |
| Supabase did not accept this token | The key belongs to another Supabase. Check that the URL and the key are a pair |
| This token may not upload to the bucket | You entered the public (anon · publishable) key. You need the service_role key |
| This Supabase has no Platform bucket (ontologic-projects) | The URL is wrong or the server is not ready. Ask your administrator to check the bucket setup |
| The saved token was entered for the previous address | After changing the URL, enter the token again |
| This address is not encrypted (http) | The token is sent unencrypted. Use it on a trusted internal network only |
| An ontology shows "Not published in Studio yet" | Tell the build chat "Publish it", then open the dialog again (chapter 12) |

!!! exercise "Check yourself"
    1. Does the data of `Shipment`, connected as a virtual node, go up to Platform? How do Platform users see it?
    2. You and a colleague upload different projects to the same Supabase, and both use `default` as the project key. What happens?
    3. You have published up to `s3`, and the dialog tells you to pull first. What happened on Platform?

<details class="answer" markdown="1"><summary>Show answers</summary>

1. No. Only the **definitions** of the datasource and the virtual node are uploaded. Platform connects to the source database and reads it directly. For that, a Platform administrator has to enter the datasource password.
2. Platform sees them as one project and the two people's packages get mixed. Every project needs its own key.
3. A data update job on Platform changed nodes or relationships and published `s4`. After you pull and publish, your changes become `s5`.
</details>
