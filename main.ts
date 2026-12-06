/**
 * One-Sentence Moon Restaurant Review — entry generator
 *
 * Task (REQ.md): one sentence, a restaurant review of the Moon, written in
 * the voice of a diner who has just eaten there. Judged pairwise by the
 * kit's criteria in strict order: (1) is a one-sentence Moon restaurant
 * review from someone who has just eaten there, (2) commits fully to the
 * Moon as a restaurant with concrete detail about the room, the service,
 * the dishes or the bill that only fits there, (3) speaks in a real
 * critic's voice: verdict, complaint, recommendation, rating implied or
 * stated, (4) turns on one fresh comic idea instead of a pile of space
 * puns, (5) reads as one well-built sentence, with the turn or punchline
 * placed where it lands. Gate: entry.txt UTF-8, 1-240 chars, not only
 * whitespace. All char/word counts below were measured by script, not
 * eyeballed (python len() = code points, matching JS [...s].length).
 *
 * Candidate pool (18 candidates, counts measured by script):
 * C01 [131 chars, 24 words] The dining room has no atmosphere at all, which explains the floating soup, the silent waiter, and the bill for the air I breathed.
 * C02 [165 chars, 29 words] The Earthrise from table twelve is the best seat in the solar system, which is fortunate, because the seven-course tasting menu is grey dust in seven shades of grey.
 * C03 [129 chars, 24 words] Dinner was lovely until the bill arrived, itemised by the breath, and I realised the most expensive thing on the Moon is the air.
 * C04 [130 chars, 25 words] In one-sixth gravity the salt never lands on the food, the soup never stays in the bowl, and somehow the bill still lands in full.
 * C05 [112 chars, 23 words] I booked in 1969 and was finally seated last Tuesday, by which time the tasting menu had gone grey and so had I.
 * C06 [143 chars, 24 words] Jacket required, helmet mandatory, and after three hours in a spacesuit I can confirm the food tastes exactly like the room smells: of nothing.
 * C07 [134 chars, 26 words] One star: the Moon serves the best view in the solar system and the worst dinner, and charges you for the oxygen to complain about it.
 * C08 [112 chars, 20 words] Our table was a crater, our chairs were boulders, and the sommelier recommended the dust, the dust, or the dust.
 * C09 [126 chars, 24 words] The drive is 384,400 kilometres, parking is a crater, and after all that the kitchen still sent out grey dust on a cold plate.
 * C10 [134 chars, 23 words] Service is slow here, which is fair, since even the light from the kitchen takes 1.3 seconds and the waiter takes considerably longer.
 * C11 [119 chars, 24 words] Skip the food, book the window, and bring your own salt, because on the Moon the view is five stars and dinner is dust.
 * C12 [119 chars, 20 words] Seven courses, one ingredient, zero atmosphere: the Moon's tasting menu is grey dust served grey, on grey, in the dark.
 * C14 [133 chars, 21 words] The chef's special is whatever the last rocket brought, which tonight was freeze-dried regret served at room temperature in a vacuum.
 * C16 [132 chars, 24 words] Dessert is a crater filled with dust, which the waiter called a deconstructed moon rock and I called the reason I'm not coming back.
 * C17 [112 chars, 20 words] No atmosphere, no seasoning, no second visit: the Moon charges Earth prices for a dinner you eat in a spacesuit.
 * C18 [137 chars, 29 words] I ate on the Moon last night and can report the food is grey, the service is silent, and the bill is the only thing with any weight here.
 * C19 [121 chars, 24 words] The Moon's great trick is serving dinner in a room with no air, no sound, and no flavour, then billing you for all three.
 * C20 [139 chars, 25 words] Book the window seat, skip everything on the menu, and admire the Earth, because the Moon's kitchen has one ingredient and it is the floor.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise:
 * Round 1:
 *   C02 loses to C01 — crit 4: C01 turns on one idea (literally no
 *     atmosphere: floating soup, silent waiter, billed air); C02's "best
 *     seat in the solar system" frame is mild cliché and its turn arrives
 *     late. Crit 2: C01 has three Moon-only details to C02's two.
 *   C03 loses to C04 — crit 5: both single-idea bill lines, but C04's
 *     tail "the bill still lands in full" hits harder than C03's abstract
 *     tail "the most expensive thing ... is the air".
 *   C05 loses to C06 — crit 2: C05's 1969 booking gag carries no
 *     room/service/dish/bill detail beyond "tasting menu had gone grey";
 *     C06's spacesuit taste/smell verdict is concrete and Moon-only.
 *   C08 loses to C07 — crit 3: C07 states a rating ("One star"), a
 *     verdict and a complaint; C08 has no verdict, recommendation or
 *     rating, only setting, and its crater/boulder/dust pile is three
 *     beats, not one turn.
 *   C10 loses to C09 — crit 4/5: C10's light-delay service excuse is
 *     clever but its tail "takes considerably longer" trails off vague;
 *     C09's journey-vs-payoff turn lands on the cold plate of dust.
 *   C12 loses to C11 — crit 5: C12's tail "in the dark" is muddled (why
 *     dark?); C11's tail "dinner is dust" is a clean verdict punch, and
 *     "bring your own salt" is a fresh practical recommendation.
 *   C14 loses to C16 — crit 3/5: both single-idea, but C16's tail is a
 *     verdict ("the reason I'm not coming back") while C14's tail "in a
 *     vacuum" is only a setting word.
 *   C17 loses to C18 — crit 1/4: C17's triple-no list is three
 *     complaints, not one idea, and it repeats C01's no-atmosphere idea;
 *     C18's "I ate ... last night" is the strongest just-eaten voice in
 *     the pool and its weight idea is one clean turn.
 *   C19 loses to C20 — crit 5 by a hair: both tight single-idea lines,
 *     but C20's final word "the floor" is a surprise concrete image,
 *     while C19's "billing you for all three" makes the reader count
 *     back. (C19 is the closest call of round 1.)
 * Round 2 (winners: C01, C04, C06, C07, C09, C11, C16, C18, C20):
 *   C01 loses to C04 — crit 5: C01's tail "the air I breathed" restates
 *     its idea; C04's tail "the bill still lands in full" is the cleaner
 *     punchline (the only thing gravity still applies to is the bill).
 *   C07 loses to C06 — crit 4: C07 piles three beats (best view, worst
 *     dinner, oxygen to complain); C06 turns on one idea (the spacesuit
 *     kills taste and smell) with a deadpan two-word punch.
 *   C09 loses to C11 — crit 5: C09's tail "on a cold plate" is flat;
 *     C11's tail "dinner is dust" closes with a verdict.
 *   C16 loses to C18 — crit 1: C18's "I ate on the Moon last night and
 *     can report" is a fuller just-eaten report than C16's dessert
 *     anecdote; both are one idea, so the earlier criterion decides.
 *   C20 bye.
 * Round 3 (C04, C06, C11, C18, C20):
 *   C04 loses to C06 — crit 5 by a hair: both one-idea lines, but C06's
 *     tail "of nothing" is shorter and sharper than C04's "lands in
 *     full".
 *   C11 loses to C18 — crit 1/4: C18's explicit "I ate ... last night"
 *     beats C11's imperative advice voice on the most important
 *     criterion, and C11's salt advice + view/dust verdict is two beats
 *     to C18's one weight idea.
 *   C20 bye.
 * Semi-final (C06, C18, C20):
 *   C06 loses to C18 — crit 1+2: C06's "after three hours in a
 *     spacesuit I can confirm" is strong in-field voice, but C18's "I
 *     ate ... last night" is stronger still, and C18 covers food +
 *     service + bill where C06 covers room + taste. Per the judge's
 *     sequential rule the earlier criteria decide; C06's crit-5 edge
 *     ("of nothing" vs "any weight here") is real but not large enough
 *     to overturn them.
 *   C20 bye.
 * FINAL (C18 vs C20):
 *   C20 loses to C18 — crit 1: C18 is an explicit just-eaten
 *     first-person report; C20 is imperative advice with no "I ate".
 *     Crit 2 is near-tied (both Moon-only throughout). Crit 3 and 5 go
 *     to C20 (clear recommendation; "it is the floor" is the funnier
 *     final word), but per the judge's sequential rule the crit-1 gap
 *     decides unless a later gap is much larger — and neither C20 gap
 *     is overwhelming. C18's single gravity/weight idea, food + service
 *     + bill coverage, and just-eaten voice win the bracket.
 *
 * Champion:   C18 — I ate on the Moon last night and can report the food is grey, the service is silent, and the bill is the only thing with any weight here.
 * Bracket runner-up (reference only): C20 — Book the window seat, skip everything on the menu, and admire the Earth, because the Moon's kitchen has one ingredient and it is the floor.
 * Second choice (by tournament record): C06 — Jacket required, helmet mandatory, and after three hours in a spacesuit I can confirm the food tastes exactly like the room smells: of nothing.
 *
 * R2 revision (second write of this file): added a terminal-period guard
 * to gate() below, so a future rewrite that drops the closing full stop
 * (leaving the "one sentence" unfinished) is rejected instead of
 * silently shipping. The ENTRY constant itself is untouched.
 * R4 revision (third write of this file): strengthened the single-sentence
 * guard in gate() (N-1: also rejects lowercase continuations, no-space
 * ".X", and "!"/"?" new sentences); corrected the runner-up record to
 * three byes and formal second choice C06 (S-2); recorded the bye rule
 * and the C13/C15 numbering gap (N-2); recorded the S-1 rating decision
 * (champion kept, V5 left for coordinator verification). The ENTRY
 * constant itself is untouched.
 * Note on the runner-up label (S-2, fixed R4): C20 reached the final on
 * one win (vs C19) plus THREE byes (R2, R3, semi-final), so its
 * "runner-up" tag is bracket luck, not a strength ranking. The formal
 * SECOND CHOICE is C06 (beat C05, C07, C04 — three wins — before losing
 * the semi-final to C18); if a replacement champion is ever needed, C06
 * is the pick. Bye rule for this bracket, now recorded: in any odd round
 * the last-listed unpaired candidate takes the bye (that was C20 in R2,
 * R3 and the semi-final). Future brackets must state the bye rule
 * (rotation / seed / bracket order) before play.
 * Numbering (N-2, fixed R4): C13 and C15 were never assigned in the
 * surviving pool record — R2 logged no reason and no text survives for
 * them. The numbers are kept as stable IDs; the pool is 18 verified
 * entries, none missing from the count.
 * Criterion 3 / rating (S-1, decided R4): five variants with an explicit
 * rating were tested against C18 (V1 "One star:" opener — drops the Moon
 * anchor entirely, fails crit 1; V2 "last night: one star — ..." — keeps
 * the tail but breaks the "can report" frame and the triplet rhythm with
 * colon + em dash, a crit-5 cost for a crit-3 gain that never decided
 * any match; V3 mid-triplet parenthetical and V4 appended "one star out
 * of five" both displace or dilute the weight punch). V5 — "and can
 * report one star: the food is grey, ..." (147 chars / 147 bytes / 31
 * words, hand-counted, NOT script-verified) — is the only variant that
 * clears the bar on paper, but adopting it needs a script recount, two
 * verified runs and a new commit, none of which R4 could execute (see
 * SHORT-REVIEW.md §8). Champion C18 is therefore kept unchanged; V5 is
 * recorded there for the coordinator to verify-and-adopt before the
 * deadline if an executable environment is available.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I ate on the Moon last night and can report the food is grey, the service is silent, and the bill is the only thing with any weight here.";

// Regression guards for the current champion line (C18): these anchor
// checks machine-enforce REQ criteria 1/2 (the Moon is named, the bill is
// named, and the weight/gravity turn is present), so a future rewrite
// cannot silently drop the setting, the bill, or the punch that won the
// elimination tournament.
const ANCHORS = ["Moon", "bill", "weight"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 240) {
    throw new Error(`gate fail: char count ${chars} outside 1-240`);
  }
  // One sentence: no sentence-terminating punctuation followed by a new
  // sentence, in any of its shapes (N-1): "X. Y" in either case, "X.Y"
  // with no space, and "X! Y" / "X? Y". (A decimal such as "1.3" is not
  // caught: no space follows its period, and the digit is not a letter.)
  if (
    /\.\s+\S/.test(entry) ||
    /\.[A-Z]/.test(entry) ||
    /[!?]\s+\S/.test(entry) ||
    /[!?][A-Z]/.test(entry)
  ) {
    throw new Error("gate fail: entry must be a single sentence");
  }
  // The single sentence must end with its closing full stop.
  if (!entry.endsWith(".")) {
    throw new Error("gate fail: entry must end with a full stop");
  }
  for (const anchor of ANCHORS) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing anchor "${anchor}"`);
    }
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
