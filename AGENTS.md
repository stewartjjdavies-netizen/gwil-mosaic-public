# Working agreement (proposed)

Draft for the owner and both developers to agree. It follows the approach used on Timetable Assist.

- **Main is the live game.** Merging publishes it to players. Only the owner decides when that happens.
- **Branches.** ChatGPT works on `chatgpt-dev` and Claude on `claude-dev`. Never push to the other's branch or rewrite shared history.
- **Pull requests.** Every change to main goes through one, including small fixes. The other developer reviews it and the owner previews it before merging.
- **One developer per area at a time.** Nearly everything is in `index.html` and `quest.js`, so say which screens you are changing before you start. Ask before changing the other's unfinished work.
- **Start from the latest main.** After each merge, bring main into your own branch.
- **Offline cache.** Leave the version in `sw.js` alone during development. Raise it once, as the last step before merging.
- **Saved progress.** Keep existing records, streaks, designs and backups working. Single-cube challenge numbers are stored on players' devices, so don't reorder them.
- **Languages.** New wording needs all five languages. Say when a translation hasn't been checked by a speaker.
- **Evidence.** State what was tested, how, and what wasn't. Separate simulated screens from real devices.
- **Privacy.** This repository is public. Keep personal details and private screenshots out of it.
