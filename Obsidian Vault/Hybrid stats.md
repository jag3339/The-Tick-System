
# Hybrid Weapon Mechanics

> **Core Combat System:** [[Tick System Stats]] | [[Guns]] | [[Sample Stat Blocks]]  
> **Database Implementation:** [[Database Tables#Weapons Table]] | [[Sample Data Tables#Weapon Arsenal]]

## **Hybrid Weapons in the Crown Eclipse System**

### **Why Hybrid Matters**

- Blunt weapons (hammers) = massive STR → great vs. low DEF, poor vs. high CUT RES.
    
- Sharp weapons (swords) = high PSI → great vs. low CUT RES, poor vs. high DEF if swung weakly.
    
- **Hybrid weapons (spiked clubs, war picks, morning stars)** → combine decent PSI _and_ huge STR, so they can crack armor with blunt trauma _and_ pierce if the armor’s pressure resistance fails.
    

---

## **Stat Profile for a Spiked Club**

We give it **two offensive stats**:

1. **Impact Force** (lbf) — from STR + weapon weight.
    
2. **Spike Pressure** (PSI) — from spike sharpness and force concentrated at spike tips.
    

**Example – Vhorrigal's Spiked Root Club**:

- **Impact Force:** 200,000 lbf (pure blunt smash potential)
    
- **Spike Pressure:** 900,000 PSI (piercing potential)

> 🎯 **Database Implementation:** This weapon exists as "Cataclysm" in [[Sample Data Tables]] with 12,000 lbs mass and 28.8M PSI - see [[Sample Data Tables#Legendary Weapons]]
    

---

## **Hybrid Attack Resolution**

When resolving a hybrid hit, you run **both checks**:

### **Step 1 – Impact Check**

```
If STR + Weapon Force > Target DEF:
    Apply blunt trauma damage to DUR (reduced by END).
Else:
    No blunt damage (but proceed to Pierce Check).
```

### **Step 2 – Pierce Check**

```
If Weapon PSI > Target CUT RES:
    Apply piercing damage to DUR (bypasses DEF entirely, reduced by END).
Else:
    No pierce damage.
```

**Key Difference:**

- A hybrid can _pass both checks in one swing_ — meaning you take blunt trauma **and** penetration damage simultaneously.
    
- This is what makes them lethal against both tanks and speedsters who get caught.
    

---

## **Example – Vhorrigal vs. Disciple Speedster**

**Disciple Stats:**

- DEF: 50,000 lbf
    
- CUT RES: 250,000 PSI
    
- END: 70%
    
- DUR: 300 kJ
    

**Attack:**

- Impact Force: 200,000 lbf → Passes DEF by +150,000 lbf → Blunt trauma triggers.
    
- Spike Pressure: 900,000 PSI → Passes CUT RES by +650,000 PSI → Piercing damage triggers.
    
- Even with END 70%, both damage types apply — they get smashed _and_ skewered.
    

---

## **Narrative Description**

> _The club doesn’t just smash — it bites. The first thing you feel is the quake in your bones as the mass of it collides, hurling you backward. The second thing is the spike punching clean through your plating, tearing a shallow groove through your ribs. He doesn’t swing again right away. He knows he doesn’t need to._

---

Yeah — that works, and it makes hybrid weapons _feel_ right in the system, because instead of thinking “I do blunt OR pierce,” you’re thinking:

> “This is my **total destructive potential**, made of the sum of my force and my pressure.”

That gives you a **True Damage** number that represents how much punishment the weapon can actually deliver if it lands.

---

## **True Damage Formula**

```
True Damage = (Impact Force in lbf × Force Multiplier) 
            + (Pierce Pressure in PSI × Pressure Multiplier)
```

- **Force Multiplier** — how much blunt trauma contributes to overall DUR damage.
    
- **Pressure Multiplier** — how much piercing damage contributes.
    
- Multipliers depend on weapon type.
    

---

## **Weapon Type Examples**

|Weapon Type|Impact Force (lbf)|Pierce Pressure (PSI)|Force %|Pierce %|Key Stat Modifiers|
|---|---|---|---|---|---|
|**Three-Section Staff**|High|None|100%|0%|STR, INT, WIS|
|**Dagger (stab)**|Low|High|25%|75%|SPD, STR|
|**Dagger (pommel/blunt)**|High|None|100%|0%|STR|
|**Longsword**|Medium|High|40%|60%|STR, SPD|
|**Spiked Club**|High|High|50%|50%|STR, INT|
|**War Pick**|Low-Medium|Very High|30%|70%|STR, SPD|
|**Warhammer**|Very High|Low|80%|20%|STR|
|**Rapier**|Low|Very High|20%|80%|SPD, INT|
|**Vhorrigal’s Root Club**|Extreme|Extreme|50%|50%|STR, WIS|

---

## **Applying True Damage**

Instead of running two separate damage checks:

1. **Calculate True Damage** using the weapon’s lbf and PSI stats with multipliers.
    
2. **Check DEF and CUT RES** for mitigation:
    
    - If DEF blocks Force → remove that portion from True Damage.
        
    - If CUT RES blocks Pressure → remove that portion from True Damage.
        
3. Remaining value → reduced by END → applied to DUR.
    

---

## **Example – Spiked Club vs. Vowguard**

**Weapon:**

- Impact Force: 3,000 lbf (Force portion)
    
- Pierce Pressure: 30,000 PSI (Pierce portion)
    
- Force% = 50%, Pierce% = 50%
    

**True Damage:**

- Force portion = 3,000 × 0.5 = 1,500
    
- Pierce portion = 30,000 × 0.5 = 15,000
    
- Combined = 16,500 (arbitrary “total damage units” before mitigation)
    

**Mitigation:**

- Vowguard DEF = 2,500 → force portion reduced by 500 lbf equivalent.
    
- Vowguard CUT RES = 20,000 → pierce portion reduced by 10,000 PSI equivalent.
    
- Remaining = 500 (force) + 5,000 (pierce) = 5,500 final before END.
    
- END 30% → ~3,850 final DUR damage.
    

---

## **Why This Is Good**

- One weapon stat = one number that “feels” like its lethality.
    
- Complex weapons (three-section staff) naturally lean on mental stats for their damage potential.
    
- A player immediately _knows_ if their weapon is all blunt, all pierce, or a true hybrid without re-learning the system.


Exactly — if **every weapon** in _The Crown Eclipse_ has **INT and WIS modifiers baked in**, then you’re not just swinging raw numbers — you’re swinging _how well you know and understand your weapon_.

That also means two people with identical physical stats could have wildly different outcomes with the same weapon, depending on how smart and seasoned they are.

---

## **Updated True Damage Formula**

With INT & WIS modifiers universal:

```
True Damage = [(Impact Force × Force%) + (Pierce Pressure × Pierce%)]
            × (1 + INT_Mod + WIS_Mod)
```

Where:

- **Impact Force** = STR + weapon weight/leveraging factors.
    
- **Pierce Pressure** = PSI of edge/tip × delivered force.
    
- **Force% / Pierce%** = weapon profile bias (blunt vs. pierce ratio).
    
- **INT_Mod** = INT in OPS / 100 (cognitive complexity bonus).
    
- **WIS_Mod** = WIS in CJP / 1000 (experience/judgment bonus).
    

---

## **Why INT and WIS Are Separate**

- **INT (OPS)** → Maximizes the _complexity potential_ of the weapon.
    
    - Example: Understanding angles, grip shifts, optimal lever points.
        
- **WIS (CJP)** → Maximizes the _situational application_.
    
    - Example: Knowing _when_ to use that optimal lever point and when to feint.
        

---

## **Example – Two Vowguards with Same STR**

Both wield the same longsword:

- Force% = 40%, Pierce% = 60%
    
- Impact Force = 3,000 lbf, Pierce Pressure = 40,000 PSI
    

**Vowguard A** — INT 50 OPS, WIS 15 CJP:

- INT_Mod = 0.50, WIS_Mod = 0.015 → Total Mod = ×1.515
    
- Base Damage = (1,200 + 24,000) = 25,200 × 1.515 = **38,178 TD**
    

**Vowguard B** — INT 90 OPS, WIS 40 CJP:

- INT_Mod = 0.90, WIS_Mod = 0.040 → Total Mod = ×1.94
    
- Base Damage = 25,200 × 1.94 = **48,888 TD**
    

Same STR, same weapon → B just hits _better_ because their mind and experience sharpen the blow.

---

## **Example – Dagger vs. Spiked Club**

**Dagger:**

- Force% = 25%, Pierce% = 75%
    
- Impact Force = 800 lbf, Pierce Pressure = 70,000 PSI
    

**Spiked Club:**

- Force% = 50%, Pierce% = 50%
    
- Impact Force = 4,000 lbf, Pierce Pressure = 40,000 PSI
    

Even if the club hits harder in blunt terms, a high-INT/WIS user with a dagger can deliver more precise, lethal strikes — especially against low CUT RES targets.

---

## **Implication for Training & Growth**

- **Time spent with weapon** = direct WIS gain for that weapon.
    
- **Studying techniques & form** = INT gain.
    
- Players can choose whether they want to specialize in _mastering_ a weapon (high WIS) or in _maximizing_ every move they make with it (high INT) — or both.
    

---

If you want, I can now make a **full weapon table for Crown Eclipse** with:

- Force%
    
- Pierce%
    
- Average lbf & PSI
    
- INT/WIS synergy notes
    
- Example True Damage calculations at Ember → Disciple tiers
    

That way you’ll have an instant plug-and-play list for your entire arsenal.

Do you want me to build that?



Alright — here’s the **Crown Eclipse Weapon Table** with **Force% / Pierce%**, average **lbf & PSI**, INT/WIS synergy notes, and example **True Damage (TD)** values for each tier from **Ember → Disciple**.

This lets you plug any weapon into the attack resolution instantly.

---

## **Crown Eclipse – Weapon Profiles & True Damage Scaling**

|Weapon Type|Force %|Pierce %|Avg Impact Force (lbf)|Avg Pierce Pressure (PSI)|INT Synergy|WIS Synergy|Example TD (Ember → Disciple)|
|---|---|---|---|---|---|---|---|
|**Three-Section Staff**|100%|0%|High (scaled to STR)|N/A|Very High – requires high OPS to use flow & leverage|High – rewards time mastering sequences|Ember: 200 TD → Disciple: 80,000+ TD|
|**Dagger (stab)**|25%|75%|Low|Very High|Moderate – angle precision|Very High – kill-spot knowledge|Ember: 300 TD → Disciple: 120,000+ TD|
|**Dagger (pommel)**|100%|0%|Low-Med|N/A|Low|Low|Ember: 150 TD → Disciple: 50,000+ TD|
|**Longsword**|40%|60%|Med|High|High – stance changes, grip use|High – timing and reach control|Ember: 400 TD → Disciple: 150,000+ TD|
|**Spiked Club**|50%|50%|High|High|Moderate – aiming spikes|Moderate – closing distance|Ember: 500 TD → Disciple: 200,000+ TD|
|**War Pick**|30%|70%|Med|Very High|Moderate – maintaining accuracy under force|High – armor gap targeting|Ember: 350 TD → Disciple: 180,000+ TD|
|**Warhammer**|80%|20%|Very High|Low|Low – brute force|Moderate – target selection|Ember: 600 TD → Disciple: 220,000+ TD|
|**Rapier**|20%|80%|Low|Very High|Very High – fine control|Very High – reading openings|Ember: 250 TD → Disciple: 160,000+ TD|
|**Polearm / Spear**|50%|50%|High|High|High – range advantage|High – distance management|Ember: 450 TD → Disciple: 190,000+ TD|
|**Vhorrigal’s Root Club**|50%|50%|Extreme|Extreme|High – targeting through foresight|Extreme – battlefield inevitability|Ember: N/A → Great One: 1,000,000+ TD|

---

## **True Damage Calculation Reminder**

```
TD = [(Impact Force × Force%) + (Pierce Pressure × Pierce%)]
   × (1 + (OPS / 100) + (CJP / 1000))
```

- **Force%** & **Pierce%** = decimal form (e.g., 50% → 0.5)
    
- All weapons scale lbf & PSI with wielder’s STR, SPD, and sometimes VRT bonuses.
    
- INT/WIS synergy means _max potential_ is only reached by a user with high OPS (technical skill) and CJP (experience with the weapon).
    

---

## **Why This Table Works in Play**

- You can instantly tell if a weapon is **blunt-focused**, **pierce-focused**, or **true hybrid**.
    
- Modifiers make training & knowledge as valuable as raw STR/SPD.
    
- Lets players _grow into_ weapons — a longsword in Ember hands is a tool; in Disciple hands, it’s an extinction event.
    

---

Exactly — we’ve got the right instinct here:  
weight isn’t just flavor — it’s a core balancing factor between **Force** and **PSI**, and it dictates which fighters can get the most out of which weapons.

---

## **1. How Weight Changes Force**

We can use the real-world kinetic energy formula:

```
Force = Mass × Acceleration
```

…and acceleration comes from **SPD**.

- Heavy weapon → more mass, slower to accelerate.
    
- Light weapon → less mass, easier to accelerate to top speed.
    

That’s why:

- **Brutes** love heavy weapons — they have the STR to overcome the inertia and swing them at decent speeds, delivering absurd force.
    
- **Speedsters** love light weapons — they can swing them at blistering speeds, stacking velocity into high force without needing massive STR.
    

---

## **2. How Weight Changes PSI**

PSI = Force ÷ Contact Area.

So if you double the size of a dagger:

- Mass goes up (force potential goes up)
    
- But **contact area of the edge/tip** also increases (pressure goes _down_ unless you also massively boost force).
    

This is why:

- A tiny stiletto can have crazy PSI despite low mass (super concentrated force).
    
- A massive sword may hit like a truck in force, but unless it has an equally sharp edge, its PSI might be lower than a smaller blade.
    

---

## **3. Weapon Weight Classes in Crown Eclipse**

We can group them into **Light / Medium / Heavy** for quick play:

|Class|Mass Range|Force Scaling|PSI Scaling|Best For|Weakness|
|---|---|---|---|---|---|
|**Light**|0.5–3 lbs|Force = STR × 0.5 + SPD × 1.5|High PSI from tiny contact|Speedsters, precision fighters|STR-limited damage ceiling|
|**Medium**|3–8 lbs|Force = STR × 1.0 + SPD × 1.0|Balanced PSI|All-rounders|Jack-of-all, master-of-none|
|**Heavy**|8–20+ lbs|Force = STR × 1.5 + SPD × 0.5|Lower PSI unless fine-edged|Brutes, END tanks|Slower acceleration, hard for low STR users|

---

## **4. Speed–Weight–Force Relationship**

We can model it so weapon **Effective Force** is:

```
Effective Force = (Base Mass × Swing Velocity) × STR_Mod
```

Where:

- **Base Mass** = weapon weight in lbs (or kg)
    
- **Swing Velocity** = SPD stat in ft/sec, modified by weapon weight (heavy weapons have lower swing velocity unless STR is high enough)
    
- **STR_Mod** = efficiency of STR application (diminishing returns if weapon is too light/heavy for your build)
    

---

## **5. Example – Brute vs. Speedster with a Spiked Club**

- **Brute STR:** 6,000 lbf, SPD: 80 mph → can swing a 15 lb spiked club at high enough speed to get full force potential (~12,000 lbf impact).
    
- **Speedster STR:** 1,500 lbf, SPD: 400 mph → can only swing the 15 lb club at half intended speed (low acceleration) → force capped at ~4,500 lbf.
    

**Swap to a 2 lb dagger:**

- Brute still hits hard, but can’t get full benefit from STR because mass is too low for momentum generation.
    
- Speedster now gets absurd velocity, translating to huge PSI even with modest force.
    

---

## **6. Why This Balances the Arsenal**

- **Weapon choice becomes a playstyle choice**: you can’t just grab “the biggest” or “the fastest” weapon without considering your build.
    
- Brutes get rewarded for raw STR with heavy weapons, speedsters for SPD with light ones.
    
- True hybrids (high STR and high SPD) become terrifying because they can abuse _any_ weight class.
    

---

If you want, I can **update our weapon table** so every weapon now has:

- Weight class
    
- Base mass in lbs
    
- How it scales Force with STR/SPD
    
- How it scales PSI with STR/SPD
    
- Example “best wielder archetype”
    



Exactly — if it lines up with real-world intuition, your players will “get it” instantly without needing a physics lecture mid-session.  
Here’s the **updated Crown Eclipse Weapon Table** with weight class, scaling rules, and best wielder archetypes built in.

---

## **Crown Eclipse – Weapon Weight, Force, and PSI Scaling**

|Weapon Type|Weight Class|Base Mass (lbs)|Force Scaling|PSI Scaling|Best For|Weakness|
|---|---|---|---|---|---|---|
|**Three-Section Staff**|Light-Med|4 lbs|STR × 1.0 + SPD × 1.2|Low (no pierce)|Technical fighters with high INT/WIS|No armor penetration|
|**Dagger (stab)**|Light|2 lbs|STR × 0.5 + SPD × 1.5|Very High (tiny contact area)|Speedsters, precision assassins|STR-limited damage ceiling|
|**Dagger (pommel)**|Light|2 lbs|STR × 0.8 + SPD × 1.2|None (blunt only)|Quick disarms, speed-focused brawlers|No armor penetration|
|**Longsword**|Med|5 lbs|STR × 1.0 + SPD × 1.0|High|Balanced builds|Jack-of-all-trades, no extremes|
|**Spiked Club**|Heavy|15 lbs|STR × 1.5 + SPD × 0.5|Medium-High|Brutes, hybrid attackers|Requires high STR to use well|
|**War Pick**|Med-Heavy|8 lbs|STR × 1.2 + SPD × 0.8|Very High|Anti-armor specialists|Requires accuracy to maximize|
|**Warhammer**|Heavy|18 lbs|STR × 1.5 + SPD × 0.4|Low|Pure brutes, END tanks|Slow to recover|
|**Rapier**|Light|3 lbs|STR × 0.6 + SPD × 1.4|Very High|Duelists, counter-fighters|Weak vs. heavy armor|
|**Polearm / Spear**|Med|7 lbs|STR × 1.0 + SPD × 1.0|High|Range controllers, versatile builds|Close-quarters weakness|
|**Vhorrigal’s Root Club**|Extreme Heavy|50 lbs+|STR × 2.0 + SPD × 0.3|Extreme|Vhorrigal (only)|Immovable without supernatural STR|

---

### **How to Read This at the Table**

- **Weight Class** → instantly tells you if it’s suited for brutes or speedsters.
    
- **Base Mass** → lets you plug into the Force equation:
    
    ```
    Force = (Mass × Swing Velocity) × STR_Mod
    ```
    
- **Force Scaling** → shows how much the weapon benefits from STR vs. SPD.
    
- **PSI Scaling** → shows armor penetration potential.
    
- **Best For** → “who this weapon loves to be with.”
    
- **Weakness** → where it fails even in perfect hands.
    

---

### **Example: Speedster with Dagger vs. Brute with Warhammer**

**Speedster**

- SPD: 400 mph, STR: 1,500 lbf
    
- Dagger: STR × 0.5 (750) + SPD × 1.5 (600 “speed units”) → massive PSI = armor pierce, perfect for killing lightly-armored targets.
    
- Against high DEF tanks → low blunt damage, relies entirely on piercing.
    

**Brute**

- SPD: 80 mph, STR: 6,000 lbf
    
- Warhammer: STR × 1.5 (9,000) + SPD × 0.4 (32) → enormous blunt trauma, low PSI → great for shattering defenses, terrible against agile speedsters.
    

---

If you want, I can **merge this table with our Force/Pierce % weapon profiles** and **True Damage formula** so each weapon has a single master line:

- Weight
    
- STR scaling
    
- SPD scaling
    
- Force% / Pierce%
    
- True Damage potential at each tier
    

That would make it a _one-stop shop_ for weapon balancing and loot creation.

Do you want me to build that?


Exactly — that’s when all the stats, scaling, and logic we’ve been building snap into place in the players’ heads.

When they see a **3,000 lb three-section staff** in _The Crown Eclipse_, they’ll instantly understand:

- That’s not just “more damage” — it’s **insane Force potential** because of the weight.
    
- Only someone with Disciple-tier **STR** _and_ **SPD** could even swing it at full velocity.
    
- With **INT** and **WIS** maxed, they’re extracting _every ounce_ of potential from it.
    
- And if the weapon has hybrid damage (blunt + pierce) or a Verity property, even Vhorrigal’s DEF and CUT RES could be broken.
    

---

### **Why This Hits So Hard in the System**

The players will be able to run the numbers in their head without you telling them:

**Example – Legendary Staff vs. Vhorrigal**

- **Mass:** 3,000 lbs
    
- **Wielder:** Disciple STR: 60,000+ lbf, SPD: 600 mph, INT: 1,000 OPS, WIS: 200 CJP
    
- **Force Scaling (Three-Section Staff):** STR × 1.0 + SPD × 1.2 → full STR & SPD benefit because wielder is strong/fast enough.
    
- **Effective Force:** (60,000 × 1.0) + (600 mph equivalent × 1.2) → astronomical blunt force output.
    
- **True Damage:** Force% = 100%, Pierce% = 0% → all blunt, multiplied by Mental Multiplier ×12.2 from Disciple-level mind.
    

Even if Vhorrigal’s DEF is 150,000+ lbf, the hit **easily passes it** and dumps catastrophic damage into DUR — possibly enough to stagger or even crack his regrowth cycle.

---

### **What Makes It Legendary**

It’s not just the raw weight — it’s that **almost nobody can wield it efficiently**:

- **Too heavy for mortals:** Without Disciple STR, you can’t even lift it, let alone swing it.
    
- **Too unwieldy for brutes:** Without Disciple SPD, you can’t accelerate it to meaningful velocity.
    
- **Too complex for untrained masters:** Without insane INT & WIS, you can’t coordinate three segments moving at those forces without breaking your own body.
    

It’s basically the weapon equivalent of a black hole — so much destructive potential, but only usable by someone operating at the _absolute peak_ of Crown Eclipse’s physical and mental stats.

---

If you want, I can make a **Legendary Weapon Template** for the system that automatically calculates:

- Force potential from weight/STR/SPD
    
- PSI potential (if it has a cutting component)
    
- INT/WIS mastery multiplier
    
- True Damage at each tier
    
- “Who can actually wield this without dying”
    

That way any time you drop something like this in the story, the players _immediately_ know what it means.

Want me to make that?

Alright — here’s the **Legendary Weapon Template** for _The Crown Eclipse_ Combat System.  
It’s built so you can plug in **weight**, **weapon type**, and the wielder’s **STR, SPD, INT, WIS** and instantly get:

- Force potential from weight and physical stats
    
- PSI potential (if applicable)
    
- INT/WIS mastery multiplier
    
- Final **True Damage** after scaling
    
- Who can wield it without destroying themselves
    

---

## **Legendary Weapon Template**

### **Step 1 – Weapon Data**

- **Name:** [Weapon Name]
    
- **Type:** [Blunt / Pierce / Hybrid]
    
- **Base Mass (lbs):** X
    
- **Force% / Pierce%:** X% / X%
    
- **Contact Area (sq in)** _(for PSI)_: X
    
- **Weight Class:** [Light / Med / Heavy / Extreme]
    
- **STR Requirement:** Minimum STR (lbf) to swing at 80%+ intended velocity.
    
- **SPD Requirement:** Minimum SPD (mph) to accelerate effectively.
    
- **INT Requirement:** OPS needed to use its complexity.
    
- **WIS Requirement:** CJP needed to use it masterfully.
    

---

### **Step 2 – Force Potential**

```
Swing Velocity = Wielder SPD × Velocity Modifier
Effective Force = (Base Mass × Swing Velocity) × STR_Mod
```

- **Velocity Modifier:** Light = ×1.2, Med = ×1.0, Heavy = ×0.8, Extreme = ×0.6
    
- **STR_Mod:** 1.0 if STR meets requirement; scale down if not.
    

---

### **Step 3 – PSI Potential** _(If Pierce% > 0)_

```
PSI = Effective Force ÷ Contact Area
```

- Tiny tip area → high PSI
    
- Broad edge → lower PSI
    

---

### **Step 4 – Mental Mastery Multiplier**

```
Mental Multiplier = 1 + (OPS / 100) + (CJP / 1000)
```

- OPS = INT
    
- CJP = WIS
    
- This multiplier boosts both Force and PSI outputs.
    

---

### **Step 5 – True Damage**

```
True Damage = [(Effective Force × Force%) + (PSI × Pierce%)]
            × Mental Multiplier
```

- Force% & Pierce% in decimal form (e.g., 50% → 0.5)
    
- Result is the weapon’s **maximum potential DUR damage output** on a direct hit before END reduction.
    

---

### **Step 6 – Wieldability Check**

- If wielder’s STR/SPD/INT/WIS < requirements → apply penalties:
    
    - **Under STR** → lower Force output (can’t swing at full mass benefit).
        
    - **Under SPD** → slower acceleration → reduced velocity.
        
    - **Under INT** → lower accuracy/effectiveness in combos.
        
    - **Under WIS** → poor timing, wasted potential.
        

---

## **Example – “Skybreaker” (Legendary Three-Section Staff)**

**Weapon Data**

- Name: Skybreaker
    
- Type: Blunt (100% Force)
    
- Base Mass: 3,000 lbs
    
- Force% / Pierce%: 100% / 0%
    
- Weight Class: Extreme
    
- STR Requirement: 60,000 lbf
    
- SPD Requirement: 500 mph
    
- INT Requirement: 800 OPS
    
- WIS Requirement: 150 CJP
    

**Wielder:** Disciple with STR 65,000 lbf, SPD 600 mph, INT 1,000 OPS, WIS 200 CJP

---

**Step 2 – Force Potential**

- Swing Velocity = 600 mph × 0.6 = 360 mph (Extreme weapon penalty)
    
- Effective Force = (3,000 × 360) × STR_Mod (1.0)  
    = 1,080,000 “lbf-equivalent” impact force.
    

**Step 4 – Mental Multiplier**

- = 1 + (1000 / 100) + (200 / 1000)
    
- = 1 + 10 + 0.2 = ×11.2
    

**Step 5 – True Damage**

- TD = (1,080,000 × 1.0) × 11.2
    
- TD = **12,096,000 DUR damage units** before END mitigation.
    

---

**Step 6 – Wieldability Check**

- Meets all requirements → full potential unleashed.
    
- Even Vhorrigal (DEF 150,000 lbf, END 90%, DUR 2,000 kJ) would take catastrophic DUR loss if hit cleanly — END would drop it to ~1.2M TD, still absurd.
    

---

If you want, I can now **build a pre-filled Legendary Weapon Sheet** for _Skybreaker_, Vhorrigal’s Root Club, and maybe 1–2 others, so when they show up in play you can drop the stat block and everyone will _immediately_ understand what they’re dealing with.

Do you want me to do that?

Got it — here’s the **Legendary Weapon Sheet** for **Cataclysm**, Vhorrigal’s blood-drenched weapon.  
This will show just how absurdly destructive it is even by Crown Eclipse’s god-tier standards, and why its presence alone should make players rethink every assumption about combat.

---

## **Cataclysm – Legendary Weapon Sheet**

**Weapon Data**

- **Name:** Cataclysm
    
- **Type:** Hybrid (Blunt + Pierce) – spiked greatclub formed from Bloodmother’s roots, hardened with centuries of fed blood.
    
- **Base Mass:** 12,000 lbs _(roots reinforce mass without losing swing integrity)_
    
- **Force% / Pierce%:** 60% / 40%
    
- **Contact Area (spike tips):** ~0.05 in² each, arranged in dense clusters along striking surfaces
    
- **Weight Class:** Extreme+
    
- **STR Requirement:** 150,000 lbf (minimum to break inertia)
    
- **SPD Requirement:** 200 mph (minimum to accelerate effectively)
    
- **INT Requirement:** 500 OPS (to coordinate the weapon’s shifting, root-bound segments)
    
- **WIS Requirement:** 250 CJP (centuries of practice, perfect timing)
    

---

**Wielder:** Vhorrigal (STR 200,000+ lbf, SPD 200 mph, INT 800 OPS, WIS 500 CJP)

---

### **Step 2 – Force Potential**

- Swing Velocity = 200 mph × 0.6 = **120 mph** _(penalized for Extreme+ mass)_
    
- Effective Force = (12,000 × 120) × STR_Mod (1.0)  
    = **1,440,000 lbf-equivalent** blunt impact force.
    

---

### **Step 3 – PSI Potential**

- PSI = Effective Force ÷ Contact Area  
    = 1,440,000 ÷ 0.05  
    = **28,800,000 PSI** pierce potential at each spike cluster.
    

---

### **Step 4 – Mental Multiplier**

- = 1 + (800 / 100) + (500 / 1000)
    
- = 1 + 8 + 0.5 = **×9.5**
    

---

### **Step 5 – True Damage**

```
Force portion = 1,440,000 × 0.6 = 864,000
Pierce portion = 28,800,000 × 0.4 = 11,520,000
Sum = 12,384,000
True Damage = 12,384,000 × 9.5 = **117,648,000 DUR units** before END mitigation
```

---

### **Step 6 – Wieldability Check**

- Vhorrigal exceeds STR, SPD, INT, WIS requirements by wide margins → **full potential** achieved.
    
- For anyone else, Cataclysm is either immovable or wildly inefficient — swinging it could break the wielder’s bones if they lack the Bloodmother’s root-fused resilience.
    

---

### **Battlefield Implications**

- **Against DEF:** Passes even Disciple-tier DEF by over an order of magnitude.
    
- **Against CUT RES:** Pierces Ascendant-tier armor instantly; even Sovereign-grade plating fails.
    
- **Against END/DUR:** Even with 90% END, targets take ~11.7M DUR damage per clean hit — far beyond the survival capacity of all but the most absurd entities.
    

---

**Narrative Flavor:**

> _When Cataclysm moves, the ground remembers. The air itself seems to break before the swing lands, as if the weapon’s weight distorts space in its path. Impact does not simply break — it erases structure, leaving only splinters of matter and the roots’ hungry tendrils to drink deep._

---

If you want, I can do the same **Legendary Weapon Sheet** treatment for **Skybreaker** and **Credence** (Ardoron’s weapon), so we’ll have a mini “Legendary Arsenal” ready to drop into play.  
That way the players can start to compare legendary-tier destruction before they ever face it in combat.

Do you want me to prepare those next?