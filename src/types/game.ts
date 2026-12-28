export type PresidentBackground =
  | 'lawyer'
  | 'economist'
  | 'tech_founder'
  | 'diplomat';

export type CampaignMandate = 'reformer' | 'pragmatist' | 'sovereign';

export type MinistryId =
  | 'interior'
  | 'foreign_affairs'
  | 'finance'
  | 'minerals_energy'
  | 'ict'
  | 'war'
  | 'education'
  | 'public_service';

export type InnerCircleId = 'arthur' | 'clara' | 'nadia' | 'miriam' | 'mateo';

export type OligarchId = 'thorne' | 'korhonen' | 'al_rashid';

export type RegionId =
  | 'aurelia_metro'
  | 'ironcoast'
  | 'highland_reach'
  | 'sunvale_plains'
  | 'northwatch';

export type ActiveTab = 'story' | 'map' | 'pulse' | 'comms' | 'ledger';

export interface NationalMetrics {
  reality: number; // 0-100: Service Delivery & Material Stability
  narrative: number; // 0-100: Media & Pulse Perception
  democracy: number; // 0-100: Institutional & Constitutional Health
  economy: number; // 0-100: Growth, Inflation Control & Markets
  techSovereignty: number; // 0-100: ICT, 6G, AI & Cyber Resilience
  foreignStanding: number; // 0-100: Diplomatic Clout & Global Prestige
  parliamentSupport: number; // 0-100: Seats / Coalition Strength
  treasury: number; // Fiscal Capital (typically 0-12)
}

export interface CharacterRelationship {
  id: InnerCircleId;
  name: string;
  role: string;
  loyalty: number; // 0-100
  trust: number; // 0-100
  closeness: number; // 0-100 (tracks slow-burn Act II-III boundary dynamics)
  leakRisk: number; // 0-100
}

export interface OligarchState {
  id: OligarchId;
  name: string;
  company: string;
  sector: string;
  influence: number; // 0-100
  relationship: number; // -100 to +100
  status: string;
}

export interface RegionState {
  id: RegionId;
  name: string;
  subtitle: string;
  population: string;
  voterSupport: number; // 0-100
  gridHealth: number; // 0-100
  unrest: number; // 0-100
  crisisTitle?: string;
  crisisDetail?: string;
}

export interface MinisterCandidate {
  id: string;
  ministry: MinistryId;
  ministryLabel: string;
  name: string;
  archetype: string;
  summary: string;
  effects: Partial<NationalMetrics>;
  oligarchDeltas?: Partial<Record<OligarchId, { influence?: number; relationship?: number }>>;
  flags?: string[];
}

export interface DialogueLine {
  speakerId:
    | InnerCircleId
    | 'narrator'
    | 'minister'
    | 'opposition'
    | 'oligarch'
    | 'foreign'
    | 'judiciary'
    | 'parliament';
  speakerName: string;
  speakerRole?: string;
  stageDirection?: string;
  text: string;
  requiredFlags?: string[];
  forbiddenFlags?: string[];
}

export interface RegionDelta {
  voterSupport?: number;
  gridHealth?: number;
  unrest?: number;
  crisisTitle?: string;
  crisisDetail?: string;
}

export interface DialogueChoice {
  id: string;
  label: string;
  sublabel?: string;
  tag?: string;
  tone?: 'default' | 'dark' | 'personal' | 'diplomatic';
  requiredFlags?: string[];
  forbiddenFlags?: string[];
  effects?: Partial<NationalMetrics>;
  relationshipDeltas?: Partial<
    Record<InnerCircleId, { loyalty?: number; trust?: number; closeness?: number; leakRisk?: number }>
  >;
  oligarchDeltas?: Partial<Record<OligarchId, { influence?: number; relationship?: number }>>;
  regionDeltas?: Partial<Record<RegionId, RegionDelta>>;
  setFlags?: string[];
  setBackground?: PresidentBackground;
  setMandate?: CampaignMandate;
  addPulse?: Omit<PulsePost, 'id'>[];
  addComms?: Omit<EncryptedMessage, 'id'>[];
  ledgerSummary?: string;
  nextNodeId: string | 'DYNAMIC_CABINET' | 'DYNAMIC_CH3_AFFAIR' | 'DYNAMIC_CH4_ENDING';
}

export interface StoryNode {
  id: string;
  chapter: 0 | 1 | 2 | 3 | 4;
  turn: number;
  chapterLabel: string;
  dateLabel: string;
  location: string;
  title: string;
  lines: DialogueLine[];
  choices: DialogueChoice[];
}

export interface PulsePost {
  id: string;
  author: string;
  handle: string;
  verified?: boolean;
  outlet?: boolean;
  content: string;
  timestamp: string;
  sentiment: 'positive' | 'negative' | 'neutral' | 'breaking';
}

export interface EncryptedMessage {
  id: string;
  senderId: InnerCircleId;
  senderName: string;
  senderRole: string;
  text: string;
  timestamp: string;
  isPrivateThread?: boolean;
}

export interface DecisionRecord {
  id: string;
  chapter: number;
  turn: number;
  sceneTitle: string;
  choiceLabel: string;
  summary: string;
}

export interface EndingSummary {
  id: string;
  title: string;
  subtitle: string;
  verdict: string;
  epilogueParagraphs: string[];
  tone: 'triumph' | 'pragmatic' | 'dark' | 'tragic';
}
