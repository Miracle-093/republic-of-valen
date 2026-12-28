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

export type InnerCircleId = 'arthur' | 'clara' | 'nadia' | 'miriam';

export type RegionId =
  | 'aurelia_metro'
  | 'ironcoast'
  | 'highland_reach'
  | 'sunvale_plains'
  | 'northwatch';

export interface NationalMetrics {
  reality: number; // 0-100: Material stability (grid, jobs, safety)
  narrative: number; // 0-100: Media & Pulse perception
  democracy: number; // 0-100: Institutional & constitutional health
  economy: number; // 0-100: Growth, inflation control, markets
  techSovereignty: number; // 0-100: ICT, 6G, AI & cyber resilience
  foreignStanding: number; // 0-100: Diplomatic clout & global event readiness
  parliamentSupport: number; // 0-100: Seats / coalition support
  treasury: number; // Fiscal capital points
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

export interface MinisterCandidate {
  id: string;
  ministry: MinistryId;
  name: string;
  archetype: string;
  summary: string;
  effects: Partial<NationalMetrics>;
  flags?: string[];
}

export interface DialogueLine {
  speakerId: InnerCircleId | 'narrator' | 'minister' | 'opposition';
  speakerName: string;
  speakerRole?: string;
  text: string;
  stageDirection?: string;
}

export interface DialogueChoice {
  id: string;
  label: string;
  sublabel?: string;
  requiredFlags?: string[];
  effects?: Partial<NationalMetrics>;
  relationshipDeltas?: Partial<Record<InnerCircleId, { loyalty?: number; trust?: number; closeness?: number }>>;
  setFlags?: string[];
  nextNodeId: string;
}

export interface StoryNode {
  id: string;
  act: 0 | 1 | 2 | 3 | 4;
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
  text: string;
  timestamp: string;
  isPrivateThread?: boolean;
}
