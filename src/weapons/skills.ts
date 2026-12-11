import type { UpgradeId } from '@/systems/Progression';

/**
 * Skill registry. Tags are data, so later systems (damage scaling, supports,
 * resistances) can filter on them without each weapon hard-coding its kind.
 */
export type SkillTag =
  | '물리'
  | '공격'
  | '근접'
  | '투사체'
  | '원거리'
  | '주문'
  | '화염'
  | '번개'
  | '연쇄'
  | '냉기'
  | '관통'
  | '공허'
  | '오라'
  | '독'
  | '빛'
  | '범위';

export type SkillId =
  | 'meleeStrike'
  | 'fireball'
  | 'chainLightning'
  | 'iceSpear'
  | 'voidOrb'
  | 'thunderStrike'
  | 'drone'
  | 'poisonNova'
  | 'beam'
  | 'groundSlam'
  | 'whirlwind';

export interface SkillDefinition {
  readonly id: SkillId;
  readonly name: string;
  readonly tags: readonly SkillTag[];
  /** The picks this skill's upgrade screen offers, in the order shown. */
  readonly upgrades: readonly UpgradeId[];
  /** One line on what it does, shown in 게임 가이드. */
  readonly summary: string;
}

export const SKILLS: Record<SkillId, SkillDefinition> = {
  meleeStrike: {
    id: 'meleeStrike',
    name: '타격',
    tags: ['물리', '공격', '근접'],
    upgrades: ['damage', 'attackSpeed', 'range'],
    summary: '가장 가까운 적을 향해 짧게 휘두릅니다. 범위 안의 적을 한꺼번에 때립니다.',
  },
  fireball: {
    id: 'fireball',
    name: '화염구',
    tags: ['투사체', '원거리', '주문', '화염'],
    // No 사거리 pick: a thrown skill reaches further by flying faster.
    upgrades: ['damage', 'attackSpeed', 'blastRadius'],
    summary: '가장 가까운 적에게 불덩이를 던집니다. 처음 맞은 적에게서 터지며, 주변의 적도 함께 불에 휩싸입니다.',
  },
  chainLightning: {
    id: 'chainLightning',
    name: '연쇄번개',
    tags: ['주문', '번개', '연쇄'],
    upgrades: ['damage', 'attackSpeed', 'chainCount'],
    summary: '즉발 번개가 적을 때리고, 가까운 다음 적으로 옮겨붙습니다. 같은 적을 두 번 때리지는 않습니다.',
  },
  iceSpear: {
    id: 'iceSpear',
    name: '얼음창',
    tags: ['주문', '냉기', '투사체'],
    upgrades: ['damage', 'attackSpeed', 'pierceCount'],
    summary: '적을 관통하며, 맞은 적에게 냉각(이동속도 -30%)을 겁니다.',
  },
  voidOrb: {
    id: 'voidOrb',
    name: '공허구체',
    tags: ['공허', '주문', '투사체'],
    upgrades: ['damage', 'orbitSpeed', 'orbCount'],
    summary: '구체가 주위를 시계방향으로 돌며 닿는 적을 때립니다. 겨냥이 필요 없습니다.',
  },
  thunderStrike: {
    id: 'thunderStrike',
    name: '낙뢰',
    tags: ['오라', '주문', '번개'],
    upgrades: ['damage', 'attackSpeed', 'recastChance'],
    summary: '주위의 적 하나에게 하늘에서 벼락을 내립니다. 그 적이 죽으면 절반의 확률로 곧바로 한 번 더 떨어집니다.',
  },
  // 0.94 (trial, the user's design): the latching orbs, as little robots with guns.
  drone: {
    id: 'drone',
    name: '드론',
    tags: ['물리', '원거리', '투사체'],
    upgrades: ['damage', 'attackSpeed', 'droneCount'],
    summary: '작은 원격 로봇이 범위 안에 들어온 적에게 가까이 붙어 작은 총으로 쏩니다. 적이 죽거나 범위를 벗어나면 다음 적으로 옮겨 갑니다.',
  },
  // 0.122 (the user's ask): a ring of poison out from the survivor.
  poisonNova: {
    id: 'poisonNova',
    name: '독성폭발',
    tags: ['주문', '독', '범위'],
    upgrades: ['damage', 'attackSpeed', 'range'],
    summary: '생존자를 중심으로 독이 고리처럼 터져 퍼지며, 닿는 모든 적에게 피해를 주고 중독을 쌓습니다. 중독은 중첩마다 초당 피해를 주고, 다시 맞으면 전체 중독 시간이 처음부터 다시 흐릅니다. 곁에 오래 머무는 적일수록 독이 차오릅니다.',
  },
  // 0.167: a beam held on one enemy, stronger the longer it stays there.
  beam: {
    id: 'beam',
    name: '광선',
    tags: ['주문', '빛', '원거리'],
    upgrades: ['damage', 'attackSpeed', 'range'],
    summary: '가장 가까운 적 하나에게 광선을 계속 쏩니다. 같은 적을 맞힐 때마다 집속이 쌓여 피해가 {beamStep}씩, 최대 {beamMax}까지 늘어납니다. 그 적이 죽거나 사거리를 벗어나면 다음 적에게 처음부터 다시 쌓습니다. 광선은 적을 꿰뚫고 사거리 끝까지 뻗어, 지나간 다른 적에게도 피해의 {beamShare}를 줍니다.',
  },
  // 0.172: a slow, heavy blow round the survivor that leaves what it hits stunned.
  groundSlam: {
    id: 'groundSlam',
    name: '내려찍기',
    tags: ['물리', '공격', '근접', '범위'],
    upgrades: ['damage', 'attackSpeed', 'range'],
    summary: '발밑을 느리고 무겁게 내려찍어 주변의 모든 적에게 피해를 주고 {slamStun}초 동안 기절시킵니다. 가운데에서 가장 강하고, 가장자리로 갈수록 약해져 끝에서는 {slamEdge}가 됩니다. 기절이 풀린 적은 {slamRest}초 동안 다시 기절하지 않습니다.',
  },
  // 0.172: a spin all round, stronger the more enemies it catches.
  whirlwind: {
    id: 'whirlwind',
    name: '회전베기',
    tags: ['물리', '공격', '근접', '범위'],
    upgrades: ['damage', 'attackSpeed', 'range'],
    summary: '제자리에서 한 바퀴 돌며 주변의 모든 적을 벱니다. 한 번에 벤 적 하나마다 그 회전의 피해가 {whirlStep}씩, 최대 {whirlMax}까지 늘어납니다. 적이 많을수록 강합니다.',
  },
};

/**
 * Skills enemies can drop, and what the 슬롯머신 at the start of a run picks
 * from. There is no basic attack any more: 타격 is one of them like the rest,
 * and a run starts holding only what the reel lands on.
 */
export const DROPPABLE_SKILLS: readonly SkillDefinition[] = [
  SKILLS.meleeStrike,
  SKILLS.fireball,
  SKILLS.chainLightning,
  SKILLS.iceSpear,
  SKILLS.voidOrb,
  SKILLS.thunderStrike,
  SKILLS.drone,
  SKILLS.poisonNova,
  SKILLS.beam,
  SKILLS.groundSlam,
  SKILLS.whirlwind,
];

export const ALL_SKILLS: readonly SkillDefinition[] = Object.values(SKILLS);

/**
 * What a fresh run holds when it starts without the reel — the dev server's
 * `#run` and the test harness turn the reel off so they land in play, and
 * they need something to fight with that is the same every time.
 */
export const UNSPUN_SKILL: SkillId = 'meleeStrike';
