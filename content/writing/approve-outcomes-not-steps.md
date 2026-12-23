---
title: "Approve Outcomes, Not Every Step"
slug: "approve-outcomes-not-steps"
date: "2026-12-23"
kind: "article"
summary: "I moved my coding agent’s approval gates from individual commands to the diff and the decisions about what to merge, publish, or save. The agent’s access stayed the same."
tags: [Coding Agents, Agent Engineering]
draft: false
---

I used to approve every step my coding agent took, even commands that only read files. I couldn’t keep interrupting my work to approve actions that told me so little about the change I would eventually review.

After enough prompts for routine reads, clicking Approve becomes a reflex. That makes it easier to miss the request that deserves a closer look. And if I step away, the agent can’t get past its next prompt without me.

Now I review the diff or pull request against what I asked for. Once I can see the result, I decide whether it should be merged, published, or saved.

## Three ways to place the gate

Approving every step gives me a chance to stop each command before it runs. It also means I’m judging commands in isolation. I can approve every file read and still find out at the end that the agent solved the wrong problem.

Full access without gates lets the agent keep working without waiting on me. It can act on anything the process can reach. If it sends data or changes a shared system, reviewing the diff afterward won’t bring the data back or necessarily undo the change.

With gates at the outcome and an enforced boundary around execution, the agent can read, edit, and test within that boundary. I’d review the full change against the task, and actions outside the boundary would need separate permission. Set the boundary too narrowly and routine work stops again. Set it too broadly and the agent can do things I meant to review first.

I’ve moved my review to the outcome, but my current setup still doesn’t restrict the agent’s access to a particular folder. A clean diff won’t tell me which other files the agent read or whether it sent data somewhere.

## Review before an action crosses a boundary

In [Running Codex safely at OpenAI](https://openai.com/index/running-codex-safely/), OpenAI separates what Codex can do from when it has to ask. The execution environment defines where Codex can write, which paths stay protected, and whether it can reach the network. The approval policy decides when Codex needs permission to go beyond those limits.

OpenAI’s [Auto-review of agent actions without synchronous human oversight](https://openai.com/safety-alignment/auto-review/) describes how a separate agent reviews those requests. It considers what the user authorized, what the policy allows, and what the action could do. That makes sense to me because it keeps a check at the boundary without making a person answer every request.

OpenAI reports that Codex sessions in Auto-review mode stopped for human approval roughly 200 times less often than in manual approval mode. That’s a result from OpenAI’s deployment. I wouldn’t assume the same reduction with my tasks and permissions. OpenAI also points out that Auto-review can make mistakes and only sees requests to act outside the boundary.

## Where I’d put the gates

I’d use the same questions in any agent-assisted development workflow, whatever the domain:

- Can I undo the action? Rolling back an edit in a worktree is different from recalling data that already left the machine.
- How far can the effect reach? An edit can stay local, while a push or publish can affect other people or trigger automation.
- What can the process access if it makes a mistake? I look at the folders, credentials, and services the process can reach, not only what I asked it to touch.

For an agent asked to prepare a change in a repo, I’d start with rules like these:

| Action | Leaves the machine? | Can I undo it? | Rule |
| --- | --- | --- | --- |
| Read a file in the assigned repo | No | No state change | Allow |
| Edit a tracked file in a separate worktree | No | Yes | Allow |
| Delete an untracked project file with no backup | No | No | Ask |
| Push a branch or publish an artifact | Yes | Not reliably once others can see it | Ask |
| Send credentials or private files to an unauthorized destination | Yes | No | Deny |

With those rules, the agent can prepare the diff without waiting for me. If it wants to push, I’d check the branch and the destination before allowing it. The same rules would stop a local deletion for review, even though nothing leaves the machine.

I keep approval at the outcome because I don’t yet have a workflow I’d trust to run fully on its own. If rejecting the PR can’t undo the harm from an action, I want the environment to block it unless it’s authorized.
