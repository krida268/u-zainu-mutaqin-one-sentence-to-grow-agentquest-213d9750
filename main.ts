import { mkdirSync, writeFileSync } from "node:fs";
const questPitch = "Each badge mint unlocks one invite: when your invitee completes their first check-in, you both mint a matched pair badge and start a shared 7-day streak, so every mint recruits a new daily checker.";
const questDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(questDir, { recursive: true });
writeFileSync(`${questDir}/entry.txt`, questPitch + "\n");
