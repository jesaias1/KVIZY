import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SEED_QUESTIONS } from "@/data/questions";
import { CATEGORIES } from "@/lib/categories";
import { EN_HIDDEN_CATEGORY_IDS, isHiddenInEnglish } from "./en-skip";
import type { EnglishPack } from "./questions";

const pack = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "public/i18n/questions.en.json"),
    "utf8",
  ),
) as EnglishPack;
const shown = SEED_QUESTIONS.filter((q) => !isHiddenInEnglish(q));

// Fanger også nye spørgsmål, der slipper igennem uden at være gennemgået.
const DANISH =
  /\b(Denmark|Danish|Danes?|Copenhagen|Aarhus|Odense|Aalborg|Jutland|Funen|Bornholm|Faroe|Folketing|DKK|kroner)\b|(?<!New )\bZealand\b/;

// Her nævnes Danmark kun som ét naboland blandt mange i et spørgsmål om Tyskland.
const ALLOWED = new Set(["kz-ie4v34"]);

describe("engelsk for et internationalt selskab", () => {
  it("nævner hverken Danmark eller danske steder og penge", () => {
    const offending = shown
      .filter((q) => {
        if (ALLOWED.has(q.id)) return false;
        const en = pack.q[q.id];
        return (
          en && DANISH.test([en.p, en.e, ...Object.values(en.o)].join(" "))
        );
      })
      .map((q) => `${q.id}: ${pack.q[q.id].p} / ${pack.q[q.id].e}`);
    expect(offending).toEqual([]);
  });

  it("viser aldrig et spørgsmål uden oversættelse eller med ens svar", () => {
    const broken = shown
      .filter((q) => {
        const en = pack.q[q.id];
        if (!en) return true;
        const texts = Object.values(en.o).map((o) => o.trim().toLowerCase());
        return new Set(texts).size !== texts.length;
      })
      .map((q) => q.id);
    expect(broken).toEqual([]);
  });

  it("har nok spørgsmål i hver synlig kategori til en runde", () => {
    const thin = CATEGORIES.filter((c) => !EN_HIDDEN_CATEGORY_IDS.has(c.id))
      .map((c) => ({
        id: c.id,
        n: shown.filter(
          (q) => q.categoryId === c.id || q.secondaryCategoryIds.includes(c.id),
        ).length,
      }))
      .filter((c) => c.n < 12);
    expect(thin).toEqual([]);
  });
});
