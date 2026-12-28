# Act I Script — *Entering The Pinnacle*

> **Format:** Interactive *Suzerain*-style scene script. Each scene lists its **Setting**, **Cast**, **State Triggers/Effects**, and **Dialogue Branches** so it maps 1-to-1 into our TypeScript story engine.

---

## PROLOGUE — *Before the Oath*

### Node P1: Who You Were
**Narrator:**
Before the motorcades, before the cameras of Aurelia Metro, before the brass doors of **The Pinnacle** opened to your name—Valen knew you for the life you built outside politics.

**Choice — Choose your background:**
1. **Constitutional Lawyer** — *You defended journalists and challenged emergency decrees in Valen’s Supreme Court.*
   - `flag: bg_lawyer` | `+8 Democracy` | `+5 Parliament` | *Unlocks legal/constitutional dialogue options.*
2. **Economist & Central Bank Strategist** — *You spent a decade steering Valen’s bond markets through regional shocks.*
   - `flag: bg_economist` | `+8 Economy` | `+1 Treasury` | *Unlocks fiscal/trade dialogue options.*
3. **Tech Founder & Systems Engineer** — *You built Valen’s first domestic cloud-security firm before selling it to enter public life.*
   - `flag: bg_tech` | `+10 Tech Sovereignty` | `+6 Narrative` | *Unlocks ICT/cyber dialogue options.*
4. **Senior Diplomat & Civil Servant** — *You negotiated trade corridors with both the Atlantic Accord and the Eastern Meridian.*
   - `flag: bg_diplomat` | `+8 Foreign Standing` | `+5 Public Service` | *Unlocks diplomatic/summit dialogue options.*

### Node P2: How You Won
**Narrator:**
The election was decided by 1.8 percent—a razor-thin mandate in a country exhausted by rolling blackouts and 11% inflation. Your party won the presidency, but fell eight seats short of a parliamentary majority.

**Choice — How did you campaign?**
1. **"A Clean Break."** — *Grassroots reform, anti-corruption, and digital transparency.* (`flag: mandate_reformer`, `+6 Reality`, `-4 Party Establishment`)
2. **"Steady Hands."** — *Pragmatic coalition-building and institutional stability.* (`flag: mandate_pragmatist`, `+6 Parliament`, `+4 Markets`)
3. **"Valen First."** — *Bold national sovereignty, industrial revival, and unapologetic strength.* (`flag: mandate_sovereign`, `+6 Narrative`, `+4 Military/War`)

### Node P3: Five Minutes to the Swearing-In
**Setting:** Backstage holding room, Independence Square. Distant roar of 40,000 citizens.
**Cast:** **Miriam** (First Lady)

**Miriam:**
*(Adjusts the lapel of your coat, her hands steady despite the thunder of the crowd outside.)*
"Look at me. Once you walk through those doors, nobody in **The Pinnacle** is going to tell you the whole truth for the next four years. Not out of malice—just because power makes people careful."

**Choices:**
1. *"Then I’ll need you to keep telling it to me, Miriam."*
   - `Miriam Trust +8` — **Miriam** smiles faintly: *"Deal. Just don't disappear behind security clearances on me."*
2. *"Arthur, Clara, and Nadia aren't yes-men. That’s why I brought them."*
   - `Miriam Trust +2`, `Inner Circle Loyalty +3` — **Miriam** nods thoughtfully: *"They’re brilliant. Just remember they work for the President. I’m married to the man."*
3. *"I can handle The Pinnacle. Let’s go make history."*
   - `Narrative +4`, `Miriam Trust -2` — **Miriam** squeezes your wrist: *"Alright, Mr. President. Don't keep the republic waiting."*

---

## ACT I, SCENE 1 — *Inside Echelon*

**Setting:** The armored rear cabin of **Echelon**, gliding away from Independence Square toward **The Pinnacle**. Rain streaks the tinted bulletproof glass. Blue-and-gold escort lights pulse across the leather seats.
**Cast:** **Arthur Kestrel** (Chief Presidential Advisor), **Clara Mbeki** (Private Secretary), **Nadia Lind** (Director of Communications).

**Narrator:**
The heavy door seals with a hydraulic hush, cutting the cheering crowd down to a distant hum. Inside **Echelon**, the air smells of cedar, rain, and fresh briefing folders.

**Arthur Kestrel:**
*(Seated opposite you, tablet resting on his knee, already off the inauguration high.)*
"Congratulations, Mr. President. Enjoy the applause for the next four minutes—because by the time **Echelon** clears the North Gate of **The Pinnacle**, the honeymoon is over."

**Nadia Lind:**
*(Leaning forward from the jump seat, phone glowing with live Pulse feeds.)*
"Don't let Arthur ruin the moment. Your oath clip just hit 1.4 million views on *Pulse* in nine minutes. The hashtag `#NewValen` is leading in Aurelia Metro and Sunvale. Even the foreign wire desks picked up the speech."

**Clara Mbeki:**
*(Quietly handing you a slim encrypted slate, her voice calm and exact.)*
"Nadia’s right about the optics, sir—but you should see the regional telemetry before we step out in front of the press pool. Twelve minutes ago, Substation Four in Ironcoast tripped offline. Forty thousand households and two port terminals are dark."

**Nadia Lind:**
*(Wincing, glancing at Clara.)*
"And Opposition Leader Tomasz Brenner just posted a video from a dark street in Ironcoast: *'New President, same blackouts.'* It’s climbing fast. Clara and I already drafted two holding statements—we just need your call before the doors open."

**Choices:**
1. **[To Clara] "Give me the raw numbers first. Why did Substation Four fail?"**
   - `Reality +4`, `Clara Loyalty +5`
   - **Clara:** *"Aging turbines and zero reserve margin, sir. The outgoing ministry deferred maintenance for fourteen months. No spin is going to restart a transformer."*
2. **[To Nadia] "Hit back on Pulse immediately. Remind everyone we inherited a gutted grid."**
   - `Narrative +5`, `Nadia Loyalty +5`, `Parliament -2`
   - **Nadia:** *"Already queued. Sharp, presidential, zero defensiveness. Clara, sync the press release timestamp with the motorcade arrival."*
3. **[To Arthur] "How fast can we get the Cabinet seated? I’m not governing through caretaker ministers."**
   - `Arthur Loyalty +5`, `Parliament +3`
   - **Arthur:** *"That’s the right instinct. The shortlist for all eight ministries is waiting on your desk at **The Pinnacle**. Pick carefully—every chair you fill buys you an ally and makes you two enemies."*
4. **"We don't start this presidency panicking in the back of a car. Tell Ironcoast the President is listening—and let's get to work."**
   - `Reality +2`, `Narrative +2`, `All Inner Circle Loyalty +2`

**Narrator:**
**Echelon** climbs the cypress-lined ridge above Aurelia Metro. Ahead, the glass-and-limestone silhouette of **The Pinnacle** rises through the mist—illuminated, watchful, and waiting.

---

## ACT I, SCENE 2 — *The Eight Chairs (Cabinet Formation)*

**Setting:** The Oval Strategy Room, **The Pinnacle**. Evening of Day 1.
**Cast:** **Arthur Kestrel**, **Clara Mbeki**, **Nadia Lind**.

**Clara Mbeki:**
*(Spreading eight sleek digital dossiers across the conference table.)*
"Per the Constitution, Parliament must be notified of your eight Cabinet nominees within seventy-two hours. Arthur vetted the political math, Nadia ran media vulnerability checks, and I compiled their institutional records."

**Arthur Kestrel:**
"Eight ministries. You can pack them with technocrats who’ll fix the country and get you impeached, loyalists who’ll cheer you into a recession, or coalition brokers who’ll keep Parliament quiet while quietly running their own agendas. Your call, Mr. President."

### The 8 Ministerial Choices (2–3 Candidates Each)

1. **Minister of Interior** *(Internal security, policing, provinces)*
   - **Dir. Henrik Sato** *(Institutional Reformer)* — Modernizes policing, respected by courts & civil society; slower on hard crackdowns.
   - **Col. (Ret.) Dragan Varga** *(Law-and-Order Hawk)* — Ruthlessly effective against unrest & sabotage; alarms democratic watchdogs.
2. **Minister of Foreign Affairs** *(Diplomacy, global blocs, summits)*
   - **Amb. Evelyn Cross** *(Atlantic Accord Veteran)* — Opens Western credit & summit doors; viewed skeptically by Eastern Meridian.
   - **Dr. Kenji Takahashi** *(Balanced Pragmatist)* — Skilled at playing East and West off each other; fiercely protective of non-alignment.
3. **Minister of Finance** *(Budget, inflation, debt, global event funding)*
   - **Prof. Amara Diallo** *(Orthodox Technocrat)* — Calms bond markets and fights inflation; pushes painful austerity that hurts approval.
   - **Victor Morales** *(Populist Growth Advocate)* — Protects subsidies and public spending; risks inflation and market jitters.
4. **Minister of Minerals & Energy** *(Lithium, power grid, foreign concessions)*
   - **Eng. Farah Al-Mansoor** *(Grid Modernizer)* — Prioritizes clean energy & sovereign lithium refining; slower short-term cash.
   - **Bram Lindqvist** *(Deal-Maker Industrialist)* — Brings fast foreign capital and quick grid fixes; cozy with corporate/foreign lobbies.
5. **Minister of ICT** *(Major Pillar: 6G, AI sovereignty, cyber defense, Pulse regulation)*
   - **Dr. Priya Nair** *(Digital Sovereignty Architect)* — Champions domestic AI/cloud, strong cyber defense, open internet; expensive upfront.
   - **Devon Park** *(Silicon Pragmatist)* — Fast private-sector 6G rollout and global tech partnerships; relaxed on data-sovereignty rules.
   - **Marcus Hale** *(State-Control Strategist)* — Advocates tight *Pulse* regulation and national cyber-monitoring; boosts narrative control, angers youth/free-press advocates.
6. **Minister of War** *(Defense, Northwatch border, deterrence)*
   - **Gen. Roland Vance** *(Military Traditionalist)* — Commands deep respect in the barracks; pushes higher defense budgets and hard deterrence against Korrath.
   - **Hon. Sofia Mendes** *(Civilian Defense Strategist)* — Emphasizes cyber-defense, drones, and strict civilian oversight of the military; some generals resent her.
7. **Minister of Education** *(Universities, STEM workforce, youth)*
   - **Dr. Elias Mensah** *(STEM & Tech Reformer)* — Links universities to the ICT/minerals economy; clashes with traditionalist faculty.
   - **Beatrice Novak** *(Public Equity Champion)* — Expands rural schools and tuition relief; popular with Sunvale & families, costly for Finance.
8. **Minister of Public Service** *(Bureaucracy, anti-corruption, unions)*
   - **Lina Reyes** *(Anti-Corruption Crusader)* — Audits ministries and digitizes services; makes powerful enemies in the old bureaucracy.
   - **Samuel Osei** *(Veteran Union Mediator)* — Keeps civil servants and port unions cooperative; slow on structural reform.

*(After appointing all 8, **Nadia** shows you the immediate reaction on **The Pulse**, **Arthur** tallies your starting **Parliament Support**, and **Clara** schedules your first full Cabinet Briefing.)*

---

## ACT I, SCENE 3 — *Lights Over Aurelia* (Inauguration Night)

**Setting:** The Private Residence wing of **The Pinnacle**, 11:40 PM. Rain has cleared; the city lights flicker where Ironcoast’s rolling brownouts still linger.
**Cast:** **Miriam** (First Lady).

**Miriam:**
*(Standing by the tall window holding two cups of tea, looking out over the half-lit skyline.)*
"Clara called down twenty minutes ago to say you finally cleared the last Cabinet file. She sounds like she hasn't sat down since six this morning."

**Narrator:**
For the first time all day, there is no encrypted slate buzzing, no camera flash, no deputy minister waiting outside the door.

**Choices:**
1. *"She’s incredible—and Nadia practically carried the entire press office today. We have a strong team."*
   - `Miriam Trust +4`, `Inner Circle +2`
   - **Miriam** smiles warmly: *"Good. You’re going to need people you trust in that wing. Just promise me you won't let The Pinnacle swallow your whole life."*
2. *"I’m sorry I missed dinner, Miriam. The Ironcoast blackout blew up the schedule."*
   - `Miriam Trust +7`
   - **Miriam** hands you a cup: *"You don't have to apologize for Day One. Just remember to come upstairs when the lights go out, okay?"*
3. *"If we don't fix the grid and win the Tech Summit bid, we won't survive the year. Sleep can wait."*
   - `Reality +2`, `Miriam Trust -3`
   - **Miriam** looks back out the window, quieter now: *"That’s what every President says in January."*

---

## Upcoming Act I Scenes (Next in Queue)
- **Scene 4: First Full Cabinet Session** — The Blackout Winter crisis & the Eastern Meridian vs. Atlantic Accord 6G/Grid proposal (featuring your newly appointed Ministers of Finance, Minerals & Energy, ICT, and Foreign Affairs).
- **Scene 5: The Global Stage** — Foreign Affairs & Nadia pitch bidding to host the **Global Tech Summit** (Year 3) and the **World Cup** (Year 4)—massive prestige vs. Finance/Public Service cost.
- **Scene 6: Northwatch Alert** — Your Minister of War briefs you on Korrath’s border drone incursion.
