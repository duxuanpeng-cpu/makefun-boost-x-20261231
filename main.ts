import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const posts = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", posts);
console.log("posts copied");
