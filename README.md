<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./midnight.svg">
  <img alt="tanishq — a Delhi Metro train crossing the city after school" width="100%" src="./sunset.svg">
</picture>

I’m building [Topperly](https://topperly.app/), an AI tutor for the same board exams I’m studying for. I also run student hackathons with [Project GRID](https://projectgrid.org/).

I like giving ChatGPT, Claude and Gemini the same bug to see whose patch I’d actually merge. Your turn.

### Would you merge this?

You close **Mail** and **Music**, open **New idea**, then hit **Undo**. Here’s the proposed fix.

```js
function undo(currentTabs, snapshotBeforeClose) {
  return [...snapshotBeforeClose]
}
```

<details>
<summary>🟢 &nbsp; Merge it</summary>

**You just lost New idea.** The two closed tabs come back, so the obvious test passes. But the patch replaces the entire window, including everything you did after the close.

</details>

<details>
<summary>🟠 &nbsp; Request changes</summary>

**Good catch.** The function never reads <code>currentTabs</code>. Start with the tabs still open and reinsert only the ones that action closed. If I already reopened Mail, don’t give me a second copy.

</details>

[Try the bug locally](https://github.com/tanishqagg-dev/tanishqagg-dev/blob/main/undo.mjs) · [Send me a harder one](https://x.com/agg_tani)
