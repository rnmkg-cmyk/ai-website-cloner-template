@AGENTS.md

# Claude Code固有

- Claude Code agent teamsを起動する場合は、teammateごとにworktree branchを分け、最後に競合を解消して統合する。
- `.claude/skills/clone-website/SKILL.md`を編集した後は、`node scripts/sync-skills.mjs`で各プラットフォーム向けファイルを再生成する。
