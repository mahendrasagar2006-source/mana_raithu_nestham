import { cacheLife } from "next/cache";

export async function getNow(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Date.now();
}
