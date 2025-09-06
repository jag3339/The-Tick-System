# Firearms in Crown Eclipse

> **Related Topics:** [[Hybrid stats]] | [[Tick System Stats]] | [[Sample Stat Blocks]]  
> **Database Implementation:** [[Database Tables]] | [[Sample Data Tables]]

Alright — guns in the **Crown Eclipse Battle System** are going to feel _very_ different from D&D-style ranged weapons, because we now have clear physical stats (lbf, PSI, SPD, REA, END) to plug them into.  
They're not just "roll to hit and roll damage" — they interact with defense and speed like real objects moving at lethal velocities.

> 📖 **See Also:** For complete combat resolution mechanics, check [[Tick System Stats#Attack Resolution Flow]]

## **Gun Damage Framework**

### **1 – Base Stats for a Firearm**

Every gun has three primary mechanical values:

- **Muzzle Velocity (SPD)** – feet per second or mph.
- **Projectile Mass (lb or grains)** – determines kinetic energy.
- **Contact Area (in²)** – determines PSI on impact (smaller = more penetration).

From these, we can get:

```
Force (lbf) = (Projectile Mass × Muzzle Velocity²) / Gravity Constant
PSI = Force ÷ Contact Area
```

### **2 – DEF vs. PSI**

- If PSI < target DEF_PSI → no penetration, all damage is blunt (lbf only).
- If PSI ≥ target DEF_PSI → penetration, full damage applied to DUR.

### **3 – SPD/REA Evasion**

- Bullets are so fast (700–4,000 fps) that avoiding them purely with SPD is nearly impossible without supernatural stats.
    
- **REA Check:** If REA is high enough to _react to muzzle flash or trigger pull_, SPD can then be applied to dodge.
    
- Example: A Vowguard might dodge a marksman’s shot by reading body language and shifting before the round leaves the barrel — but even they can’t dodge a sniper they didn’t see.
    

---

### **4 – END & Armor**

- If penetration happens, END reduces incoming damage by a percentage (representing flesh resilience, magical augmentation, etc.).
    
- Armor with high DEF_PSI can stop or slow bullets before penetration.
    

---

## **Example Guns in the System**

### **Standard Sidearm – 9mm Pistol**

- Projectile Mass: 124 grains (0.018 lb)
    
- Muzzle Velocity: 1,200 fps (≈ 820 mph)
    
- Contact Area: 0.1 in²
    
- Force: ~720 lbf
    
- PSI: ~7,200
    
- Meaning: Pierces light armor, struggles against Oathbound DEF_PSI.
    

---

### **Anti-Materiel Rifle – .50 BMG**

- Projectile Mass: 750 grains (0.107 lb)
    
- Muzzle Velocity: 2,800 fps (≈ 1,900 mph)
    
- Contact Area: 0.08 in²
    
- Force: ~4,850 lbf
    
- PSI: ~60,625
    
- Meaning: Punches through armored vehicles, Vowguard-tier DEF required to shrug it off.
    

---

### **Hunter Rail Rifle (Special)**

- Projectile Mass: 0.5 lb tungsten slug
    
- Muzzle Velocity: 4,000 fps (≈ 2,727 mph)
    
- Contact Area: 0.02 in²
    
- Force: ~12,400 lbf
    
- PSI: **620,000**
    
- Meaning: Overkill for most — would even pierce Ascendant armor unless shielded or dodged.
    

---

## **Narrative Hooks**

- **Speedsters** can make guns irrelevant in a fight — if you can close the gap before the shooter fires, SPD/REA beats firearms.
    
- **Tank builds** rely on DEF_PSI and END to tank shots.
    
- **Glass cannons** die fast to high-caliber fire unless they have supernatural REA.
    
- **Legendary firearms** (like Hunter-made rail weapons) become terrifying boss-tier tools.
    

---

If you want, I can make a **Gun Damage Table** for Crown Eclipse that goes from basic civilian weapons all the way up to Disciple-tier anti-Sovereign armaments.  
That would give us a clean scale to drop any firearm into the system and instantly know how it interacts with DEF, DUR, SPD, and REA.

Do you want me to build that table?

> 🎯 **Database Note:** These weapons are implemented in the database - see [[Sample Data Tables#Weapon Arsenal]] for the full data including 9mm Service Pistol, .50 BMG Rifle, and Hunter Rail Rifle.

Alright — here's a **Crown Eclipse Gun Damage Table** that spans from civilian pistols to Disciple-tier godkillers.  
We’ll list each weapon’s **Projectile Mass**, **Muzzle Velocity**, **Contact Area**, and the resulting **Force (lbf)** & **PSI** so you can plug them directly into your combat resolution rules.

---

## **Gun Damage Table – Crown Eclipse**

_(values rounded, assuming Earth gravity)_

|Tier|Weapon Name|Projectile Mass|Muzzle Velocity|Contact Area|Force (lbf)|PSI|Narrative Effect|
|---|---|---|---|---|---|---|---|
|**0**|.22 LR Pistol|40 gr (0.0057 lb)|1,100 fps (750 mph)|0.09 in²|189|2,100|Civilian plinking gun, dangerous to unarmored targets.|
|**1**|9mm Service Pistol|124 gr (0.018 lb)|1,200 fps (820 mph)|0.1 in²|720|7,200|Pierces basic armor, lethal to Embers/average humans.|
|**2**|.45 ACP|230 gr (0.033 lb)|900 fps (614 mph)|0.14 in²|833|5,950|Heavy knockback, good against lightly armored targets.|
|**3**|5.56 NATO Carbine|62 gr (0.0089 lb)|3,000 fps (2,045 mph)|0.09 in²|2,830|31,444|Standard military rifle; struggles vs. Vowguard armor.|
|**4**|7.62 NATO Battle Rifle|150 gr (0.021 lb)|2,800 fps (1,900 mph)|0.11 in²|5,118|46,527|Can penetrate Oathbound armor, lethal to most mid-tier.|
|**5**|12 Gauge Slug|1 oz (0.0625 lb)|1,800 fps (1,227 mph)|0.2 in²|3,150|15,750|Devastating close range; massive blunt trauma if blocked.|
|**6**|.338 Lapua Magnum|300 gr (0.043 lb)|2,900 fps (1,977 mph)|0.1 in²|11,350|113,500|Anti-sniper round; pierces Vowguard with good shot.|
|**7**|.50 BMG AM Rifle|750 gr (0.107 lb)|2,800 fps (1,900 mph)|0.08 in²|19,450|243,125|Punches through vehicles, kills all but high-END elites.|
|**8**|Hunter Coilgun|0.25 lb|3,500 fps (2,386 mph)|0.04 in²|47,890|1,197,250|Ascendant-tier weapon; catastrophic to most.|
|**9**|Hunter Rail Rifle|0.5 lb tungsten|4,000 fps (2,727 mph)|0.02 in²|124,000|6,200,000|Would even wound Vhorrigal without active defense.|
|**10**|Disciple "Sovereign Breaker"|1 lb depleted uranium|5,000 fps (3,409 mph)|0.015 in²|387,500|25,833,333|Designed to breach Sovereign-tier defenses; forbidden tech.|

---

### **How to Use in Combat**

1. Compare **PSI** to target’s **DEF_PSI** → If PSI is lower, treat as blunt force damage (use Force).
2. Compare **Force (lbf)** to target’s **DEF_lbf** → If Force is lower, no blunt damage applies.
3. If penetration happens, apply remaining **Force – DEF_lbf** to DUR, reduced by END%.
4. REA/SPD checks only apply if shooter is in LoS and target has awareness before shot.

### **Why This Works for Your Players**

- **The numbers are real** — they can look up a .50 BMG and see its destructive power, which sells the danger.
- **Scaling feels natural** — Tier 0–2 guns are street-level threats, Tier 5+ are military-grade, Tier 8–10 are mythical.
- **Speedsters & Tanks shine differently** — speedsters avoid ever getting hit, tanks shrug off shots under certain PSI.
