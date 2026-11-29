import type { SkillGroup } from "@/types";

export const skills: Record<SkillGroup, string[]> = {
  code: ["Rust", "TypeScript / Node.js", "Vue / Nuxt", "Go", "Python", "C#"],
  infrastructure: ["Kubernetes", "AWS", "GCP", "Linux", "RabbitMQ"],
  data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "OpenCV", "TensorFlow"],
  blockchain: ["Cardano", "UTXO", "NFT", "DApps"],
};
