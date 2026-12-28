import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ActiveTab,
  CampaignMandate,
  CharacterRelationship,
  DecisionRecord,
  DialogueChoice,
  EndingSummary,
  EncryptedMessage,
  InnerCircleId,
  MinisterCandidate,
  MinistryId,
  NationalMetrics,
  OligarchId,
  OligarchState,
  PresidentBackground,
  PulsePost,
  RegionId,
  RegionState,
} from '../types/game';
import { STORY_NODES } from '../data/storyNodes';

const clamp = (val: number, min = 0, max = 100) => Math.max(min, Math.min(max, val));

export interface GameState {
  started: boolean;
  activeTab: ActiveTab;
  currentNodeId: string;
  cabinetMode: boolean;
  ending: EndingSummary | null;

  background: PresidentBackground | null;
  mandate: CampaignMandate | null;

  metrics: NationalMetrics;
  relationships: Record<InnerCircleId, CharacterRelationship>;
  oligarchs: Record<OligarchId, OligarchState>;
  regions: Record<RegionId, RegionState>;
  cabinet: Partial<Record<MinistryId, MinisterCandidate>>;
  flags: Record<string, boolean>;

  pulsePosts: PulsePost[];
  encryptedMessages: EncryptedMessage[];
  unreadPulse: number;
  unreadComms: number;
  decisionLog: DecisionRecord[];

  startNewGame: () => void;
  resetGame: () => void;
  setActiveTab: (tab: ActiveTab) => void;
  makeChoice: (choice: DialogueChoice) => void;
  appointMinister: (ministry: MinistryId, candidate: MinisterCandidate) => void;
  confirmCabinet: () => void;
}

const createInitialState = () => ({
  started: false,
  activeTab: 'story' as ActiveTab,
  currentNodeId: 'p1_background',
  cabinetMode: false,
  ending: null as EndingSummary | null,

  background: null as PresidentBackground | null,
  mandate: null as CampaignMandate | null,

  metrics: {
    reality: 46,
    narrative: 52,
    democracy: 58,
    economy: 44,
    techSovereignty: 42,
    foreignStanding: 50,
    parliamentSupport: 46,
    treasury: 6,
  } as NationalMetrics,

  relationships: {
    arthur: {
      id: 'arthur',
      name: 'Arthur Kestrel',
      role: 'Chief Presidential Advisor',
      loyalty: 74,
      trust: 68,
      closeness: 20,
      leakRisk: 12,
    },
    clara: {
      id: 'clara',
      name: 'Clara Mbeki',
      role: 'Private Secretary',
      loyalty: 82,
      trust: 76,
      closeness: 12,
      leakRisk: 8,
    },
    nadia: {
      id: 'nadia',
      name: 'Nadia Lind',
      role: 'Director of Communications',
      loyalty: 78,
      trust: 72,
      closeness: 12,
      leakRisk: 10,
    },
    miriam: {
      id: 'miriam',
      name: 'Miriam',
      role: 'First Lady of Valen',
      loyalty: 90,
      trust: 84,
      closeness: 85,
      leakRisk: 0,
    },
    mateo: {
      id: 'mateo',
      name: 'Mateo Silva',
      role: 'Official Driver of Echelon',
      loyalty: 72,
      trust: 70,
      closeness: 25,
      leakRisk: 5,
    },
  } as Record<InnerCircleId, CharacterRelationship>,

  oligarchs: {
    thorne: {
      id: 'thorne',
      name: 'Julian Thorne',
      company: 'Pulse Corp',
      sector: 'Social Media, AI & Cloud',
      influence: 85,
      relationship: 0,
      status: 'Watching from Aurelia Tech Park',
    },
    korhonen: {
      id: 'korhonen',
      name: 'Helena Korhonen',
      company: 'Valen Lithium & Grid (VLG)',
      sector: 'Power Generation & Lithium',
      influence: 78,
      relationship: -5,
      status: 'Demanding emergency tariff & bailout relief',
    },
    al_rashid: {
      id: 'al_rashid',
      name: 'Malik Al-Rashid',
      company: 'Meridian Construction & Media',
      sector: 'Infrastructure & TV Networks',
      influence: 70,
      relationship: 5,
      status: 'Eyeing major Summit & World Cup contracts',
    },
  } as Record<OligarchId, OligarchState>,

  regions: {
    aurelia_metro: {
      id: 'aurelia_metro',
      name: 'Aurelia Metro',
      subtitle: 'Capital · Tech, Finance & Universities',
      population: '9.4M',
      voterSupport: 54,
      gridHealth: 62,
      unrest: 24,
      crisisTitle: 'Inauguration Spotlight',
      crisisDetail: 'High expectations from urban youth and tech founders; Pulse feeds are hyper-active.',
    },
    ironcoast: {
      id: 'ironcoast',
      name: 'Ironcoast',
      subtitle: 'Industrial Port Belt · Unions',
      population: '7.8M',
      voterSupport: 48,
      gridHealth: 34,
      unrest: 48,
      crisisTitle: 'Substation Four Blackout',
      crisisDetail: 'Rolling power cuts hit 40,000 households and two major export piers.',
    },
    highland_reach: {
      id: 'highland_reach',
      name: 'Highland Reach',
      subtitle: 'Lithium Heartland · Regionalist Bloc',
      population: '5.1M',
      voterSupport: 42,
      gridHealth: 52,
      unrest: 38,
      crisisTitle: 'Royalty Autonomy Demands',
      crisisDetail: 'MP Tariq Mansour’s 8 swing seats demand 20% local lithium revenue sharing.',
    },
    sunvale_plains: {
      id: 'sunvale_plains',
      name: 'Sunvale Plains',
      subtitle: 'Agricultural Heartland · Rural Voters',
      population: '7.6M',
      voterSupport: 46,
      gridHealth: 48,
      unrest: 30,
      crisisTitle: '11% Inflation Squeeze',
      crisisDetail: 'Fuel, fertilizer, and rural clinic shortages are testing household patience.',
    },
    northwatch: {
      id: 'northwatch',
      name: 'Northwatch',
      subtitle: 'Northern Strait · Border Garrisons',
      population: '4.1M',
      voterSupport: 50,
      gridHealth: 58,
      unrest: 22,
      crisisTitle: 'Korrath Border Activity',
      crisisDetail: 'Elevated radar chatter along the Republic of Korrath frontier.',
    },
  } as Record<RegionId, RegionState>,

  cabinet: {} as Partial<Record<MinistryId, MinisterCandidate>>,
  flags: {} as Record<string, boolean>,

  pulsePosts: [
    {
      id: 'init-1',
      author: 'The Aurelia Chronicle',
      handle: '@AureliaChronicle',
      verified: true,
      outlet: true,
      content:
        'BREAKING: Republic of Valen swears in new President amid 11% inflation, rolling Ironcoast blackouts, and a hung Parliament 8 seats shy of a majority.',
      timestamp: 'Day 1 · 10:05',
      sentiment: 'breaking',
    },
    {
      id: 'init-2',
      author: 'Tomasz Brenner',
      handle: '@TomaszBrennerMP',
      verified: true,
      content:
        'Grand speeches at Independence Square won’t keep Ironcoast’s lights on. Parliament will hold The Pinnacle accountable from Hour One.',
      timestamp: 'Day 1 · 10:12',
      sentiment: 'negative',
    },
  ] as PulsePost[],

  encryptedMessages: [
    {
      id: 'msg-1',
      senderId: 'clara',
      senderName: 'Clara Mbeki',
      senderRole: 'Private Secretary',
      text: 'Welcome to The Pinnacle, Mr. President. Echelon is staged at the South Arch and your 8-Ministry shortlist is encrypted on your desk.',
      timestamp: 'Day 1 · 09:50',
    },
    {
      id: 'msg-2',
      senderId: 'nadia',
      senderName: 'Nadia Lind',
      senderRole: 'Director of Communications',
      text: 'Oath clip is already trending #1 on Pulse. Clara and I are synced on the press pool—standing by for your first directive.',
      timestamp: 'Day 1 · 09:58',
    },
  ] as EncryptedMessage[],

  unreadPulse: 1,
  unreadComms: 1,
  decisionLog: [] as DecisionRecord[],
});

function evaluateEnding(state: GameState): EndingSummary {
  const { metrics, flags, regions } = state;
  const avgVoters = Math.round(
    (regions.aurelia_metro.voterSupport +
      regions.ironcoast.voterSupport +
      regions.highland_reach.voterSupport +
      regions.sunvale_plains.voterSupport +
      regions.northwatch.voterSupport) /
      5,
  );

  const affairActive = Boolean(flags.affair_clara || flags.affair_nadia);
  const affairExposed = affairActive && Boolean(flags.scandal_exposed);

  if (flags.ending_resigned) {
    return {
      id: 'peaceful_departure',
      title: 'The Peaceful Departure',
      subtitle: 'Resigned Statesman · Year 4',
      verdict: `Average National Voter Support: ${avgVoters}% · Democracy: ${metrics.democracy}/100`,
      tone: 'pragmatic',
      epilogueParagraphs: [
        'Rather than drag the Republic of Valen through a bitter impeachment crisis, you stepped down from The Pinnacle with quiet dignity, ensuring an orderly constitutional transition.',
        'You left a handwritten note on the walnut desk for your successor and took one last quiet ride in Echelon with Mateo Silva at the wheel, watching Aurelia’s lights glow across the bay.',
      ],
    };
  }

  if (flags.ending_impeached) {
    return {
      id: 'the_fall',
      title: 'The Fall',
      subtitle: 'Impeached & Indicted · Year 4',
      verdict: `Parliament voted to remove you from office. Democracy: ${metrics.democracy}/100`,
      tone: 'tragic',
      epilogueParagraphs: [
        'Speaker Grace Okafor banged the gavel as Articles of Impeachment passed. Iris Solano’s front-page investigation and Chief Justice Walter Bergman’s constitutional ruling sealed the fate of your presidency.',
        'You walked out the South Gate of The Pinnacle past a wall of flashing cameras. Only Mateo Silva waited quietly by the curb to shake your hand one final time.',
      ],
    };
  }

  if (flags.ending_strongman) {
    return {
      id: 'iron_pinnacle',
      title: 'The Iron Pinnacle',
      subtitle: 'Autocratic Strongman · Indefinite Term',
      verdict: `Order by Decree · Democracy: ${metrics.democracy}/100 · Tech Control: ${metrics.techSovereignty}/100`,
      tone: 'dark',
      epilogueParagraphs: [
        'When Parliament moved against you, the security services held the line. Emergency decrees suspended the impeachment floor, Pulse feeds fell silent under state filters, and Chief Justice Bergman was forced into retirement.',
        'You still rule from The Pinnacle—feared by oligarchs and Marshal Korr alike—but the Residence upstairs is empty, and Echelon now glides through quiet, heavily policed streets.',
      ],
    };
  }

  if (flags.war_victory) {
    return {
      id: 'wartime_president',
      title: 'The Wartime President',
      subtitle: 'Victor of the Northwatch Campaign · Re-Elected',
      verdict: `National Support: ${avgVoters}% · Northwatch Support: ${regions.northwatch.voterSupport}%`,
      tone: 'pragmatic',
      epilogueParagraphs: [
        'Valen’s joint air, armor, and cyber offensive shattered Marshal Viktor Korr’s northern brigades. Voters rallied behind the commander-in-chief who refused to blink under fire.',
        'You return to The Pinnacle for a second term as the republic’s iron defender, though rebuilding the northern corridor and healing the wartime economy will define the decade ahead.',
      ],
    };
  }

  if (avgVoters >= 52 && affairExposed) {
    return {
      id: 'scandal_survivor',
      title: 'The Scandal Survivor',
      subtitle: 'Pyrrhic Second Term · Re-Elected',
      verdict: `National Support: ${avgVoters}% · Economy: ${metrics.economy}/100 · Reality: ${metrics.reality}/100`,
      tone: 'dark',
      epilogueParagraphs: [
        'Against all odds, your economic and service-delivery record carried you past Tomasz Brenner on Election Night despite Iris Solano’s bombshell exposé.',
        'You kept the presidency—but lost almost everything inside it. The partnership between Clara Mbeki and Nadia Lind is fractured beyond repair, Miriam’s chair at the Residence stands empty, and The Pinnacle has never felt quieter.',
      ],
    };
  }

  if (
    avgVoters >= 56 &&
    metrics.democracy >= 60 &&
    metrics.reality >= 56 &&
    !flags.covert_elimination_ordered &&
    !affairExposed
  ) {
    return {
      id: 'visionary_reformer',
      title: 'The Visionary Reformer',
      subtitle: 'Landslide Re-Election · Historic Second Term',
      verdict: `National Support: ${avgVoters}% · Democracy: ${metrics.democracy}/100 · Tech Sovereignty: ${metrics.techSovereignty}/100`,
      tone: 'triumph',
      epilogueParagraphs: [
        'Election Night turns gold across Aurelia Metro, Ironcoast, and Sunvale Plains. Under your leadership, Valen ended the blackouts, built a sovereign modern economy, held incompetent officials accountable, and proved democracy can deliver.',
        'Miriam stands proudly beside you on the Marble Steps as cameras roar—and inside The Pinnacle, Arthur Kestrel, Clara Mbeki, and Nadia Lind raise a glass to four more years, still a united Inner Circle.',
      ],
    };
  }

  if (avgVoters >= 50) {
    return {
      id: 'velvet_pragmatist',
      title: 'The Velvet Pragmatist',
      subtitle: 'Narrow Re-Election · Second Term Secured',
      verdict: `National Support: ${avgVoters}% · Economy: ${metrics.economy}/100 · Parliament: ${metrics.parliamentSupport}%`,
      tone: 'pragmatic',
      epilogueParagraphs: [
        'You defeated Opposition Leader Tomasz Brenner by a razor-thin margin. You traded purity for survival, cut deals where necessary, and delivered enough stability to earn four more years.',
        'Arthur Kestrel pours two glasses in the Oval Strategy Room and smiles dryly: "History doesn’t remember saints, Mr. President. It remembers winners."',
      ],
    };
  }

  return {
    id: 'ballot_defeat',
    title: 'The Peaceful Departure',
    subtitle: 'Defeated at the Ballot Box · Year 4',
    verdict: `National Support: ${avgVoters}% · Tomasz Brenner Wins the Presidency`,
    tone: 'tragic',
    epilogueParagraphs: [
      'When the final returns from Ironcoast and Sunvale Plains came in, the coalition wasn’t enough. Tomasz Brenner claimed victory at Independence Square.',
      'You conceded with grace, stepped into Echelon one last time, and left The Pinnacle peacefully—knowing that history, not tonight’s headlines, will write the final verdict on your term.',
    ],
  };
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...createInitialState(),

      startNewGame: () =>
        set({
          ...createInitialState(),
          started: true,
        }),

      resetGame: () =>
        set({
          ...createInitialState(),
          started: false,
        }),

      setActiveTab: (tab) =>
        set((state) => ({
          activeTab: tab,
          unreadPulse: tab === 'pulse' ? 0 : state.unreadPulse,
          unreadComms: tab === 'comms' ? 0 : state.unreadComms,
        })),

      appointMinister: (ministry, candidate) =>
        set((state) => ({
          cabinet: {
            ...state.cabinet,
            [ministry]: candidate,
          },
        })),

      confirmCabinet: () =>
        set((state) => {
          const metrics = { ...state.metrics };
          const flags = { ...state.flags };
          const oligarchs = { ...state.oligarchs };

          Object.values(state.cabinet).forEach((minister) => {
            if (!minister) return;
            if (minister.effects) {
              (Object.keys(minister.effects) as (keyof NationalMetrics)[]).forEach((k) => {
                const delta = minister.effects[k] ?? 0;
                metrics[k] = k === 'treasury' ? clamp(metrics[k] + delta, 0, 15) : clamp(metrics[k] + delta);
              });
            }
            if (minister.flags) {
              minister.flags.forEach((f) => {
                flags[f] = true;
              });
            }
            if (minister.oligarchDeltas) {
              (Object.keys(minister.oligarchDeltas) as OligarchId[]).forEach((oid) => {
                const d = minister.oligarchDeltas?.[oid];
                if (!d) return;
                oligarchs[oid] = {
                  ...oligarchs[oid],
                  influence: clamp(oligarchs[oid].influence + (d.influence ?? 0)),
                  relationship: clamp(oligarchs[oid].relationship + (d.relationship ?? 0), -100, 100),
                };
              });
            }
          });

          const newPulse: PulsePost = {
            id: `pulse-cab-${Date.now()}`,
            author: 'The Aurelia Chronicle',
            handle: '@AureliaChronicle',
            verified: true,
            outlet: true,
            content:
              'CABINET SEATED: The Pinnacle submits all 8 Ministerial nominees to Parliament. Markets and unions are dissecting the balance of technocrats, hawks, and reformers.',
            timestamp: 'Day 2 · 19:15',
            sentiment: 'breaking',
          };

          const newMsg: EncryptedMessage = {
            id: `msg-cab-${Date.now()}`,
            senderId: 'arthur',
            senderName: 'Arthur Kestrel',
            senderRole: 'Chief Presidential Advisor',
            text: 'All eight chairs are filled. Speaker Grace Okafor confirmed the roster—now brace for the first real Cabinet brawl over the grid and 6G.',
            timestamp: 'Day 2 · 19:20',
          };

          return {
            cabinetMode: false,
            currentNodeId: 'c1_t1_miriam_night',
            metrics,
            flags,
            oligarchs,
            pulsePosts: [newPulse, ...state.pulsePosts],
            encryptedMessages: [newMsg, ...state.encryptedMessages],
            unreadPulse: state.unreadPulse + 1,
            unreadComms: state.unreadComms + 1,
            decisionLog: [
              {
                id: `log-cab-${Date.now()}`,
                chapter: 1,
                turn: 1,
                sceneTitle: 'The Eight Chairs',
                choiceLabel: 'Appointed 8-Minister Cabinet',
                summary: Object.values(state.cabinet)
                  .map((m) => `${m?.ministryLabel}: ${m?.name}`)
                  .join(' · '),
              },
              ...state.decisionLog,
            ],
          };
        }),

      makeChoice: (choice) => {
        const state = get();
        const currentNode = STORY_NODES[state.currentNodeId];

        const metrics = { ...state.metrics };
        if (choice.effects) {
          (Object.keys(choice.effects) as (keyof NationalMetrics)[]).forEach((k) => {
            const delta = choice.effects?.[k] ?? 0;
            metrics[k] = k === 'treasury' ? clamp(metrics[k] + delta, 0, 15) : clamp(metrics[k] + delta);
          });
        }

        const relationships = { ...state.relationships };
        if (choice.relationshipDeltas) {
          (Object.keys(choice.relationshipDeltas) as InnerCircleId[]).forEach((cid) => {
            const d = choice.relationshipDeltas?.[cid];
            if (!d) return;
            relationships[cid] = {
              ...relationships[cid],
              loyalty: clamp(relationships[cid].loyalty + (d.loyalty ?? 0)),
              trust: clamp(relationships[cid].trust + (d.trust ?? 0)),
              closeness: clamp(relationships[cid].closeness + (d.closeness ?? 0)),
              leakRisk: clamp(relationships[cid].leakRisk + (d.leakRisk ?? 0)),
            };
          });
        }

        const oligarchs = { ...state.oligarchs };
        if (choice.oligarchDeltas) {
          (Object.keys(choice.oligarchDeltas) as OligarchId[]).forEach((oid) => {
            const d = choice.oligarchDeltas?.[oid];
            if (!d) return;
            oligarchs[oid] = {
              ...oligarchs[oid],
              influence: clamp(oligarchs[oid].influence + (d.influence ?? 0)),
              relationship: clamp(oligarchs[oid].relationship + (d.relationship ?? 0), -100, 100),
            };
          });
        }

        const regions = { ...state.regions };
        if (choice.regionDeltas) {
          (Object.keys(choice.regionDeltas) as RegionId[]).forEach((rid) => {
            const d = choice.regionDeltas?.[rid];
            if (!d) return;
            regions[rid] = {
              ...regions[rid],
              voterSupport: clamp(regions[rid].voterSupport + (d.voterSupport ?? 0)),
              gridHealth: clamp(regions[rid].gridHealth + (d.gridHealth ?? 0)),
              unrest: clamp(regions[rid].unrest + (d.unrest ?? 0)),
              crisisTitle: d.crisisTitle ?? regions[rid].crisisTitle,
              crisisDetail: d.crisisDetail ?? regions[rid].crisisDetail,
            };
          });
        }

        const flags = { ...state.flags };
        if (choice.setFlags) {
          choice.setFlags.forEach((f) => {
            flags[f] = true;
          });
        }

        const addedPulse: PulsePost[] = (choice.addPulse ?? []).map((p, idx) => ({
          ...p,
          id: `pulse-${Date.now()}-${idx}`,
        }));

        const addedComms: EncryptedMessage[] = (choice.addComms ?? []).map((m, idx) => ({
          ...m,
          id: `msg-${Date.now()}-${idx}`,
        }));

        const decisionLog = currentNode
          ? [
              {
                id: `log-${Date.now()}`,
                chapter: currentNode.chapter,
                turn: currentNode.turn,
                sceneTitle: currentNode.title,
                choiceLabel: choice.label,
                summary: choice.ledgerSummary ?? choice.sublabel ?? 'Executive decision recorded.',
              },
              ...state.decisionLog,
            ]
          : state.decisionLog;

        // Dynamic routing
        let nextNodeId = choice.nextNodeId;
        let cabinetMode = false;
        let ending: EndingSummary | null = state.ending;

        if (nextNodeId === 'DYNAMIC_CABINET') {
          cabinetMode = true;
          nextNodeId = state.currentNodeId;
        } else if (nextNodeId === 'DYNAMIC_CH3_AFFAIR') {
          const claraClose = relationships.clara.closeness;
          const nadiaClose = relationships.nadia.closeness;
          if (claraClose >= 28 && claraClose >= nadiaClose && !flags.clara_boundary_firm) {
            nextNodeId = 'c3_t8_affair_clara';
          } else if (nadiaClose >= 28 && !flags.nadia_boundary_firm) {
            nextNodeId = 'c3_t8_affair_nadia';
          } else {
            nextNodeId = 'c3_t8_affair_clean';
          }
        } else if (nextNodeId === 'DYNAMIC_CH4_ENDING') {
          const nextState: GameState = {
            ...state,
            metrics,
            relationships,
            oligarchs,
            regions,
            flags,
          };
          ending = evaluateEnding(nextState);
          nextNodeId = 'ending_screen';
        }

        set({
          background: choice.setBackground ?? state.background,
          mandate: choice.setMandate ?? state.mandate,
          metrics,
          relationships,
          oligarchs,
          regions,
          flags,
          pulsePosts: [...addedPulse, ...state.pulsePosts],
          encryptedMessages: [...addedComms, ...state.encryptedMessages],
          unreadPulse: state.unreadPulse + addedPulse.length,
          unreadComms: state.unreadComms + addedComms.length,
          decisionLog,
          cabinetMode,
          currentNodeId: nextNodeId,
          ending,
        });
      },
    }),
    {
      name: 'republic-of-valen-save-v1',
    },
  ),
);
