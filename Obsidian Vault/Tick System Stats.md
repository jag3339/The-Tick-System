# Core Combat Mechanics

> **Weapon Systems:** [[Guns]] | [[Hybrid stats]]  
> **Character Data:** [[Sample Stat Blocks]] | [[Sample Data Tables]]  
> **Database Schema:** [[Database Tables]]

## Core Stat Definitions

- STR: lbf to inflict damage. If it exceeds the lbf threshold of the target's def, the damage equals their difference
- DEF: lbf to resist damage. Can't be hurt if the threshold won't break
- SPD: mph of maximum movement speed. Can add to total damage
- REA: ms, µs, ns to react to stimuli. Can help DEF by offsetting the lbf, minimizing the damage. Or just dodging the attack entirely.
- END: Damage reduction. When the threshold breaks, how much can you take?
- VP: Verity pool. How much verity do you have?
- VC: Verity control. What percentage of efficiency can you use your verity with?
- CUT: psi of weapon or bullet. How sharp is it? SPD factors in as well.
- STAM: Stamina. 
- LP: Life pool.
- INTENT: Percentage of effort, uses less STAM the less effort is put in

Substats:
- DODGE: SPD and REA
- CUT RES: psi that your armor can take before being sliced into two



Defense Flow – “Can You Hurt Me?”

**Step 1 – DEF Check:**
- Compare attacker’s **STR (force)** vs. defender’s **DEF (force threshold)**.
- If STR ≤ DEF → no END damage (bullets ping off armor).
- If STR > DEF → excess force = raw damage potential.

**Step 2 – Dodge Score Check (REA + SPD):**
- If defender’s **REA** beats the attack’s _reaction threshold_ **and** their **SPD** can move them out of line in time → avoid entirely.
- If not → offsetted damage from the difference of the defender's REA and the attacker's SPD applies (modified by END).

**Step 3 – END & DUR Check:**
- Apply **END** (percentage damage reduction).
- Subtract result from **DUR (energy absorption)**.
- When DUR hits 0 → incapacitation/death.



Example Weapon PSI Ratings
- Kitchen knife (sharp): ~2,000 PSI
- Katana (very sharp): ~4,000 PSI
- Modern AP sniper round: ~25,000 PSI
- Ascendant-tier Verity blade: 100,000+ PSI

> 🎯 **See Full Weapon Database:** [[Sample Data Tables#Weapon Arsenal]] includes everything from Combat Dagger (70,000 PSI) to Cataclysm (28.8M PSI)

Example CUT RES Ratings
- Ember leather armor: ~500 PSI
- Oathbound plate: ~5,000 PSI
- Vowguard advanced composite: ~20,000 PSI
- Ascendant/Disciple armor: 80,000+ PSI

> 🎯 **Complete Armor Database:** See [[Database Tables#Armor Table]] for full armor specifications and tier progressions

Attack Resolution Flow
1. **Impact Check:**  
    If STR < DEF, no blunt damage.

2. **Penetration Check:**  
    If Weapon PSI > CUT RES, armor is bypassed.
    
3. **Dodge Check:**  
    REA + SPD vs. projectile/strike timing.
    
4. **Endurance Reduction:**  
    Apply END% to final DUR damage.
    

### **Force vs. Pressure**

- **Force (lbf or kN)** → How _hard_ you’re hitting.
    
    - Think sledgehammer, wrecking ball.
        
    - Good for crushing, breaking, knocking back.
        
- **Pressure (PSI)** → How much force is concentrated into a small area.
    
    - Think scalpel, needle, katana.
        
    - Good for slicing, piercing, cutting.
        

**Pressure = Force ÷ Contact Area**

That’s why:

- A heavy hammer (huge force, big contact area) smashes but doesn’t cut.
    
- A fine-tipped blade (smaller force, tiny contact area) slices deep even without massive muscle behind it.



### **In-World Example**

**Vowguard Armor:**

- DEF (force threshold) = 3,000 lbf
    
- CUT RES (pressure threshold) = 20,000 PSI
    

**Scenario A — Blunt Strike:**

- STR = 2,000 lbf → Can’t beat DEF → no damage.
    

**Scenario B — Sword Swing:**

- STR = 1,500 lbf but blade edge is 0.01 in² contact area →  
    Pressure = 1,500 ÷ 0.01 = 150,000 PSI → **Easily bypasses CUT RES**, penetration occurs.
    

---
Unified attack resolution:

- Step 1: Can I crush you? (**Force vs DEF**)
    
- Step 2: Can I cut/pierce you? (**PSI vs CUT RES**)
    
- Step 3: Can I even touch you? (**REA + SPD Dodge**)
    
- Step 4: Can you shrug it off? (**END & DUR**)

## **Unified Attack Resolution – Step by Step**

### **Step 0 — Context**

Before rolling anything, you already know:

- **Attacker’s STR** (force in lbf or kN)
    
- **Attacker’s Weapon PSI** (sharpness/penetration)
    
- **Defender’s DEF** (force threshold)
    
- **Defender’s CUT RES** (pressure threshold)
    
- **Defender’s REA & SPD** (dodge ability)
    
- **Defender’s END & DUR** (damage reduction & HP)
    

---

### **Step 1 — Impact Check (Force vs DEF)**

- If **STR ≤ DEF** → no blunt damage (attacks bounce off).
    
- If **STR > DEF** → _Excess Force_ = STR – DEF → potential blunt damage amount.
    

---

### **Step 2 — Penetration Check (PSI vs CUT RES)**

- If **Weapon PSI > CUT RES**, armor is bypassed → DUR damage applies _regardless_ of DEF result.
    
- This allows low-force but extremely sharp weapons (e.g., high-tech mono-edge blades, Verity weapons) to still be lethal.
    

---

### **Step 3 — Dodge Window Check (REA + SPD)**

- Determine **reaction window** based on attack type (bullet, sword swing, beam, etc.).
    
- If REA is fast enough **and** SPD can move them clear in that time → dodge successful, no END/DUR damage taken.
    
- Formula example: 
	- Dodge Score = (REA factor x SPD factor) vs attacker's SPD
	- this ensures speedsters can live without armor, but slow tanks can't unless they have an unreal amount of LP

### **Step 4 — Endurance Mitigation (END%)**

- Apply END% reduction to any DUR damage that got through.
    
- END = how much of the blow you can “fight through” without losing combat effectiveness.
    

---

### **Step 5 — Durability Check (DUR in kJ)**

- Subtract remaining damage (converted to kJ) from DUR.
    
- DUR = total energy you can absorb before defeat.
    
- When DUR ≤ 0 → incapacitation or death.
    

---

## **Example — The Hunter vs. the Vowguard**

**Hunter:**

- STR: 1,200 lbf
    
- Weapon PSI: 35,000 PSI
    

**Vowguard:**

- DEF: 3,000 lbf
    
- CUT RES: 20,000 PSI
    
- REA: 80 ms, SPD: 67 mph (water-run)
    
- END: 30%
    
- DUR: 8 kJ
    

**Resolution:**

1. STR 1,200 < DEF 3,000 → blunt force fails.
    
2. PSI 35,000 > CUT RES 20,000 → penetration!
    
3. Vowguard REA/SPD check vs. bullet speed — fails due to distance.
    
4. END 30% cuts damage from 4 kJ → 2.8 kJ.
    
5. DUR 8 – 2.8 = 5.2 kJ → still in the fight, but armor is breached.
    

---

## **Why This Works**

- Makes **armor** and **dodging** separate but equal defense routes.
    
- Lets **tech or Verity** bypass raw DEF — “sharp beats strong” if the PSI is high enough.
    
- Preserves cinematic archetypes:
    
    - **Tanks** → high DEF + END + DUR
        
    - **Speedsters** → high REA + SPD
        
    - **Armor-piercers** → high Weapon PSI
        
    - **Glass Cannons** → high STR/PSI, low DEF/DUR

## **Crown Eclipse – Master Tier Combat Stats**

|Tier|SPD (mph / ft per 6s)|STR (lbf / kN)|DEF (lbf / kN)|CUT RES (PSI)|Weapon PSI Range*|REA (ms)|VRT (% Stability)|END (%)|DUR (kJ)|Notes|
|---|---|---|---|---|---|---|---|---|---|---|
|**Ember** _(Avg Human)_|12 / 106|150 / 0.67|100 / 0.45|500|100–1,000|250|5–10|5|0.3|Civilian baseline; pistols, crude blades|
|**Oathbound** _(Peak Human)_|28 / 246|500 / 2.22|400 / 1.78|5,000|500–5,000|150|15–25|10|0.8|Elite soldier; high-grade armor, pro marksman|
|**Vowguard**|67 / 590|3,000 / 13.34|2,500 / 11.12|20,000|5,000–50,000|80|40–60|30|8|Water-run threshold; composite armor; Verity sidearms|
|**Ascendant**|200 / 1,760|12,000 / 53.38|10,000 / 44.48|80,000|50,000–250,000|20|70–90|50|60|Island-to-island strike; mono-edge Verity weapons|
|**Disciple**|600 / 5,280+|60,000+ / 266+|50,000+ / 222+|250,000+|250,000–1M+|<5|95–100|

## **How to Read This in Combat**

1. **Impact Check (STR vs DEF)** → Can they crush you?
    
2. **Penetration Check (Weapon PSI vs CUT RES)** → Can they pierce you?
    
3. **Dodge Check (REA + SPD)** → Can you even touch them?
    
4. **Endurance (END)** → Can they shrug off the hit?
    
5. **Durability (DUR)** → How much can they absorb before going down?
    

---

### **Example 1 — Ember vs Vowguard**

- Ember pistol: ~2,500 PSI, ~300 lbf
    
- Vowguard DEF: 2,500 lbf → **blocks force**.
    
- Vowguard CUT RES: 20,000 PSI → **no penetration**.
    
- Result → Ember can mag-dump without scratching armor.
    

---

### **Example 2 — Ascendant vs Vowguard**

- Ascendant mono-edge sword: ~150,000 PSI, STR ~8,000 lbf
    
- Vowguard DEF: 2,500 → **blunt damage goes through**.
    
- Vowguard CUT RES: 20,000 → **armor sliced like paper**.
    
- Result → Vowguard gets wrecked in one or two decisive cuts.
    

---

### **Example 3 — Speedster Disciple vs Ascendant**

- Disciple REA 4 ms + SPD 600 mph → can dodge most melee and even close-range bullets.
    
- Even without armor, hits almost never land — fights are about _forcing them into positions where speed is useless_.



## **REA → Foresight Evolution**

We can build this into the system as a natural progression:

1. **REA (Reaction Time)** – How fast you physically respond to stimuli.
    
    - Ember → Disciple scale we already have.
        
    - Physical speed, instinct.
        
2. **Prediction** _(REA + experience)_ – You read body language, foot placement, weapon angle.
    
    - Lets you start moving _before_ the strike happens.
        
    - Counter to speedsters who rely on outpacing reactions.
        
3. **Foresight** _(Prediction + WIS/INT threshold)_ – You don’t just react; you _already know_ the outcome of the exchange.
    
    - You act in ways that force the opponent into a position where their speed won’t matter.
        
    - The faster they move, the faster they run into your trap.
        

---

## **Why This Beats Speedsters**

Even the fastest Disciple is still a **reactive** fighter — they wait for something to happen, then avoid or counter it.  
Vhorrigal with foresight:

- Moves to where you _will_ be, not where you are.
    
- Forces you to waste speed changing direction.
    
- Sets the engagement distance so you can’t exploit your mobility.
    

It’s like chess vs. checkers — they’re playing a tempo game, he’s playing inevitability.

## **Where It Fits in Stats**

We could give **Foresight** its own derived stat:
Foresight = (REA + INT + WIS) / 3

At low values → just quick reads.  
At god-tier → full precognition of short-term combat outcomes.

**Vhorrigal’s twist:** His foresight wouldn’t just be mental — it would be **resonance-based**.  
Through the Bloodmother, he could _feel_ your intent along your Resonance Line before you even act.  
That means:

- Speedsters can’t surprise him — their “attack line” is already in his mind.
    
- Dodging is irrelevant if he’s already swinging where your dodge will end.
    
- The only way to beat him is to break your own intent, fight irrationally, or hide your Resonance entirely.
    

---

## **Example — Speedster Disciple vs. Vhorrigal**

> _You dash left at Mach 1, water exploding behind you. No one’s ever caught you mid-run before.  
> But Vhorrigal is already there. His spiked club rises, perfectly timed with your stride — not the one you’re on, but the one you’ll take after your next dodge._
> 
> “You think yourself quick,” he growls, roots shifting in the waves. “But your truth runs in straight lines. I have already walked them.”


Vhorrigal Stats:

|   |   |   |
|---|---|---|
|**SPD**|200 mph / 1,760 ft (Ascendant-level)|Doesn’t match top Disciple speeds, but fast enough to reposition across zones instantly.|

|   |   |   |
|---|---|---|
|**STR**|200,000+ lbf / 889+ kN|Monstrous physical power — can shatter fortress gates or rupture warship hulls.|

|   |   |   |
|---|---|---|
|**DEF**|150,000+ lbf / 667+ kN|Speedster strikes can’t generate enough blunt force to break guard.|

|   |   |   |
|---|---|---|
|**CUT RES**|800,000+ PSI|Only the most extreme Verity weapons can cut him — and even then, roots regrow rapidly.|

|   |   |   |
|---|---|---|
|**REA**|10 ms (high Disciple level)|Physically exceptional, but not his true trump card.|

|   |   |   |
|---|---|---|
|**Foresight**|99 (max)|Derived from REA + INT + WIS; sees 1–2 seconds ahead in combat, reading Resonance Lines to know opponents’ intent.|

|   |   |   |
|---|---|---|
|**VRT**|100% Stability|Absolute mastery — his Verity state never wavers.|

|   |   |   |
|---|---|---|
|**END**|90%|Reduces nearly all incoming DUR damage; shrugs off wounds that would kill others instantly.|

|         |           |                                                              |
| ------- | --------- | ------------------------------------------------------------ |
| **DUR** | 2,000+ kJ | Equivalent to withstanding multiple heavy artillery strikes. |

### **Special Traits**

- **Resonance Foresight** → Reads opponent’s Resonance Line in real-time; predicts their next movement or attack intent before it’s initiated.
    
- **Root Domain** → Can extend Bloodmother’s roots up to 300 ft in any direction; instantly alters terrain, anchors enemies, or blocks escape paths.
    
- **Punishment Arc** → Uses foresight to position his spiked club exactly where an enemy _will_ be, bypassing dodge entirely.
    
- **Bloom Regeneration** → Any non-fatal cut or blunt trauma is sealed by rapid root growth within seconds.
    

---

### **How He Beats a Speedster Disciple**

1. **Disciple initiates attack** — Vhorrigal feels the shift in their Resonance Line before the motion even starts.
    
2. **No need to match SPD** — He simply _is_ where their attack will end, swinging into their arrival point.
    
3. **Terrain control** — Roots erupt mid-dash, forcing split-second course changes that break the speedster’s momentum.
    
4. **High END + DUR** — Even if hit, he can absorb the damage and keep pressure constant.
    
5. **Psychological warfare** — Realization sets in: “No matter how fast I move, he’s already there.”
    

---

**Cinematic Example:**

> _You flicker across the water, your Verity pulling every ounce of speed into this dash. But the Bloodmother’s roots twist beneath the waves, shifting the ocean floor. You adjust — you _have_ to. And when your foot lands, his shadow is already over you._
> 
> _The spiked club swings not at where you were, not at where you are — but at where you can’t help but be. The horizon itself seems to tilt as the blow falls.



## **INT (Intelligence) – “Cognitive Throughput”**

### **What it Measures**

- Pattern recognition
    
- Tactical processing speed
    
- Ability to synthesize new strategies in real time
    

### **Possible Units**

We can express INT in **operations per second** (OPS) — essentially, how many discrete tactical “checks” you can run in your head in a second.

- **Ember:** ~2–4 OPS (can consider 2–4 possibilities before acting)
    
- **Oathbound:** ~10 OPS
    
- **Vowguard:** ~50 OPS
    
- **Ascendant:** ~200 OPS
    
- **Disciple:** ~1,000+ OPS (can evaluate entire battle states in fractions of a second)
    

These numbers can be narrative rather than literal — a Disciple doesn’t have a literal CPU, but OPS lets you _compare_ mental speed just like mph compares physical speed.

---

## **WIS (Wisdom) – “Applied Experience”**

### **What it Measures**

- Pattern _trust_ — the ability to act on the right insight without hesitation.
    
- Judgement under chaos.
    
- Understanding of human (or alien) intent and consequence.
    

### **Possible Units**

We can express WIS in **Contextual Judgement Points (CJP)** — each point = mastery over a combat scenario type.  
The more scenarios you’ve internalized (by experience or insight), the higher your WIS.

- **Ember:** 1–2 CJP (can fight in familiar terrain but falters elsewhere)
    
- **Oathbound:** 5 CJP (trained for multiple battlefield conditions)
    
- **Vowguard:** 15 CJP (seen enough war to adapt instantly to most situations)
    
- **Ascendant:** 50+ CJP (anticipates how environments, tactics, and psychology interact before they unfold)
    
- **Disciple:** 200+ CJP (sees _everything_ in the current conflict as part of a known pattern — or can intuit it instantly)
    

---

## **Wisdom Beyond Years**

To handle young prodigies or unusual insight:

- **CJP gain** can come from **lived experience** _or_ from **deep resonance with truth**.
    
- Someone like a Verity prodigy might get +20 CJP overnight from a Resonant Unveiling because they suddenly _know_ how to move through battle.
    

---

## **Why OPS and CJP Work in the System**

1. Both are **scalable like mph or PSI** — they can get absurd without losing relatability.
    
2. They make WIS and INT **plug directly into multipliers** — higher OPS and CJP simply mean your stat numbers hit harder and defend smarter.
    
3. They make it easier to justify things like Vhorrigal’s **foresight** — his OPS is high enough to process the battle state instantly, and his CJP is maxed, so every choice is already the right one.
    



## **Crown Eclipse – Master Tier Combat Stats (Full Physical + Mental Units)**

|Tier|SPD (mph / ft/6s)|STR (lbf / kN)|DEF (lbf / kN)|CUT RES (PSI)|Weapon PSI Range|REA (ms)|INT (OPS)|WIS (CJP)|VRT (%)|END (%)|DUR (kJ)|Notes|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|**Ember** _(Avg Human)_|12 / 106|150 / 0.67|100 / 0.45|500|100–1,000|250|3 OPS|2 CJP|5–10|5|0.3|Civilian baseline; basic weapons|
|**Oathbound** _(Peak Human)_|28 / 246|500 / 2.22|400 / 1.78|5,000|500–5,000|150|10 OPS|5 CJP|15–25|10|0.8|Elite soldier; pro-level adaptability|
|**Vowguard**|67 / 590|3,000 / 13.34|2,500 / 11.12|20,000|5,000–50,000|80|50 OPS|15 CJP|40–60|30|8|Water-run threshold; composite armor; Verity-capable|
|**Ascendant**|200 / 1,760|12,000 / 53.38|10,000 / 44.48|80,000|50,000–250,000|20|200 OPS|50 CJP|70–90|50|60|Island-to-island strikes; mono-edge Verity weapons|
|**Disciple**|600 / 5,280+|60,000+ / 266+|50,000+ / 222+|250,000+|250,000–1M+|<5|1,000 OPS|200 CJP|95–100|70+|300+|Supersonic; battlefield gods; reality-cutting weapons|

### **OPS (Operations Per Second – Intelligence)**

- Measures tactical processing speed.
    
- Higher OPS = more possibilities considered & countered per second.
    
- At Disciple levels, they can “see” the battle state in its entirety in real time.
    

### **CJP (Contextual Judgement Points – Wisdom)**

- Measures mastery over unique combat contexts.
    
- Higher CJP = better instinct for the _right_ choice in each situation.
    
- At Disciple levels, almost every action is the optimal one because they’ve either experienced or perfectly intuited it.
    

---

## **How Mental Stats Affect Combat**

- **Mental Multiplier** = `1 + ((OPS / 100) + (CJP / 1000))`
    
    - Baseline Ember (3 OPS, 2 CJP) → ×1.05
        
    - Disciple (1,000 OPS, 200 CJP) → ×12+
        
- This multiplier applies to _both_ offense and defense numbers — meaning at god-tier mental levels, even modest STR or SPD becomes devastating.


Stat Card
[Name / Title]
Tier: [Ember / Oathbound / Vowguard / Ascendant / Disciple / Great One]
Role: [Combat archetype – Tank, Speedster, Precision, etc.]
Verity: [Name] – [Short flavor of ability]

SPD: ___ mph / ___ ft per 6s
STR: ___ lbf / ___ kN
DEF: ___ lbf / ___ kN
CUT RES: ___ PSI
Weapon PSI: ___ PSI
REA: ___ ms
INT: ___ OPS
WIS: ___ CJP
VRT: ___ %
END: ___ %
DUR: ___ kJ

**Multipliers:**
Mental Multiplier: [calc: 1 + ((OPS / 100) + (CJP / 1000))]
Intent Bonus: [0.1–1.5 based on narrative intent]



Vhorrigal – The Bloodmother’s Champion
Tier: Great One
Role: Battlefield inevitability / positional dominance
Verity: Bloodmother’s Will – Roots, foresight, and Resonance domination

SPD: 200 mph / 1,760 ft per 6s
STR: 200,000+ lbf / 889+ kN
DEF: 150,000+ lbf / 667+ kN
CUT RES: 800,000+ PSI
Weapon PSI: 900,000 PSI (spiked root club tips)
REA: 10 ms
INT: 800 OPS
WIS: 500 CJP
VRT: 100%
END: 90%
DUR: 2,000+ kJ

**Multipliers:**
Mental Multiplier: 1 + ((800 / 100) + (500 / 1000)) = 1 + (8 + 0.5) = ×9.5
Intent Bonus: 1.0 (lethal)

**Special Traits:**
- **Resonance Foresight:** Reads enemy intent before movement begins.
- **Root Domain:** Controls terrain up to 300 ft with instant root eruptions.
- **Punishment Arc:** Attacks where the opponent will be, bypassing dodge.