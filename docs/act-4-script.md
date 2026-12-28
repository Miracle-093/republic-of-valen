# Chapter IV Script — *The Reckoning* (Year 4 · Turns 10–12 & All Endings)

> **Chapter IV Focus:** The World Cup / Global Stage climax, resolving the **Republic of Korrath** conflict, the **Scandal & Impeachment Detonation** (paying off the affair, covert elimination, and oligarch deals), **First Lady Miriam’s** reckoning, Election Night across all **5 Regional Voter Blocs**, and **7 Distinct *Suzerain*-Style Endings**.

---

# TURN 10 — *The World Cup & The Brink* (Year 4, Q1–Q2)

## Scene 10.1 — *Three Billion Eyes* (The Global Stage)
**Setting:**
- *(If `bid_world_cup` won:)* The Presidential Box, Aurelia National Stadium. Opening Ceremony of the **Joint Valen–Solara World Cup**. Fireworks paint the harbor gold as three billion viewers tune in worldwide.
- *(If `bid_declined` or Summit-only:)* The Grand Opening of the **Valen National Grid & Regional Hospital Network** in Sunvale Plains—a proud domestic service-delivery showcase.
**Cast:** **First Lady Miriam**, **President Rafael Delgado (Solara)**, **Nadia Lind**, **Clara Mbeki**.

**Narrator:**
Cameras pan across the VIP box. **Miriam** smiles warmly beside **President Delgado**, waving to the roaring stadium. Behind you, **Clara** and **Nadia** stand three paces apart—either a seamless veteran team, or two women barely able to look at each other if the Chapter III affair fractured their partnership.

**President Rafael Delgado:**
"Look at them, my friend. Four years ago the world thought Valen was collapsing into blackouts. Tonight, the whole planet is watching Aurelia."

**Clara Mbeki:**
*(Leaning in quietly as the anthem ends—all business.)*
"Sir, the Situation Room just pinged your encrypted slate. **Marshal Viktor Korr** has moved two armored brigades to the Northwatch ridge—he chose opening night to test whether you’ll blink in front of the world."

---

## Scene 10.2 — *The Final Brink with Korrath* (War or Peace Climax)
**Setting:** The Underground Situation Room, **The Pinnacle**. Midnight, hours after the opening ceremony.
**Cast:** **Minister of War**, **Minister of Foreign Affairs**, **Minister of ICT**, **Arthur Kestrel**.

**Narrator:**
Four years of deterrence, alliances, tech sovereignty, and border choices converge on this single night.

- **If `bombed_korrath_bases` is active & Foreign Standing is low:** **Marshal Korr** launches a retaliatory cross-border artillery push toward Northwatch’s lithium rail hub—forcing an immediate **Limited Regional War** decision.
- **If `bombed_korrath_bases` or `covert_border_raid` + Strong Military/Allies:** Korr’s commanders hesitate—opening a narrow window for a historic **Peace of the Strait Treaty** on Valen’s terms.
- **If `northwatch_sanctions_only` & Weak Military:** Korr demands maritime toll concessions in the northern strait, threatening to disrupt World Cup airspace if refused.

**Choices:**
1. **Launch Full Joint Counter-Offensive (Air, Armor & Cyber-Warfare) to Break Korrath’s Northern Line.**
   - **Short-Term:** `Treasury -2`, `Economy -8`, `Northwatch Voters +22`, `War Loyalty +20`
   - **Long-Term:** `flag: war_victory` *(if Military + Tech Sovereignty high → Historic Wartime Victory!)* OR `flag: war_quagmire` *(if Military/Economy weak → Costly Stalemate that wrecks re-election)*.
2. **Call an Emergency Summit Hot-Line with Atlantic Accord / Eastern Meridian Envoys & President Delgado — Enforce a Deterrence Ceasefire.**
   - **Short-Term:** `Foreign Standing +12`, `Economy +5`, `Aurelia Voters +10`
   - **Long-Term:** `flag: peace_of_the_strait` — Saves the World Cup and seals your reputation as a master statesman.
3. **Grant Korrath Limited Maritime Transit Concessions to Avoid Bloodshed Before Election Day.**
   - **Short-Term:** `Economy +3`, `Northwatch Voters -25`, `Sunvale Voters -10`, `War Loyalty -25`
   - **Long-Term:** `flag: korrath_appeasement` — Prevents war, *but* **Tomasz Brenner** brands it the "Surrender of the Strait."

---

# TURN 11 — *The Detonation* (Year 4, Q3 — 60 Days to Election)

## Scene 11.1 — *Front Page*
**Setting:** The Oval Strategy Room, **The Pinnacle**. 07:00 AM. *The Aurelia Chronicle* special edition lies open on your desk while *Pulse* trends explode at 200,000 posts per minute.
**Cast:** **Arthur Kestrel**, **Nadia Lind**, **Clara Mbeki**.

**Narrator:**
**Iris Solano** has published the story of the decade—built from every loose thread left behind across Chapters I–III:
- *(If `affair_clara` or `affair_nadia` is active & `Secret Risk >= 30`:)* **Headline: *"AFTER HOURS AT THE PINNACLE: President’s Secret Affair Inside the Inner Circle."*** Complete with late-night motorcade logs, a leaked encrypted message snippet, and anonymous Palace testimony.
- *(If `covert_elimination_ordered` was leaked by a hostile oligarch or disgraced minister:)* **Headline: *"BLOOD ON THE BLANK PAGE: Palace Linked to Coastal Bypass 'Accident'."***
- *(If Clean on both, but took heavy oligarch deals:)* **Headline: *"THE GLASS TOWER PRESIDENCY: Inside the Secret Bailouts & No-Bid Stadium Deals."***
- *(If Truly Clean across the board:)* **Tomasz Brenner** still launches a fierce partisan No-Confidence attack over inflation/policy—*but* without a lethal scandal, your moral shield holds strong!

---

## Scene 11.2 — *Behind Closed Doors* (First Lady Miriam’s Confrontation)
**Setting:** The Private Residence, **The Pinnacle**. That evening. *(Plays with full force if `affair_clara` or `affair_nadia` is exposed or suspected.)*
**Cast:** **First Lady Miriam**.

**Narrator:**
The Residence is silent. On the table sits the newspaper—folded neatly, untouched, beside the two teacups from Inauguration Night four years ago.

**Miriam:**
*(Voice steady, quieter and more devastating than shouting.)*
"I stood next to you at the stadium in front of three billion people. I looked **Clara** and **Nadia** in the eye every single week. And back in Independence Square, I asked you for one thing—just tell me the truth. Did you even remember that promise?"

**Choices:**
1. **[Brutal Honesty & Remorse] "I failed you, Miriam. No excuses, no spin—I lost myself inside this building, and I am deeply sorry."**
   - **Short-Term:** `Miriam Trust +10` *(if `miriam_bond_strong` / `miriam_promise_truth`)*
   - **Long-Term:** If your marriage foundation was strong, Miriam refuses to humiliate you publicly and agrees to decide your future privately after the election. If already broken, she packs her bags quietly with dignity.
2. **[Political Deflection] "Miriam, we are sixty days from an election. Brenner and Solano are trying to destroy everything we built—I need you beside me on the stage."**
   - **Short-Term:** `Miriam Trust -30`, `Narrative -5`
   - **Long-Term:** `flag: miriam_walks_out` — Miriam leaves **The Pinnacle** the next morning in full view of the press, devastating **Sunvale Plains** and moderate voters.

---

## Scene 11.3 — *The Survival Choice* (Impeachment & Endgame)
**Setting:** The Oval Strategy Room, **The Pinnacle**. **Speaker Grace Okafor** has called an emergency parliamentary session; **Tomasz Brenner** has filed **Articles of Impeachment**; **Chief Justice Walter Bergman** is reviewing the constitutional dossier.
**Cast:** **Arthur Kestrel**, **Interior Minister**, **Nadia Lind**, **Clara Mbeki**.

**Arthur Kestrel:**
"The knives are out, Mr. President. Parliament votes on impeachment in forty-eight hours. You have four cards left in your hand."

**Choices:**
1. **Address the Nation Live — Own Your Record, Apologize Where Wrong, and Let the Voters Judge You in Sixty Days.**
   - **Short-Term:** `Democracy +8`, `Sunvale & Aurelia Voters +8` *(if Service Delivery & Economy >= 60)*
   - **Long-Term:** Survives impeachment **if** `Parliament Support >= 45` or `Chief Justice Bergman` is an ally (and no proven murder order). Sets up a dramatic Election Night showdown!
2. **Scapegoat the Insider — Fire Clara/Nadia Publicly & Blame Rogue Staff / Ministers.**
   - **Short-Term:** `Parliament +10`, `Active Staffer Loyalty -100`, `Narrative -4`
   - **Long-Term:** `flag: scapegoated_inner_circle` — Cold survival. Saves your seat in Parliament, *but* shatters your Inner Circle forever—and the fired staffer may publish a tell-all memoir before Election Day.
3. **[Strongman Option] Declare a National Security Emergency — Suspend the Impeachment Session & Order *Pulse* / Press Blackout.**
   - **Short-Term:** `Democracy -35`, `Foreign Standing -25`, `War/Interior Loyalty Check`
   - **Long-Term:** If **Minister of War** & **Interior** are loyal → Locks in **Ending 3: *The Iron Pinnacle (Autocratic Strongman)***. If they refuse → **Military/Constitutional Ouster (Ending 6)**!
4. **Resign with Dignity Before the Vote.**
   - **Short-Term:** Immediate peaceful transfer of power.
   - **Long-Term:** Unlocks **Ending 7: *The Resigned Statesman***.

---

# TURN 12 — *The Verdict of Valen* (Election Night & All 7 Endings)

## Scene 12.1 — *The Tally*
**Setting:** The Oval Strategy Room, **The Pinnacle** (or the back seat of **Echelon** with **Mateo Silva**). Election Night, Year 4. Live returns light up all five provinces on the strategic map:
- **Aurelia Metro** *(Tech, Democracy, Universities, Global Prestige)*
- **Ironcoast** *(Power Grid, Port Jobs, Unions, Oligarch Fairness)*
- **Highland Reach** *(Lithium Revenue-Sharing, Autonomy, Mining Cleanliness)*
- **Sunvale Plains** *(Service Delivery — Clinics/Water/Inflation, Moral Integrity)*
- **Northwatch** *(Border Security, Korrath Deterrence, Military Strength)*

---

## The 7 Distinct Endings

1. **Ending 1 — *The Visionary Reformer* (Landslide Re-Election)**
   - *Conditions:* Re-elected with `Democracy >= 65`, `Service Delivery / Reality >= 65`, `Tech Sovereignty >= 65`, clean hands (`!covert_elimination_ordered`, `!affair` exposed).
   - *Epilogue:* Valen emerges as a beacon of modern digital democracy. The grid hums, universities thrive, **Miriam** stands proudly beside you on the Marble Steps, and **Arthur, Clara, and Nadia** toast a second term—still a united Inner Circle.
2. **Ending 2 — *The Velvet Pragmatist* (Re-Elected by Narrow Margin)**
   - *Conditions:* Re-elected despite cutting oligarch deals or surviving political compromises.
   - *Epilogue:* You beat **Tomasz Brenner** by three points. The economy grew, services held, and the oligarchs got their slice. **Arthur Kestrel** smiles dryly: *"History doesn't remember saints, Mr. President. It remembers winners."*
3. **Ending 3 — *The Iron Pinnacle* (Autocratic Strongman)**
   - *Conditions:* Used emergency decrees, crushed oligarchs/courts, or suspended impeachment with loyal War/Interior backing.
   - *Epilogue:* You remain in **The Pinnacle** indefinitely—*Pulse* is state-filtered, **Chief Justice Bergman** is forced into retirement, **Miriam** has quietly left the Residence, and **Echelon** now drives through silent, heavily policed streets.
4. **Ending 4 — *The Wartime President* (Victory or Ashes)**
   - *Conditions:* Entered full regional war with **Marshal Viktor Korr**.
   - *Epilogue (Victory):* Valen’s flags fly secure over Northwatch; you win re-election as the republic’s iron defender, though the economy bears scars for a decade. *(Quagmire):* Exhausted voters turn you out for peace.
5. **Ending 5 — *The Scandal Survivor* (Pyrrhic Second Term)**
   - *Conditions:* Survived the exposed **Clara/Nadia** affair or oligarch scandal and narrowly won re-election on strong Economy/Service Delivery.
   - *Epilogue:* You kept the office—but lost almost everything inside it. The Residence upstairs is empty, the **Clara–Nadia** partnership is broken beyond repair, and **The Pinnacle** has never felt quieter.
6. **Ending 6 — *The Fall* (Impeached & Indicted)**
   - *Conditions:* Convicted by Parliament over the exposed covert elimination (`covert_elimination_ordered`), affair cover-up, or corruption—or ousted after a failed emergency decree.
   - *Epilogue:* **Speaker Grace Okafor** bangs the gavel. You walk out the South Gate past a wall of cameras—only **Mateo Silva** (if loyal) waits quietly by the curb to shake your hand one last time.
7. **Ending 7 — *The Peaceful Departure* (Defeated at the Ballot Box or Resigned Statesman)**
   - *Conditions:* Lost the Year 4 election fairly to **Tomasz Brenner** (or resigned cleanly before impeachment).
   - *Epilogue:* You leave a handwritten note on the desk of **The Pinnacle** for your successor, step into **Echelon** for the last time with **Miriam** (if your bond survived), and watch Aurelia’s lights glow—knowing you left the republic stronger than you found it.
