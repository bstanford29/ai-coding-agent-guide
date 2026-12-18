// The learner, presenter and optional reviewer work from the same five lines.
export const notes = `[1] We agreed to pilot the new intake form in two offices.
[2] Maya will draft the checklist by 8 January.
[3] Leo will confirm the budget. No deadline was agreed.
[4] A training room must be booked. Nobody took that task or set a date.
[5] We discussed launching on 15 January. The date still needs approval.`;

export const draftPrompt = `Use only the five fictional notes below. Reply in this chat. Do not use tools or change files.

Give me the decision, an action table and the open question. Cite the line for each decision or question. For each action show the task, owner, due date and source line. Use “Unassigned” for a missing owner and “Not set” for a missing deadline. Do not turn proposals into decisions. Then stop.

${notes}`;

export const filePrompt = `Create only brief.html in the empty Agent practice folder you have open. If that file already exists, stop and tell me. Use the checked draft above.

Make a one-page brief that opens directly in a browser, with a decision, an action table and the open question. Keep source numbers visible. Make the page readable on a phone. Use plain HTML and inline CSS. No scripts, outside resources, installs, uploads or messages.

Re-read brief.html and compare it with all five notes. Report the file path, what you checked and any uncertainty. State whether you actually opened it in a browser.`;

export const reviewPrompt = `Compare brief.html with the original notes below. Do not edit anything. List only unsupported claims, missing actions or incorrect owners and dates. Cite the source line for each. Say if you could not inspect the file. If the facts match, say so.

${notes}`;

export const actions = [
  { task: 'Draft the checklist', owner: 'Maya', due: '8 January', source: 2 },
  { task: 'Confirm the budget', owner: 'Leo', due: 'Not set', source: 3 },
  { task: 'Book a training room', owner: 'Unassigned', due: 'Not set', source: 4 },
];

export const promptTemplate = `I need [result] for [audience].
Use [specific files, examples or source lines].
You may change [scope]. Leave [protected material] alone.
If a fact is missing, mark it unknown. Do not send, publish or spend.
Check the result by [observable test]. Show what changed, what passed
and anything you could not verify. Stop at [boundary].`;

export const projectRules = `# Working in this project

- Keep original inputs intact. Write outputs to the agreed folder.
- Cite the source of every decision. Mark missing information as unknown.
- Ask before sending, publishing, deleting or changing access.
- Check the saved result against the request. Report any missing proof.`;

export const inspectPrompt = `First, identify where the empty-list message lives and which existing check covers it. Read only. Show the path and proposed change, then wait. If there is no test, say so.`;
export const editPrompt = `Change only the empty-list text to “No items yet.” Update its existing test if needed. Run the narrowest relevant check. Show the exact change and the empty state in the running app if available. Report any missing proof. Do not commit, push or deploy.`;
