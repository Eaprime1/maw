# Wishing Well: seed intake (design draft)

> **Public repo.** This copy lives in the public maw repo. Anything tossed into this well can be read by anyone. Test with your own seeds only; no guest names, keys, passwords, addresses or location data.

- **Custody stamp:** `202612082219` (Pacific) · `202612090619` UTC
- **Suit / planck:** ♦️ Diamond of Aces (Seed) · 1/3 PLANCK (germ)
- **Status:** DRAFT for Eric's review. Dry run on paper only. Nothing was created, moved or changed in Drive, GitHub, Linear, Slack or anywhere else.
- **Home:** maw repo, branch `wishing-well` (Eric's pick, 2026-12-12: "maw branch with a note that it is public repo. we will be testing it with some of seeds"). Public carbonite of the project-files draft `202612082219_wishing-well_seed-intake_DRAFT.md`.

---

## 1. Where this comes from

**Your ask (Dec 6, Gemini thread 202612021533, exported to Drive as "Custos Journey Management"):**

> "in penumbra stream . create as seed intake system ... a wishing well type ... hope theme. When a seed is contributed we need to create something in return.. it should include ways to keep up with their creation growing. I think think this seeds our hopechest (cedar) concept also all these seeds going into the cedar chest..."

**What changed since (your words in the main chat, Dec 8):**

- The cedar chest is **not** going to penumbra: penumbra "doesn't need more seeds", and "the process of bringing content together is seeding more than we can build".
- The cedar chest seeds are **buds** of the 23rd iteration tree.
- **GitHub branches are primary**; Jira and Linear are carbonites. The 23rd seed lives on the maw repo, branch `23rd-iteration-seed`.

So this draft keeps the wishing well and the hope theme, drops penumbra_stream as an assumed home, and builds in a brake so the well can't out-seed what we can build.

[... Drive folder inventory left out of this public copy; the full draft keeps it ...]

---

## 2. What the intake does, in one paragraph

Someone (you first, later a guest or another navigo) drops a seed into the well with a short wish attached. The well **holds** it; holding is the default, and nothing is planted on arrival. The contributor gets a keepsake back straight away, with a claim code to follow the seed. On your nod (placet), a seed is planted as a bud in the cedar chest and gets a growth log. Every time the bud moves a planck, the log gets one line, and the contributor can see it by their claim code. Seeds you don't plant stay in the well, dated and untouched; nothing is deleted.

---

## 3. The flow (five steps)

```
 1 TOSS        2 HOLD           3 GIFT BACK        4 PLANT (your nod)     5 GROW
 contributor → the well keeps → keepsake returned → bud placed in the  → growth log line
 pastes seed   it, dated        with claim code      cedar chest           per planck move
 + wish        (judicium)       (right away)         (placet)              (Germ → 3/3)
```

1. **Toss.** Paste or type only, no attachments (same rule as the Gates). One seed per toss. The contributor fills the short form in section 4.
2. **Hold.** The toss lands in the well's holding list with its stamp. Status `judicium` (hold). Holding is cheap and safe; this is the brake on over-seeding.
3. **Gift back.** Made at toss time, not at planting, so every contributor gets something even if the seed rests in the well a long while. See section 5.
4. **Plant.** Only you move a seed from well to chest, with `placet`. A seed that needs work gets `emenda` and a note. You can plant several at once, at the pace you choose.
5. **Grow.** A planted bud gets a growth log (section 6). Each planck move adds one dated line. The contributor's claim code shows them the log.

**Brake (for "seeding more than we can build"):** the chest has a soft cap on buds in growth at once (suggest 3, matching the triad; your call). When the cap is full, new seeds still get their keepsake and wait in the well. Later this can read from the saturation tracker task ("htop for the project") so the cap follows how full things are.

---

## 4. The toss form (what a contributor fills in)

Built from the Gates package header and the Chachunk content request template, cut down so a toss takes a minute.

```
WISHING WELL TOSS
Stamp (YYYYMMDDHHMM):
From (public mode: eaprime1 or a navigo name only; no guest names here):
Seed name (a few words):
!! PUBLIC: anyone can read what you paste below. No keys, passwords,
!! addresses, location data or other people's details.
The seed (paste, up to 50,000 characters):
The wish (one or two lines: what you hope it grows into):
Work / Play / Create (pick one, or leave blank):
Anything that must NOT be done with it:
Keep me posted? yes / no
```

Rules on the form:
- No keys, passwords, addresses or location data. The warning sits right above the paste box, as shown.
- While the well lives in this public repo, "From" takes only eaprime1 or a navigo name, and guests do not toss. Once a private home exists, "From" becomes optional for guests, who can stay anonymous and still follow their seed by claim code.
- The well records the choices and the stamp; the seed text itself goes only to the home you pick (Call 1).

---

## 5. What a contributor gets back (the keepsake)

Returned at toss time, as a short card or text they can keep:

```
YOUR WISH IS IN THE WELL
Seed:        <seed name>
Tossed:      <stamp>
Claim code:  WW-<stamp>-<4 letters>
Your wish:   "<their wish line, in their words>"
A first ring: <one line linking their seed to something already growing,
              e.g. "This sits near Seed 01, The Chachunk">
Follow it:   <growth log link, or "send your claim code to the well">
Status:      holding · Germ
```

- **Claim code** is the token idea from the Gates proposal (phase two there). Here it starts simple: stamp plus four random letters, no account needed. The well makes the code, never the contributor, and checks it against every code already issued; on a clash it draws new letters. Before guests are allowed (private home), this moves to a longer random token made by the well.
- **A first ring** is the "something in return": one honest connection to an existing seed, written by the navigo at toss time. It is short on purpose. If nothing fits yet, it says so.
- Phase two ideas (not needed to start): a small generated piece in the hope theme, or the take-away doc from the Gates proposal.

---

## 6. Keeping up with a seed's growth

Each planted bud gets one append-only growth log. Lines are never edited or removed; corrections are new lines.

```
GROWTH LOG · <seed name> · claim WW-<stamp>-<code>
202612xxxxxx  tossed, holding (Germ)            judicium
202612xxxxxx  planted as a bud in the cedar chest  placet
202612xxxxxx  1/3 planck: <one line on what grew>
202612xxxxxx  2/3 planck: ...
202612xxxxxx  3/3 planck: ready for Prima Iteration
```

Ways a contributor can follow it, simplest first:
1. Open the log link on their keepsake (works if the home is a private repo they can see, or a page we publish without the seed text).
2. Send their claim code back to the well and get the latest line (works for anyone, nothing shared).
3. Later: a milestone ping to #custos in Slack when a planck moves (your call; needs the Slack hub).

Planck names stay the ones you already use (Germ, 1/3, 2/3, 3/3, Crystallized), so no new words are added for growth stages.

---

## 7. Where it could live (Call 1)

| Option | Fits | Watch out for |
|---|---|---|
| **A. maw repo, branch `wishing-well`, folder `maw/working/202612121116_wishing-well/`** (chosen) | GitHub primary; maw is the hub; sits on its own branch beside the 23rd seed (`23rd-iteration-seed`). | The maw repo is **public**. Guest names or wishes would be public. Fine for your own seeds only. |
| **B. Its own private repo (for example under the cradle-of-penumbra org idea)** | Guests can contribute without exposure; the chest gets a clean single home. | One more repo to tend; the org isn't set up yet. |
| **C. Drive `hopechest` folder** | Already exists and is private; easy to drop into from the phone. | Drive is not primary any more; growth logs are harder to keep append-only. |
| **D. penumbra_stream (the original ask)** | The Dec 6 vision. | Ruled out by your Dec 8 word that the cedar chest is not going to penumbra. Listed only so the record is complete. |

**My suggestion:** start with **A for your own seeds only** (the dry run below), and pick B before any guest tosses a seed. Drive `hopechest` can hold carbonites. The existing Linear seed-intake skill can mirror each planted bud as a QRU issue if you want Linear as a carbonite.

---

## 8. Dry run on paper (one seed, nothing created)

Using an idea named in your Dec 7 "seeds thoughts" doc (bismuth) as a stand-in:

1. **Toss:** Eric · seed "bismuth stair-step growth" · wish "see if it shapes how buds branch" · Create.
2. **Hold:** stamped, `judicium`.
3. **Keepsake:** claim `WW-202612082219-QKRV` (random letters, checked against issued codes); first ring "sits near the 23rd iteration tree's branch idea (exchange both ways)".
4. **Plant:** waits for your `placet`. Chest cap 3, currently 0, so there is room.
5. **Grow:** first log line written on planting.

The real dry run would do exactly this as files on a scratch branch, with your go.

---

## 9. What this reuses (so nothing is built twice)

| Piece | From |
|---|---|
| Paste only, 50K cap, page keeps no excess, claim code as token | module-intake "Gates" placet proposal (Dec 1) |
| placet / judicium / emenda as statuses | your Latin lexeme list, as used in the after-pass form |
| Stamp, conversation and navigo header lines | after-pass form draft (Dec 4) |
| "What this is NOT" line → "must NOT be done with it" | Chachunk content request template |
| Suit and planck labels; optional Linear mirror | custos seed-intake skill (the copy in the Drive folders) |
| Milestone ping shape | Custos Journey Management, item 10 |

New words in this draft: **wishing well, keepsake, claim code, first ring.** The first three are plain English; "first ring" is the only coined term, and it can go if you'd rather say "first link".

---

## 10. Calls for Eric

1. ~~**Home**~~ Settled 2026-12-12: maw branch, public, tested with your own seeds. Pick a private home (B) before any guest tosses a seed.
2. **Who tosses:** only you and your navigo conversations at first, or guests too? (Guests push us to B.)
3. **Chest cap:** how many buds growing at once? (Suggest 3.)
4. **The gift back:** is one "first ring" line enough to start, or do you want a small hope-themed piece with each keepsake?
5. **Following:** claim code only, or also #custos pings on planck moves?

*Enjoy the journey.*
