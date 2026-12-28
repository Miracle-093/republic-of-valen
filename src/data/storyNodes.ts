import type { StoryNode } from '../types/game';
import { PROLOGUE_AND_CH1_NODES } from './chapters/prologueAndCh1';
import { CHAPTER2_NODES } from './chapters/chapter2';
import { CHAPTER3_NODES } from './chapters/chapter3';
import { CHAPTER4_NODES } from './chapters/chapter4';

export const STORY_NODES: Record<string, StoryNode> = {
  ...PROLOGUE_AND_CH1_NODES,
  ...CHAPTER2_NODES,
  ...CHAPTER3_NODES,
  ...CHAPTER4_NODES,
};
