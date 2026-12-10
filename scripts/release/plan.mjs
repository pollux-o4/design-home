#!/usr/bin/env node
// 출시 계획 SSoT(ADR-0008): package.json 버전으로 태그를 정하고, 이미 출시된 버전과 형식이 틀린 출시 커밋을 거부한다.
// 릴리스 PR(CI)은 버전만, main 푸시(Deploy)는 squash 커밋 제목·본문까지 확인한다.
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

export const releaseTitle = (version) => `release: Design Home ${version}`;

export function planRelease({ version, tags, message }) {
  if (!/^\d+\.\d+\.\d+$/u.test(version ?? "")) {
    throw new Error(`package.json 버전(${version})이 x.y.z 형식이 아니다.`);
  }
  const tag = `v${version}`;
  if (tags.includes(tag)) {
    throw new Error(`${tag}은 이미 출시됐다. dev에서 package.json 버전을 올린 뒤 main에 병합한다.`);
  }
  if (message === undefined) return { version, tag, notes: "" };

  const [subject = "", ...rest] = message.split("\n");
  if (subject.trim() !== releaseTitle(version)) {
    throw new Error(
      `출시 커밋 제목은 "${releaseTitle(version)}"이어야 한다(현재: "${subject.trim()}").`,
    );
  }
  const notes = rest.join("\n").trim();
  if (notes === "")
    throw new Error("출시 커밋 본문(Release 노트)이 비어 있다. 사용자가 볼 변경을 한 줄씩 적는다.");
  return { version, tag, notes };
}

const invokedPath = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";

if (import.meta.url === invokedPath) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  const { version } = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
  const tags = git("tag", "--list", "v*").split("\n").filter(Boolean);
  const message = process.argv.includes("--commit") ? git("log", "-1", "--format=%B") : undefined;
  try {
    const plan = planRelease({ version, tags, message });
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, `version=${plan.version}\ntag=${plan.tag}\n`);
    }
    if (process.env.RELEASE_NOTES_FILE)
      appendFileSync(process.env.RELEASE_NOTES_FILE, `${plan.notes}\n`);
    console.log(plan.tag);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
