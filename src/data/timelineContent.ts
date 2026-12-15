import type { ContentItem, FranchiseId } from '../types/cineverse';
import { MCU_INFINITY_SAGA_CONTENT } from './timelineMcuPart1';
import { MCU_MULTIVERSE_AND_CONNECTED_CONTENT } from './timelineMcuPart2';
import { XMEN_AND_DC_CONTENT } from './timelineHeroesOther';
import { FANTASY_SCIFI_CONTENT } from './timelineFantasyScifi';
import { BOND_AND_FAST_CONTENT } from './timelineBondAndFast';
import { ACTION_MONSTER_CONTENT } from './timelineActionMonsters';

export const ALL_CONTENT: ContentItem[] = [
  ...MCU_INFINITY_SAGA_CONTENT,
  ...MCU_MULTIVERSE_AND_CONNECTED_CONTENT,
  ...XMEN_AND_DC_CONTENT,
  ...FANTASY_SCIFI_CONTENT,
  ...BOND_AND_FAST_CONTENT,
  ...ACTION_MONSTER_CONTENT,
];

export const CONTENT_MAP = new Map(ALL_CONTENT.map((item) => [item.id, item]));

export function getContentByFranchise(franchiseId: FranchiseId): ContentItem[] {
  return ALL_CONTENT.filter((item) => item.franchiseId === franchiseId);
}
