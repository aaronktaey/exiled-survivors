import type { Language } from '@/i18n/types';

/**
 * 패치노트 / Patch notes.
 *
 * Newest entry first. To add one, put another object at the top of the
 * array with a line list per language — the title and pause screens read
 * straight from here.
 */
export interface PatchNote {
  readonly version: string;
  readonly date: string;
  readonly changes: Record<Language, readonly string[]>;
}

export const PATCH_NOTES: readonly PatchNote[] = [
  {
    version: '0.176',
    date: '2026-12-28',
    changes: {
      ko: [
        '시작 스킬 화면이 페이지를 넘기는 방식으로 바뀌었습니다. 세로 화면은 4장(2×2), 가로 화면은 4장씩 보이고, 양옆의 큰 ◀ ▶ 화살표나 옆으로 밀기, Q · E 키로 넘깁니다. 아래 점이 지금 몇 번째 페이지인지 알려 줍니다.',
        '카드 설명이 카드에 다 들어가지 않으면 끝에 …와 「전체 보기」 버튼이 붙습니다. 누르면 설명 전체가 창으로 열리고, 그 창에서 바로 스킬을 고를 수 있습니다(키보드는 Tab).',
        '시작 스킬 화면의 숫자 키는 지금 보이는 페이지의 카드를 고릅니다.',
        '아이템이 많이 떨어져 있는 곳에서 적을 처치할 때 화면이 잠깐씩 멈추던 문제를 고쳤습니다.',
      ],
      en: [
        'The starting skill screen now turns in pages: four cards at a time (two by two held upright, one row lying down), turned with the large ◀ ▶ arrows at the sides, a sideways swipe, or Q · E. The dots below show which page you are on.',
        'A card whose description does not fit ends in … with a "Read all" button. It opens the whole description in a window, where you can take the skill straight away (Tab on a keyboard).',
        'On the starting skill screen, number keys now pick the cards on the page shown.',
        'Fixed brief freezes when killing enemies where many items lay on the ground.',
      ],
      ja: [
        '開始スキル画面がページをめくる方式になりました。縦画面は4枚（2×2）、横画面は横一列に4枚ずつ表示され、両側の大きな ◀ ▶ 矢印、左右にスライド、Q · E キーでめくります。下の点で今何ページ目かが分かります。',
        'カードの説明が収まらないときは、末尾に … と「全文を見る」ボタンが付きます。押すと説明全体がウィンドウで開き、そこからそのままスキルを選べます（キーボードは Tab）。',
        '開始スキル画面の数字キーは、表示中のページのカードを選ぶようになりました。',
        'アイテムが多く落ちている場所で敵を倒すと、画面が一瞬止まる問題を修正しました。',
      ],
      zh: [
        '初始技能画面改为翻页方式：竖屏每页 4 张（2×2），横屏每页一排 4 张，可用两侧的大 ◀ ▶ 箭头、左右滑动或 Q · E 键翻页。下方的圆点显示当前是第几页。',
        '卡片说明放不下时，末尾会显示 … 和「查看全部」按钮。点击后会在窗口中显示完整说明，并可直接在窗口中选择该技能（键盘为 Tab）。',
        '初始技能画面的数字键现在选择当前页面上的卡片。',
        '修复了在地上有大量物品的地方击杀敌人时画面短暂卡顿的问题。',
      ],
    },
  },
  {
    version: '0.175',
    date: '2026-12-11',
    changes: {
      ko: [
        '적 하나가 여러 아이템을 남길 때 서로 겹치지 않게 떨어집니다. 고대병기가 남긴 스킬과 검처럼 한자리에 포개져 이름이 가려지던 드랍이, 이제 가까운 빈자리로 비켜 놓여 무엇인지 바로 보입니다.',
      ],
      en: [
        'When one enemy leaves several items, they no longer land on top of each other. Drops that used to pile up with their names covered, like an Ancient Weapon\'s skill and sword, now settle into the nearest clear spot so each can be read at a glance.',
      ],
      ja: [
        '1体の敵が複数のアイテムを落とすとき、重ならずに落ちるようになりました。古代兵器のスキルと剣のように同じ場所に重なって名前が隠れていたドロップが、近くの空いた場所にずれて置かれ、何なのかすぐ分かります。',
      ],
      zh: [
        '一个敌人掉落多件物品时，不再叠在一起。像古代兵器的技能和剑那样叠在同一处、名字被遮住的掉落，现在会落到附近的空位，一眼就能看清是什么。',
      ],
    },
  },
  {
    version: '0.174',
    date: '2026-12-11',
    changes: {
      ko: [
        '내려찍기가 사라지고 새 스킬 찌르기가 들어왔습니다. 가장 가까운 적을 향해 창을 빠르게 내질러, 사거리 끝까지 일직선으로 꿰뚫습니다(피해 80, 초당 1.2회, 사거리 110). 처음 닿은 적은 온전한 피해를 받고, 그 뒤의 적일수록 피해가 30%씩 줄어듭니다(최소 30%).',
        '찌르기 강화: 피해 · 공격속도 · 사거리. 무기 공격력 계수 0.5. 1차 각성: 찌를 때마다 곧바로 한 번 더 찔러 피해의 40%를 줍니다. 2차 각성: 창이 30% 더 멀리 뻗고, 뒤의 적에게도 피해가 줄지 않습니다. 보유 효과: 받는 투사체 피해 10% 감폭.',
        '내려찍기를 들고 저장한 판은 이어서 할 수 없어 지워집니다. 기절 효과도 함께 사라졌습니다.',
      ],
      en: [
        'Ground Slam is gone and a new skill, Thrust, takes its place: a quick spear thrust at the nearest enemy that runs straight through to the end of its reach (80 damage, 1.2 a second, reach 110). The first enemy it meets takes the whole hit, and each one behind it 30% less (never under 30%).',
        'Thrust upgrades: damage, attack speed and reach. Its weapon attack coefficient is 0.5. First awakening: every thrust is followed at once by a second jab for 40% of the damage. Second awakening: the spear reaches 30% farther and loses no damage on the enemies behind. Held effect: 10% less projectile damage taken.',
        'A saved run that held Ground Slam cannot be continued and is cleared. The stun went with it.',
      ],
      ja: [
        '叩きつけがなくなり、新スキル「突き」が入りました。いちばん近い敵に向けて槍を素早く突き出し、射程の端まで一直線に貫きます（ダメージ 80、毎秒 1.2 回、射程 110）。最初に当たった敵は全ダメージを受け、その後ろの敵ほどダメージが 30% ずつ減ります（最低 30%）。',
        '突きの強化：ダメージ・攻撃速度・射程。武器攻撃力係数 0.5。1次覚醒：突くたびにすぐもう一度突き、ダメージの 40% を与えます。2次覚醒：槍が 30% 遠くまで届き、後ろの敵にもダメージが減りません。保有効果：受ける投射物ダメージ 10% 減少。',
        '叩きつけを持ったままセーブしたランは続きから遊べず、消去されます。気絶効果もなくなりました。',
      ],
      zh: [
        '重击被移除，新技能“突刺”加入：向最近的敌人迅速刺出长枪，沿直线贯穿到射程尽头（伤害 80，每秒 1.2 次，射程 110）。最先碰到的敌人承受全部伤害，其后的敌人每个依次减少 30%（最低 30%）。',
        '突刺的强化：伤害、攻击速度、射程。武器攻击力系数 0.5。一次觉醒：每次突刺后立刻再刺一次，造成 40% 的伤害。二次觉醒：长枪多伸出 30%，对后面的敌人伤害也不再衰减。持有效果：受到的投射物伤害减少 10%。',
        '带着重击存档的对局无法继续，会被清除。击晕效果也一并移除。',
      ],
    },
  },
  {
    version: '0.173',
    date: '2026-12-11',
    changes: {
      ko: [
        '광선 하향: 피해 22 → 19, 사거리 200 → 170, 무기 공격력 계수 0.4 → 0.15. 좋은 무기를 들수록 다른 스킬보다 훨씬 크게 강해지던 것을 바로잡았습니다.',
      ],
      en: [
        'Beam toned down: damage 22 → 19, range 200 → 170, weapon attack coefficient 0.4 → 0.15. A good weapon raised it far more than it raised the other skills.',
      ],
      ja: [
        '光線の下方修正：ダメージ 22 → 19、射程 200 → 170、武器攻撃力係数 0.4 → 0.15。良い武器を持つほど、ほかのスキルよりはるかに大きく強くなっていた点を直しました。',
      ],
      zh: [
        '光束削弱：伤害 22 → 19，射程 200 → 170，武器攻击力系数 0.4 → 0.15。修正了武器越好、光束比其他技能强得越多的问题。',
      ],
    },
  },
  {
    version: '0.172',
    date: '2026-12-11',
    changes: {
      ko: [
        '새 스킬 내려찍기: 발밑을 느리고 무겁게 내려찍어 주변의 모든 적에게 피해를 주고 0.6초 동안 기절시킵니다(피해 240, 2.5초마다, 범위 85). 가운데에서 가장 강하고 가장자리로 갈수록 약해져 끝에서는 50%가 됩니다. 한 방은 크지만 초당 피해는 다른 스킬보다 낮고, 대신 주변을 멈춰 세웁니다.',
        '기절한 적은 움직이지도 쏘지도 못하고, 기절이 풀린 뒤 1.5초 동안은 다시 기절하지 않습니다. 고대병기는 절반(0.3초)만 기절하고, 키메라는 기절하지 않습니다.',
        '내려찍기 강화: 피해 · 공격속도 · 공격 범위. 무기 공격력 계수는 1.5입니다. 1차 각성: 기절한 적이 받는 피해가 20% 늘어납니다. 2차 각성: 찍은 자리에서 충격파가 한 번 더 퍼져, 1.5배 범위 안의 적에게 피해의 40%를 줍니다. 보유 효과: 받는 투사체 피해 10% 감폭.',
      ],
      en: [
        'New skill, Ground Slam: a slow, heavy blow on the ground at your feet that hurts every enemy around you and stuns it for 0.6s (240 damage, every 2.5s, reach 85). Strongest at the middle, falling to 50% at the edge. One blow is big, but its damage per second is lower than the other skills’ — what it does instead is stop everything around you.',
        'A stunned enemy cannot move or shoot, and cannot be stunned again for 1.5s after it wears off. An Ancient Weapon is stunned for half as long (0.3s), and the Chimera not at all.',
        'Ground Slam upgrades: damage, attack speed and reach. Its weapon attack coefficient is 1.5. First awakening: a stunned enemy takes 20% more damage. Second awakening: a second shockwave goes out from where it landed, dealing 40% of the damage to enemies within 1.5 times the area. Held effect: 10% less projectile damage taken.',
      ],
      ja: [
        '新スキル「叩きつけ」：足元をゆっくり重く叩きつけ、周囲のすべての敵にダメージを与えて 0.6 秒間気絶させます（ダメージ 240、2.5 秒ごと、範囲 85）。中心で最も強く、端に近いほど弱くなり、端では 50% になります。一撃は大きいものの毎秒のダメージはほかのスキルより低く、代わりに周囲の敵を止めます。',
        '気絶した敵は動くことも撃つこともできず、気絶が解けてから 1.5 秒間は再び気絶しません。古代兵器は半分（0.3 秒）だけ気絶し、キメラは気絶しません。',
        '叩きつけの強化：攻撃力・攻撃速度・攻撃範囲。武器攻撃力係数は 1.5 です。1次覚醒：気絶した敵が受けるダメージが 20% 増えます。2次覚醒：叩いた場所から衝撃波がもう一度広がり、1.5 倍の範囲内の敵にダメージの 40% を与えます。保有効果：受ける投射物ダメージ 10% 減少。',
      ],
      zh: [
        '新技能“重击”：缓慢而沉重地砸向脚下，对周围所有敌人造成伤害并击晕 0.6 秒（伤害 240，每 2.5 秒一次，范围 85）。中心最强，越靠边越弱，边缘为 50%。单次伤害很高，但每秒伤害低于其他技能，取而代之的是让周围的敌人停下。',
        '被击晕的敌人无法移动也无法射击，击晕结束后 1.5 秒内不会再次被击晕。古代兵器只会被击晕一半时间（0.3 秒），奇美拉不会被击晕。',
        '重击的强化：攻击力、攻击速度、攻击范围。武器攻击力系数为 1.5。一次觉醒：被击晕的敌人受到的伤害提高 20%。二次觉醒：落点会再扩散一次冲击波，对 1.5 倍范围内的敌人造成 40% 的伤害。持有效果：受到的投射物伤害减少 10%。',
      ],
    },
  },
  {
    version: '0.171',
    date: '2026-12-11',
    changes: {
      ko: [
        '광선 하향: 피해 32 → 22, 집속 1중첩당 피해 +8% → +5% (최대 +80% → +50%).',
        '광선 관통: 지나간 다른 적이 받는 피해 50% → 40%, 2차 각성 100% → 75%.',
      ],
      en: [
        'Beam toned down: damage 32 → 22, and each stack of Focus +8% → +5% damage (up to +80% → +50%).',
        'Beam’s pierce: the other enemies in it take 50% → 40% of the damage, 100% → 75% at the second awakening.',
      ],
      ja: [
        '光線の下方修正：ダメージ 32 → 22、集束 1 重あたりのダメージ +8% → +5%（最大 +80% → +50%）。',
        '光線の貫通：その中にいるほかの敵が受けるダメージ 50% → 40%、2次覚醒では 100% → 75%。',
      ],
      zh: [
        '光束削弱：伤害 32 → 22，每层聚焦的伤害 +8% → +5%（最多 +80% → +50%）。',
        '光束的穿透：其中的其他敌人受到的伤害 50% → 40%，二次觉醒时 100% → 75%。',
      ],
    },
  },
  {
    version: '0.170',
    date: '2026-12-11',
    changes: {
      ko: [
        '광선: 처음부터 적을 꿰뚫습니다. 광선이 사거리 끝까지 뻗어, 지나간 다른 적에게도 피해의 50%를 줍니다(이전에는 2차 각성 효과). 집속은 여전히 잡고 있는 적 하나에만 쌓입니다.',
        '광선 2차 각성: 광선이 넓어지고, 꿰뚫린 다른 적도 피해를 100% 받습니다.',
        '광선 하향: 피해 40 → 32, 집속 1중첩당 피해 +10% → +8% (최대 +100% → +80%). 단단한 적 하나를 너무 빨리 녹였습니다.',
      ],
      en: [
        'Beam: it runs through enemies from the start. The beam reaches to the end of its range, and every other enemy in it takes 50% of the damage (the second awakening’s effect until now). Focus still builds only on the one enemy it holds.',
        'Beam’s second awakening: the beam widens, and every other enemy in it takes 100% of the damage.',
        'Beam toned down: damage 40 → 32, and each stack of Focus +10% → +8% damage (up to +100% → +80%). It melted a single tough enemy too fast.',
      ],
      ja: [
        '光線：最初から敵を貫きます。光線が射程の端まで伸び、その中にいるほかの敵にもダメージの 50% を与えます（これまでは2次覚醒の効果）。集束はこれまでどおり、捉えている敵一体にだけ重なります。',
        '光線の2次覚醒：光線が太くなり、貫かれたほかの敵もダメージを 100% 受けます。',
        '光線の下方修正：ダメージ 40 → 32、集束 1 重あたりのダメージ +10% → +8%（最大 +100% → +80%）。硬い敵一体を倒すのが速すぎました。',
      ],
      zh: [
        '光束：从一开始就能穿透敌人。光束一直延伸到射程尽头，其中的其他敌人也会受到 50% 的伤害（之前为二次觉醒效果）。聚焦仍然只叠加在锁定的那一个敌人身上。',
        '光束的二次觉醒：光束变宽，被穿透的其他敌人也会受到 100% 的伤害。',
        '光束削弱：伤害 40 → 32，每层聚焦的伤害 +10% → +8%（最多 +100% → +80%）。击败单个强敌的速度过快。',
      ],
    },
  },
  {
    version: '0.169',
    date: '2026-12-11',
    changes: {
      ko: [
        '예언이 없어졌습니다. 금지 스킬 · 금지 재능 · 강화된 적이 더는 없어, 모든 스킬과 모든 재능의 파편이 매일 나옵니다.',
        '타이틀의 예언 줄, 첫 스킬 화면의 금지 카드, 전투 중 예언 아이콘, 가이드의 예언 탭도 함께 빠졌습니다.',
      ],
      en: [
        'The prophecy is gone. No banned skill, no banned talent and no stronger enemy: every skill and every talent’s shards are there every day.',
        'The prophecy line on the title, the banned card on the first skill’s screen, the prophecy icon in battle and the guide’s Prophecy tab went with it.',
      ],
      ja: [
        '予言がなくなりました。禁止スキル・禁止才能・強化された敵はもうなく、すべてのスキルとすべての才能の欠片が毎日出ます。',
        'タイトルの予言の行、最初のスキルの画面の禁止カード、戦闘中の予言アイコン、ガイドの予言タブもなくなりました。',
      ],
      zh: [
        '预言已取消。不再有禁用技能、禁用天赋和强化敌人，所有技能和所有天赋的碎片每天都会出现。',
        '标题画面的预言栏、第一个技能画面的禁用卡片、战斗中的预言图标、指南的预言标签也一并取消。',
      ],
    },
  },
  {
    version: '0.167',
    date: '2026-12-11',
    changes: {
      ko: [
        '새 스킬 광선: 가장 가까운 적 하나에게 광선을 계속 쏩니다(피해 40, 초당 2.5회, 사거리 200). 같은 적을 맞힐 때마다 집속이 쌓여 피해가 10%씩, 최대 +100%까지 늘어납니다. 한 번 잡은 적은 죽거나 사거리를 벗어날 때까지 놓지 않고, 다음 적에게는 처음부터 다시 쌓습니다. 무리에는 약하고, 고대병기처럼 단단한 적 하나에는 가장 강합니다.',
        '광선 강화: 피해 · 공격속도 · 공격 범위(사거리). 무기 공격력 계수는 0.4입니다.',
        '광선 1차 각성: 광선이 비추던 적이 죽으면 집속의 50%가 다음 적에게 이어집니다. 2차 각성: 광선이 적을 꿰뚫고 사거리 끝까지 뻗어, 그 안의 다른 적에게도 피해의 50%를 줍니다.',
        '광선 보유 효과: 치명타 피해 +25%p (치명타 배율 ×2 → ×2.25).',
        '예언의 금지 스킬에는 12/12부터 광선이 포함됩니다.',
      ],
      en: [
        'New skill, Beam: a beam held on the nearest enemy (40 damage, 2.5 hits a second, range 200). Every hit on the same enemy builds Focus: 10% more damage a stack, up to +100%. It never lets go of its enemy until that one dies or gets out of range, and starts over on the next. Weak against a crowd, the strongest there is on one tough enemy like an Ancient Weapon.',
        'Beam upgrades: damage, attack speed and reach (its range). Its weapon attack coefficient is 0.4.',
        'Beam’s first awakening: when the enemy under the beam dies, 50% of its Focus carries on to the next. Second awakening: the beam runs on through its enemy to the end of its range, and every other enemy in it takes 50% of the damage.',
        'Beam’s held effect: crit damage +25 points (a critical hit is ×2 → ×2.25).',
        'The prophecy can ban the Beam from 12/12 on.',
      ],
      ja: [
        '新スキル「光線」：最も近い敵一体に光線を当て続けます（ダメージ 40、毎秒 2.5 回、射程 200）。同じ敵に当てるたびに集束が重なり、ダメージが 10% ずつ、最大 +100% まで増えます。一度捉えた敵は、倒れるか射程の外に出るまで離さず、次の敵には最初から重ね直します。群れには弱く、古代兵器のような硬い敵一体には最も強いスキルです。',
        '光線の強化：攻撃力・攻撃速度・攻撃範囲（射程）。武器攻撃力係数は 0.4 です。',
        '光線の1次覚醒：光線を当てていた敵が倒れると、集束の 50% が次の敵に引き継がれます。2次覚醒：光線が敵を貫いて射程の端まで伸び、その中にいるほかの敵にもダメージの 50% を与えます。',
        '光線の保有効果：クリティカルダメージ +25%p（クリティカル倍率 ×2 → ×2.25）。',
        '予言の禁止スキルには 12/12 から光線が含まれます。',
      ],
      zh: [
        '新技能“光束”：对最近的一个敌人持续照射光束（伤害 40，每秒 2.5 次，射程 200）。每次命中同一个敌人都会叠加聚焦，伤害每层增加 10%，最多 +100%。锁定的敌人在死亡或离开射程之前不会放开，换到下一个敌人时重新叠加。对付成群的敌人较弱，对付古代兵器这样的单个强敌最强。',
        '光束的强化：攻击力、攻击速度、攻击范围（射程）。武器攻击力系数为 0.4。',
        '光束的一次觉醒：光束照射的敌人死亡时，聚焦的 50% 会转到下一个敌人身上。二次觉醒：光束穿透敌人一直延伸到射程尽头，其中的其他敌人也会受到 50% 的伤害。',
        '光束的持有效果：暴击伤害 +25%（暴击倍率 ×2 → ×2.25）。',
        '预言的禁用技能从 12/12 起包含光束。',
      ],
    },
  },
  {
    version: '0.166',
    date: '2026-12-11',
    changes: {
      ko: [
        '인벤토리 · 분해: 마우스를 올리는 것만으로는 아이템이 선택되지 않고, 클릭해야 선택됩니다. 버튼으로 가는 길에 지나친 아이템으로 선택이 바뀌지 않습니다.',
      ],
      en: [
        'Inventory · Salvage: moving the mouse over an item no longer selects it — click to select. The selection no longer changes to whatever you pass on the way to a button.',
      ],
      ja: [
        'インベントリ・分解：マウスを乗せるだけではアイテムが選択されず、クリックで選択します。ボタンへ向かう途中で通ったアイテムに選択が移ることはありません。',
      ],
      zh: [
        '背包 · 分解：鼠标悬停不再选中物品，点击才会选中。移向按钮的途中经过其他物品时，选中不会改变。',
      ],
    },
  },
  {
    version: '0.165',
    date: '2026-12-11',
    changes: {
      ko: [
        '랭킹: 지난 랭킹을 볼 수 있습니다. 전체 랭킹의 ◀ ▶ (Q · E)로 하루씩 넘겨 최근 14일의 순위표를 봅니다. ▶ 로 끝까지 오면 오늘의 랭킹입니다.',
      ],
      en: [
        'Ranking: past boards can be read. ◀ ▶ (Q · E) on the shared board turn a day at a time through the last 14 days’ rankings; ▶ all the way is today’s.',
      ],
      ja: [
        'ランキング：過去のランキングを見られるようになりました。全体ランキングの ◀ ▶（Q · E）で 1 日ずつめくり、直近 14 日の順位表を見ます。▶ で最後まで戻ると今日のランキングです。',
      ],
      zh: [
        '排行榜：可以查看往日排行榜。用排行榜上的 ◀ ▶（Q · E）逐日翻看最近 14 天的榜单，▶ 翻到头就是今天的排行榜。',
      ],
    },
  },
  {
    version: '0.164',
    date: '2026-12-11',
    changes: {
      ko: [
        '자석: 보조 스킬 3개가 모두 최대 레벨이면 바닥의 스킬은 끌어오지 않고 그대로 둡니다. 이때 스킬은 체력 포션 효과가 되므로, 필요할 때 직접 주울 수 있습니다. 하나라도 최대 레벨이 아니면 이전처럼 끌어옵니다. 무작위 스킬은 언제나 끌어옵니다.',
      ],
      en: [
        'Magnet: once all 3 support skills are at max level, skills on the ground are left where they lie. A skill is a health potion’s heal by then, so you can walk to one when you need it. Until then they are collected as before. A Random Skill is always collected.',
      ],
      ja: [
        '磁石：補助スキル3つがすべて最大レベルなら、地面のスキルは引き寄せずそのまま残します。そのときスキルは体力ポーションの効果になるので、必要なときに自分で拾えます。1つでも最大レベルでなければ、これまでどおり引き寄せます。ランダムスキルはいつでも引き寄せます。',
      ],
      zh: [
        '磁铁：3个辅助技能全部满级后，不再吸取地上的技能，而是留在原地。此时技能等同于生命药水效果，需要时可以自己去拾取。只要有一个未满级，就和以前一样吸取。随机技能始终会被吸取。',
      ],
    },
  },
  {
    version: '0.163',
    date: '2026-11-02',
    changes: {
      ko: [
        '공허구체 1차 각성: 공허 안에서 적이 처치되면 체력을 5 회복합니다. 어떤 스킬로 처치하든 적용됩니다(이전에는 공허 안의 적 1마리당 1초마다 체력 1 회복). 적을 끌어당기는 공허는 그대로입니다.',
      ],
      en: [
        'Void Orb’s first awakening: each enemy that dies inside the void now gives back 5 health, whatever skill kills it (it was 1 health a second for each enemy inside). The void still pulls enemies in.',
      ],
      ja: [
        '虚無球の1次覚醒：虚空の中で敵が倒れるたびに体力を5回復するようになりました。どのスキルで倒しても回復します（以前は虚空の中の敵1体につき1秒ごとに体力1回復）。敵を引き寄せる虚空はそのままです。',
      ],
      zh: [
        '虚空球的一次觉醒：虚空内每有1个敌人被击败，恢复5点生命，无论用哪个技能击败都有效（之前为虚空内每有1个敌人，每秒恢复1点生命）。吸引敌人的虚空保持不变。',
      ],
    },
  },
  {
    version: '0.162',
    date: '2026-10-30',
    changes: {
      ko: [
        '처음 접속할 때 브라우저 언어가 한국어·영어·일본어·중국어 중 어느 것도 아니면 영어로 시작합니다(이전에는 한국어). 언어는 설정 → 화면에서 바꿀 수 있습니다.',
      ],
      en: [
        'On a first visit from a browser set to none of Korean, English, Japanese or Chinese, the game now starts in English (it was Korean). Change it under Settings → Display.',
      ],
      ja: [
        '初めての訪問でブラウザの言語が韓国語・英語・日本語・中国語のいずれでもない場合、英語で始まるようになりました（以前は韓国語）。言語は設定 → 画面で変えられます。',
      ],
      zh: [
        '首次访问时，如果浏览器语言不是韩语、英语、日语或中文，游戏将以英语开始（之前为韩语）。可在设置 → 画面中更改语言。',
      ],
    },
  },
  {
    version: '0.161',
    date: '2026-10-30',
    changes: {
      ko: [
        'itch.io에서도 브라우저로 바로 플레이할 수 있게 준비했습니다. itch.io에서는 로그인 없이 기록이 그 브라우저에만 저장되며, 랭킹 등록과 클라우드 저장은 이 사이트에서 로그인하면 할 수 있습니다.',
      ],
      en: [
        'Nox Survivors can now be played in the browser on itch.io too. There, records stay in that browser without signing in; to put runs on the ranking and save to the cloud, sign in on this site.',
      ],
      ja: [
        'itch.io でもブラウザですぐ遊べるよう準備しました。itch.io ではログインなしで記録がそのブラウザにだけ保存されます。ランキング登録とクラウド保存はこのサイトでログインすると使えます。',
      ],
      zh: [
        '已可在 itch.io 的浏览器中直接游玩。在 itch.io 上无需登录，记录只保存在该浏览器中；登录本网站即可上传排行榜和云端存档。',
      ],
    },
  },
  {
    version: '0.160',
    date: '2026-10-29',
    changes: {
      ko: [
        '첫 로딩이 빨라졌습니다. 한글·일본어 글꼴 파일을 약 670 KB에서 130 KB로 줄였습니다.',
        '게임에서 오류가 나면 자동으로 보고되어 더 빨리 고칠 수 있습니다. 무엇을 보내는지는 개인정보처리방침에 적었습니다.',
      ],
      en: [
        'The first load is faster: the Korean and Japanese font files went from about 670 KB to 130 KB.',
        'When the game hits an error it now reports it on its own, so it can be fixed sooner. The privacy policy says what is sent.',
      ],
      ja: [
        '最初の読み込みが速くなりました。韓国語・日本語のフォントファイルを約 670 KB から 130 KB に減らしました。',
        'ゲームでエラーが起きると自動で報告され、より早く直せるようになりました。送る内容はプライバシーポリシーに記しています。',
      ],
      zh: [
        '首次加载更快了：韩文和日文字体文件从约 670 KB 缩减到 130 KB。',
        '游戏出错时会自动上报，以便更快修复。上报的内容写在隐私政策中。',
      ],
    },
  },
  {
    version: '0.159',
    date: '2026-10-29',
    changes: {
      ko: [
        '판 도중 스킬을 새로 얻거나 강화하면 생존자 머리 위로 그 스킬 아이콘이 떠올랐다가 사라집니다. 새 스킬은 NEW, 강화는 새 레벨이 함께 표시됩니다.',
      ],
      en: [
        'When you take or upgrade a skill mid-run, its icon pops up over the survivor and fades away, marked NEW or with its new level.',
      ],
      ja: [
        'プレイ中にスキルを新しく得たり強化したりすると、生存者の頭上にそのスキルのアイコンが浮かび上がって消えます。新しいスキルは NEW、強化は新しいレベルが一緒に表示されます。',
      ],
      zh: [
        '对局中获得或强化技能时，该技能图标会从幸存者头顶弹出并渐渐消失，新技能标注 NEW，强化则显示新等级。',
      ],
    },
  },
  {
    version: '0.158',
    date: '2026-10-29',
    changes: {
      ko: [
        '게임 이름이 Nox Survivors로 바뀌었습니다. 새 로고와 함께, 타이틀 배경이 별이 반짝이는 밤하늘이 되었습니다.',
        '메뉴 화면의 강조색이 빨강에서 보라로 바뀌고, 패널과 버튼이 로고에 맞춘 남보라 톤이 되었습니다. 화면 제목과 선택한 버튼에는 보랏빛 빛무리가 생깁니다.',
      ],
      en: [
        'The game is now called Nox Survivors. With the new logo, the title screen is a starry night sky.',
        'Menus take the logo’s colours: the accent is violet instead of red, panels and buttons are indigo, and screen titles and the button in focus glow violet.',
      ],
      ja: [
        'ゲーム名が Nox Survivors に変わりました。新しいロゴとともに、タイトル画面の背景が星のまたたく夜空になりました。',
        'メニュー画面の強調色が赤から紫に変わり、パネルとボタンがロゴに合わせた藍紫のトーンになりました。画面のタイトルと選んだボタンには紫の光が灯ります。',
      ],
      zh: [
        '游戏更名为 Nox Survivors。随新标志一起，标题画面的背景换成了繁星闪烁的夜空。',
        '菜单画面的强调色由红色改为紫色，面板和按钮改为与标志相配的靛紫色调。画面标题和选中的按钮会发出紫色光晕。',
      ],
    },
  },
  {
    version: '0.157',
    date: '2026-10-29',
    changes: {
      ko: [
        '판 도중 레벨업·무작위 스킬·재능의 파편 선택지가 나오면 효과음이 납니다. 전술 교본이 대신 고를 때도 납니다.',
      ],
      en: [
        'A sound now plays when a choice comes up mid-run (a level-up, a Random Skill or a Talent Shard), also when the Battle Plan picks for you.',
      ],
      ja: [
        'プレイ中にレベルアップ・ランダムスキル・才能の欠片の選択肢が出ると効果音が鳴ります。作戦書が代わりに選ぶときも鳴ります。',
      ],
      zh: [
        '对局中出现升级、随机技能或天赋碎片的选项时会播放音效，作战手册代为选择时也会播放。',
      ],
    },
  },
  {
    version: '0.156',
    date: '2026-10-29',
    changes: {
      ko: [
        '제작자 정보에 효과음 항목이 생겨, CC BY 4.0 효과음의 작성자를 표기합니다.',
      ],
      en: [
        'Credits has a Sound row naming the authors of the CC BY 4.0 sound effects.',
      ],
      ja: [
        'クレジットに効果音の項目を追加し、CC BY 4.0 の効果音の作者を表記しました。',
      ],
      zh: [
        '制作人员中新增“音效”一项，标注 CC BY 4.0 音效的作者。',
      ],
    },
  },
  {
    version: '0.155',
    date: '2026-10-28',
    changes: {
      ko: [
        'PC에서도 타이틀의 메뉴 아이콘이 게임 시작 버튼 아래에 놓입니다.',
        '타이틀의 패치노트 아이콘 모서리에 최신 버전 번호가 작게 표시됩니다.',
      ],
      en: [
        'On a PC too, the title’s menu icons now sit under the New Run button.',
        'The title’s Updates icon shows the latest version number, small, in its corner.',
      ],
      ja: [
        'PC でもタイトルのメニューアイコンがゲーム開始ボタンの下に並びます。',
        'タイトルのパッチアイコンの隅に最新のバージョン番号を小さく表示します。',
      ],
      zh: [
        '在 PC 上，标题画面的菜单图标也排在开始游戏按钮下方。',
        '标题画面的“更新”图标角落会以小字显示最新版本号。',
      ],
    },
  },
  {
    version: '0.154',
    date: '2026-10-28',
    changes: {
      ko: ['타격의 1차 각성은 3번째 공격마다 휘두른 범위(부채꼴) 안의 적 투사체만 파괴합니다. 몸 둘레 전체를 지우던 것과 사거리 원 표시는 없어졌습니다.'],
      en: ['Strike’s first awakening now destroys, once every 3 swings, only the enemy projectiles inside the arc it swings — no longer all round you, and the reach circle is gone.'],
      ja: ['打撃の1次覚醒は、3回目の攻撃ごとに振った範囲（扇形）内の敵の投射物だけを破壊します。周囲すべてを消すことと射程の円の表示はなくなりました。'],
      zh: ['打击的一次觉醒改为每第 3 次攻击只摧毁挥击范围（扇形）内的敌方投射物。不再清除身体周围全部投射物，射程圆圈的显示也已移除。'],
    },
  },
  {
    version: '0.153',
    date: '2026-10-28',
    changes: {
      ko: [
        '언어 설정이 다시 열렸습니다. 타이틀 화면의 설정 → 화면 탭에서 한국어 · English · 日本語 · 中文 중에 고를 수 있습니다. 중국어는 중국어 픽셀 폰트(Fusion Pixel Font)로 표시되며, 제작자 정보에 폰트 저작권을 함께 적었습니다.',
        '영어 · 일본어 · 중국어 번역을 점검했습니다. 일본어와 중국어의 긴 문장이 줄바꿈되지 않고 화면 밖으로 나가던 문제, 긴 문장이 스킬 카드 · 강화 카드 · 인벤토리 · 분해 화면 · 제작자 정보에서 넘치던 문제를 고쳤습니다.',
        '게임 가이드를 지금의 게임에 맞게 고쳤습니다. 전술 교본과 예언 탭이 생겼고, 고대병기의 세 가지 공격, 재능의 파편과 알수없는 룬, 시간에 따라 바뀌는 적의 모습, 보조 스킬 수와 보유 효과, 무기 공격력 계수 등이 들어갔습니다. 결과 화면의 TIP도 13개 늘었습니다.',
        '타격의 1차 각성이 바뀌었습니다: 3번째 공격마다 공격 범위 안의 적 투사체를 모두 파괴합니다(전에는 매 공격마다 휘두른 방향의 투사체만 파괴).',
      ],
      en: [
        'Language choice is back: pick Korean, English, Japanese or Chinese on the Display tab of Settings, from the title screen. Chinese is drawn in a Chinese pixel font (Fusion Pixel Font), credited in the credits.',
        'English, Japanese and Chinese were checked over. Long Japanese and Chinese lines no longer run off the screen unwrapped, and long lines no longer spill out of skill cards, upgrade cards, the Inventory, the Salvage screen or the credits.',
        'The guide is brought up to date: new Battle Plan and Prophecy tabs, and the Ancient Weapon’s three attacks, Talent Shards and the Unknown Rune, the enemies’ changing looks, the number of side skills and held effects, the attack coefficient and more. The results screen has 13 more tips.',
        'Strike’s first awakening has changed: once every 3 swings it destroys every enemy projectile within its reach (before, every swing destroyed those in the arc it swung).',
      ],
      ja: [
        '言語設定が戻りました。タイトル画面の 設定 → 画面 タブで韓国語・英語・日本語・中国語から選べます。中国語は中国語のピクセルフォント（Fusion Pixel Font）で表示され、制作者情報にフォントの著作権を記載しました。',
        '英語・日本語・中国語の翻訳を見直しました。日本語と中国語の長い文が折り返されずに画面の外へ出ていた問題と、長い文がスキルカード・強化カード・インベントリ・分解画面・制作者情報からはみ出していた問題を直しました。',
        'ゲームガイドを今のゲームに合わせて直しました。作戦書と予言のタブが加わり、古代兵器の3つの攻撃、才能の欠片と謎のルーン、時間で変わる敵の姿、サブスキルの数と保有効果、武器攻撃力係数などを載せました。結果画面の TIP も13個増えました。',
        '打撃の1次覚醒が変わりました：3回目の攻撃ごとに、攻撃範囲内の敵の投射物をすべて破壊します（以前は毎回、振った方向の投射物だけを破壊）。',
      ],
      zh: [
        '语言设置重新开放。可在标题画面的 设置 → 画面 标签中选择韩语 · 英语 · 日语 · 中文。中文使用中文像素字体（Fusion Pixel Font）显示，并在制作信息中注明了字体版权。',
        '检查了英语、日语和中文的翻译。修复了日语和中文的长句不换行而超出画面的问题，以及长句在技能卡片、强化卡片、背包、分解界面和制作信息中溢出的问题。',
        '游戏指南已按现在的游戏更新：新增作战手册和预言标签，并加入古代兵器的三种攻击、天赋碎片与未知符文、随时间变化的敌人外观、副技能数量与持有效果、武器攻击力系数等。结算画面的 TIP 也增加了 13 条。',
        '打击的一次觉醒改为：每第 3 次攻击摧毁攻击范围内的所有敌方投射物（以前每次攻击只摧毁挥击方向上的投射物）。',
      ],
    },
  },
  {
    version: '0.152',
    date: '2026-10-28',
    changes: {
      ko: [
        '전술 교본의 자동 선택을 스킬, 강화, 재능 목록마다 따로 켜고 끌 수 있습니다. 탭마다 켜진 목록에 빨간 점이 붙고, 전투 준비의 버튼은 세 목록을 한꺼번에 켜고 끕니다.',
      ],
      en: [
        'Battle Plan auto-pick is now switched list by list — Skills, Upgrades and Talents each on or off. A red dot marks each list that is on, and the Battle Prep button switches all three at once.',
      ],
      ja: [
        '作戦書の自動選択をスキル、強化、才能のリストごとに個別にオン/オフできるようになりました。オンのリストのタブには赤い点が付き、戦闘準備のボタンは3つまとめて切り替えます。',
      ],
      zh: [
        '作战手册的自动选择现在可以按技能、强化、天赋列表分别开关。开启的列表标签上有红点，战斗准备的按钮会一次开关全部三个。',
      ],
    },
  },
  {
    version: '0.151',
    date: '2026-10-28',
    changes: {
      ko: [
        '모바일에서 카드를 고르는 동안에도 조이스틱을 놓지 않습니다. 한 손으로 조이스틱을 잡은 채 다른 손으로 카드를 고르면, 고르자마자 가던 방향으로 계속 움직입니다.',
        '모바일의 전투 알림이 화면을 덜 가립니다. 폭이 좁아지고 두 줄까지만 보이며, 한 번에 세 개까지만 뜨고 더 투명해졌습니다.',
        '전투 중에도 일시정지 메뉴의 「전술 교본」에서 자동 선택을 켜고 끄거나 우선순위를 바꿀 수 있습니다.',
        '전술 교본의 각 줄 왼쪽 손잡이(≡)를 잡고 끌어서 순서를 옮길 수 있습니다.',
      ],
      en: [
        'On a phone the stick is no longer let go while cards are up: hold it with one hand, pick a card with the other, and you keep going the way you were heading.',
        'Battle notices on a phone cover less of the field: narrower, at most two lines, three at a time, and more see-through.',
        'Mid-run, Battle Plan in the pause menu switches auto-pick on or off and changes its order.',
        'Battle Plan rows can be dragged into a new order by the grip (≡) on their left.',
      ],
      ja: [
        'スマートフォンでカードを選んでいる間もスティックを離しません。片手でスティックを握ったまま、もう片手でカードを選ぶと、選んですぐ元の方向へ動き続けます。',
        'スマートフォンの戦闘通知が画面を隠しにくくなりました。幅が狭くなり、2行まで、同時に3つまで表示され、より透明になりました。',
        '戦闘中も一時停止メニューの「作戦書」から自動選択のオン/オフや優先順位の変更ができます。',
        '作戦書の各行の左にあるつまみ(≡)をドラッグして順番を移動できます。',
      ],
      zh: [
        '手机上选择卡牌时不再松开摇杆：一只手按住摇杆，另一只手选卡，选完立刻沿原方向继续移动。',
        '手机上的战斗提示不再过多遮挡画面：更窄，最多两行，同时最多三条，并且更透明。',
        '战斗中也可以在暂停菜单的「作战手册」里开关自动选择或调整优先顺序。',
        '作战手册每行左侧的手柄(≡)可以拖动来调整顺序。',
      ],
    },
  },
  {
    version: '0.150',
    date: '2026-10-28',
    changes: {
      ko: [
        '타이틀 화면의 설정, 게임 가이드, 패치노트가 다른 메뉴처럼 작은 아이콘이 됐습니다. 모바일에서는 아이콘들이 게임 시작 버튼 아래에 놓입니다.',
        '불러오기 버튼을 없앴습니다. 지난 게임이 남아 있으면 게임 시작을 누를 때 이어서 할지, 새 게임을 시작할지 묻습니다.',
        '타이틀 화면의 예언을 한 줄로 줄였습니다. 누르면 전체 내용을 보여줍니다.',
        '모바일에서 전술 교본이 레벨업 강화를 자동으로 고를 때, 알림이 뜨면서 이동 터치가 끊기던 문제를 고쳤습니다.',
      ],
      en: [
        'Settings, How to Play and Patch Notes on the title are now small icons like the rest. On a phone the icons sit under the Start button.',
        'The Continue button is gone. With a run saved, Start asks whether to carry on with it or start a new one.',
        'The prophecy on the title is down to one line. Tap it to read the whole of it.',
        'On a phone, when the Battle Plan picked a level-up upgrade for you, its notice no longer cuts off the finger you are steering with.',
      ],
      ja: [
        'タイトル画面の設定、遊び方、パッチノートがほかのメニューと同じ小さなアイコンになりました。スマートフォンではアイコンがゲーム開始ボタンの下に並びます。',
        '「つづきから」ボタンをなくしました。前回のゲームが残っていれば、ゲーム開始を押したときにつづけるか新しく始めるかを聞きます。',
        'タイトル画面の予言を1行に短くしました。押すと全文を表示します。',
        'スマートフォンで作戦書がレベルアップの強化を自動で選んだとき、通知と同時に移動のタッチが切れていた問題を直しました。',
      ],
      zh: [
        '标题界面的设置、游戏指南、更新日志改为和其他菜单一样的小图标。手机上这些图标排在开始游戏按钮下方。',
        '移除了“继续”按钮。有存档时，按开始游戏会询问是继续上一局还是开始新游戏。',
        '标题界面的预言缩短为一行，点击可查看全文。',
        '修复了手机上作战手册自动选择升级强化时，弹出提示的同时移动触控被中断的问题。',
      ],
    },
  },
  {
    version: '0.149',
    date: '2026-10-28',
    changes: {
      ko: [
        '타이틀 화면이 다시 가운데에 정렬됩니다. 0.148에서 오른쪽 위 아이콘을 피하느라 로고와 메뉴가 한쪽으로 밀리던 문제를 고쳤습니다. 이제 세로 화면에서는 타이틀이 아이콘 아래로 내려가고, 가로 화면에서는 로고만 조금 작아집니다.',
        '가로로 눕힌 휴대폰에서 타이틀 메뉴의 마지막 줄이 아래 안내문과 겹치던 문제를 고쳤습니다.',
      ],
      en: [
        'The title screen is centred again. In 0.148 the logo and menu were pushed aside to make room for the icons at the top right; now on an upright screen the title moves down below the icons, and on a wide one only the logo gets a little smaller.',
        'On a phone held sideways, the last title menu row no longer runs into the hint at the bottom.',
      ],
      ja: [
        'タイトル画面が再び中央揃えになりました。0.148で右上のアイコンを避けるためにロゴとメニューが片側へ寄っていた問題を直しました。縦画面ではタイトルがアイコンの下に下がり、横画面ではロゴだけが少し小さくなります。',
        '横向きのスマートフォンで、タイトルメニューの最後の行が下の案内文と重なっていた問題を直しました。',
      ],
      zh: [
        '标题界面重新居中。修复了 0.148 中为避开右上角图标而把标志和菜单推到一侧的问题：竖屏时标题移到图标下方，横屏时只把标志稍微缩小。',
        '修复了横握手机时标题菜单最后一行与底部提示重叠的问题。',
      ],
    },
  },
  {
    version: '0.148',
    date: '2026-10-28',
    changes: {
      ko: [
        '스킬, 장비, 뼈다귀, 구슬과 바닥에 떨어지는 아이템 아이콘을 도트로 다시 찍기 전의 그림으로 되돌렸습니다.',
        '타이틀 오른쪽 위 아이콘들의 간격을 가로·세로 모두 똑같이 맞췄습니다. 로고와 겹치면 두 줄로 놓이고, 두 줄로도 부족한 좁은 화면에서는 로고와 메뉴가 왼쪽으로 비켜섭니다.',
        '전술 교본 아이콘의 이름을 「전술」로 줄였습니다.',
      ],
      en: [
        'Skill, weapon, bone and orb icons and every item on the ground are back to their pictures from before the dot redraw.',
        'The icons at the top right of the title are now evenly spaced across and down. Where they would run into the logo they wrap onto two rows, and on screens too narrow even for that the logo and menu move over to the left.',
        'The Battle Plan icon is now labelled “Plan”.',
      ],
      ja: [
        'スキル、装備、骨、球と床に落ちるアイテムのアイコンを、ドットで描き直す前の絵に戻しました。',
        'タイトル右上のアイコンの間隔を縦横ともに揃えました。ロゴと重なる場合は2段になり、それでも足りない狭い画面ではロゴとメニューが左に寄ります。',
        '作戦書アイコンの名前を「作戦」に短くしました。',
      ],
      zh: [
        '技能、装备、骨头、宝珠以及地上掉落物品的图标已恢复为像素重绘之前的样子。',
        '标题界面右上角图标的横向和纵向间距现已完全一致。与标志重叠时会排成两行，屏幕窄到两行也放不下时，标志和菜单会向左让开。',
        '作战手册图标的名称缩短为「作战」。',
      ],
    },
  },
  {
    version: '0.147',
    date: '2026-10-27',
    changes: {
      ko: [
        '새 메뉴 「전술 교본」: 스킬, 레벨업 강화, 재능의 파편의 우선순위를 정해 둘 수 있습니다. 선택지가 나오면 고를 수 있는 것 중 가장 순위가 높은 것을 자동으로 고릅니다.',
        '게임을 시작하기 전 「전투 준비」 화면에서 전술 교본 자동 선택을 켜고 끌 수 있습니다. 뼈다귀가 없어도 이 화면이 나옵니다.',
      ],
      en: [
        'New menu, Battle Plan: rank skills, level-up upgrades and Talent Shards in advance. When a choice comes up, the highest-ranked option on offer is taken for you.',
        'Battle Plan auto-pick is switched on or off on the Battle Prep screen before each run, which now shows even with no bones held.',
      ],
      ja: [
        '新メニュー「作戦書」：スキル、レベルアップの強化、才能の欠片の優先順位を決めておけます。選択肢が出ると、選べるものの中で最も順位の高いものを自動で選びます。',
        'ゲーム開始前の「戦闘準備」画面で作戦書の自動選択をオン/オフできます。骨がなくてもこの画面が出ます。',
      ],
      zh: [
        '新菜单「作战手册」：可以预先设定技能、升级强化和天赋碎片的优先顺序。出现选项时，会自动选择可选项中排名最高的一项。',
        '开始游戏前可在「战斗准备」界面开启或关闭作战手册自动选择。即使没有骨头也会显示此界面。',
      ],
    },
  },
  {
    version: '0.146',
    date: '2026-10-27',
    changes: {
      ko: [
        '몬스터를 픽셀아트로 새로 그렸습니다. 새로 나타나는 몬스터의 모습이 시간에 따라 바뀝니다. 7분 전에는 좀비·고블린·짐승, 7분부터는 판타지 크리쳐, 14분부터는 기계 종족입니다(능력치와 맞는 범위는 그대로).',
        '우두머리와 키메라는 시간과 관계없이 지금 모습 그대로 픽셀아트로 다시 그렸고, 고블린 사수는 활 대신 횃불을 듭니다. 도망자의 별은 더 선명해졌습니다.',
        '생존자, 바닥에 떨어지는 아이템, 가시도 몬스터와 같은 크기의 도트로 다시 그렸습니다.',
        '키메라가 쏘는 가시는 빨간 테두리, 척추 검의 가시는 초록 테두리로 구분됩니다.',
      ],
      en: [
        'Monsters are redrawn as pixel art, and the ones that appear change with time: zombies, goblins and beasts before 7 minutes, fantasy creatures from 7, a machine race from 14 (stats and hit areas unchanged).',
        'Bosses and Chimeras keep their look at every time, redrawn as pixel art; the goblin Shooter now carries a torch instead of a bow. The Fugitive’s star is sharper.',
        'The survivor, items on the ground and thorns are redrawn at the same dot size as the monsters.',
        'Chimera thorns have a red edge, Spine Sword thorns a green one.',
      ],
      ja: [
        'モンスターをピクセルアートで描き直しました。新しく現れるモンスターの姿は時間で変わります。7分まではゾンビ・ゴブリン・獣、7分からはファンタジーの怪物、14分からは機械種族です（能力値と当たり判定はそのまま）。',
        'ボスとキメラは時間に関係なく今の姿のままピクセルアートで描き直し、ゴブリンの射手は弓の代わりに松明を持ちます。逃亡者の星はより鮮明になりました。',
        '生存者、床に落ちるアイテム、棘もモンスターと同じドットの大きさで描き直しました。',
        'キメラの棘は赤い縁、脊椎の剣の棘は緑の縁で区別されます。',
      ],
      zh: [
        '怪物改为像素画重新绘制，新出现的怪物外形会随时间变化：7分钟前是僵尸、哥布林和野兽，7分钟起是奇幻生物，14分钟起是机械种族（属性和受击范围不变）。',
        '首领和奇美拉在任何时间都保持现在的外形，以像素画重新绘制；哥布林射手改为手持火把而不是弓。逃亡者的星星更清晰了。',
        '幸存者、掉落在地上的物品和尖刺也按与怪物相同的像素大小重新绘制。',
        '奇美拉的尖刺为红色边框，脊椎剑的尖刺为绿色边框。',
      ],
    },
  },
  {
    version: '0.145',
    date: '2026-10-27',
    changes: {
      ko: [
        '랭킹 초기화 시각이 매일 새벽 3시(한국 시간)로 바뀝니다. 10/27 랭킹은 원래대로 10/28 새벽 5시에 끝나고, 10/28 랭킹은 10/29 새벽 3시에 끝납니다(이날만 22시간). 예언도 같은 시각에 바뀝니다.',
      ],
      en: [
        'The ranking now resets every day at 3:00 Korea time. The 10/27 board still ends at 5:00 on 10/28, and the 10/28 board ends at 3:00 on 10/29 (22 hours, that day only). The prophecy changes at the same time.',
      ],
      ja: [
        'ランキングのリセット時刻が毎日午前3時（韓国時間）に変わります。10/27のランキングは予定どおり10/28午前5時に終わり、10/28のランキングは10/29午前3時に終わります（この日だけ22時間）。予言も同じ時刻に変わります。',
      ],
      zh: [
        '排行榜重置时间改为每天凌晨3点（韩国时间）。10/27的排行榜仍于10/28凌晨5点结束，10/28的排行榜于10/29凌晨3点结束（仅当天为22小时）。预言也在同一时间更换。',
      ],
    },
  },
  {
    version: '0.144',
    date: '2026-10-27',
    changes: {
      ko: [
        '무작위 스킬이 펼쳐진 책 모양으로 바뀌었습니다. 경험치 젬이 하늘색이 되었습니다.',
        '일반·질주·사수의 모습이 20% 커졌습니다(맞는 범위는 그대로).',
        '처형 속성이 이제 우두머리·키메라·도망자에게도 적용됩니다.',
      ],
      en: [
        'The random skill drop is now an open book, and experience gems are sky blue.',
        'Grunts, Runners and Shooters are drawn 20% larger (their hit area is unchanged).',
        'Culling now works on Bosses, Chimeras and Fugitives too.',
      ],
      ja: [
        'ランダムスキルが開いた本の形になり、経験値ジェムが空色になりました。',
        '一般・疾走・射手の見た目が20%大きくなりました（当たり判定はそのまま）。',
        '処刑属性がボス・キメラ・逃亡者にも適用されるようになりました。',
      ],
      zh: [
        '随机技能变为打开的书本外形，经验宝石变为天蓝色。',
        '普通、疾走、射手的外形放大了20%（受击范围不变）。',
        '处决属性现在也对首领、奇美拉和逃亡者生效。',
      ],
    },
  },
  {
    version: '0.143',
    date: '2026-10-27',
    changes: {
      ko: [
        '무기 속성의 높은 티어가 더 자주 나옵니다(1티어 0.7% → 2.0%, 2티어 1.4% → 4.1%, 3티어 2.8% → 6.8%, 7티어 42% → 30%). 드랍과 변화·혼돈·각성의 구슬에 모두 적용됩니다.',
        '새 접두어 「처형」: 맞은 적의 체력이 일정 비율 이하로 남으면 즉시 처치합니다(1티어 10% ~ 7티어 3%). 우두머리·키메라·도망자와 중독 피해에는 적용되지 않습니다.',
        '새 접두어 「광역」: 모든 스킬의 효과 범위 증가(1티어 +20% ~ 7티어 +4%).',
        '새 접미어 「수집」: 재능의 파편 드랍률 증가(1티어 +20% ~ 7티어 +4%). 「약사」: 포션 회복량 증가(1티어 +10 ~ 7티어 +2). 「가시」: 피격 시 확률로 메인 스킬이 즉시 발동(1티어 12% ~ 7티어 3%).',
        '접미어 「회피」는 더 이상 새로 붙지 않습니다. 이미 회피가 붙은 무기는 그대로 효과가 있습니다.',
      ],
      en: [
        'Higher weapon modifier tiers come up more often (tier 1 0.7% → 2.0%, tier 2 1.4% → 4.1%, tier 3 2.8% → 6.8%, tier 7 42% → 30%), on drops and on Transmutation, Chaos and Awakening Orbs alike.',
        'New prefix, Culling: a hit that leaves an enemy at or under a share of its health kills it (tier 1 10% to tier 7 3%). Not on Bosses, Chimeras or Fugitives, and not from poison.',
        'New prefix, Sweeping: every skill’s area of effect (tier 1 +20% to tier 7 +4%).',
        'New suffixes: Gathering, talent shard drop chance (+20% to +4%); Apothecary, potion healing (+10 to +2); Thorned, a chance on being hit to cast the main skill at once (12% to 3%).',
        'The Evasive suffix no longer rolls. Weapons that already have it keep it.',
      ],
      ja: [
        '武器属性の高いティアがより出やすくなりました（1ティア 0.7% → 2.0%、2ティア 1.4% → 4.1%、3ティア 2.8% → 6.8%、7ティア 42% → 30%）。ドロップと変化・混沌・覚醒の球のすべてに適用されます。',
        '新しい接頭辞「処刑」：攻撃を受けた敵の体力が一定割合以下になると即座に倒します（1ティア 10% ～ 7ティア 3%）。ボス・キメラ・逃亡者と毒ダメージには適用されません。',
        '新しい接頭辞「広域」：すべてのスキルの効果範囲増加（1ティア +20% ～ 7ティア +4%）。',
        '新しい接尾辞「収集」：才能の欠片のドロップ率増加（+20% ～ +4%）。「薬師」：ポーション回復量増加（+10 ～ +2）。「棘」：被弾時に確率でメインスキルが即座に発動（12% ～ 3%）。',
        '接尾辞「回避」はもう新しく付きません。既に回避が付いた武器はそのまま効果があります。',
      ],
      zh: [
        '武器词缀的高阶层更常出现（1阶 0.7% → 2.0%，2阶 1.4% → 4.1%，3阶 2.8% → 6.8%，7阶 42% → 30%），掉落与变化·混沌·觉醒宝珠均适用。',
        '新前缀「处决」：被击中的敌人生命低于一定比例时立即击杀（1阶 10% ～ 7阶 3%）。对首领、奇美拉、逃亡者以及中毒伤害无效。',
        '新前缀「广域」：所有技能的效果范围提高（1阶 +20% ～ 7阶 +4%）。',
        '新后缀「收集」：天赋碎片掉落率提高（+20% ～ +4%）；「药师」：药水恢复量提高（+10 ～ +2）；「荆棘」：受击时有几率立即触发主技能（12% ～ 3%）。',
        '后缀「闪避」不再生成。已拥有闪避的武器效果不变。',
      ],
    },
  },
  {
    version: '0.142',
    date: '2026-10-26',
    changes: {
      ko: [
        '레벨업 경험치 곡선이 바뀌었습니다. 1레벨만 조금 더 필요하고(48 → 60), 5레벨부터는 덜 필요하며 레벨이 오를수록 더 많이 줄어듭니다 — 10레벨 −11%, 20레벨 −21%, 30레벨 −27%, 50레벨 −37%.',
      ],
      en: [
        'The level-up XP curve has changed. Level 1 takes a little more (48 → 60); from level 5 on it takes less, and less the higher you go — level 10 −11%, level 20 −21%, level 30 −27%, level 50 −37%.',
      ],
      ja: [
        'レベルアップの経験値曲線が変わりました。1レベルだけ少し多く必要になり（48 → 60）、5レベルからは少なくて済み、レベルが上がるほど大きく減ります — 10レベル −11%、20レベル −21%、30レベル −27%、50レベル −37%。',
      ],
      zh: [
        '升级经验曲线已调整。只有1级需要的稍多（48 → 60）；从5级起需要的更少，等级越高减少越多——10级 −11%，20级 −21%，30级 −27%，50级 −37%。',
      ],
    },
  },
  {
    version: '0.141',
    date: '2026-10-26',
    changes: {
      ko: [
        '인벤토리: 장비 정보가 공격력·고정 속성, 접두어, 접미어 세 칸으로 테두리가 나뉘어 보입니다. 구슬 보유 현황은 아이콘과 숫자만 나오고, 착용과 합성 사이에 「구슬 사용」 버튼이 생겼습니다.',
        '인벤토리 칸 아래 쪽수 양옆의 ◀ ▶ 버튼으로 장비 페이지를 넘길 수 있습니다(모바일에서도).',
        '분해와 제작이 따로 된 버튼과 화면이 되었습니다. 일괄 분해 화면에서 넓은 화면일 때 글씨가 겹치던 문제를 고쳤습니다(무기 종류가 두 줄로 놓입니다).',
        '게임 안의 모든 버튼이 그림자와 음영이 있는 입체 버튼으로 바뀌었습니다.',
        '타이틀 배경이 전투처럼 무작위 바닥 디자인으로 나옵니다(설정의 맵 디자인이 켜져 있을 때).',
        '「오늘의 예언」을 「예언」으로 부릅니다. 척추 검의 고정 속성 설명이 짧아졌습니다.',
        '우두머리의 레이저 폭(50 → 65)과 점프 착지 범위가 30% 넓어졌고, 레이저는 끝없이 뻗어 나갑니다.',
      ],
      en: [
        'Inventory: a weapon’s details are framed in three parts — attack and implicit, prefixes, suffixes. Orb counts show only the icon and the number, and a Use orb button sits between Equip and Combine.',
        'The ◀ ▶ buttons either side of the page count turn the weapon pages (on phones too).',
        'Salvage and Craft are separate buttons and screens. Fixed text overlapping on the bulk salvage screen on wide screens (the weapon types now sit in two columns).',
        'Every button in the game now looks raised, with a shadow and shading.',
        'The title background is a random floor design, as in battle (while Map design is on in Settings).',
        '“Today’s prophecy” is now called “Prophecy”. The Spine Sword’s implicit reads shorter.',
        'The Boss’s laser width (50 → 65) and leap landing area are 30% larger, and the laser now reaches without end.',
      ],
      ja: [
        'インベントリ：装備の情報が、攻撃力・固定属性、接頭辞、接尾辞の3つの枠に分かれて表示されます。球の所持数はアイコンと数字だけになり、装備と合成の間に「球を使う」ボタンができました。',
        'インベントリのページ数の両側にある ◀ ▶ ボタンで装備のページをめくれます（モバイルでも）。',
        '分解と製作が別々のボタンと画面になりました。一括分解画面で広い画面のとき文字が重なっていた問題を修正しました（武器の種類が2列に並びます）。',
        'ゲーム内のすべてのボタンが、影と陰影のある立体的なボタンになりました。',
        'タイトルの背景が、戦闘と同じく無作為な床のデザインになります（設定のマップデザインがオンのとき）。',
        '「今日の予言」を「予言」と呼ぶようになりました。脊椎の剣の固定属性の説明が短くなりました。',
        'ボスのレーザーの幅（50 → 65）とジャンプの着地範囲が30%広がり、レーザーは果てしなく伸びます。',
      ],
      zh: [
        '背包：装备信息分为攻击力·固定属性、前缀、后缀三个带边框的区域。宝珠持有情况只显示图标和数字，装备与合成之间新增「使用宝珠」按钮。',
        '可用背包页数两侧的 ◀ ▶ 按钮翻页（手机上也可以）。',
        '分解和制作分为各自的按钮和界面。修复了宽屏下批量分解界面文字重叠的问题（武器种类改为两列排列）。',
        '游戏内所有按钮都改为带阴影和明暗的立体按钮。',
        '标题背景会像战斗时一样随机采用一种地面设计（设置中的地图设计开启时）。',
        '「今日预言」改称「预言」。脊椎剑的固定属性说明变短了。',
        '首领激光的宽度（50 → 65）和跳跃落地范围扩大30%，激光会无限延伸。',
      ],
    },
  },
  {
    version: '0.140',
    date: '2026-10-26',
    changes: {
      ko: [
        '체력 포션이 최대 체력의 20% 대신 체력 40을 회복합니다. 강화를 모두 마친 스킬을 다시 얻을 때의 포션 효과도 40입니다.',
        '새 재능 「포션 회복량」: 포션 회복량 파편 하나마다 그 판의 포션 회복량이 +1 됩니다. 재능 화면에서 이 파편이 나올 확률을 올릴 수 있습니다. 예언의 금지 재능 후보에는 10/27 예언부터 들어갑니다.',
        '착용 중인 장비에는 구슬을 쓸 수 없습니다(분해처럼). 다른 장비로 바꿔 낀 뒤에 쓰세요.',
      ],
      en: [
        'A health potion now restores 40 health instead of 20% of your maximum. The potion effect from picking up a fully upgraded skill again is 40 too.',
        'New talent, Potion healing: each potion healing shard adds 1 to every potion that run. Its shard chance can be raised on the Talents screen. It joins the prophecy’s banned talents from the 10/27 prophecy.',
        'Orbs can no longer be used on the weapon you are wearing (as with salvaging). Swap to another weapon first.',
      ],
      ja: [
        '体力ポーションの回復量が最大体力の20%から体力40になりました。強化を終えたスキルを再び得た時のポーション効果も40です。',
        '新しい才能「ポーション回復量」：ポーション回復量の欠片1つごとに、そのプレイのポーション回復量が+1されます。才能画面でこの欠片の出現確率を上げられます。予言の禁止才能の候補には10/27の予言から入ります。',
        '装備中の武器には球を使えなくなりました（分解と同じ）。別の武器に持ち替えてから使ってください。',
      ],
      zh: [
        '生命药水现在恢复40点生命，而不是最大生命的20%。再次获得已满级技能时的药水效果也是40。',
        '新天赋「药水恢复量」：每个药水恢复量碎片使本局药水恢复量+1。可在天赋界面提高该碎片的出现几率。从10/27的预言起加入禁用天赋的候选。',
        '无法再对正在装备的武器使用宝珠（与分解相同）。请先换上其他武器再使用。',
      ],
    },
  },
  {
    version: '0.139',
    date: '2026-10-26',
    changes: {
      ko: [
        '우두머리·키메라·도망자의 머리 위에는 이름과 체력바만 나오고, 체력 숫자는 나오지 않습니다. 도망자가 사라지기까지 남은 시간은 숫자로만 나옵니다.',
      ],
      en: [
        'Bosses, Chimeras and Fugitives now show only their name and health bar overhead, without the health numbers. A Fugitive’s time left shows as a bare number.',
      ],
      ja: [
        'ボス・キメラ・逃亡者の頭上には名前と体力バーだけが表示され、体力の数値は表示されません。逃亡者が消えるまでの残り時間は数字だけで表示されます。',
      ],
      zh: [
        '首领、奇美拉和逃亡者头顶现在只显示名字和生命条，不再显示生命数值。逃亡者离开前的剩余时间只显示数字。',
      ],
    },
  },
  {
    version: '0.138',
    date: '2026-10-26',
    changes: {
      ko: [
        '우두머리의 레이저와 점프 경고가 2초에서 1초로 줄었고, 경고하는 동안에도 우두머리가 계속 걸어옵니다. 레이저는 조준할 때 정한 방향 그대로, 그 사이 걸어간 자리에서 나갑니다.',
        '우두머리의 점프가 높이 뛰어올라 포물선을 그리며 떨어집니다. 공중에 있는 동안 그림자가 땅을 따라오고, 몸에 닿아도 피해를 입지 않습니다. 착지 피해 범위는 2배(우두머리 몸 지름의 4배)가 되었습니다.',
      ],
      en: [
        'The Boss’s laser and leap now warn for 1 second instead of 2, and the Boss keeps walking while it warns. The laser fires along the direction set as it aimed, from wherever it has walked to.',
        'The Boss’s leap now rises high and comes down in an arc. Its shadow runs along the ground beneath it, and its body does not hurt while it is in the air. The landing hits twice the area it did (4× the Boss’s body).',
      ],
      ja: [
        'ボスのレーザーとジャンプの警告が2秒から1秒になり、警告中もボスは歩き続けます。レーザーは狙った時に決めた方向のまま、その間に歩いた位置から放たれます。',
        'ボスのジャンプが高く跳び上がり、放物線を描いて落ちるようになりました。空中にいる間は影が地面をついて行き、体に触れてもダメージを受けません。着地のダメージ範囲は2倍（ボスの体の直径の4倍）になりました。',
      ],
      zh: [
        '首领的激光和跳跃预警从2秒缩短为1秒，预警期间首领也会继续走动。激光沿瞄准时确定的方向，从首领走到的位置射出。',
        '首领的跳跃会高高跃起，沿抛物线落下。在空中时影子会沿地面跟随，碰到它的身体也不会受伤。落地伤害范围扩大为2倍（首领身体直径的4倍）。',
      ],
    },
  },
  {
    version: '0.137',
    date: '2026-10-26',
    changes: {
      ko: [
        '새 무기 「척추 검」: 키메라만 2% 확률로 떨어뜨리는 1티어 검(공격력 +25). 고정 속성 — 적 처치 시 10% 확률로 키메라의 가시 폭발이 일어나고, 가시 하나가 메인 스킬 DPS의 50% 피해를 줍니다. 가시로 처치한 적은 가시 폭발을 일으키지 않습니다.',
        '새 무기 「별 부수는 검」: 도망자만 2% 확률로 떨어뜨리는 검은 도(1티어, 공격력 +25). 고정 속성 — 재능의 파편 드랍률 30% 증폭.',
        '오니고로시는 이제 우두머리가 2% 확률로 떨어뜨립니다(전에는 우두머리가 남기는 무기 중 약 4.8%). 나오지 않으면 우두머리는 전처럼 다른 검 하나를 남깁니다.',
        '우두머리가 공격할 때마다 고리형 투사체, 레이저, 점프 중 하나를 무작위로 씁니다. 레이저는 2초 동안 방향을 보여준 뒤 폭 50의 직선 전체에 고리형 투사체만큼 피해를 줍니다. 점프는 생존자가 400 거리 안에 있을 때만 쓰며, 생존자가 있던 자리를 2초 동안 보여준 뒤 뛰어올라 착지 지점 주변에 접촉 피해의 2배를 줍니다.',
      ],
      en: [
        'New weapon, the Spine Sword: a tier 1 sword (attack +25) only a Chimera drops, at 2%. Implicit — a kill has a 10% chance to set off the Chimera’s thorn burst, each thorn dealing 50% of the main skill’s DPS. Kills by thorns set off no burst.',
        'New weapon, the Starbreaker: a black broad blade (tier 1, attack +25) only a Fugitive drops, at 2%. Implicit — talent shard drop chance amplified 30%.',
        'The Onigoroshi now drops off a Boss at 2% (it was about 4.8% of the weapons a Boss leaves). When it does not, the Boss leaves another sword as before.',
        'Each time a Boss attacks it uses one of three at random: its ring of bolts, a laser, or a leap. The laser shows its line for 2 seconds, then hits all along a 50-wide line for the ring’s damage. The leap is only used with the survivor within 400: it marks where the survivor stood for 2 seconds, then jumps there and deals twice its contact damage around the landing.',
      ],
      ja: [
        '新しい武器「脊椎の剣」：キメラだけが2%の確率で落とす1ティアの剣（攻撃力+25）。固定属性 — 敵を倒すと10%の確率でキメラの棘の爆発が起き、棘1本がメインスキルDPSの50%のダメージを与えます。棘で倒した敵は棘の爆発を起こしません。',
        '新しい武器「星砕きの剣」：逃亡者だけが2%の確率で落とす黒い刀（1ティア、攻撃力+25）。固定属性 — 才能の欠片のドロップ率30%増幅。',
        '鬼殺しはボスが2%の確率で落とすようになりました（以前はボスが残す武器のうち約4.8%）。出なければ、ボスは以前どおり別の剣を1本残します。',
        'ボスは攻撃のたびにリング状の投射物・レーザー・ジャンプのいずれかを無作為に使います。レーザーは2秒間方向を示した後、幅50の直線全体にリング状の投射物と同じダメージを与えます。ジャンプは生存者が400以内にいる時だけ使い、生存者がいた場所を2秒間示した後に跳び、着地点の周りに接触ダメージの2倍を与えます。',
      ],
      zh: [
        '新武器「脊椎剑」：只有奇美拉会以2%几率掉落的1阶剑（攻击力+25）。固定属性——击杀敌人时有10%几率触发奇美拉的棘刺爆发，每根棘刺造成主技能DPS的50%伤害。被棘刺击杀的敌人不会再触发棘刺爆发。',
        '新武器「碎星剑」：只有逃亡者会以2%几率掉落的黑色大刀（1阶，攻击力+25）。固定属性——天赋碎片掉落率增幅30%。',
        '鬼杀现在由首领以2%几率掉落（以前约占首领留下武器的4.8%）。没有掉落时，首领照旧留下另一把剑。',
        '首领每次攻击时随机使用环形投射物、激光、跳跃三者之一。激光先显示方向2秒，然后对宽50的整条直线造成与环形投射物相同的伤害。跳跃只在幸存者位于400以内时使用：先在幸存者所在位置显示2秒，然后跳过去，对落点周围造成2倍接触伤害。',
      ],
    },
  },
  {
    version: '0.136',
    date: '2026-10-26',
    changes: {
      ko: [
        '키메라와 도망자도 우두머리처럼 머리 위에 이름과 체력바가 나옵니다. 도망자는 사라지기까지 남은 시간도 함께 나옵니다.',
        '새 뼈다귀 「꼬리뼈」: 이 판의 모든 우두머리가 키메라로 나옵니다(시간마다 오는 우두머리, 두개골·제단의 우두머리 포함). 한 판에 하나만 쓸 수 있고, 두개골만큼 드물게 떨어집니다.',
        '스킬·강화 선택지를 고르는 동안에도 사수와 우두머리가 계속 쏘아서, 고르고 나면 그동안 쌓인 투사체가 한꺼번에 날아오던 문제를 고쳤습니다. 선택지가 떠 있는 동안에는 적도 멈춰 있고, 도망자가 사라지기까지 남은 시간도 줄지 않습니다.',
      ],
      en: [
        'The Chimera and the Fugitive now wear a name and health bar overhead, as a Boss does. The Fugitive’s also shows the seconds before it leaves.',
        'New bone, the Tailbone: every Boss in the run comes as a Chimera (the timed Boss, and a Skull’s or an altar’s too). One a run, as rare as the Skull.',
        'Fixed a pile of projectiles flying in at once after picking a card: Shooters and Bosses kept firing while the cards were up. Enemies now hold while you choose, and a Fugitive’s time left does not run down.',
      ],
      ja: [
        'キメラと逃亡者にも、ボスと同じく頭上に名前と体力バーが出るようになりました。逃亡者は消えるまでの残り時間も表示されます。',
        '新しい骨「尾骨」：このプレイのボスがすべてキメラとして現れます（時間ごとのボス、頭蓋骨・祭壇のボスも含む）。1プレイに1つだけ使え、頭蓋骨と同じくらい稀に落ちます。',
        'スキル・強化の選択肢を選んでいる間も射手とボスが撃ち続け、選んだ後にたまった投射物が一度に飛んできていた問題を修正しました。選択肢が出ている間は敵も止まり、逃亡者が消えるまでの残り時間も減りません。',
      ],
      zh: [
        '奇美拉和逃亡者现在也会像首领一样在头顶显示名字和生命条。逃亡者还会显示离开前的剩余时间。',
        '新骨头「尾骨」：本局所有首领都会以奇美拉出现（定时出现的首领，以及头骨、祭坛召来的首领）。每局只能使用一个，掉落率与头骨相同。',
        '修复了选择技能·强化选项时射手和首领仍在射击、选完后积攒的投射物一次性飞来的问题。选项出现期间敌人也会停住，逃亡者离开前的剩余时间也不会减少。',
      ],
    },
  },
  {
    version: '0.135',
    date: '2026-10-26',
    changes: {
      ko: [
        '랭킹 등록이 거부된 판에서 얻은 구슬·뼈다귀·장비도 회수됩니다.',
      ],
      en: [
        'Orbs, bones and weapons found in a run the ranking turns down are taken back too.',
      ],
      ja: [
        'ランキング登録が拒否されたプレイで得た球・骨・装備も回収されます。',
      ],
      zh: [
        '被排行榜拒绝登记的对局中获得的宝珠、骨头和装备也会被收回。',
      ],
    },
  },
  {
    version: '0.134',
    date: '2026-10-26',
    changes: {
      ko: [
        '적이 최대 수에 이르러 새 적이 나올 때, 이제는 새로 나오는 적과 같은 종류 중 체력이 가장 적은 적이 사라집니다 (같은 종류가 없으면 전체에서 체력이 가장 적은 적). 전에는 종류와 상관없이 체력이 가장 적은 적이 사라져서 거구만 남았습니다.',
        '랭킹에 오르지 않는 판에서는 구슬·뼈다귀·장비를 얻지 못합니다. 판 도중에 그런 판이 되면 그 판에서 얻은 것도 회수됩니다.',
      ],
      en: [
        'When the field is full and a new enemy arrives, the one that gives way is now the weakest of the newcomer’s own kind (or the weakest of any, if none of its kind is there). Before, the weakest of any kind went, and only Brutes were left.',
        'A run that goes on no ranking keeps no orbs, bones or weapons. If a run becomes one partway through, what it had found is taken back.',
      ],
      ja: [
        '敵が上限数に達して新しい敵が出るとき、新しく出る敵と同じ種類のうち体力が最も少ない敵が消えるようになりました（同じ種類がいなければ全体で体力が最も少ない敵）。以前は種類に関係なく体力が最も少ない敵が消え、巨体ばかりが残っていました。',
        'ランキングに載らないプレイでは球・骨・装備を得られません。プレイの途中でそうなった場合、そのプレイで得たものも回収されます。',
      ],
      zh: [
        '敌人数量达到上限并有新敌人出现时，现在消失的是与新敌人同种类中生命最少的敌人（若场上没有同种类，则为全场生命最少的敌人）。以前不分种类，生命最少的敌人消失，最后只剩下巨躯。',
        '不计入排行榜的对局无法获得宝珠、骨头和装备。若对局中途变为此类对局，该局已获得的物品也会被收回。',
      ],
    },
  },
  {
    version: '0.133',
    date: '2026-10-26',
    changes: {
      ko: [
        '드랍률·제단 확률이 판마다 다르게 적용되던 문제를 고쳤습니다. 게임을 켜자마자 시작한 판이나 서버의 밸런스 값을 받지 못한 판은 예전 기본값(일부 드랍률이 지금의 2배)으로 진행되었는데, 이제는 마지막으로 받은 값으로 진행됩니다.',
      ],
      en: [
        'Fixed drop and altar chances differing from run to run. A run started right after opening the game, or one that never received the server’s balance values, played on old defaults (some drop rates twice today’s); it now plays on the values last received.',
      ],
      ja: [
        'ドロップ率・祭壇の確率がプレイごとに違って適用されていた問題を修正しました。ゲームを開いてすぐ始めたプレイや、サーバーのバランス値を受け取れなかったプレイは古い既定値（一部のドロップ率が今の2倍）で進んでいましたが、今は最後に受け取った値で進みます。',
      ],
      zh: [
        '修复了掉落率与祭坛概率每局不同的问题。打开游戏后立即开始的对局，或未能收到服务器平衡数值的对局，会按旧的默认值进行（部分掉落率是现在的2倍）；现在会按最后收到的数值进行。',
      ],
    },
  },
  {
    version: '0.132',
    date: '2026-10-26',
    changes: {
      ko: [
        '새 구슬 「각인의 구슬」: 망고의 구슬만큼 드물게 떨어지는 신화 구슬입니다. 속성이 4개 이상인 장비에 쓰면 속성 1개가 무작위로 각인되고, 각인된 속성은 영구히 바뀌지 않습니다. 장비 하나에 한 번만 쓸 수 있습니다.',
        '각인된 장비에 변화·혼돈의 구슬을 쓰면 각인된 속성은 남고 나머지만 다시 굴립니다(각인된 속성도 개수에 포함). 폭발의 구슬은 각인된 속성을 강화하거나 바꾸지 않으며, 파괴 확률은 그대로입니다. 각인된 속성 말고 바꿀 속성이 없으면 폭발의 구슬은 쓸 수 없습니다. 합성으로 나온 장비는 각인 없이 나옵니다.',
      ],
      en: [
        'New orb, the Engraving Orb: a mythic orb as rare as the Mango Orb. Used on a weapon with 4 or more modifiers, it engraves one of them at random, and an engraved modifier never changes again. Once per weapon.',
        'On an engraved weapon, Transmutation and Chaos Orbs keep the engraved modifier and reroll the rest (it counts among the lines rolled). An Explosion Orb never raises or swaps it, and its destroy chance is unchanged; with nothing else to work on, it cannot be used. A combined weapon comes out without an engraving.',
      ],
      ja: [
        '新しい球「刻印の球」：マンゴーの球と同じくらい稀に落ちる神話の球です。属性が4つ以上の装備に使うと属性1つが無作為に刻印され、刻印された属性は永久に変わりません。装備1つにつき1回だけ使えます。',
        '刻印された装備に変化・混沌の球を使うと、刻印された属性は残り、残りだけを振り直します（刻印された属性も数に含みます）。爆発の球は刻印された属性を強化も交換もせず、破壊確率はそのままです。刻印された属性のほかに変えられる属性がなければ爆発の球は使えません。合成でできた装備は刻印なしで出ます。',
      ],
      zh: [
        '新宝珠「刻印宝珠」：与芒果宝珠一样稀有的神话宝珠。用于有4个及以上词缀的装备时，会随机刻印其中1个词缀，被刻印的词缀永不改变。每件装备只能使用一次。',
        '对已刻印的装备使用变化·混沌宝珠时，会保留被刻印的词缀，只重掷其余词缀（被刻印的词缀也计入数量）。爆炸宝珠不会强化或替换被刻印的词缀，破坏概率不变；除刻印词缀外没有可改变的词缀时，无法使用爆炸宝珠。合成得到的装备不带刻印。',
      ],
    },
  },
  {
    version: '0.131',
    date: '2026-10-25',
    changes: {
      ko: [
        '투사체나 고리에 맞은 뒤의 무적 시간이 0.6초에서 0.2초로 줄었습니다. 회피 속성은 이 0.2초를 늘립니다.',
        '재능 「체력회복」을 없앴습니다. 체력회복 파편은 더 이상 나오지 않고, 체력회복 재능에 쓴 포인트는 모두 돌려받아 다른 재능에 다시 쓸 수 있습니다.',
        '보유 효과 조정: 독성폭발 포션 드랍률 20% → 10% 증폭, 공허구체 받는 접촉 피해 20% → 10% 감폭, 타격 최대 체력 +20% → +10%.',
      ],
      en: [
        'The invulnerable window after a shot or ring hits you is 0.2s, down from 0.6s. Evasive still lengthens it.',
        'The Regeneration talent is gone. Regeneration shards no longer drop, and every point spent on that talent comes back to spend on another.',
        'Held effects: Toxic Burst potion drops +20% → +10%, Void Orb contact damage taken −20% → −10%, Strike max health +20% → +10%.',
      ],
      ja: [
        '投射体や輪に当たった後の無敵時間が0.6秒から0.2秒になりました。回避の属性はこの0.2秒を延ばします。',
        '才能「体力回復」をなくしました。体力回復の欠片はもう出ず、体力回復の才能に使ったポイントはすべて戻り、別の才能に使い直せます。',
        '保有効果の調整：毒性爆発のポーションドロップ率 20% → 10% 増幅、虚空球の受ける接触ダメージ 20% → 10% 減少、打撃の最大体力 +20% → +10%。',
      ],
      zh: [
        '被投射物或环形弹命中后的无敌时间从0.6秒缩短为0.2秒。闪避属性会延长这0.2秒。',
        '移除了天赋「生命恢复」。生命恢复碎片不再掉落，投入该天赋的点数全部返还，可重新分配给其他天赋。',
        '持有效果调整：毒性爆发药水掉落率增幅 20% → 10%，虚空球受到的接触伤害减少 20% → 10%，打击最大生命 +20% → +10%。',
      ],
    },
  },
  {
    version: '0.130',
    date: '2026-10-25',
    changes: {
      ko: [
        '0.129의 스킬 선택 TCG 카드(스킬 일러스트, 카드가 뒤집히며 나오는 연출, 금지 카드의 「금지」 도장)를 되돌렸습니다. 스킬 선택 카드는 0.128의 모양으로 돌아갑니다.',
      ],
      en: [
        '0.129’s TCG skill cards — the skill illustrations, the cards turning over as they are dealt and the BANNED stamp — are rolled back. The skill cards are as they were in 0.128.',
      ],
      ja: [
        '0.129のスキル選択TCGカード（スキルのイラスト、カードがめくれて現れる演出、禁止カードの「禁止」の判）を元に戻しました。スキル選択カードは0.128の形に戻ります。',
      ],
      zh: [
        '撤回了0.129的技能选择TCG卡牌（技能插画、卡牌翻开登场的演出、禁用卡的「禁用」印章）。技能选择卡恢复为0.128的样式。',
      ],
    },
  },
  {
    version: '0.129',
    date: '2026-10-25',
    changes: {
      ko: [
        '스킬 선택 카드가 TCG 카드 모양으로 바뀌었습니다. 카드마다 스킬 일러스트, 이름 띠, 유형 줄, 보유 효과와 설명 칸이 있습니다. 세로로 든 휴대폰처럼 카드가 너무 작아지는 화면에서는 이전 카드 모양을 씁니다.',
        '스킬 선택 카드가 뒷면으로 나와 차례로 뒤집히며 내용이 드러납니다. 짧게 끝나며, 모두 뒤집힌 뒤에 고를 수 있습니다.',
        '오늘의 예언으로 금지된 스킬 카드는 일러스트가 회색으로 바뀌고 「금지」 도장이 찍힙니다.',
      ],
      en: [
        'The skill cards are now TCG cards: each has the skill’s illustration, a name banner, a type line and a box with what holding it gives and what it does. Where the cards would come out too small, such as a phone held upright with every skill on offer, the old cards are used.',
        'The skill cards are dealt face down and turn over one after another. It is quick, and a card can be taken once all are up.',
        'The skill banned by today’s prophecy shows its illustration greyed out under a BANNED stamp.',
      ],
      ja: [
        'スキル選択のカードがTCGカードの形になりました。カードごとにスキルのイラスト、名前の帯、タイプ行、保有効果と説明の欄があります。縦向きの携帯のようにカードが小さくなりすぎる画面では、以前のカードを使います。',
        'スキル選択のカードは裏向きで配られ、順にめくれて内容が現れます。短く終わり、すべてめくれた後に選べます。',
        '今日の予言で禁止されたスキルのカードは、イラストが灰色になり「禁止」の判が押されます。',
      ],
      zh: [
        '技能选择卡改为TCG卡牌样式：每张卡有技能插画、名称条、类型行，以及持有效果与说明栏。在卡牌会变得过小的画面（如竖握手机且所有技能可选时）使用以前的卡片样式。',
        '技能选择卡会背面朝上发出，依次翻开显示内容。动画很短，全部翻开后即可选择。',
        '被今日预言禁用的技能卡，插画变为灰色并盖上「禁用」印章。',
      ],
    },
  },
  {
    version: '0.128',
    date: '2026-10-25',
    changes: {
      ko: [
        '금화가 쏟아지던 연출을 없앴습니다. 신화 아이템 드랍, 우두머리 · 키메라 · 도망자 처치, 각성, 재능의 덩어리, 내 최고 기록에는 빛과 넓게 퍼지는 반짝임만 남습니다.',
      ],
      en: [
        'The gold coin showers are gone. A mythic drop, a Boss, Chimera or Runaway down, an awakening, a talent lump and a new personal best now glow and burst into a wide ring of sparkles.',
      ],
      ja: [
        '金貨が降り注ぐ演出をなくしました。神話アイテムのドロップ、ボス・キメラ・逃亡者の撃破、覚醒、才能の塊、自己ベスト更新には、光と大きく広がるきらめきだけが残ります。',
      ],
      zh: [
        '移除了金币洒落的演出。掉落神话物品、击败首领·奇美拉·逃亡者、觉醒、天赋块和个人新纪录时，只保留光芒和大范围扩散的闪光。',
      ],
    },
  },
  {
    version: '0.127',
    date: '2026-10-25',
    changes: {
      ko: [
        '오늘의 규칙의 이름이 「오늘의 예언」으로 바뀌었습니다. 메인 화면에 예언이 테두리 있는 판으로 크게 보이고, 첫 스킬 선택 화면에는 금지된 스킬의 카드가 회색으로 나오며 그 위에 오늘의 예언이 적힙니다.',
        '좋은 순간에 연출이 붙었습니다. 신화 아이템이 떨어지거나, 우두머리 · 키메라 · 도망자를 잡거나, 각성하거나, 재능의 덩어리를 줍거나, 내 최고 기록을 세우면 금화가 쏟아지고 반짝입니다. 희귀 아이템과 재능의 파편은 짧게 반짝입니다.',
        '자주 반복되는 연출은 아주 짧게 바꿨습니다. 장비 합성은 1초 안에 끝나고, 구슬 사용과 스킬 강화 선택은 눈 깜짝할 사이의 반짝임만 남겼습니다.',
      ],
      en: [
        'Today’s rules are now Today’s prophecy. The main screen shows it large in a framed plate, and the first skill’s cards show the banned skill greyed out with the prophecy written over it.',
        'Good moments now celebrate: a mythic drop, a Boss, Chimera or Runaway down, an awakening, a talent lump picked up or a new personal best throw gold coins and sparkles. Rare drops and talent shards sparkle briefly.',
        'Moments that come round often are now very short: a gear merge is over in under a second, and using an orb or picking an upgrade only blinks.',
      ],
      ja: [
        '今日のルールは「今日の予言」になりました。メイン画面に枠付きのパネルで大きく表示され、最初のスキル選択画面では禁止スキルのカードが灰色で表示され、その上に今日の予言が書かれます。',
        '良い瞬間に演出が付きました。神話アイテムのドロップ、ボス・キメラ・逃亡者の撃破、覚醒、才能の塊の取得、自己ベスト更新で金貨が降り注ぎ、きらめきます。レアアイテムと才能の欠片は短くきらめきます。',
        'よく繰り返す演出はとても短くしました。装備の合成は1秒以内に終わり、オーブの使用とスキル強化の選択は一瞬のきらめきだけになりました。',
      ],
      zh: [
        '今日规则更名为「今日预言」。主界面以带框的面板醒目显示，首个技能选择画面会以灰色显示被禁用的技能卡，并在其上写出今日预言。',
        '精彩时刻加入了演出：掉落神话物品、击败首领·奇美拉·逃亡者、觉醒、拾取天赋块或创下个人新纪录时，会洒下金币并闪耀光芒。稀有物品和天赋碎片会短暂闪光。',
        '频繁重复的演出改得非常短：装备合成在1秒内结束，使用宝珠和选择技能强化只剩一瞬间的闪光。',
      ],
    },
  },
  {
    version: '0.126',
    date: '2026-10-25',
    changes: {
      ko: [
        '오늘의 규칙: 10/26(월) 오전 5시부터 랭킹이 새로 시작할 때마다 그날의 규칙 세 가지가 모든 판에 적용됩니다 — 금지 스킬 하나(선택지와 드랍에 나오지 않음), 금지 재능 하나(그 재능의 파편이 나오지 않음), 강화된 적 하나. 판이 다음 날로 넘어가도 시작한 날의 규칙이 유지됩니다.',
        '강화된 적은 매일 다음 중 하나입니다: 질주 접촉 피해 +50%, 일반 체력 +30%, 일반 이동속도 +15%, 거구 접촉 피해 +50%, 거구 체력 +50%, 사수 투사체 속도 +30%, 기행종 도약 거리 +30%, 희귀 적 등장 확률 +50%.',
        '오늘의 규칙은 타이틀 화면, 첫 스킬 선택 화면, 전투 중 효과 아이콘(빨간 금지 표시)에서 확인할 수 있습니다. 금지 스킬을 쓴 판은 랭킹에 오르지 않습니다.',
      ],
      en: [
        'Today’s rules: from 10/26 (Mon) 05:00, each time the board starts over the day lays three rules on every run — one banned skill (never offered or dropped), one banned talent (its shards do not drop) and one stronger enemy. A run that goes past the reset keeps the rules it began with.',
        'The stronger enemy is one of these each day: Runner contact damage +50%, Grunt health +30%, Grunt move speed +15%, Brute contact damage +50%, Brute health +50%, Shooter shot speed +30%, Oddity hop distance +30%, rare enemies 50% more often.',
        'The title screen, the first skill’s cards and an effect icon in battle (a red no-entry sign) show the day’s rules. A run that used the banned skill does not go on the ranking.',
      ],
      ja: [
        '今日のルール：10/26（月）5:00から、ランキングが新しく始まるたびにその日のルール3つがすべての回に適用されます — 禁止スキル1つ（選択肢やドロップに出ない）、禁止才能1つ（その才能の欠片が出ない）、強化された敵1つ。回が翌日にまたがっても始めた日のルールが続きます。',
        '強化された敵は毎日次のいずれかです：俊足の接触ダメージ +50%、雑兵の体力 +30%、雑兵の移動速度 +15%、巨漢の接触ダメージ +50%、巨漢の体力 +50%、射手の投射体速度 +30%、奇行種の跳躍距離 +30%、レア敵の出現率 +50%。',
        '今日のルールはタイトル画面、最初のスキル選択画面、戦闘中の効果アイコン（赤い禁止マーク）で確認できます。禁止スキルを使った回はランキングに載りません。',
      ],
      zh: [
        '今日规则：自10/26（周一）5:00起，每次排行榜重新开始时，当天的三条规则会作用于所有对局——禁用技能一个（不会出现在选项和掉落中）、禁用天赋一个（不掉落该天赋的碎片）、强化敌人一种。对局跨过重置时间时，仍保持开始那天的规则。',
        '强化敌人每天为以下之一：疾走者接触伤害 +50%、杂兵生命 +30%、杂兵移动速度 +15%、巨汉接触伤害 +50%、巨汉生命 +50%、射手投射物速度 +30%、奇行种跳跃距离 +30%、稀有敌人出现率 +50%。',
        '可在标题画面、首个技能选择画面和战斗中的效果图标（红色禁止标志）查看今日规则。使用了禁用技能的对局不会进入排行榜。',
      ],
    },
  },
  {
    version: '0.125',
    date: '2026-10-24',
    changes: {
      ko: [
        '독성폭발의 2차 각성 폭발은 이제 10중첩에 도달했을 때만 일어납니다. 중독된 적이 죽을 때는 터지지 않습니다.',
        '독성폭발과 2차 각성 폭발이 폭발처럼 보이도록 바뀌었습니다. 가운데가 번쩍이고, 충격파가 퍼지며 독 방울이 튀고 연기가 남습니다.',
      ],
      en: [
        'Toxic Burst’s second awakening now bursts only at 10 stacks; a poisoned enemy no longer bursts as it dies.',
        'Toxic Burst and its second awakening’s burst now look like explosions: a flash at the middle, a spreading shockwave, flying droplets and lingering smoke.',
      ],
      ja: [
        '毒性爆発の2次覚醒の爆発は、10重に達した時だけ起こるようになりました。毒状態の敵が倒れても弾けません。',
        '毒性爆発と2次覚醒の爆発が爆発らしく見えるようになりました。中心が閃き、衝撃波が広がって毒の滴が飛び、煙が残ります。',
      ],
      zh: [
        '毒性爆发的二次觉醒爆发现在只在达到10层时触发，中毒的敌人死亡时不再爆开。',
        '毒性爆发及其二次觉醒爆发的表现更像爆炸：中心闪光，冲击波扩散，毒滴飞溅并留下烟雾。',
      ],
    },
  },
  {
    version: '0.124',
    date: '2026-10-24',
    changes: {
      ko: [
        '독성폭발의 중독 피해로는 도망자가 도망가지 않습니다. 고리 폭발에 맞으면 이전처럼 도망갑니다.',
      ],
      en: [
        'A Runaway no longer flees from Toxic Burst’s poison damage. The burst itself still sends it running.',
      ],
      ja: [
        '毒性爆発の毒ダメージでは逃亡者が逃げなくなりました。輪の爆発に当たると以前どおり逃げます。',
      ],
      zh: [
        '逃亡者不再因毒性爆发的中毒伤害而逃跑。被毒环爆发命中时仍会像以前一样逃跑。',
      ],
    },
  },
  {
    version: '0.123',
    date: '2026-10-24',
    changes: {
      ko: [
        '새 스킬 독성폭발: 2초마다 생존자를 중심으로 독이 고리처럼 터져 범위(110px) 안의 모든 적에게 피해 150을 주고 중독을 1중첩 쌓습니다.',
        '중독은 중첩마다 초당 폭발 피해의 10%를 3초 동안 줍니다. 다시 맞으면 중독 시간 전체가 처음부터 다시 흐르고, 최대 10중첩까지 쌓입니다. 중독된 적은 초록 기포가 올라오고 옆에 중첩 수가 초록 숫자로 표시됩니다.',
        '독성폭발 각성은 한 번 맞을 때 중독이 2중첩씩 쌓이고, 2차 각성은 중독된 적이 죽거나 10중첩에 도달하면 그 적의 중독 전체 피해가 주변 범위 안의 적에게 한 번에 터집니다. 보유 효과는 체력 포션 드랍률 20% 증폭입니다.',
      ],
      en: [
        'New skill, Toxic Burst: every 2 seconds poison bursts out from you in a ring, dealing 150 damage to every enemy within 110px and stacking poison on it.',
        'Each stack deals 10% of the burst’s damage every second for 3 seconds. A new hit starts the whole poison over, up to 10 stacks. A poisoned enemy bubbles green, its stacks shown beside it in green.',
        'Its awakening stacks 2 a hit; its second awakening makes a poisoned enemy that dies or reaches 10 stacks burst, dealing the whole of its poison at once to every enemy in range of it. Holding it gives 20% more health potion drops.',
      ],
      ja: [
        '新スキル「毒性爆発」：2秒ごとに生存者を中心に毒が輪となって弾け、範囲（110px）内のすべての敵に150のダメージを与えて毒を1重ねます。',
        '毒は重ねるごとに爆発ダメージの10%を毎秒3秒間与えます。再び当たると毒全体の時間が最初から流れ直し、最大10重まで重なります。毒状態の敵からは緑の泡が上がり、横に重ねた数が緑の数字で表示されます。',
        '覚醒で一度に2重ずつ重なり、2次覚醒では毒状態の敵が倒れるか10重に達すると、その敵の毒のダメージすべてが周囲の範囲内の敵に一度に弾けます。保有効果はポーションのドロップ率20%増幅です。',
      ],
      zh: [
        '新技能「毒性爆发」：每2秒以生存者为中心爆发出环状毒圈，对范围（110px）内的所有敌人造成150点伤害并叠加1层中毒。',
        '每层中毒每秒造成爆发伤害的10%，持续3秒。再次命中时整个中毒时间重新计算，最多叠加10层。中毒的敌人会冒出绿色气泡，旁边以绿色数字显示层数。',
        '觉醒后每次命中叠加2层；二次觉醒后，中毒的敌人死亡或达到10层时，其全部中毒伤害会一次性作用于周围范围内的敌人。持有效果为体力药水掉落率增幅20%。',
      ],
    },
  },
  {
    version: '0.122',
    date: '2026-10-24',
    changes: {
      ko: [
        '스킬마다 무기 공격력 계수가 생겼습니다. 스킬 피해는 「기본 피해 + 무기 공격력 × 계수」에 증가와 증폭이 곱해져 정해집니다. 지금은 모든 스킬이 계수 1이라 피해는 이전과 같고, 스킬 카드와 게임 가이드에 계수가 표시됩니다.',
      ],
      en: [
        'Every skill now has a weapon attack coefficient: its damage is base damage + weapon attack × coefficient, then increased and amplified. Every skill is at 1 for now, so damage is unchanged; the skill card and the guide show the coefficient.',
      ],
      ja: [
        'スキルごとに武器攻撃力係数ができました。スキルのダメージは「基本ダメージ + 武器攻撃力 × 係数」に増加と増幅が掛かって決まります。現在はすべてのスキルが係数1なのでダメージは以前と同じで、スキルカードとゲームガイドに係数が表示されます。',
      ],
      zh: [
        '每个技能新增了武器攻击力系数：技能伤害为「基础伤害 + 武器攻击力 × 系数」，再乘以增加和增幅。目前所有技能的系数都是1，伤害与之前相同；技能卡和游戏指南中会显示系数。',
      ],
    },
  },
  {
    version: '0.121',
    date: '2026-10-24',
    changes: {
      ko: [
        '전투 종료 화면의 스킬 막대가 DPS 대신 그 판에 각 스킬이 준 피해량을 보여 줍니다. 큰 수는 12.3K, 4.56M처럼 줄여 표시합니다.',
      ],
      en: [
        'The end-of-run screen’s skill bars now show the damage each skill dealt that run instead of its DPS. Big numbers are shortened, like 12.3K or 4.56M.',
      ],
      ja: [
        '戦闘終了画面のスキルのバーが、DPSの代わりにその回で各スキルが与えたダメージを表示します。大きな数は12.3K、4.56Mのように縮めて表示します。',
      ],
      zh: [
        '战斗结束画面的技能条现在显示本局各技能造成的伤害，而不是DPS。较大的数字会缩写为12.3K、4.56M等。',
      ],
    },
  },
  {
    version: '0.120',
    date: '2026-10-24',
    changes: {
      ko: [
        '경험치 단위를 10배로 키웠습니다. 적이 주는 경험치와 레벨업에 필요한 경험치가 함께 10배가 되어 레벨업 속도는 그대로입니다. 일반 적은 10, 질주는 10, 사수는 32, 거구는 57, 우두머리는 200을 줍니다.',
        '단위가 세밀해지면서 반올림으로 깎이던 몫이 사라져, 기행종의 경험치가 약 30%, 사수가 약 7% 늘고 거구는 약 5% 줄었습니다.',
      ],
      en: [
        'XP now comes in units ten times finer. What enemies give and what a level needs both grew tenfold, so levelling keeps its pace. A Grunt gives 10, a Runner 10, a Shooter 32, a Brute 57 and a Boss 200.',
        'With finer units nothing is rounded away any more: Oddities give about 30% more XP, Shooters about 7% more, and Brutes about 5% less.',
      ],
      ja: [
        '経験値の単位を10倍にしました。敵がくれる経験値とレベルアップに必要な経験値が共に10倍になり、レベルアップの速さは変わりません。雑兵は10、俊足は10、射手は32、巨漢は57、ボスは200をくれます。',
        '単位が細かくなり四捨五入で削られていた分がなくなったため、奇行種の経験値が約30%、射手が約7%増え、巨漢は約5%減りました。',
      ],
      zh: [
        '经验值单位扩大为10倍。敌人给予的经验和升级所需经验同时变为10倍，升级速度不变。杂兵给10，疾走者10，射手32，巨汉57，首领200。',
        '单位变细后不再因四舍五入而损失：奇行种的经验约增加30%，射手约增加7%，巨汉约减少5%。',
      ],
    },
  },
  {
    version: '0.119',
    date: '2026-10-24',
    changes: {
      ko: [
        '레벨이 오를수록 가파르던 필요 경험치 증가를 완만하게 했습니다. 초반은 거의 그대로이고, 1차 각성(Lv10)까지 약 20%, 2차 각성(Lv20)까지 약 39% 적은 경험치로 도달합니다. Lv30 무렵에는 한 레벨에 필요한 경험치가 이전의 약 40%입니다.',
      ],
      en: [
        'The XP needed per level no longer climbs as steeply. The first levels are nearly unchanged; the first awakening (Lv10) takes about 20% less XP to reach and the second (Lv20) about 39% less. Around Lv30 a level needs about 40% of what it did.',
      ],
      ja: [
        'レベルが上がるほど急だった必要経験値の伸びを緩やかにしました。序盤はほぼそのままで、1次覚醒（Lv10）までは約20%、2次覚醒（Lv20）までは約39%少ない経験値で到達します。Lv30前後では1レベルに必要な経験値が以前の約40%です。',
      ],
      zh: [
        '放缓了随等级急剧上升的升级所需经验。前期几乎不变；到达一次觉醒（Lv10）所需经验减少约20%，到达二次觉醒（Lv20）减少约39%。Lv30左右每级所需经验约为以前的40%。',
      ],
    },
  },
  {
    version: '0.118',
    date: '2026-10-24',
    changes: {
      ko: [
        '패치노트가 길어져 열 때 브라우저가 멈추던 문제를 고쳤습니다. 최신 10개 버전을 먼저 보여 주고, 아래의 「이전 패치노트 더 보기」로 10개씩 더 불러옵니다.',
      ],
      en: [
        'Fixed the browser freezing when the long patch notes opened. The newest ten versions show first; “Older patch notes” below loads ten more at a time.',
      ],
      ja: [
        'パッチノートが長くなり、開くとブラウザが固まっていた問題を修正しました。最新の10バージョンを先に表示し、下の「以前のパッチノートをもっと見る」で10件ずつ読み込みます。',
      ],
      zh: [
        '修正了更新日志过长导致打开时浏览器卡死的问题。先显示最新的10个版本，点击下方的「查看更早的更新日志」每次再加载10个。',
      ],
    },
  },
  {
    version: '0.117',
    date: '2026-10-24',
    changes: {
      ko: [
        '모바일 설정의 이동 방식에 \'탭으로 이동\'을 추가했습니다. 화면을 누른 곳으로 걸어가고, 누른 채 움직이면 따라갑니다.',
        '희귀 적의 표시가 네모 상자에서 적 모습을 따라 그린 테두리로 바뀌었습니다. 색은 이전처럼 속성 수에 따라 진해집니다.',
      ],
      en: [
        'Mobile movement has a third way: Tap to move — the survivor walks to where you press, and follows the finger while held.',
        'A rare enemy is now marked by an outline that follows its figure instead of a square. The colour still deepens with its modifiers.',
      ],
      ja: [
        'モバイルの移動方式に「タップで移動」を追加しました。押した場所へ歩き、押したまま動かすとついてきます。',
        'レア敵の目印が四角い枠から、敵の姿に沿った縁取りに変わりました。色は以前と同じく属性の数で濃くなります。',
      ],
      zh: [
        '移动端移动方式新增「点按移动」：走向按下的位置，按住拖动则跟随手指。',
        '稀有敌人的标记由方框改为沿着敌人轮廓的描边，颜色仍随属性数量加深。',
      ],
    },
  },
  {
    version: '0.116',
    date: '2026-10-24',
    changes: {
      ko: [
        '랭킹 점수가 가한 피해에서 처치한 적의 체력 합으로 바뀌었습니다. 적 종류마다 배율이 붙습니다: 일반 ×1, 질주 ×1.1, 사수 ×1.2, 거구 ×1, 기행종 ×1.2, 우두머리 ×1.5, 키메라 ×2, 도망자 ×1.5. 오늘 랭킹에는 이전 방식의 기록도 함께 남아 있습니다.',
        '전투 종료 화면을 새로 꾸몄습니다. 점수를 크게, 적 종류별 점수 비중을 그래프와 아이콘으로, 스킬을 아이콘과 DPS 막대로 보여 줍니다.',
        '전투 종료 화면에 성장과 점수에 도움이 되는 팁이 무작위로 하나씩 나옵니다.',
        '내 기록도 점수로 정렬하며, 점수가 없는 이전 기록은 점수 칸이 비어 있습니다.',
      ],
      en: [
        'The ranking now goes by score instead of damage dealt: the health of every enemy killed, times its kind’s share — Grunt ×1, Runner ×1.1, Shooter ×1.2, Brute ×1, Oddity ×1.2, Boss ×1.5, Chimera ×2, Runaway ×1.5. Today’s board still holds runs from the old way.',
        'A new end-of-run screen: the score large, each enemy kind’s share of it as a bar with its picture, and your skills as icons with a DPS bar.',
        'The end-of-run screen shows a tip at random, on growing stronger and scoring more.',
        'My records go by score too; a record from before the score leaves that cell empty.',
      ],
      ja: [
        'ランキングのスコアが与ダメージから倒した敵の体力の合計に変わりました。敵の種類ごとに倍率が付きます：雑兵 ×1、俊足 ×1.1、射手 ×1.2、巨漢 ×1、奇行種 ×1.2、ボス ×1.5、キメラ ×2、逃亡者 ×1.5。今日のランキングには以前の方式の記録も残っています。',
        '戦闘終了画面を新しくしました。スコアを大きく、敵の種類ごとのスコアの割合をグラフとアイコンで、スキルをアイコンと DPS バーで表示します。',
        '戦闘終了画面に、成長とスコアに役立つヒントがランダムに1つ表示されます。',
        '自分の記録もスコア順になり、スコアのない以前の記録はスコア欄が空になります。',
      ],
      zh: [
        '排行榜分数由造成伤害改为击杀敌人的生命值之和，每种敌人有倍率：杂兵 ×1、疾走者 ×1.1、射手 ×1.2、巨汉 ×1、奇行种 ×1.2、首领 ×1.5、奇美拉 ×2、逃亡者 ×1.5。今天的排行榜上仍保留着旧方式的记录。',
        '战斗结束画面焕然一新：分数大字显示，各类敌人的分数占比以图表和图标呈现，技能以图标和 DPS 条显示。',
        '战斗结束画面会随机显示一条有助于成长和得分的提示。',
        '我的记录也按分数排序，没有分数的旧记录分数栏为空。',
      ],
    },
  },
  {
    version: '0.115',
    date: '2026-10-24',
    changes: {
      ko: [
        '재능의 덩어리가 파편 3개 몫이 되었습니다(5개에서).',
        '도망자의 체력이 2배가 되었습니다.',
        '레벨 업이나 스킬 선택 창이 열려 있는 동안에는 바닥 아이템이 사라지기까지의 시간이 흐르지 않습니다.',
      ],
      en: [
        'A Talent Chunk is now worth three shards (five before).',
        'Fugitives have twice the health.',
        'Items on the ground no longer count down toward vanishing while a level-up or skill choice is open.',
      ],
      ja: [
        '才能の塊が欠片3個分になりました（5個から）。',
        '逃亡者の体力が2倍になりました。',
        'レベルアップやスキル選択の画面が開いている間は、床のアイテムが消えるまでの時間が進みません。',
      ],
      zh: [
        '天赋晶块改为相当于3个碎片（原为5个）。',
        '逃亡者的生命值变为2倍。',
        '升级或技能选择窗口打开期间，地上物品的消失倒计时不再流逝。',
      ],
    },
  },
  {
    version: '0.114',
    date: '2026-10-24',
    changes: {
      ko: [
        '반복 속성을 상향했습니다(1티어 11.5% → 39%, 7티어 5% → 7%). 공격 간격이 0.6초보다 긴 느린 스킬에서는 광포보다 강하고, 빠른 스킬에서는 약합니다.',
        '드랍 등급을 조정했습니다. 자석 · 혼돈의 구슬 · 각성의 구슬은 마법, 폭발의 구슬 · 두개골 · 갈비뼈 · 척추는 희귀, 변화의 구슬 · 무작위 스킬은 일반입니다.',
        '고대 두개골의 이름이 두개골로 바뀌었습니다.',
        '도망자의 이동속도와 한 번에 달아나는 거리가 1.5배가 되었습니다.',
        '투사체가 레벨 업이나 스킬 선택 창이 열려 있는 동안 사라지던 문제를 고쳤습니다.',
        '신화 등급 드랍 소리를 20% 줄였습니다.',
      ],
      en: [
        'Echoing is stronger (tier 1 11.5% → 39%, tier 7 5% → 7%): better than Frenzied on a skill slower than one attack every 0.6s, weaker on a faster one.',
        'Drop rarities moved: the Magnet, the Chaos Orb and the Awakening Orb are Magic; the Explosion Orb, the Skull, the Rib and the Spine are Rare; the Transmutation Orb and the Random Skill are Normal.',
        'The Ancient Skull is now just the Skull.',
        'Fugitives move 1.5× as fast and run 1.5× as far each time.',
        'Fixed shots in the air vanishing while a level-up or skill choice was open.',
        'The Mythic drop sound is 20% quieter.',
      ],
      ja: [
        '反復属性を強化しました（1ティア 11.5% → 39%、7ティア 5% → 7%）。攻撃間隔が0.6秒より長い遅いスキルでは狂暴より強く、速いスキルでは弱くなります。',
        'ドロップ等級を調整しました。磁石・混沌の球・覚醒の球はマジック、爆発の球・頭蓋骨・肋骨・脊椎はレア、変化の球・ランダムスキルはノーマルです。',
        '古代の頭蓋骨の名前が頭蓋骨になりました。',
        '逃亡者の移動速度と一度に逃げる距離が1.5倍になりました。',
        'レベルアップやスキル選択の画面が開いている間に弾が消えていた問題を修正しました。',
        '神話等級のドロップ音を20%小さくしました。',
      ],
      zh: [
        '重复属性增强（1阶 11.5% → 39%，7阶 5% → 7%）。攻击间隔长于0.6秒的慢速技能上比狂暴更强，快速技能上则较弱。',
        '调整了掉落等级：磁铁、混沌宝珠、觉醒宝珠为魔法；爆炸宝珠、头骨、肋骨、脊椎为稀有；变化宝珠、随机技能为普通。',
        '远古头骨改名为头骨。',
        '逃亡者的移动速度和每次逃跑的距离变为1.5倍。',
        '修正了升级或技能选择窗口打开期间弹体消失的问题。',
        '神话等级的掉落声音减小了20%。',
      ],
    },
  },
  {
    version: '0.113',
    date: '2026-10-24',
    changes: {
      ko: [
        '랭킹에 등록한 기록이 업데이트 직후 랭킹표에서 잠시 빠져 보이던 문제를 고쳤습니다. 등록이 끝나기 전에 업데이트가 적용되지 않고, 전송이 끊긴 기록은 다음 접속 때 다시 보냅니다.',
      ],
      en: [
        'Fixed a run you put on the ranking briefly disappearing from the board after an update. An update now waits until the run is in, and a run whose sending was cut off is sent again next time.',
      ],
      ja: [
        'ランキングに登録した記録がアップデート直後にランキング表から一時的に消えて見えた問題を修正しました。登録が終わるまでアップデートは適用されず、送信が途切れた記録は次回の接続時に送り直されます。',
      ],
      zh: [
        '修正了登记到排行榜的记录在更新后暂时从排行榜上消失的问题。登记完成前不会应用更新，发送中断的记录会在下次进入时重新发送。',
      ],
    },
  },
  {
    version: '0.112',
    date: '2026-10-24',
    changes: {
      ko: [
        '최고 레벨인 스킬은 무작위 스킬 선택지에 나오지 않습니다.',
        '메인 스킬이 최고 레벨일 때 레벨 업하면 재능의 파편 선택에 \'메인 스킬 최고 레벨\'이라고 표시됩니다. 모든 스킬이 최고 레벨일 때 무작위 스킬을 얻으면 \'모든 스킬 최고 레벨\'이라고 표시됩니다.',
      ],
      en: [
        'A skill at its top level no longer comes up on a Random Skill card.',
        'A level-up with the main skill at its top now says “main skill at its top” over the Talent Shard cards; a Random Skill with every skill at its top says “every skill at its top”.',
      ],
      ja: [
        '最大レベルのスキルはランダムスキルの選択肢に出なくなりました。',
        'メインスキルが最大レベルのときにレベルアップすると、才能の欠片の選択に「メインスキル最大レベル」と表示されます。すべてのスキルが最大レベルのときにランダムスキルを取ると「全スキル最大レベル」と表示されます。',
      ],
      zh: [
        '已满级的技能不再出现在随机技能的选项中。',
        '主技能满级时升级，天赋碎片选择会显示“主技能已满级”；所有技能满级时获得随机技能，会显示“所有技能已满级”。',
      ],
    },
  },
  {
    version: '0.111',
    date: '2026-10-24',
    changes: {
      ko: [
        '드랍 연출을 등급별로 통일했습니다. 일반은 흰 이름표와 소리, 마법은 파란 이름표와 소리, 희귀는 노란 이름표 · 소리 · 노란 빛기둥, 신화는 커졌다 작아지는 빨간 이름표 · 가장 큰 소리 · 붉은 빛기둥입니다.',
        '재능의 파편이 일반 등급이 되었습니다.',
        '새 아이템 재능의 덩어리(신화): 한 능력치의 파편 5개와 같은 효과입니다. 도망자와 키메라는 이제 재능의 덩어리를 떨어뜨립니다.',
        '도망자 제단은 도망자를 1마리만 부릅니다.',
        '제단이 나타날 때 소리가 나지 않습니다.',
        '체력 포션을 더 크게 그리고 병에 + 표시를 넣었습니다.',
      ],
      en: [
        'Drop effects now follow rarity alone. Normal: a white label and its sound. Magic: a blue label and its sound. Rare: a yellow label, its sound and a yellow pillar. Mythic: a red label that swells, the loudest sound and a red pillar.',
        'Talent Shards are now a Normal drop.',
        'New: the Talent Chunk (Mythic), worth five shards of one stat. Fugitives and Chimeras now drop a Talent Chunk.',
        'A Fugitive altar now calls up a single Fugitive.',
        'Altars appear without a sound.',
        'The health potion is bigger, with a + on the flask.',
      ],
      ja: [
        'ドロップの演出を等級ごとに統一しました。ノーマルは白い名札と音、マジックは青い名札と音、レアは黄色い名札・音・黄色い光の柱、神話は大きくなったり小さくなったりする赤い名札・一番大きな音・赤い光の柱です。',
        '才能の欠片がノーマル等級になりました。',
        '新アイテム「才能の塊」（神話）：ひとつの能力値の欠片5個分の効果です。逃亡者とキメラは才能の塊を落とすようになりました。',
        '逃亡者の祭壇は逃亡者を1体だけ呼びます。',
        '祭壇が現れるときに音が鳴らなくなりました。',
        '体力ポーションを大きくし、瓶に＋印を付けました。',
      ],
      zh: [
        '掉落效果统一按等级区分：普通是白色名牌和声音；魔法是蓝色名牌和声音；稀有是黄色名牌、声音和黄色光柱；神话是忽大忽小的红色名牌、最响的声音和红色光柱。',
        '天赋碎片改为普通等级。',
        '新物品「天赋晶块」（神话）：相当于同一属性的5个碎片。逃亡者和奇美拉现在掉落天赋晶块。',
        '逃亡者祭坛只会召唤1个逃亡者。',
        '祭坛出现时不再有声音。',
        '生命药水变大了，瓶身加上了＋标记。',
      ],
    },
  },
  {
    version: '0.110',
    date: '2026-10-23',
    changes: {
      ko: [
        '체력 포션을 초록 물약 병으로 바꿨습니다. 붉은 적 투사체와 헷갈리지 않습니다.',
        '패시브의 이름이 재능으로 바뀌었습니다. 게임 가이드의 재능 · 피해 · 공격속도 설명도 지금 규칙에 맞게 고쳤습니다.',
        '글씨가 서로 겹치거나 버튼에 걸리던 곳을 고쳤습니다(재능, 인벤토리, 분해 · 제작, 세로 화면의 시작 스킬 카드 · 구슬 버튼 · 설정 · 일시정지).',
      ],
      en: [
        'The health potion is now a green flask, so it is no longer mistaken for a red enemy bolt.',
        'Passives are now called Talents. The guide’s Talents, damage and attack speed pages now describe the rules as they are.',
        'Fixed text that ran into other text or into buttons (Talents, Inventory, Salvage · Craft, and upright on a phone: the starting skill cards, the orb buttons, Settings and Pause).',
      ],
      ja: [
        '体力ポーションを緑の薬瓶に変えました。赤い敵の弾と見間違えません。',
        'パッシブの名前が才能に変わりました。ゲームガイドの才能・ダメージ・攻撃速度の説明も今のルールに合わせて直しました。',
        '文字が重なったりボタンにかかったりしていた箇所を直しました（才能、インベントリ、分解・制作、縦画面のスタートスキルカード・オーブボタン・設定・一時停止）。',
      ],
      zh: [
        '生命药水改为绿色药瓶，不会再和红色的敌人弹幕混淆。',
        '被动改名为天赋。游戏指南中天赋、伤害、攻击速度的说明也已按现行规则更新。',
        '修正了文字互相重叠或压到按钮的地方（天赋、背包、分解·制作，以及竖屏的初始技能卡、宝珠按钮、设置和暂停）。',
      ],
    },
  },
  {
    version: '0.109',
    date: '2026-10-23',
    changes: {
      ko: [
        '검 6종, 경험치 보석, 화염구, 스킬 구슬과 화염구 · 연쇄번개 · 얼음창 · 공허구체 스킬 아이콘을 새로 그린 픽셀 그림으로 바꿨습니다.',
        '제작자 정보에 배경음악(Constance — Kevin MacLeod) 저작자 표시를 추가했습니다.',
      ],
      en: [
        'The swords, the experience gem, the fireball, the skill orb and the Fireball, Chain Lightning, Ice Spear and Void Orb icons are new pixel art drawn for the game.',
        'The credits now name the music: "Constance" by Kevin MacLeod.',
      ],
      ja: [
        '剣6種、経験値ジェム、ファイアボール、スキルオーブと、ファイアボール・連鎖雷・氷槍・虚空球のアイコンを新しく描いたピクセルアートに変更しました。',
        '制作者情報にBGM（Constance — Kevin MacLeod）のクレジットを追加しました。',
      ],
      zh: [
        '6种剑、经验宝石、火球、技能球以及火球、连锁闪电、冰枪、虚空球的图标已换成新绘制的像素画。',
        '制作信息中新增背景音乐（Constance — Kevin MacLeod）的署名。',
      ],
    },
  },
  {
    version: '0.108',
    date: '2026-10-23',
    changes: {
      ko: [
        '게임 글씨체가 바뀌었습니다: 영문 · 숫자 · 기호는 로고와 같은 픽셀 글씨로, 한글은 갈무리 11 픽셀 글꼴로 표시됩니다. 제작자 정보에 글꼴 저작권을 표기했습니다.',
      ],
      en: [
        'New lettering: Latin, digits and symbols now use the logo’s own pixel letters, and everything else the Galmuri 11 pixel font. The font’s credit is in the credits.',
      ],
      ja: [
        'ゲームの文字が変わりました：英字・数字・記号はロゴと同じピクセル文字で、それ以外はGalmuri 11ピクセルフォントで表示されます。制作者情報にフォントの著作権を記載しました。',
      ],
      zh: [
        '游戏字体已更换：英文、数字和符号使用与标志相同的像素字，其他文字使用Galmuri 11像素字体。制作信息中已注明字体版权。',
      ],
    },
  },
  {
    version: '0.107',
    date: '2026-10-23',
    changes: {
      ko: [
        '지형 바닥과 바위에 그어진 금 · 이음새 선이 어두운 색으로 바뀌어 덜 눈에 띕니다. 얼음 · 불 · 공허 지형의 빛나던 선도 어둡게 바뀌었습니다.',
      ],
      en: [
        'The cracks and seams drawn across the ground and the rocks are now dark and less eye-catching, including the glowing ones on the ice, fire and void grounds.',
      ],
      ja: [
        '地形の床や岩に描かれたひび・継ぎ目の線が暗い色になり、目立たなくなりました。氷・炎・虚空の地形の光っていた線も暗くなりました。',
      ],
      zh: [
        '地面和岩石上的裂纹、接缝线条改为深色，不再显眼。冰、火、虚空地形中发光的线条也变暗了。',
      ],
    },
  },
  {
    version: '0.106',
    date: '2026-10-23',
    changes: {
      ko: [
        '전투 중 왼쪽 위의 패시브 효과 아이콘이 없어지고, 재능의 파편 합계가 글자 대신 아이콘으로 표시됩니다. 아이콘 모서리에 모은 개수가 나오고, 가리키면 능력치별 합계를 볼 수 있습니다.',
      ],
      en: [
        'The passive effect icon at the top left of the battle is gone, and your Talent Shards are shown as an icon instead of a line of text: the count in its corner, and each stat’s total when you point at it.',
      ],
      ja: [
        '戦闘中の左上のパッシブ効果アイコンがなくなり、才能の欠片の合計が文字の代わりにアイコンで表示されます。アイコンの角に集めた数が出て、指すと能力値ごとの合計を見られます。',
      ],
      zh: [
        '战斗中左上角的被动效果图标被移除，天赋碎片总计改为以图标显示：图标角落显示已收集的数量，指向图标可查看各能力的总计。',
      ],
    },
  },
  {
    version: '0.105',
    date: '2026-10-23',
    changes: {
      ko: [
        '새 맵 디자인: 판마다 흙 · 얼음 · 불 · 기계 · 공허 다섯 가지 지형 중 하나가 무작위로 펼쳐집니다. 지형마다 바닥, 흩어진 장식, 바위의 모습이 다릅니다. 이어하기는 저장 당시의 지형 그대로입니다.',
        '설정에 \'맵 디자인\'이 생겼습니다. 끄면 예전의 격자 맵으로 플레이합니다.',
        '설정 화면이 조작 · 소리 · 화면 탭으로 나뉘었습니다. Tab 키(또는 Q · E)로 탭을 바꿀 수 있습니다.',
      ],
      en: [
        'New map design: each run takes place on one of five grounds — earth, ice, fire, machine or void — at random, each with its own floor, scattered details and rocks. A resumed run keeps the ground it was saved on.',
        'Settings has a new “Map design” switch. Turn it off to play on the old grid.',
        'Settings is split into Controls, Sound and Display tabs. Tab (or Q / E) switches between them.',
      ],
      ja: [
        '新しいマップデザイン：回ごとに土・氷・炎・機械・虚空の5種類の地形のうち1つがランダムに広がります。地形ごとに床、散らばった装飾、岩の見た目が異なります。続きからは保存時の地形のままです。',
        '設定に「マップデザイン」が加わりました。オフにすると以前の格子マップでプレイします。',
        '設定画面が操作・サウンド・画面のタブに分かれました。Tabキー（またはQ・E）でタブを切り替えられます。',
      ],
      zh: [
        '新地图设计：每局随机展开土、冰、火、机械、虚空五种地形之一，各地形的地面、散落装饰和岩石外观都不同。继续游戏时保持保存时的地形。',
        '设置中新增“地图设计”。关闭后使用以前的网格地图。',
        '设置界面分为操作、声音、画面三个标签页，可用Tab键（或Q、E）切换。',
      ],
    },
  },
  {
    version: '0.104',
    date: '2026-10-23',
    changes: {
      ko: [
        '재능의 파편이 다시 하나의 확률로 떨어지고, 확률이 0.6%(0.1% × 6종)에서 0.5%로 바뀌었습니다. 떨어질 때 어떤 능력치의 파편일지가 정해집니다.',
        '패시브는 이제 파편이 떨어질 때 해당 능력치 파편이 나올 확률을 높입니다. 한 능력치에 포인트를 넣으면 그 파편이 더 자주, 다른 파편은 그만큼 덜 나옵니다.',
      ],
      en: [
        'Talent Shards drop on one shared roll again, at 0.5% (it was 0.1% for each of six). Which stat’s shard it is is decided as it drops.',
        'Passives now make a stat’s shard likelier when a shard drops: points in one stat bring its shard up more often, and the others less.',
      ],
      ja: [
        '才能の欠片は再び1つの確率で落ちるようになり、確率が0.6%（0.1% × 6種）から0.5%に変わりました。落ちるときにどの能力値の欠片かが決まります。',
        'パッシブは、欠片が落ちるときにその能力値の欠片が出る確率を上げるようになりました。ある能力値にポイントを入れると、その欠片がより多く、他の欠片はその分少なく出ます。',
      ],
      zh: [
        '天赋碎片重新改为共用一个几率掉落，几率由0.6%（每种0.1% × 6种）改为0.5%。掉落时决定是哪种能力的碎片。',
        '被动现在提高碎片掉落时对应能力碎片出现的几率：在某项能力投入点数，该碎片会更常出现，其他碎片则相应减少。',
      ],
    },
  },
  {
    version: '0.103',
    date: '2026-10-23',
    changes: {
      ko: ['패시브 다이얼 아래에 파편의 드랍률 대신 얼마나 올랐는지(예: 50% 증가)가 표시됩니다.'],
      en: ['Under each passive dial, how much more often its shard drops (e.g. +50% drops) is shown instead of the drop rate itself.'],
      ja: ['パッシブのダイヤルの下に、欠片のドロップ率の代わりにどれだけ上がったか（例：50% 増加）が表示されます。'],
      zh: ['被动拨盘下方改为显示碎片掉落率提高了多少（例如：提高 50%），不再显示掉落率本身。'],
    },
  },
  {
    version: '0.102',
    date: '2026-10-23',
    changes: {
      ko: [
        '새 아이템 재능의 파편: 피해량 · 공격속도 · 이동속도 · 최대체력 · 효과범위 · 체력회복 파편 6종이 적을 처치할 때마다 각각 0.1% 확률로 따로 떨어집니다(확률을 나눠 갖지 않음). 다른 드랍률 증가의 영향은 받지 않습니다.',
        '파편을 주우면 그 판 동안 해당 능력치가 1%씩 증폭됩니다(체력회복 파편은 5초마다 체력 1). 모은 파편 효과의 합계는 전투 화면 왼쪽 위에 표시됩니다. 파편은 끌려오지 않고 자석으로만 함께 모이며, 다른 아이템처럼 1분 뒤 사라집니다.',
        '도망자와 키메라는 이제 스킬 대신 재능의 파편을 반드시 떨어뜨립니다.',
        '메인 스킬이 최고 레벨이 되면 레벨업 때 포션 회복 대신 재능의 파편 3장 중 하나를 고릅니다. 무작위 스킬도 고를 수 있는 스킬이 모두 최고 레벨이면 같은 선택으로 바뀝니다. 이 선택에는 패시브가 적용되지 않습니다.',
        '패시브 개편: 기존 피해 · 공격속도 · 이동속도 · 행운 패시브가 없어지고, 모든 플레이어가 30포인트로 다시 시작합니다. 새 패시브는 파편 종류별로 1포인트당 그 파편의 드랍률을 5% 높이며, 한 줄에 넣을 수 있는 포인트 제한은 없습니다.',
        '패시브 화면이 트리 대신 다이얼 배치로 바뀌었고, 다이얼마다 지금 드랍률이 표시됩니다. − 버튼으로 하나씩 회수하거나 초기화로 모든 포인트를 돌려받을 수 있습니다.',
        '패시브 개편에 맞춰 모든 적의 기본 체력이 30%, 이동속도가 10% 감폭됩니다.',
        '재능의 파편, 하얀 망고, 망고의 구슬, 오니고로시는 떨어질 때 새 효과음과 붉은 빛기둥으로 표시됩니다. 키메라 제단도 새 효과음으로 내려옵니다.',
      ],
      en: [
        'New item, Talent Shards: six kinds — Damage, Attack Speed, Move Speed, Max Health, Area and Regeneration — each drop on their own 0.1% roll off every kill (they do not share it). Other drop-rate bonuses do not raise them.',
        'A shard amplifies its stat by 1% for the rest of the run (a Regeneration Shard gives 1 health every 5s). What your shards add up to is shown at the top left of the battle. Shards are never pulled to you — only a magnet gathers them — and like other items they vanish after a minute.',
        'The Runaway and the Chimera now always drop a Talent Shard instead of a skill.',
        'Once your main skill is at its top level, a level-up offers three Talent Shard cards to choose from instead of a potion’s heal. A Random Skill whose every skill on offer is at its top does the same. Passives do not weigh these cards.',
        'Passives rebuilt: the Damage, Attack Speed, Move Speed and Luck lines are gone, and every player starts again with 30 points. Each new line raises one kind of shard’s drop rate by 5% a point, with no cap on how many points one line takes.',
        'The Passives screen is now a set of dials instead of a tree, each showing its current drop rate. − takes a point back, and Reset returns every point.',
        'To match, every enemy’s base health is amplified down by 30% and its move speed by 10%.',
        'Talent Shards, White Mangoes, Mango Orbs and Onigoroshi now land with a new sound in a red light pillar. A Chimera altar comes down with the new sound too.',
      ],
      ja: [
        '新アイテム「才能の欠片」：ダメージ・攻撃速度・移動速度・最大体力・効果範囲・体力回復の欠片6種が、敵を倒すたびにそれぞれ0.1%の確率で別々に落ちます（確率は分け合いません）。他のドロップ率上昇の影響は受けません。',
        '欠片を拾うと、その回の間その能力値が1%ずつ増幅されます（体力回復の欠片は5秒ごとに体力1）。集めた欠片の効果の合計は戦闘画面の左上に表示されます。欠片は引き寄せられず磁石でのみまとめて集まり、他のアイテムと同じく1分後に消えます。',
        '逃亡者とキメラは、スキルの代わりに才能の欠片を必ず落とすようになりました。',
        'メインスキルが最大レベルになると、レベルアップ時にポーション回復の代わりに才能の欠片3枚から1つを選びます。ランダムスキルも、選べるスキルがすべて最大レベルなら同じ選択に変わります。この選択にはパッシブが適用されません。',
        'パッシブ改編：これまでのダメージ・攻撃速度・移動速度・幸運のパッシブがなくなり、全プレイヤーが30ポイントで再スタートします。新しいパッシブは欠片の種類ごとに1ポイントにつきその欠片のドロップ率を5%上げ、1列に入れられるポイントに上限はありません。',
        'パッシブ画面がツリーではなくダイヤル配置になり、ダイヤルごとに現在のドロップ率が表示されます。−ボタンで1つずつ回収、リセットで全ポイントを戻せます。',
        'パッシブ改編に合わせて、すべての敵の基本体力が30%、移動速度が10%減少します。',
        '才能の欠片・白いマンゴー・マンゴーのオーブ・鬼殺しは、落ちたときに新しい効果音と赤い光の柱で表示されます。キメラの祭壇も新しい効果音で降りてきます。',
      ],
      zh: [
        '新物品“天赋碎片”：伤害、攻击速度、移动速度、最大生命、效果范围、生命恢复6种碎片，每次击杀敌人时各自以0.1%几率独立掉落（不共享几率），不受其他掉落率加成影响。',
        '拾取碎片后，本局内对应能力增幅1%（生命恢复碎片为每5秒恢复1点生命）。已收集碎片效果的总和显示在战斗画面左上角。碎片不会被吸过来，只有磁铁能一起收集，与其他物品一样1分钟后消失。',
        '逃亡者和奇美拉现在必定掉落天赋碎片，而不是技能。',
        '主技能达到最高等级后，升级时不再回复药水，而是从3张天赋碎片中选择1张。随机技能若可选技能全部满级，也会变为同样的选择。该选择不受被动影响。',
        '被动重做：原有的伤害、攻击速度、移动速度、幸运被动被移除，所有玩家以30点重新开始。新被动按碎片种类，每1点使该碎片掉落率提高5%，每一行可投入的点数没有上限。',
        '被动界面改为拨盘布局，不再是树形，每个拨盘显示当前掉落率。可用 − 按钮逐点收回，或用重置返还全部点数。',
        '配合被动重做，所有敌人的基础生命减少30%，移动速度减少10%。',
        '天赋碎片、白芒果、芒果宝珠和鬼杀掉落时会有新的音效和红色光柱。奇美拉祭坛降下时也使用新音效。',
      ],
    },
  },
  {
    version: '0.101',
    date: '2026-10-23',
    changes: {
      ko: [
        '기행종에도 외형이 생겼습니다: 한쪽 눈이 큰 비틀린 괴물이 웅크리고 있다가 몸을 쭉 펴고 뛰어듭니다.',
        '공허구체의 바깥 구체도 속이 빈 테두리로 바뀌고 적 아래에 그려집니다. 생존자와 적을 가리지 않습니다.',
        '설정에 \'데미지 숫자 표시\'가 생겼습니다. 끄면 적을 때릴 때 뜨는 숫자가 보이지 않습니다. 회복량과 알림은 그대로 보입니다.',
        '로그인하면 이 기기의 기록 대신 계정에 저장된 기록을 고르는 과정 없이 바로 불러옵니다. 계정에 기록이 없으면 이 기기의 기록이 계정에 저장됩니다. 로그인 버튼을 누르면 먼저 이 내용을 알리고 지금 이 기기에 있는 무기 · 구슬 · 뼈다귀 수를 보여 줍니다.',
        '드론 공격속도 초당 0.25 → 0.2회, 연쇄번개 시전속도 초당 0.62 → 0.5회로 낮아졌습니다.',
      ],
      en: [
        'The Oddity has a look of its own: a twisted thing with one eye too big, crouched until it stretches out and springs.',
        'Void Orb’s outer orbs are now hollow rims drawn under the enemies as well, so they no longer hide the survivor or what it fights.',
        'Settings has a new “Damage numbers” switch. Off, no number rises when an enemy is hit; heals and notices still show.',
        'Signing in now loads the records kept on the account in place of this device’s, without asking which to keep. If the account has none yet, this device’s are saved to it. Pressing a way to sign in first says so, and how many weapons, orbs and bones this device holds.',
        'Drone attack speed lowered from 0.25 to 0.2 shots a second, and Chain Lightning from 0.62 to 0.5 casts a second.',
      ],
      ja: [
        '奇行種にも外見がつきました：片目だけ大きいねじれた怪物が、うずくまってから体を伸ばして跳びかかります。',
        '虚無球の外側の球も中空の縁になり、敵の下に描かれます。生存者や敵を隠しません。',
        '設定に「ダメージ数値の表示」が加わりました。オフにすると、敵に当てたときの数値が表示されません。回復量や通知はそのまま表示されます。',
        'ログインすると、この端末の記録の代わりにアカウントに保存された記録を、選ぶ手順なしでそのまま読み込みます。アカウントに記録がなければ、この端末の記録がアカウントに保存されます。ログインボタンを押すと、先にこのことと、今この端末にある武器・オーブ・骨の数を表示します。',
        'ドローンの攻撃速度が毎秒0.25 → 0.2回、連鎖雷の詠唱速度が毎秒0.62 → 0.5回に下がりました。',
      ],
      zh: [
        '奇行种也有了外形：一只眼睛特别大的扭曲怪物，先蜷缩着，再伸展身体扑过来。',
        '虚空球的外圈球体也改为空心边框，并绘制在敌人下方，不再遮挡幸存者和敌人。',
        '设置中新增“显示伤害数字”。关闭后，击中敌人时不再弹出数字，回复量和提示照常显示。',
        '登录后会直接载入账号中保存的记录来替换本设备的记录，不再询问保留哪一边。如果账号中还没有记录，本设备的记录会保存到账号。按下登录按钮时会先说明这一点，并显示本设备当前的武器、宝珠和骨头数量。',
        '无人机攻击速度从每秒0.25次降至0.2次，连锁闪电施法速度从每秒0.62次降至0.5次。',
      ],
    },
  },
  {
    version: '0.100',
    date: '2026-10-23',
    changes: {
      ko: ['드론이 더 작게 그려집니다. 공격과 범위는 그대로입니다.'],
      en: ['Drones are drawn smaller. Their attacks and reach are unchanged.'],
      ja: ['ドローンが小さく描かれるようになりました。攻撃と範囲は変わりません。'],
      zh: ['无人机的外观变小了，攻击和范围不变。'],
    },
  },
  {
    version: '0.99',
    date: '2026-10-23',
    changes: {
      ko: [
        '일반 · 사수 · 질주 · 거구에 외형이 생겼습니다: 붉은 구울, 활을 든 고블린, 금빛 자칼, 보라색 트롤. 움직이는 방향을 보고 걸으며, 빠를수록 걸음도 빨라집니다. 사수는 쏠 때 활시위를 당깁니다.',
        '적이 쏘는 탄이 더 잘 보입니다: 작은 분홍 사각형 대신 하얀 핵이 있는 빛나는 탄이 회전하며 날아옵니다. 맞는 판정 크기는 그대로입니다.',
        '공허구체 2차 각성의 안쪽 고리가 속이 빈 테두리로 바뀌고 적 아래에 그려집니다. 생존자와 주변 적을 가리지 않습니다.',
      ],
      en: [
        'The Grunt, Shooter, Runner and Brute have looks of their own: a red ghoul, a goblin with a bow, a golden jackal and a purple troll. They walk facing the way they go, stepping quicker the faster they move, and the Shooter draws its bow as it fires.',
        'Enemy bolts are easier to see: a glowing, spinning bolt with a white core instead of a little pink square. What counts as a hit is the same size as before.',
        'Void Orb’s second-awakening inner ring is now a hollow rim drawn under the enemies, so it no longer hides the survivor and what is around it.',
      ],
      ja: [
        '雑兵・射手・俊足・巨漢に外見がつきました：赤いグール、弓を持ったゴブリン、金色のジャッカル、紫のトロル。進む方向を向いて歩き、速いほど足取りも速くなります。射手は撃つときに弓を引きます。',
        '敵の弾が見やすくなりました：小さなピンクの四角の代わりに、白い核を持つ光る弾が回転しながら飛んできます。当たり判定の大きさは変わりません。',
        '虚無球の第二覚醒の内側の輪が中空の縁になり、敵の下に描かれます。生存者や周りの敵を隠しません。',
      ],
      zh: [
        '杂兵、射手、疾走者、巨汉有了自己的外形：红色食尸鬼、持弓的哥布林、金色豺狼和紫色巨魔。它们面朝行进方向行走，移动越快步伐越快，射手射击时会拉弓。',
        '敌人的弹幕更容易看清：不再是粉色小方块，而是带白色核心、旋转飞行的发光弹。命中判定的大小不变。',
        '虚空球二次觉醒的内圈改为空心边框，并绘制在敌人下方，不再遮挡幸存者和周围的敌人。',
      ],
    },
  },
  {
    version: '0.98',
    date: '2026-10-23',
    changes: {
      ko: [
        '공허구체 1차 각성이 공허로 돌아왔습니다: 5초마다 근처에서 적이 가장 많이 모인 곳에 공허가 2초 동안 열려 적을 끌어당기고, 공허 안의 적 1마리당 1초마다 체력을 1 회복합니다. 구체가 적을 때릴 때마다 체력을 회복하던 효과는 없어졌습니다.',
        '드론의 1차 · 2차 각성이 서로 바뀌었습니다: 1차 각성은 드론 수 2배, 2차 각성은 드론이 5번 쏠 때마다 작은 범위에 폭탄(피해 150%).',
      ],
      en: [
        'Void Orb’s awakening is the void again: every 5s a void opens for 2s where the enemies nearby are thickest, draws them in, and gives back 1 health every second for each enemy inside. The heal on every orb hit is gone.',
        'The Drone’s two awakenings have swapped: the first now doubles the drones, the second drops a bomb on a small area every fifth shot of a drone (150% damage).',
      ],
      ja: [
        '虚無球の覚醒が虚空に戻りました：5秒ごとに近くで敵が最も多く集まった場所に虚空が2秒間開いて敵を引き寄せ、虚空の中の敵1体につき1秒ごとに体力を1回復します。球が敵を叩くたびに回復する効果はなくなりました。',
        'ドローンの覚醒と第二覚醒が入れ替わりました：覚醒はドローン数2倍、第二覚醒はドローンが5回撃つたびに小さな範囲へ爆弾（ダメージ150%）。',
      ],
      zh: [
        '虚空球的觉醒恢复为虚空：每5秒在附近敌人最密集处打开持续2秒的虚空，把敌人吸过去，虚空内每有1个敌人，每秒恢复1点生命。球体每次命中时恢复生命的效果已移除。',
        '无人机的觉醒与二次觉醒互换：觉醒为无人机数量翻倍，二次觉醒为无人机每射击5次在小范围投下炸弹（150%伤害）。',
      ],
    },
  },
  {
    version: '0.97',
    date: '2026-10-22',
    changes: {
      ko: [
        '드론이 다시 모두에게 나옵니다.',
        '드론 조정: 피해 80 → 125, 공격 속도 초당 0.47 → 0.25회, 적 한 마리에 붙는 드론 최대 3 → 2대. 한 발이 묵직해지고, 드론이 더 많은 적에게 흩어집니다.',
        '생존자 머리 위 체력이 소수점 없이 정수로만 표시됩니다.',
      ],
      en: [
        'The Drone is back for everyone.',
        'Drone retuned: damage 80 → 125, attack speed 0.47 → 0.25 shots a second, and at most 2 drones on one enemy instead of 3. Each shot hits harder, and the drones spread over more enemies.',
        'The health over the survivor’s head is shown in whole numbers, with no long decimals.',
      ],
      ja: [
        'ドローンが再び全員に出現します。',
        'ドローン調整：ダメージ80 → 125、攻撃速度 毎秒0.47 → 0.25回、1体の敵に張り付くドローンは最大3 → 2機。一発が重くなり、ドローンがより多くの敵に散らばります。',
        '生存者の頭上の体力が小数点なしの整数で表示されます。',
      ],
      zh: [
        '无人机重新对所有人开放。',
        '无人机调整：伤害80 → 125，攻击速度每秒0.47 → 0.25次，同一个敌人最多3 → 2架。每一发更有分量，无人机会分散到更多敌人身上。',
        '幸存者头顶的生命值只显示整数，不再出现很长的小数。',
      ],
    },
  },
  {
    version: '0.96',
    date: '2026-10-22',
    changes: {
      ko: ['드론은 다듬는 동안 잠시 나오지 않습니다. 이미 드론을 가지고 저장된 판은 그대로 이어서 할 수 있습니다.'],
      en: ['The Drone is held back for a while as it is worked on. A saved run that already has it carries on as it was.'],
      ja: ['ドローンは調整中のため、しばらく出現しません。すでにドローンを持って保存した回はそのまま続けられます。'],
      zh: ['无人机正在调整中，暂时不会出现。已拥有无人机的存档可以继续进行。'],
    },
  },
  {
    version: '0.95',
    date: '2026-10-22',
    changes: {
      ko: [
        '새 스킬 드론: 작은 원격 로봇 5대가 주변 270px 안에 들어온 적에게 붙어 작은 총으로 쏩니다(피해 80, 초당 0.47회). 적이 죽거나 범위를 벗어나면 다음 적으로 옮겨 가고, 적 한 마리에는 최대 3대까지 붙습니다.',
        '드론 강화: 공격력 · 공격속도 · 드론 수. 1차 각성은 드론이 5번 쏠 때마다 작은 범위에 폭탄(피해 150%), 2차 각성은 드론 수 2배. 보유 효과는 이동속도 +15%입니다.',
        '공허구체 1차 각성이 바뀌었습니다: 공허 생성 대신 구체가 적을 때릴 때마다 체력을 1 회복합니다.',
        '공허구체 보유 효과가 바뀌었습니다: 이동속도 +15% 대신 받는 접촉 피해 20% 감폭.',
      ],
      en: [
        'New skill, Drone: five little remote robots go after enemies that come within 270px and shoot them with little guns (80 damage, 0.47 shots a second). When one dies or strays out of range they move on, and no more than three take the same enemy.',
        'Drone upgrades: damage, attack speed and drones. Awakening: every fifth shot of a drone drops a bomb on a small area (150% damage). Second awakening: twice the drones. Held bonus: move speed +15%.',
        'Void Orb’s awakening is new: instead of opening a void, every hit of an orb gives back 1 health.',
        'Void Orb’s held bonus is new: 20% less contact damage taken, in place of move speed +15%.',
      ],
      ja: [
        '新スキル「ドローン」：小さな遠隔ロボット5機が周囲270px以内に入った敵に張り付き、小さな銃で撃ちます（ダメージ80、毎秒0.47回）。敵が倒れるか範囲外に出ると次の敵へ移り、1体の敵には最大3機まで張り付きます。',
        'ドローンの強化：攻撃力・攻撃速度・ドローン数。覚醒はドローンが5回撃つたびに小さな範囲へ爆弾（ダメージ150%）、第二覚醒はドローン数2倍。保有効果は移動速度+15%です。',
        '虚無球の覚醒が変わりました：虚空の生成の代わりに、球が敵を叩くたびに体力を1回復します。',
        '虚無球の保有効果が変わりました：移動速度+15%の代わりに、受ける接触ダメージ20%減少。',
      ],
      zh: [
        '新技能“无人机”：5架小型遥控机器人会贴近进入周围270px的敌人，用小枪射击（伤害80，每秒0.47次）。敌人死亡或离开范围后会转向下一个敌人，同一个敌人最多3架。',
        '无人机强化：攻击力、攻击速度、无人机数量。觉醒：无人机每射击5次，在小范围投下炸弹（150%伤害）；二次觉醒：无人机数量翻倍。持有效果：移动速度+15%。',
        '虚空球的觉醒改为：不再生成虚空，球体每次命中敌人时恢复1点生命。',
        '虚空球的持有效果改为：受到的接触伤害减少20%（原为移动速度+15%）。',
      ],
    },
  },
  {
    version: '0.94',
    date: '2026-10-22',
    changes: {
      ko: ['처음 시작하는 플레이어의 복구 보상에서 구슬도 빠졌습니다. 패시브 포인트만 받습니다.'],
      en: ['New players’ rollback gift no longer includes orbs either: only the passive points remain.'],
      ja: ['新しく始めるプレイヤーの復旧の補償からオーブもなくなりました。パッシブポイントだけを受け取ります。'],
      zh: ['新玩家的回滚补偿也不再包含宝珠，只获得被动点数。'],
    },
  },
  {
    version: '0.93',
    date: '2026-10-22',
    changes: {
      ko: [
        '피해 계산이 바뀌었습니다: (스킬 기본 피해 + 무기 공격력) × 증가 × 증폭. ‘증가’ 효과는 서로 더해지고, ‘증폭’ 효과는 서로 곱해집니다.',
        '증가: 공격력 강화(이제 ‘피해 증가 +20%’). 증폭: 패시브 피해, 강력, 강철 검의 고정 속성, 얼음창 보유 효과(이제 ‘피해 증폭’으로 표기). 연쇄번개 각성과 낙뢰 감전도 증폭입니다. 한 무기 안의 강력과 고정 속성은 지금처럼 먼저 더해집니다.',
        '무기 공격력이 이제 패시브 피해 증폭을 함께 받습니다.',
        '처음 시작하는 플레이어의 복구 보상에서 오니고로시가 빠졌습니다. 오니고로시는 드랍으로만 얻습니다.',
      ],
      en: [
        'Damage is now (the skill’s base damage + weapon attack) × increased × amplified. Increased effects add together; amplified effects multiply each other.',
        'Increased: the damage upgrade (now “Increased damage +20%”). Amplified: the damage passive, Mighty, the Steel Sword’s implicit and Ice Spear’s held bonus (now marked “amplified”). Chain Lightning’s awakening and Thunderstrike’s shock are amplified too. One weapon’s Mighty and implicit still add up first.',
        'Weapon attack now takes the damage passive’s amplify as well.',
        'New players’ rollback gift no longer includes Onigoroshi: it only drops.',
      ],
      ja: [
        'ダメージ計算が変わりました：(スキルの基本ダメージ + 武器の攻撃力) × 増加 × 増幅。「増加」の効果は互いに足し、「増幅」の効果は互いに掛けます。',
        '増加：攻撃力強化（「ダメージ増加 +20%」に変更）。増幅：パッシブのダメージ、剛力、鋼の剣の固定属性、氷槍の保有効果（「ダメージ増幅」と表記）。連鎖雷の覚醒と落雷の感電も増幅です。1本の武器の剛力と固定属性はこれまで通り先に足されます。',
        '武器の攻撃力もパッシブのダメージ増幅を受けるようになりました。',
        '新しく始めるプレイヤーの復旧の補償から鬼殺しがなくなりました。鬼殺しはドロップでのみ手に入ります。',
      ],
      zh: [
        '伤害计算调整为：(技能基础伤害 + 武器攻击力) × 增加 × 增幅。“增加”效果彼此相加，“增幅”效果彼此相乘。',
        '增加：攻击力强化（改为“伤害增加 +20%”）。增幅：被动伤害、强力、钢剑的固定属性、冰枪的持有效果（标为“伤害增幅”）。连锁闪电的觉醒和落雷的感电也属于增幅。同一把武器上的强力和固定属性仍先相加。',
        '武器攻击力现在也会受到被动伤害增幅的加成。',
        '新玩家的回滚补偿不再包含鬼杀。鬼杀只能通过掉落获得。',
      ],
    },
  },
  {
    version: '0.92',
    date: '2026-10-22',
    changes: {
      ko: ['장비 설명의 공격력이 고정 속성을 뺀 기본 공격력으로 표시됩니다. 나르실은 ‘공격력 +25 · 고정: 공격력 +15’로 보이며, 실제로는 둘을 더한 40이 적용됩니다.'],
      en: ['A weapon’s Attack line now shows the base’s own attack, its implicit apart: Narsil reads “Attack +25 · Implicit: Attack +15”, and fights with both, 40 in all.'],
      ja: ['装備説明の攻撃力が固定属性を除いた基本攻撃力で表示されます。ナルシルは「攻撃力 +25 · 固定: 攻撃力 +15」と表示され、実際には合計40が適用されます。'],
      zh: ['装备说明中的攻击力改为显示不含固定属性的基础攻击力。纳希尔显示为“攻击力 +25 · 固定：攻击力 +15”，实际按两者之和40计算。'],
    },
  },
  {
    version: '0.91',
    date: '2026-10-22',
    changes: {
      ko: [
        '분해 · 제작은 인벤토리 오른쪽 위의 버튼으로 엽니다. 장비 아래의 분해 버튼은 없어졌습니다.',
        '장비 등급이 바뀌었습니다: 속성 2개는 마법(파랑), 3~4개는 희귀(노랑), 5~6개는 신화(빨강). 인벤토리 테두리와 바닥의 이름표가 이 등급을 따르고, 아이템 필터에 신화가 생겼습니다.',
        '분해할 때 얻는 구슬도 등급을 따릅니다: 마법은 변화의 구슬, 희귀는 혼돈의 구슬, 신화는 각성의 구슬.',
        '룬 각인 검은 더 이상 합성할 수 없습니다. 오니고로시는 드랍으로만 얻습니다.',
        '새 검 나르실: 철광석 1000개로 제작합니다. 공격력 +25에 고정 속성 공격력 +15, 분해하면 철광석 50개. 드랍되지 않습니다.',
        '타이틀 화면에서 불러오기와 저장된 판 정보가 겹쳐 보이던 문제를 고쳤습니다.',
      ],
      en: [
        'Salvage · Craft now opens from the button at the top right of the inventory. The Salvage button under the weapon is gone.',
        'Weapon rarity changed: 2 affixes are Magic (blue), 3–4 Rare (yellow), 5–6 Mythic (red). Inventory borders and names on the ground follow it, and the item filter has a Mythic switch.',
        'The orb a salvage gives follows rarity too: Magic a Transmutation Orb, Rare a Chaos Orb, Mythic an Awakening Orb.',
        'Runed Swords can no longer be combined. Onigoroshi only drops.',
        'New sword, Narsil: crafted for 1000 iron ore. Attack +25 with an implicit Attack +15, salvages for 50 iron ore. It never drops.',
        'Fixed Load and the saved run’s line overlapping on the title screen.',
      ],
      ja: [
        '分解 · 製作はインベントリ右上のボタンから開きます。装備の下の分解ボタンはなくなりました。',
        '装備の等級が変わりました：属性2個はマジック（青）、3〜4個はレア（黄）、5〜6個は神話（赤）。インベントリの枠と地面の名前がこの等級に従い、アイテムフィルターに神話が加わりました。',
        '分解で得る球も等級に従います：マジックは変化の球、レアは混沌の球、神話は覚醒の球。',
        'ルーンの剣は合成できなくなりました。鬼殺しはドロップでのみ手に入ります。',
        '新しい剣ナルシル：鉄鉱石1000個で製作します。攻撃力 +25 に固定属性 攻撃力 +15、分解すると鉄鉱石50個。ドロップしません。',
        'タイトル画面で「つづきから」と保存データの表示が重なる問題を修正しました。',
      ],
      zh: [
        '分解 · 制作改由背包右上角的按钮打开，装备下方的分解按钮已移除。',
        '装备等级调整：2 条属性为魔法（蓝），3~4 条为稀有（黄），5~6 条为神话（红）。背包边框和地面名称按此显示，物品过滤器新增神话。',
        '分解获得的宝珠也按等级：魔法得变化宝珠，稀有得混沌宝珠，神话得觉醒宝珠。',
        '符文剑不能再合成。鬼杀只能通过掉落获得。',
        '新剑纳希尔：消耗1000铁矿石制作。攻击力 +25，固定属性攻击力 +15，分解得50铁矿石。不会掉落。',
        '修复了标题画面中“继续游戏”与存档信息重叠的问题。',
      ],
    },
  },
  {
    version: '0.90',
    date: '2026-10-22',
    changes: {
      ko: [
        '장비 판매와 골드가 없어졌습니다. 가지고 있던 골드도 사라집니다.',
        '인벤토리의 분해 버튼으로 분해 화면이 열립니다. 무기를 하나씩 분해하거나, 무기 종류와 속성 개수(N개 이하)를 골라 한꺼번에 분해할 수 있습니다.',
        '분해하면 철광석을 얻습니다: 녹슨 검 1 · 무쇠 검 3 · 강철 검 9 · 룬 각인 검 20 · 오니고로시 50. 속성이 2~3개면 변화의 구슬, 4~5개면 혼돈의 구슬, 6개면 각성의 구슬도 1개 얻습니다.',
        '철광석으로 속성 없는 검을 제작할 수 있습니다: 녹슨 검 5 · 무쇠 검 15 · 강철 검 45 · 룬 각인 검 100. 오니고로시는 제작할 수 없습니다.',
        '분해 화면에서 무기를 잠그면 낱개 분해와 일괄 분해 모두에서 빠집니다. 착용 중인 무기도 분해되지 않습니다.',
      ],
      en: [
        'Selling weapons and gold are gone. Any gold you had goes with them.',
        'The Salvage button in the inventory opens the Salvage screen: take weapons apart one at a time, or pick weapon types and an affix count (up to N) to salvage them all at once.',
        'Salvaging gives iron ore: Rusty Sword 1 · Iron Sword 3 · Steel Sword 9 · Runed Sword 20 · Onigoroshi 50. A weapon with 2–3 affixes also gives a Transmutation Orb, 4–5 a Chaos Orb, 6 an Awakening Orb.',
        'Iron ore crafts swords with no affixes: Rusty Sword 5 · Iron Sword 15 · Steel Sword 45 · Runed Sword 100. Onigoroshi cannot be crafted.',
        'A weapon locked on the Salvage screen is left out of salvaging, one at a time or in bulk. The weapon in hand is never salvaged either.',
      ],
      ja: [
        '装備の売却とゴールドがなくなりました。持っていたゴールドも消えます。',
        'インベントリの分解ボタンで分解画面が開きます。武器を1本ずつ分解するか、武器の種類と属性数（N個以下）を選んでまとめて分解できます。',
        '分解すると鉄鉱石が手に入ります：錆びた剣 1 · 鉄の剣 3 · 鋼の剣 9 · ルーンの剣 20 · 鬼殺し 50。属性が2〜3個なら変化の球、4〜5個なら混沌の球、6個なら覚醒の球も1個手に入ります。',
        '鉄鉱石で属性のない剣を製作できます：錆びた剣 5 · 鉄の剣 15 · 鋼の剣 45 · ルーンの剣 100。鬼殺しは製作できません。',
        '分解画面で武器をロックすると、個別分解・一括分解のどちらからも外れます。装備中の武器も分解されません。',
      ],
      zh: [
        '取消了装备出售和金币，已有的金币也会消失。',
        '在背包中按分解按钮打开分解界面：可逐把分解武器，也可选择武器种类和属性数（N 条及以下）批量分解。',
        '分解可获得铁矿石：生锈的剑 1 · 铁剑 3 · 钢剑 9 · 符文剑 20 · 鬼杀 50。属性 2~3 条时另得变化宝珠，4~5 条得混沌宝珠，6 条得觉醒宝珠各 1 个。',
        '可用铁矿石制作无属性的剑：生锈的剑 5 · 铁剑 15 · 钢剑 45 · 符文剑 100。鬼杀无法制作。',
        '在分解界面锁定的武器不会被单件分解或批量分解。装备中的武器也不会被分解。',
      ],
    },
  },
  {
    version: '0.89',
    date: '2026-10-21',
    changes: {
      ko: [
        '키메라를 처치하면 5% 확률로 ‘알수없는 룬’이 떨어집니다. 아직은 주워도 아무 일도 일어나지 않지만… 엄청난 힘이 느껴집니다.',
        '아이템 필터에 알수없는 룬 항목이 생겼습니다.',
      ],
      en: [
        'A Chimera now has a 5% chance to drop an Unknown Rune. Picking one up does nothing yet… but an immense power stirs.',
        'The item filter has a switch for the Unknown Rune.',
      ],
      ja: [
        'キメラを倒すと5%の確率で「謎のルーン」を落とします。今は拾っても何も起きませんが…とてつもない力を感じます。',
        'アイテムフィルターに謎のルーンの項目ができました。',
      ],
      zh: [
        '击杀奇美拉有5%几率掉落"未知符文"。现在拾取后还不会发生任何事……但能感受到一股强大的力量。',
        '物品过滤器新增了未知符文选项。',
      ],
    },
  },
  {
    version: '0.88',
    date: '2026-10-21',
    changes: {
      ko: [
        '장비 속성이 7단계가 되었습니다. 지금까지의 1~5티어는 3~7티어가 되고, 그 위에 훨씬 드문 1·2티어가 생겼습니다. 가지고 있던 무기의 속성은 수치 그대로 새 단계로 옮겨집니다.',
        '단계가 오를수록 오르는 폭이 줄어들도록 수치를 다시 맞췄습니다(7티어~1티어): 강력·광포 +5~27%, 치명·잔혹 +24~110%, 회피 +18~60%. 중간 단계의 수치가 조금 올랐습니다.',
        '거대·신속·자력의 수치가 절반이 되었습니다: 거대 +7.5~27%, 신속 +6~21.5%, 자력 +16~47%.',
        '새 속성 반복(접두어): 5~11.5% 확률로 스킬이 한 번 더 나갑니다. 공허구체는 구체가 같은 적을 곧바로 한 번 더 때립니다.',
        '새 속성 활력(접미어): 5초마다 체력을 5~18 회복합니다.',
        '새 속성 기교(접미어): 5~18% 확률로 적의 투사체를 막아냅니다. 오니고로시의 고정 속성과 더해집니다.',
      ],
      en: [
        'Weapon affixes now have seven tiers. The old tiers 1–5 are tiers 3–7, with far rarer tiers 1 and 2 above them. Affixes on weapons you already have move to the new tiers with the same numbers.',
        'Each tier up now adds a little less than the one below it (tier 7 to tier 1): Mighty and Frenzied +5–27%, Deadly and Cruel +24–110%, Evasive +18–60%. The middle tiers came up a little.',
        'Giant, Swift and Magnetic are halved: Giant +7.5–27%, Swift +6–21.5%, Magnetic +16–47%.',
        'New affix Echoing (prefix): a 5–11.5% chance for a skill to go off once more. Void Orb’s orbs strike the same enemy again straight away.',
        'New affix Vital (suffix): restores 5–18 health every 5 seconds.',
        'New affix Deft (suffix): a 5–18% chance to block an enemy projectile, added to the Onigoroshi’s own.',
      ],
      ja: [
        '装備の属性が7段階になりました。これまでの1〜5ティアは3〜7ティアになり、その上にずっと珍しい1・2ティアができました。持っている武器の属性は数値そのままで新しい段階に移ります。',
        '段階が上がるほど上がり幅が小さくなるよう数値を調整しました（7ティア〜1ティア）：剛力・狂乱 +5〜27%、致命・残酷 +24〜110%、回避 +18〜60%。中間の段階は少し上がりました。',
        '巨大・俊敏・磁力の数値が半分になりました：巨大 +7.5〜27%、俊敏 +6〜21.5%、磁力 +16〜47%。',
        '新しい属性 反復（接頭辞）：5〜11.5%の確率でスキルがもう一度出ます。虚無球は球が同じ敵をすぐにもう一度叩きます。',
        '新しい属性 活力（接尾辞）：5秒ごとに体力を5〜18回復します。',
        '新しい属性 技巧（接尾辞）：5〜18%の確率で敵の投射物を防ぎます。鬼殺しの固定属性と合算されます。',
      ],
      zh: [
        '装备属性变为7个等级。原来的1~5级变为3~7级，其上新增了更加稀有的1、2级。已有武器上的属性会以相同数值移到新的等级。',
        '重新调整了数值，等级越高提升幅度越小（7级~1级）：强力、狂乱 +5~27%，致命、残酷 +24~110%，闪避 +18~60%。中间等级的数值略有提高。',
        '巨大、迅捷、磁力的数值减半：巨大 +7.5~27%，迅捷 +6~21.5%，磁力 +16~47%。',
        '新属性 反复（前缀）：5~11.5%几率让技能再发动一次。虚空球的球体会立刻再击中同一个敌人一次。',
        '新属性 活力（后缀）：每5秒恢复5~18生命。',
        '新属性 技巧（后缀）：5~18%几率格挡敌人的投射物，与鬼杀的固定属性相加。',
      ],
    },
  },
  {
    version: '0.87',
    date: '2026-10-21',
    changes: {
      ko: [
        '키메라가 우두머리만큼 커졌습니다. 맞는 판정도 우두머리와 같습니다.',
        '키메라가 뛰어오를 때와 가시를 던질 때 자세가 바뀌고, 가는 쪽을 바라봅니다.',
        '얼음창 2차 각성: 냉각된 적이 죽으면 주변 60px 안의 적이 냉각됩니다. 그 적이 죽으면 다시 주변으로 번집니다.',
      ],
      en: [
        'Chimeras are now as big as Bosses, and are hit at the same size.',
        'A Chimera now changes its pose as it leaps and as it throws its thorns, and faces the way it is going.',
        'Ice Spear’s second awakening: a chilled enemy that dies chills the enemies within 60px of it, and those spread it again when they die.',
      ],
      ja: [
        'キメラがボスと同じ大きさになり、当たり判定もボスと同じになりました。',
        'キメラは跳びかかる時と棘を放つ時に姿勢が変わり、進む方向を向きます。',
        '氷槍の第二覚醒：冷却された敵が倒れると周囲60px内の敵が冷却されます。その敵が倒れると、さらに周りへ広がります。',
      ],
      zh: [
        '奇美拉变得和首领一样大，受击范围也与首领相同。',
        '奇美拉在跳跃和射出尖刺时会改变姿势，并朝向前进的方向。',
        '冰枪二次觉醒：冰冷状态的敌人死亡时，周围60px内的敌人会被冰冷；这些敌人死亡时会继续向周围扩散。',
      ],
    },
  },
  {
    version: '0.86',
    date: '2026-10-21',
    changes: {
      ko: [
        '제단이 불러낸 키메라는 나타나자마자 가시를 사방으로 던집니다.',
        '적 수가 상한에 도달하면 체력이 가장 낮은 적이 사라지고 새로운 적이 나타납니다. 사라진 적은 경험치와 아이템을 남기지 않으며, 우두머리·키메라·도망자는 사라지지 않습니다.',
      ],
      en: [
        'A Chimera called up by an altar arrives throwing its thorns all around.',
        'When the enemy count is at its limit, the enemy with the least health left vanishes and a new one comes in. A vanished enemy leaves no experience or items, and Bosses, Chimeras and Fugitives never vanish.',
      ],
      ja: [
        '祭壇が呼び出したキメラは現れた瞬間に棘を四方に放ちます。',
        '敵の数が上限に達すると、体力が最も低い敵が消えて新しい敵が現れます。消えた敵は経験値やアイテムを残さず、ボス・キメラ・逃亡者は消えません。',
      ],
      zh: [
        '祭坛召唤的奇美拉一出现就会向四周射出尖刺。',
        '敌人数量达到上限时，剩余生命最低的敌人会消失，新的敌人随之出现。消失的敌人不会留下经验和物品，首领、奇美拉和逃亡者不会消失。',
      ],
    },
  },
  {
    version: '0.85',
    date: '2026-10-21',
    changes: {
      ko: [
        '14분 키메라 러시가 없어졌습니다. 대신 10분부터 1분마다 키메라가 1마리씩, 우두머리처럼 화면 밖에서 나타나고, 다른 적도 계속 나옵니다.',
        '키메라를 잡으면 스킬을 반드시 떨어뜨립니다.',
        '제단이 키메라 1마리를 불러낼 수도 있습니다.',
        '제단은 붉은 빛기둥이 먼저 내려오고 1초 뒤 그 자리에 나타납니다.',
        '화염구 각성과 2차 각성의 폭발 범위 증가가 각각 2배에서 1.5배로 바뀌었습니다(모두 받으면 2.25배).',
        '스폰 간격, 최대 적 수, 희귀 적 확률, 적 종류별 등장 시점을 서버에서 바로 조정할 수 있게 했습니다. 바뀐 값은 다음 판부터 적용됩니다.',
      ],
      en: [
        'The Chimera rush at 14 minutes is gone. Instead, from 10 minutes one Chimera comes every minute, off screen like a Boss, while other enemies keep coming.',
        'A Chimera always leaves a skill.',
        'An altar can call up one Chimera.',
        'An altar now arrives under a red pillar of light, standing there a second after it comes down.',
        'Fireball’s awakening and second awakening each widen its burst 1.5× instead of 2× (2.25× with both).',
        'Spawn pace, the enemy cap, the rare chance and when each kind first appears can now be tuned from the server. Changes apply from the next run.',
      ],
      ja: [
        '14分のキメララッシュがなくなりました。代わりに10分から1分ごとにキメラが1体ずつ、ボスのように画面の外から現れ、他の敵も出続けます。',
        'キメラを倒すと必ずスキルを落とします。',
        '祭壇がキメラ1体を呼び出すこともあります。',
        '祭壇は赤い光の柱が先に降りてきて、1秒後にその場所に現れます。',
        '火球の覚醒と第二覚醒の爆発範囲がそれぞれ2倍から1.5倍になりました（両方で2.25倍）。',
        'スポーン間隔、最大敵数、レア敵確率、敵の種類ごとの出現時点をサーバーから直接調整できるようにしました。変更は次のプレイから適用されます。',
      ],
      zh: [
        '移除了14分钟的奇美拉潮。改为从10分钟起每分钟出现一只奇美拉，像首领一样从画面外出现，其他敌人也会继续出现。',
        '击败奇美拉必定掉落技能。',
        '祭坛也可能召唤一只奇美拉。',
        '祭坛会先降下一道红色光柱，1秒后在原地出现。',
        '火球觉醒和二次觉醒的爆炸范围增幅各从2倍改为1.5倍（两者共2.25倍）。',
        '现在可以在服务器上直接调整生成间隔、最大敌人数、稀有敌人几率和各类敌人的出现时间，改动从下一局开始生效。',
      ],
    },
  },
  {
    version: '0.84',
    date: '2026-10-21',
    changes: {
      ko: [
        '스킬마다 보유 효과가 생겼습니다. 가진 스킬의 효과는 그 스킬을 포함한 모든 스킬과 생존자에게 적용됩니다: 낙뢰 치명타 확률 +5%p(기본 20% → 25%), 화염구 효과 범위 +20%, 얼음창 피해 ×1.2, 연쇄번개 공격속도 +20%, 공허구체 이동속도 +15%, 타격 최대 체력 +20%.',
        '보조 스킬은 메인 스킬 외에 3개까지 가질 수 있습니다. 가득 차면 다른 스킬은 떨어지지 않고 무작위 스킬에도 나오지 않으며, 그 전에 떨어진 스킬을 주우면 체력 포션 효과가 됩니다.',
        '공허구체 각성이 바뀌었습니다: 5초마다 생존자 주변 무작위 위치에 적을 끌어당기는 공허가 2초 동안 생깁니다.',
        '낙뢰 각성이 바뀌었습니다: 맞은 적이 2초 동안 감전되어 받는 피해가 30% 늘어납니다.',
        '얼음창 각성의 빙결이 0.2초로 늘었습니다. 2차 각성은 빙결된 적이 죽으면 주변 60px 안의 적도 얼어붙는 것으로 바뀌었습니다.',
        '화염구 각성이 폭발 범위 2배로, 2차 각성도 폭발 범위 2배로 바뀌었습니다(모두 받으면 4배). 화염지대와 다시 폭발하는 효과는 없어졌습니다.',
      ],
      en: [
        'Every skill now gives a held bonus to every skill (itself included) and to the survivor: Thunderstrike crit chance +5 pts (base 20% → 25%), Fireball area +20%, Ice Spear damage ×1.2, Chain Lightning attack speed +20%, Void Orb move speed +15%, Strike max health +20%.',
        'You can hold at most 3 skills besides the main one. Once full, no other skill drops or comes up on a Random Skill, and one that dropped before becomes a health potion when picked up.',
        'Void Orb\'s awakening is new: every 5s a void opens at a random spot around you, pulling enemies in for 2s.',
        'Thunderstrike\'s awakening is new: what it hits is shocked for 2s, taking 30% more damage.',
        'Ice Spear\'s awakening freezes for 0.2s now. Its second awakening is new: a frozen enemy that dies freezes the enemies within 60px of it.',
        'Fireball\'s awakening and second awakening each double its burst (4× with both). The fire zone and the second burst are gone.',
      ],
      ja: [
        'スキルごとに保有効果ができました。持っているスキルの効果はそのスキルを含むすべてのスキルと生存者に適用されます：落雷 クリティカル率 +5%p（基本 20% → 25%）、火球 効果範囲 +20%、氷槍 ダメージ ×1.2、連鎖雷 攻撃速度 +20%、虚無球 移動速度 +15%、打撃 最大体力 +20%。',
        '補助スキルはメインスキル以外に3つまで持てます。いっぱいになると他のスキルは落ちず、ランダムスキルにも出ず、それ以前に落ちたスキルを拾うと体力ポーション効果になります。',
        '虚無球の覚醒が変わりました：5秒ごとに生存者の周りのランダムな位置に敵を引き寄せる虚空が2秒間現れます。',
        '落雷の覚醒が変わりました：当たった敵が2秒間感電し、受けるダメージが30%増えます。',
        '氷槍の覚醒の凍結が0.2秒になりました。第二覚醒は、凍った敵が倒れると周囲60px内の敵も凍りつく効果に変わりました。',
        '火球の覚醒が爆発範囲2倍に、第二覚醒も爆発範囲2倍に変わりました（両方で4倍）。炎の地帯と再爆発はなくなりました。',
      ],
      zh: [
        '每个技能都有了持有效果，持有技能的效果作用于包括该技能在内的所有技能和幸存者：落雷 暴击率 +5%（基础 20% → 25%）、火球 效果范围 +20%、冰枪 伤害 ×1.2、连锁闪电 攻击速度 +20%、虚空球 移动速度 +15%、打击 最大生命 +20%。',
        '除主技能外最多持有3个辅助技能。满了之后其他技能不会掉落，也不会出现在随机技能中，之前掉落的技能拾取时变为生命药水效果。',
        '虚空球的觉醒改为：每5秒在幸存者周围随机位置生成持续2秒、吸引敌人的虚空。',
        '落雷的觉醒改为：被击中的敌人感电2秒，受到的伤害提高30%。',
        '冰枪觉醒的冻结延长到0.2秒。二次觉醒改为：冻结的敌人死亡时，周围60px内的敌人也会被冻结。',
        '火球的觉醒改为爆炸范围2倍，二次觉醒也是爆炸范围2倍（两者共4倍）。火焰地带和再次爆炸已移除。',
      ],
    },
  },
  {
    version: '0.83',
    date: '2026-10-20',
    changes: {
      ko: [
        '화염구와 얼음창의 투사체 속도 강화를 없애고, 8회 강화한 상태를 기본으로 했습니다(속도·사거리 2.2배: 화염구 550·264, 얼음창 638·317).',
        '연쇄·관통·구체 수 강화는 각각 5회까지입니다. 장비로 늘어나는 구체 수는 이 한도와 상관없이 더해집니다.',
        '연쇄번개의 기본 연쇄 수가 3회로 늘었습니다.',
        '낙뢰가 적을 처치했을 때 다시 떨어질 확률이 30%가 되고, "처치 시 재시전 +10%" 강화가 생겼습니다(최대 5회).',
        '타격에 "공격 범위 +10%" 강화가 생겼습니다(최대 5회).',
        '화염구에 "폭발 범위 +15%" 강화가 생겼습니다(최대 5회).',
        '패시브 행운이 아이템 드랍률 증가로 바뀌었습니다. 랭크당 +1%이며, 적의 속성에 따라 드랍률이 오르는 아이템에 곱해집니다(하얀 망고·자석과 우두머리의 확정 드랍은 제외).',
        '신성한 조각이 없어졌습니다. 패시브 화면의 조각 구매도 함께 없어졌습니다.',
        '각성은 메인 스킬에만 적용됩니다.',
        '메인 스킬이 20레벨이 되면 2차 각성합니다. 타격은 휘두르기가 180°로 넓어지고, 화염구는 화염지대 대신 맞은 적이 1초 뒤 100% 피해로 다시 폭발하고, 연쇄번개는 두 갈래로 시작하고, 얼음창은 냉각된 적에게 피해가 50% 늘고, 공허구체는 안쪽에 반대로 도는 구체 고리가 생기고(피해 50%), 낙뢰는 떨어진 자리 주변 적에게도 피해의 50%를 줍니다.',
      ],
      en: [
        'Fireball and Ice Spear lose their shot speed pick; where eight picks took them is now their base (speed and reach ×2.2: Fireball 550 · 264, Ice Spear 638 · 317).',
        'Chain, pierce and orb picks stop at five each. Orbs added by gear come on top of that.',
        'Chain Lightning now chains 3 times to start with.',
        'Thunderstrike strikes again after a kill 30% of the time, and gains a "Recast on kill +10%" pick (up to five).',
        'Strike gains a "Range +10%" pick (up to five).',
        'Fireball gains a "Blast radius +15%" pick (up to five).',
        'The Luck passive now raises item drop rates: +1% a rank, multiplying the drops an enemy\'s affixes raise (not the White Mango, the Magnet or a Boss\'s certain drops).',
        'Divine Shards are gone, and so is buying them on the passive screen.',
        'Only the main skill awakens.',
        'At level 20 the main skill awakens a second time: Strike swings through 180°, Fireball\'s hits burst again a second later for 100% in place of the fire zone, Chain Lightning starts down two paths, Ice Spear deals 50% more to chilled enemies, Void Orb gains an inner ring turning the other way (50% damage), and Thunderstrike hurts enemies around the strike for 50%.',
      ],
      ja: [
        '火球と氷槍の投射物速度強化をなくし、8回強化した状態を基本にしました（速度・射程 2.2倍：火球 550・264、氷槍 638・317）。',
        '連鎖・貫通・球の数の強化はそれぞれ5回までです。装備で増える球の数はこの上限と関係なく加わります。',
        '連鎖雷の基本の連鎖数が3回になりました。',
        '落雷が敵を倒したときに再び落ちる確率が30%になり、「撃破時の再発動 +10%」強化ができました（最大5回）。',
        '打撃に「攻撃範囲 +10%」強化ができました（最大5回）。',
        '火球に「爆発範囲 +15%」強化ができました（最大5回）。',
        'パッシブの幸運がアイテムドロップ率アップになりました。ランクごとに +1%で、敵の属性でドロップ率が上がるアイテムに掛かります（白いマンゴー・磁石とボスの確定ドロップは除く）。',
        '神聖な欠片がなくなりました。パッシブ画面の欠片購入もなくなりました。',
        '覚醒はメインスキルにだけ適用されます。',
        'メインスキルが20レベルになると第二覚醒します。打撃は振りが180°に広がり、火球は炎の地帯の代わりに当たった敵が1秒後に100%ダメージで再び爆発し、連鎖雷は2本に分かれて始まり、氷槍は冷却された敵へのダメージが50%増え、虚無球は内側に逆回りの球の輪ができ（ダメージ50%）、落雷は落ちた場所の周りの敵にもダメージの50%を与えます。',
      ],
      zh: [
        '移除了火球和冰枪的投射物速度强化，改为以强化8次后的状态为基础（速度·射程 2.2倍：火球 550·264，冰枪 638·317）。',
        '连锁、贯穿、球体数量强化各最多5次。装备增加的球体数量不受此上限影响，另外叠加。',
        '连锁闪电的基础连锁次数变为3次。',
        '落雷击杀敌人后再次落下的几率变为30%，并新增"击杀重施 +10%"强化（最多5次）。',
        '打击新增"攻击范围 +10%"强化（最多5次）。',
        '火球新增"爆炸范围 +15%"强化（最多5次）。',
        '被动"幸运"改为提高物品掉落率：每级 +1%，乘在受敌人属性影响掉落率的物品上（白芒果、磁铁和首领的必定掉落除外）。',
        '移除了神圣碎片，被动界面的碎片购买也一并移除。',
        '觉醒只对主技能生效。',
        '主技能达到20级时二次觉醒：打击的挥击扩大到180°，火球不再留下火焰地带，被击中的敌人在1秒后以100%伤害再次爆炸，连锁闪电分两路开始，冰枪对被冷却的敌人伤害提高50%，虚空球内侧多出一圈反向旋转的球体（伤害50%），落雷对落点周围的敌人也造成50%伤害。',
      ],
    },
  },
  {
    version: '0.82',
    date: '2026-10-20',
    changes: {
      ko: [
        '생존자가 걸을 때 다리를 번갈아 내딛으며 걷습니다.',
        '메인 스킬이 발동할 때마다 생존자가 들고 있는 것을 들어 올렸다가 대상 쪽으로 내지르고, 끝이 번쩍입니다. 공허구체는 구체가 한 바퀴 돌 때마다 구체를 들어 올립니다.',
        '시작 스킬을 무작위 3개가 아니라 모든 스킬 중에서 고릅니다.',
      ],
      en: [
        'The survivor now walks, one leg after the other.',
        'Each time the main skill goes off, the survivor raises what it carries and thrusts it toward the target, with a flash at the tip. With Void Orb it raises its orb once every lap.',
        'The first skill is chosen from every skill, not three at random.',
      ],
      ja: [
        '生存者が歩くとき、足を交互に踏み出して歩きます。',
        'メインスキルが発動するたびに、生存者が持っているものを振り上げて対象の方へ突き出し、先端が光ります。虚無球は球が一周するたびに球を掲げます。',
        '開始スキルをランダムな3つではなく、すべてのスキルから選びます。',
      ],
      zh: [
        '幸存者行走时会交替迈步。',
        '主技能每次发动时，幸存者会举起手中之物并朝目标刺出，尖端闪光。虚空球则在球体每转一圈时举起球体。',
        '开局技能改为从所有技能中选择，而不是随机3个。',
      ],
    },
  },
  {
    version: '0.81',
    date: '2026-10-20',
    changes: {
      ko: [
        '모든 플레이어에게 패시브를 모두 최대로 올릴 수 있는 만큼의 패시브 포인트(이미 찍은 것을 포함해 총 40점)를 한 번 드립니다. 타이틀에 들어가면 받으며, 0.80 보상을 이미 받은 분도 받습니다.',
      ],
      en: [
        'Every player is given enough passive points to max every passive (40 in all, counting ranks already bought), once, on the title screen — including those who already had the 0.80 gift.',
      ],
      ja: [
        '全プレイヤーに、すべてのパッシブを最大にできるだけのパッシブポイント（取得済みを含めて計40点）を一度贈ります。タイトル画面で受け取れ、0.80の補償を受け取った方も対象です。',
      ],
      zh: [
        '所有玩家将获得一次足以将所有被动升到满级的被动点数（含已加点共40点），进入标题画面时领取，已领取0.80补偿的玩家也可领取。',
      ],
    },
  },
  {
    version: '0.80',
    date: '2026-10-20',
    changes: {
      ko: [
        '0.71~0.79의 게임 방식 변경을 되돌리고 0.67의 게임 방식으로 돌아갔습니다. 인벤토리·판매·합성과 패시브가 돌아오고, 장비는 다시 판 밖에서 보관하는 무기 하나이며, 룬·강화 슬롯·보조 스킬은 없어졌습니다. 수치도 0.70 때로 돌아갑니다.',
        '0.69·0.70의 수정, 메인 스킬에 따라 달라지는 생존자 외형, 랭킹 기록 검증과 저장 데이터 보호는 그대로 유지됩니다.',
        '0.71에서 정리된 보관함 장비·구슬·골드·패시브는 되돌릴 수 없습니다. 대신 모든 플레이어에게 속성 없는 오니고로시 2개와 모든 구슬 10개씩을 드립니다. 타이틀에 들어가면 한 번 받습니다.',
        '0.71~0.79에서 저장한 이어하기 기록은 불러올 수 없어 삭제됩니다.',
        '타이틀의 무지개 안내문을 없앴습니다.',
        '언어 선택은 정식 출시 전까지 계속 빠져 있습니다.',
      ],
      en: [
        'The gameplay changes of 0.71–0.79 are undone and the game plays as 0.67 did. The inventory, selling, combining and passives are back; gear is again one weapon kept outside the run; runes, rune slots and sub skills are gone. The numbers are back to 0.70\'s.',
        'The fixes of 0.69 and 0.70, the survivor\'s look that follows the main skill, the ranking checks and the protected save data all stay.',
        'The stash, orbs, gold and passives cleared in 0.71 cannot be brought back. Instead every player is given 2 Onigoroshi with no affixes and 10 of every orb, once, on the title screen.',
        'Runs saved on 0.71–0.79 cannot be continued and are removed.',
        'The rainbow notice on the title is gone.',
        'Language choice stays out until the official release.',
      ],
      ja: [
        '0.71〜0.79の遊び方の変更を取り消し、0.67の遊び方に戻りました。インベントリ・売却・合成とパッシブが戻り、装備は再びプレイの外で保管する武器1つになり、ルーン・強化スロット・補助スキルはなくなりました。数値も0.70の時に戻ります。',
        '0.69・0.70の修正、メインスキルで変わる生存者の見た目、ランキング記録の検証と保存データの保護はそのままです。',
        '0.71で整理された保管箱の装備・オーブ・ゴールド・パッシブは戻せません。代わりに全プレイヤーに属性なしの鬼殺し2本と全オーブ10個ずつを贈ります。タイトル画面で一度受け取ります。',
        '0.71〜0.79で保存した続きのデータは読み込めないため削除されます。',
        'タイトルの虹色のお知らせをなくしました。',
        '言語選択は正式リリースまで引き続きありません。',
      ],
      zh: [
        '撤销了0.71~0.79的玩法改动，回到0.67的玩法。背包、出售、合成和被动回归，装备重新是一把在对局外保管的武器，符文、强化槽和辅助技能已移除。数值也回到0.70时的状态。',
        '0.69、0.70的修复，随主技能变化的幸存者外观，排行榜记录校验和存档数据保护均保持不变。',
        '0.71时清理的储物箱装备、宝珠、金币和被动无法恢复。作为补偿，所有玩家将获得2把无属性的鬼杀和每种宝珠各10个，进入标题画面时领取一次。',
        '在0.71~0.79保存的续玩存档无法读取，将被删除。',
        '移除了标题画面的彩虹公告。',
        '在正式发布前，语言选择仍然不可用。',
      ],
    },
  },
  {
    version: '0.79',
    date: '2026-10-20',
    changes: {
      ko: [
        '메인 스킬이 강화 슬롯 2개로 시작합니다.',
        '룬을 주우면 항상 장착할 스킬 목록이 나오고, 버리기도 고를 수 있습니다.',
        '포격의 룬과 반복의 룬은 스킬 하나에 하나만 장착할 수 있습니다. 다른 룬은 같은 룬을 여러 개 장착하면 효과가 겹칩니다.',
        '공허구체의 기본 구체 수가 3개에서 5개로 늘었습니다.',
        '공허구체는 공격속도만큼 빠르게 돕니다. 공격속도를 올리는 강화·장비·하얀 망고가 모두 회전 속도를 올립니다. 구체 하나는 같은 적을 0.5초에 한 번까지 때립니다.',
        '각 스킬의 기본 수치(피해, 공격속도, 사거리 등)를 서버에서 바로 조정할 수 있게 했습니다. 바뀐 값은 다음 판부터 적용됩니다.',
      ],
      en: [
        'The main skill starts with 2 rune slots.',
        'Picking up a rune always shows the skills it can go in, with a Discard option.',
        'The Runes of Bombardment and Repetition are one per skill. Every other rune stacks when set more than once.',
        'Void Orb starts with 5 orbs instead of 3.',
        'Void Orb spins as fast as its attack speed: attack speed upgrades, gear and the White Mango all spin it faster. One orb hits the same enemy at most once every 0.5s.',
        'Each skill\'s base stats (damage, attack speed, range and more) can now be tuned from the server. Changes apply from the next run.',
      ],
      ja: [
        'メインスキルは強化スロット2つで始まります。',
        'ルーンを拾うと常に装着先のスキル一覧が表示され、捨てることもできます。',
        '砲撃のルーンと反復のルーンは1つのスキルに1つまでです。他のルーンは同じものを複数装着すると効果が重なります。',
        '虚無球の基本の球の数が3個から5個になりました。',
        '虚無球は攻撃速度の分だけ速く回ります。攻撃速度を上げる強化・装備・白いマンゴーがすべて回転速度を上げます。球1つは同じ敵を0.5秒に1回まで叩きます。',
        '各スキルの基本数値（ダメージ、攻撃速度、射程など）をサーバーから直接調整できるようにしました。変更は次のプレイから適用されます。',
      ],
      zh: [
        '主技能开局拥有2个强化槽。',
        '拾取符文时总会显示可装备的技能列表，也可以选择丢弃。',
        '炮击符文和重复符文每个技能只能装备一个。其他符文装备多个相同符文时效果叠加。',
        '虚空球的基础球数从3个增加到5个。',
        '虚空球的旋转速度随攻击速度提升：提升攻击速度的强化、装备和白芒果都会加快旋转。每个球对同一敌人每0.5秒最多命中一次。',
        '现在可以在服务器上直接调整各技能的基础数值（伤害、攻击速度、射程等），改动从下一局开始生效。',
      ],
    },
  },
  {
    version: '0.78',
    date: '2026-10-20',
    changes: {
      ko: [
        '룬은 주우면 바로 스킬에 장착됩니다. 효과가 있는 스킬이 하나이고 빈 슬롯이 있으면 바로 들어가고, 아니면 장착할 스킬을 고릅니다. 빈 슬롯부터 채우고, 가득 찬 스킬에 넣으면 가장 먼저 장착한 룬이 제거됩니다(카드에 경고 표시).',
        '장착할 스킬이 있는 룬만 떨어집니다.',
        '장비 보관함과 합성이 없어졌습니다. 장비를 주우면 왼쪽에 지금 착용 중인 장비, 오른쪽에 새 장비가 화살표와 함께 나오고, 착용하거나 버립니다. 착용하면 원래 장비는 사라집니다.',
        '일시정지의 장비에서는 착용 중인 장비를 골라 구슬을 사용합니다.',
        '장비의 접미어 속성(거대 · 신속 · 회피 · 자력 · 학식) 수치를 절반으로 낮췄습니다.',
        '설정에서 언어 선택을 뺐습니다. 정식 출시 후 다시 추가되며, 그때까지는 한국어로만 표시됩니다.',
      ],
      en: [
        'A rune goes into a skill the moment it is picked up. With one skill it works for and a free slot it goes straight in; otherwise you choose the skill. Free slots fill first; setting it in a full skill removes the rune set there first (the card warns you).',
        'Only runes a skill you hold can take drop now.',
        'The gear stash and combining are gone. Picking up gear shows what you wear on the left and the new piece on the right, with an arrow between: wear it or drop it. Wearing it lets the old piece go.',
        'Pause → Gear is where you use orbs on a piece you wear.',
        'Gear suffixes (Giant, Swift, Evasive, Magnetic, Learned) are halved.',
        'Language choice is out of Settings until the official release; the game is shown in Korean until then.',
      ],
      ja: [
        'ルーンは拾うとすぐスキルに装着されます。効果のあるスキルが1つで空きスロットがあればそのまま入り、そうでなければ装着先を選びます。空きスロットから埋まり、満杯のスキルに入れると最初に装着したルーンが外れます（カードに警告が出ます）。',
        '装着できるスキルがあるルーンだけが落ちるようになりました。',
        '装備の保管箱と合成がなくなりました。装備を拾うと左に今の装備、右に新しい装備が矢印付きで表示され、装備するか捨てるかを選びます。装備すると元の装備は消えます。',
        '一時停止の装備では、装備中の装備を選んでオーブを使います。',
        '装備の接尾辞（巨大 · 俊敏 · 回避 · 磁力 · 博識）の数値を半分にしました。',
        '設定から言語選択を外しました。正式リリース後に戻り、それまでは韓国語のみで表示されます。',
      ],
      zh: [
        '符文拾取后会立即装到技能上。只有一个技能可用且有空槽时直接装入，否则选择要装备的技能。先填空槽；装入已满的技能时，最先装备的符文会被移除（卡片上会有警告）。',
        '现在只会掉落你持有的技能能装备的符文。',
        '移除了装备储物箱和合成。拾取装备时左边显示当前穿戴的装备，右边显示新装备，中间有箭头，选择穿戴或丢弃。穿戴后原装备消失。',
        '暂停 → 装备中可以选择正在穿戴的装备使用宝珠。',
        '装备后缀属性（巨大 · 迅捷 · 闪避 · 磁力 · 博学）的数值减半。',
        '设置中暂时移除了语言选择，正式发布后会恢复，在此之前只显示韩语。',
      ],
    },
  },
  {
    version: '0.77',
    date: '2026-10-20',
    changes: {
      ko: [
        '적 체력(전체 배율, 분당 증가율, 시간대별 증가 단계)과 모든 아이템의 드랍률을 서버에서 바로 조정할 수 있게 했습니다. 밸런스가 업데이트 없이 바뀔 수 있으며, 바뀐 값은 다음 판부터 적용됩니다.',
      ],
      en: [
        'Enemy health (overall multiplier, rise per minute and its tiers over time) and every item’s drop rate can now be adjusted on the server directly. Balance may change without an update; a change applies from your next run.',
      ],
      ja: [
        '敵の体力（全体倍率、分あたり増加率、時間帯ごとの増加段階）とすべてのアイテムのドロップ率をサーバーで直接調整できるようにしました。アップデートなしでバランスが変わることがあり、変更は次のプレイから適用されます。',
      ],
      zh: [
        '敌人生命（整体倍率、每分钟增长率及各时段的增长阶段）和所有物品的掉落率现在可以在服务器上直接调整。平衡可能在不更新的情况下改变，改动从下一局开始生效。',
      ],
    },
  },
  {
    version: '0.76',
    date: '2026-10-20',
    changes: {
      ko: [
        '무작위 스킬이 다시 떨어집니다(처치의 0.25%). 주우면 슬롯머신이 아직 없는 스킬 중 하나를 고르고, 한 번 다시 돌릴 수 있습니다. 얻은 스킬은 보조 스킬이 되며, 보조 스킬은 3개까지 가질 수 있습니다.',
        '보조 스킬도 룬 끌로 강화 슬롯을 받아 룬을 장착할 수 있습니다.',
        '레벨업하면 메인 스킬과 보조 스킬 중 하나를 고른 뒤, 그 스킬의 공격력 또는 공격속도를 올립니다.',
        '스킬에 효과가 없는 룬은 장착할 수 없습니다. 장착한 룬은 뺄 수 없고 다른 룬으로 덮어씌우기만 할 수 있으며, 덮어씌운 룬은 사라집니다(두 번 눌러 확인).',
        '생존자에게 외형이 생겼습니다. 고른 메인 스킬에 따라 옷차림과 손에 든 무기가 달라집니다.',
      ],
      en: [
        'Random Skills drop again (0.25% of kills). Picked up, a slot machine picks one of the skills you don’t have, and you may spin it once more. The skill gained is a sub skill; you can hold up to 3.',
        'Sub skills can take rune slots from a Rune Chisel and wear runes too.',
        'On a level-up, pick the main skill or a sub skill, then raise its damage or its attack speed.',
        'A rune that does nothing for a skill can’t be set in it. A rune once set can’t be taken out, only overwritten by another — and the one overwritten is gone (press twice to confirm).',
        'The survivor now has a look: its clothes and what it holds follow the main skill chosen.',
      ],
      ja: [
        'ランダムスキルが再び落ちるようになりました（撃破の0.25%）。拾うとスロットマシンがまだ持っていないスキルから1つを選び、1回だけ回し直せます。得たスキルはサブスキルになり、サブスキルは3つまで持てます。',
        'サブスキルもルーンのノミで強化スロットを得て、ルーンを装着できます。',
        'レベルアップすると、メインスキルとサブスキルから1つを選び、そのスキルの攻撃力か攻撃速度を上げます。',
        'スキルに効果のないルーンは装着できません。装着したルーンは外せず、別のルーンで上書きするだけで、上書きされたルーンは消えます（2回押して確定）。',
        '生存者に外見が付きました。選んだメインスキルによって服装と手に持つ武器が変わります。',
      ],
      zh: [
        '随机技能重新掉落（击杀的 0.25%）。拾取后老虎机会从尚未拥有的技能中选出一个，可以重转一次。获得的技能成为副技能，副技能最多 3 个。',
        '副技能也可以用符文凿获得强化槽并装备符文。',
        '升级时先从主技能和副技能中选一个，再提升该技能的攻击力或攻击速度。',
        '对技能无效的符文无法装备。已装备的符文不能取下，只能用其他符文覆盖，被覆盖的符文会消失（按两次确认）。',
        '幸存者有了外观：服装和手中的武器随所选的主技能而变化。',
      ],
    },
  },
  {
    version: '0.75',
    date: '2026-10-20',
    changes: {
      ko: [
        '위력·신속·정밀·잔혹의 룬을 없앴습니다.',
        '추가 투사체는 이제 다른 적을 노리지 않고, 처음 쏘는 방향으로 부채꼴을 그리며 함께 날아갑니다.',
        '반복의 룬 추가: 스킬을 3번 시전하고, 피해 -60%.',
        '포격의 룬 추가: 플레이어 대신 포탑이 스킬을 시전합니다. 2초마다 발밑에 포탑을 설치하고, 포탑은 5초 동안 남습니다. 피해 -40%.',
        '분열의 룬: 투사체 +1, 피해 -40%.',
        '관통의 룬: 관통 +2, 관통할 때마다 피해가 30%씩 곱연산으로 줄어듭니다. 화염구에도 적용됩니다.',
        '연쇄의 룬: 화염구와 얼음창에도 적용됩니다. 적에게 맞은 투사체가 근처의 다음 적으로 방향을 틉니다.',
        '지속의 룬과 가속의 룬은 투사체 스킬의 사거리도 늘립니다.',
      ],
      en: [
        'The Runes of Power, Haste, Precision and Brutality are gone.',
        'Extra projectiles no longer aim at other enemies: they fly together in a fan around the first shot’s direction.',
        'New Rune of Repetition: casts the skill 3 times, damage -60%.',
        'New Rune of Bombardment: turrets cast the skill instead of you. One is set down at your feet every 2 seconds and lasts 5 seconds. Damage -40%.',
        'Rune of Splitting: +1 projectile, damage -40%.',
        'Rune of Piercing: +2 pierce, and each enemy passed through costs 30% of the damage, compounding. It now works on Fireball too.',
        'Rune of Chaining: now works on Fireball and Ice Spear — a shot that hits turns to the next enemy nearby.',
        'The Runes of Lingering and Velocity also lengthen a projectile skill’s range.',
      ],
      ja: [
        '威力・迅速・精密・残酷のルーンを削除しました。',
        '追加の投射物は他の敵を狙わず、最初に撃つ方向に扇状に一緒に飛ぶようになりました。',
        '反復のルーンを追加：スキルを3回発動し、ダメージ -60%。',
        '砲撃のルーンを追加：プレイヤーの代わりに砲台がスキルを発動します。2秒ごとに足元に砲台を設置し、砲台は5秒間残ります。ダメージ -40%。',
        '分裂のルーン：投射物 +1、ダメージ -40%。',
        '貫通のルーン：貫通 +2、貫通するたびにダメージが30%ずつ乗算で減ります。ファイアボールにも適用されます。',
        '連鎖のルーン：ファイアボールとアイススピアにも適用されます。命中した投射物が近くの次の敵へ向きを変えます。',
        '持続のルーンと加速のルーンは投射物スキルの射程も伸ばします。',
      ],
      zh: [
        '移除了威力、迅捷、精准、残酷符文。',
        '追加投射物不再瞄准其他敌人，而是沿第一发的方向呈扇形一起飞出。',
        '新增重复符文：技能施放 3 次，伤害 -60%。',
        '新增炮击符文：由炮台代替玩家施放技能。每 2 秒在脚下设置一个炮台，炮台持续 5 秒。伤害 -40%。',
        '分裂符文：投射物 +1，伤害 -40%。',
        '贯穿符文：贯穿 +2，每次贯穿伤害按乘算降低 30%。现在也适用于火球。',
        '连锁符文：现在也适用于火球和冰枪，命中的投射物会转向附近的下一个敌人。',
        '持续符文和加速符文也会增加投射物技能的射程。',
      ],
    },
  },
  {
    version: '0.74',
    date: '2026-10-20',
    changes: {
      ko: [
        '시작 스킬을 모든 스킬 중에서 고릅니다. 스킬 선택 창에서 돌아가기를 누르면 타이틀로 돌아가고, 넣었던 뼈다귀는 돌려받습니다.',
        '타이틀의 패시브가 없어졌습니다.',
        '룬이 생겼습니다. 스킬의 강화 슬롯에 룬을 장착하면 그 스킬에 효과가 붙습니다(피해, 공격속도, 투사체 추가, 관통, 연쇄, 범위, 지속시간, 치명타 확률, 치명타 피해, 투사체 속도 — 10종). 장착은 일시정지의 룬 화면에서 합니다.',
        '메인 스킬은 강화 슬롯 1개로 시작하고, 스킬마다 최대 4개까지 늘릴 수 있습니다.',
        '룬 끌이 생겼습니다. 주우면 고른 스킬에 강화 슬롯을 하나 더합니다.',
        '판 도중에 스킬이 떨어지지 않습니다. 무작위 스킬이 떨어지던 자리에 룬이 떨어지고, 우두머리와 도망자는 스킬 대신 룬을 반드시 남깁니다.',
      ],
      en: [
        'The starting skill is chosen from every skill. Back on the skill choice returns to the title, and the Bones you put in come back.',
        'The passive tree on the title is gone.',
        'Runes are new: set one in a skill’s rune slot and that skill gains its effect (damage, attack speed, extra projectile, pierce, chain, area, duration, crit chance, crit damage or projectile speed — 10 kinds). Runes are set from the Runes screen in the pause menu.',
        'The main skill starts with 1 rune slot, and any skill can have up to 4.',
        'The Rune Chisel is new: picked up, it adds a rune slot to the skill you choose.',
        'Skills no longer drop during a run. Runes drop where Random Skills used to, and bosses and fugitives always leave a rune instead of a skill.',
      ],
      ja: [
        '開始スキルをすべてのスキルから選べます。スキル選択画面で戻るを押すとタイトルに戻り、入れた骨は返ってきます。',
        'タイトルのパッシブがなくなりました。',
        'ルーンを追加しました。スキルの強化スロットにルーンを装着すると、そのスキルに効果が付きます（ダメージ、攻撃速度、投射物追加、貫通、連鎖、範囲、持続時間、クリティカル率、クリティカルダメージ、投射物速度 — 10種）。装着はポーズのルーン画面で行います。',
        'メインスキルは強化スロット1つで始まり、スキルごとに最大4つまで増やせます。',
        'ルーンのノミを追加しました。拾うと、選んだスキルに強化スロットを1つ加えます。',
        'プレイ中にスキルは落ちなくなりました。ランダムスキルが落ちていたところにルーンが落ち、ボスと逃亡者はスキルの代わりにルーンを必ず落とします。',
      ],
      zh: [
        '初始技能可以从所有技能中选择。在技能选择画面点返回会回到标题，放入的骨头会退还。',
        '标题画面的被动已移除。',
        '新增符文：在技能的强化槽中装入符文，该技能即获得效果（伤害、攻击速度、追加投射物、贯穿、连锁、范围、持续时间、暴击率、暴击伤害、投射物速度 — 共 10 种）。在暂停菜单的符文画面中装入。',
        '主技能初始有 1 个强化槽，每个技能最多可增加到 4 个。',
        '新增符文凿：拾取后为所选技能增加一个强化槽。',
        '当局中不再掉落技能。原先掉落随机技能的地方改为掉落符文，首领和逃亡者必定掉落符文而不是技能。',
      ],
    },
  },
  {
    version: '0.73',
    date: '2026-10-20',
    changes: {
      ko: ['구슬을 주우면 캐릭터 바로 위에 그 구슬의 색으로 획득했다고 표시됩니다. 한꺼번에 여러 개를 주우면 겹치지 않게 위로 쌓입니다.'],
      en: ['Picking up an orb now says so right above your character, in the orb’s own colour; several at once stack instead of overlapping.'],
      ja: ['オーブを拾うと、キャラクターのすぐ上にそのオーブの色で入手が表示されます。まとめて拾うと重ならないように上へ積み重なります。'],
      zh: ['拾取宝珠时，会在角色正上方以该宝珠的颜色显示获得提示；同时拾取多个时会向上叠放，不会重叠。'],
    },
  },
  {
    version: '0.72',
    date: '2026-10-20',
    changes: {
      ko: [
        '패시브 트리의 노드가 가로·세로로만 이어지도록 다시 배치했습니다. 방향키로 이어진 노드를 따라 움직일 수 있습니다.',
        '모든 플레이어가 패시브 포인트 15점을 가집니다. 계정 레벨·신성한 조각·골드는 없어졌고, 찍은 노드는 언제든 무료로 되돌릴 수 있습니다. 트리가 바뀌어 찍어 둔 노드는 초기화되었습니다.',
        '매 판 녹슨 검과 천옷을 입고 시작합니다.',
        '장비를 주우면 항상 착용·보관·버리기 세 버튼이 나옵니다. 보관함이 가득 차면 보관은 누를 수 없습니다.',
        '적이 장비를 떨어뜨릴 확률을 절반으로 줄였습니다(우두머리는 지금처럼 하나씩 남깁니다). 빈 장비 칸에 장비가 더 잘 나오던 보정은 없앴습니다.',
        '떨어진 장비가 마법·희귀 등급일 확률을 10% 낮췄습니다(마법 12.6%, 희귀 7.2%).',
        '전투 중 화면 오른쪽 아래에 가진 구슬의 개수가 종류별로 표시됩니다.',
      ],
      en: [
        'The passive tree’s nodes are laid out again so every link runs straight across or up and down; the arrow keys walk from node to linked node.',
        'Every player has 15 passive points. Account levels, Divine Shards and gold are gone, and a taken node can be taken back at any time for free. The tree changed, so taken nodes have been reset.',
        'Every run starts wearing a Rusty Sword and a Cloth Robe.',
        'Picking up gear always offers all three: wear, stash and drop. With the stash full, stash cannot be pressed.',
        'Enemies drop gear half as often (bosses still leave one each), and the boost for empty gear slots is gone.',
        'Dropped gear is Magic or Rare 10% less often (Magic 12.6%, Rare 7.2%).',
        'During a run, the orbs you hold are counted by kind at the bottom right of the screen.',
      ],
      ja: [
        'パッシブツリーのノードを、縦横にだけつながるように並べ直しました。矢印キーでつながったノードへ移動できます。',
        'すべてのプレイヤーがパッシブポイントを15点持ちます。アカウントレベル・神聖な欠片・ゴールドはなくなり、習得したノードはいつでも無料で取り消せます。ツリーが変わったため、習得済みのノードはリセットされました。',
        '毎回、錆びた剣と布の服を装備して始まります。',
        '装備を拾うと、いつも装備・保管・捨てるの3つのボタンが出ます。保管箱がいっぱいのときは保管を押せません。',
        '敵が装備を落とす確率を半分にしました（ボスはこれまで通り1つずつ落とします）。空いた装備枠に装備が出やすくなる補正はなくしました。',
        '落ちた装備がマジック・レアになる確率を10%下げました（マジック12.6%、レア7.2%）。',
        '戦闘中、画面右下に持っているオーブの数が種類ごとに表示されます。',
      ],
      zh: [
        '重新排列了被动树的节点，所有连接都只沿横竖方向；可以用方向键沿连接移动到相邻节点。',
        '所有玩家都拥有 15 点被动点数。账号等级、神圣碎片和金币已移除，已点亮的节点可以随时免费撤回。由于被动树改变，已点亮的节点已重置。',
        '每局都穿着生锈的剑和布衣开始。',
        '拾取装备时总会出现装备·保管·丢弃三个按钮。储物箱已满时无法点击保管。',
        '敌人掉落装备的几率减半（首领仍然各掉落一件），并移除了空装备栏更容易掉落装备的加成。',
        '掉落装备成为魔法、稀有等级的几率降低 10%（魔法 12.6%，稀有 7.2%）。',
        '战斗中，屏幕右下角会按种类显示持有的宝珠数量。',
      ],
    },
  },
  {
    version: '0.71',
    date: '2026-10-20',
    changes: {
      ko: [
        '패시브 트리를 새로 만들었습니다. 시작점에서 여섯 방향(전사·사냥꾼·원소술사·공허술사·수호자·암살자)으로 뻗고, 바깥쪽일수록 효과가 크며, 규칙을 바꾸는 키스톤이 있습니다.',
        '패시브 포인트는 판에서 모은 경험치가 쌓이는 계정 레벨에서 얻습니다. 찍은 노드는 신성한 조각 1개로 되돌릴 수 있고, 예전 패시브 랭크는 포인트로 돌려드렸습니다.',
        '장비는 이제 그 판에서만 씁니다. 매 판 녹슨 검 하나로 시작해 무기·방어구·장신구 세 칸을 채우고, 판이 끝나면 장비와 구슬은 사라집니다. 타이틀의 인벤토리와 판매는 없어졌고, 보관하던 장비와 구슬도 정리되었습니다.',
        '장비를 주우면 지금 착용한 것과 비교해 착용하거나 보관함(30칸)에 넣습니다. 일시정지의 장비 화면에서 착용·합성·구슬 사용·버리기를 할 수 있습니다.',
        '장비의 속성 줄 수는 등급이 정합니다: 일반 2줄, 마법 4줄, 희귀 6줄.',
        '장비 합성은 같은 장비 3개로 같은 부위의 한 티어 위 장비를 만들며, 항상 성공합니다. 1티어는 우두머리만 남기므로 2티어 장비는 합성할 수 없습니다.',
        '비어 있는 장비 칸이 있으면 적을 잡을 때 그 칸의 장비가 나오기 쉽고, 35마리 동안 나오지 않으면 다음에는 반드시 나옵니다. 보통 2분 안에 세 칸이 모두 찹니다.',
        '처음 2분 동안은 적이 더 띄엄띄엄 나오고, 이후 30초에 걸쳐 원래 속도로 돌아갑니다.',
        '구슬은 전투 중에 주워 바로 씁니다. 훨씬 자주 떨어지며(한 판에 변화 30·혼돈 10·각성 10·폭발 5·망고 3개쯤, 시험 적용), 이름표 없이 경험치 보석처럼 끌려오고 주우면 알림으로 알려 줍니다.',
        '하얀 망고는 더 이상 무적을 주지 않습니다. 공격속도와 이동속도 증가는 그대로입니다.',
        '랭킹 기록 검증을 한층 더 강화했습니다.',
      ],
      en: [
        'The passive tree is new: it branches six ways from the start (Warrior, Hunter, Elementalist, Voidcaller, Guardian, Assassin), grows stronger further out, and has keystones that change the rules.',
        'Passive points come from your account level, which every run’s experience adds to. A node can be taken back for 1 Divine Shard, and your old passive ranks have been given back as points.',
        'Gear now lasts one run. Every run starts with a Rusty Sword alone and fills three slots — weapon, armour, accessory — and its gear and orbs are gone when it ends. The title’s Inventory and selling are gone, and what was stored there has been cleared.',
        'Picking up gear shows it beside what you wear: wear it or put it in the stash (30 slots). The pause menu’s Gear screen wears, combines, uses orbs on and drops pieces.',
        'A piece’s grade decides its lines: Normal 2, Magic 4, Rare 6.',
        'Combining turns 3 of the same piece into one a tier better, of the same slot, and always works. Tier 1 comes only from bosses, so tier 2 pieces cannot be combined.',
        'While a gear slot is empty, kills are likelier to drop a piece for it, and after 35 kills without one the next is certain — all three slots usually fill within two minutes.',
        'Enemies come more sparsely for the first two minutes, then return to their usual pace over 30 seconds.',
        'Orbs are picked up and used during the run. They drop far more often (about 30 Transmutation, 10 Chaos, 10 Awakening, 5 Explosion and 3 Mango a run, on trial), carry no name on the ground, are drawn in like XP gems, and say so when picked up.',
        'The White Mango no longer makes you untouchable; its attack and move speed boost stays.',
        'Runs handed in to the ranking are checked more closely still.',
      ],
      ja: [
        'パッシブツリーを作り直しました。始点から6方向（戦士・狩人・元素術師・虚無術師・守護者・暗殺者）に伸び、外側ほど効果が大きく、ルールを変えるキーストーンがあります。',
        'パッシブポイントは、各プレイの経験値が貯まるアカウントレベルから得ます。取ったノードは神聖な欠片1個で戻せます。以前のパッシブランクはポイントとしてお返ししました。',
        '装備はそのプレイの間だけのものになりました。毎回錆びた剣1本で始めて武器・防具・装飾品の3枠を埋め、プレイが終わると装備とオーブは消えます。タイトルのインベントリと売却はなくなり、保管していた装備とオーブも整理されました。',
        '装備を拾うと装備中のものと比べ、装備するか保管箱（30枠）に入れます。ポーズの装備画面で装備・合成・オーブ使用・捨てるができます。',
        '装備の属性の行数は等級で決まります：ノーマル2行、マジック4行、レア6行。',
        '装備合成は同じ装備3つで同じ部位の1ティア上の装備を作り、必ず成功します。1ティアはボスだけが落とすため、2ティアの装備は合成できません。',
        '空いている装備枠があると、敵を倒したときにその枠の装備が出やすく、35体出なければ次は必ず出ます。たいてい2分以内に3枠すべてが埋まります。',
        '最初の2分間は敵がまばらに出て、その後30秒かけて元のペースに戻ります。',
        'オーブは戦闘中に拾ってすぐ使います。ずっと多く落ち（1プレイで変化30・混沌10・覚醒10・爆発5・マンゴー3個ほど、試験適用）、名前を出さずに経験値ジェムのように引き寄せられ、拾うと通知で知らせます。',
        '白いマンゴーは無敵を与えなくなりました。攻撃速度と移動速度の上昇はそのままです。',
        'ランキングに登録される記録の検証をさらに強化しました。',
      ],
      zh: [
        '被动树重新制作：从起点向六个方向（战士·猎人·元素师·虚空术士·守护者·刺客）延伸，越往外效果越强，并有改变规则的基石。',
        '被动点数来自账号等级，每局获得的经验都会累积到账号。已点的节点可用 1 个神圣碎片退回，以前的被动等级已作为点数返还。',
        '装备现在只属于当局。每局只带一把生锈的剑开始，填满武器·护甲·饰品三个栏位，一局结束后装备与宝珠都会消失。标题画面的背包与出售已移除，原先保管的装备和宝珠也已清理。',
        '拾取装备时会与当前装备对比，选择装备或放入储物箱（30 格）。在暂停菜单的装备画面中可以装备、合成、使用宝珠和丢弃。',
        '装备的属性条数由等级决定：普通 2 条、魔法 4 条、稀有 6 条。',
        '装备合成用 3 件相同装备制作同部位高一阶的装备，且必定成功。1 阶只有首领会掉落，因此 2 阶装备无法合成。',
        '有空装备栏时，击杀敌人更容易掉落该栏的装备，连续 35 只没有掉落时下一只必定掉落。通常 2 分钟内三个栏位都会装满。',
        '开局 2 分钟内敌人出现得更稀疏，之后在 30 秒内恢复到原来的速度。',
        '宝珠在战斗中拾取并立即使用。掉落频率大幅提高（每局约变化 30·混沌 10·觉醒 10·爆炸 5·芒果 3 个，试行），地上不再显示名称，会像经验宝石一样被吸过来，拾取时会有提示。',
        '白芒果不再提供无敌，攻击速度和移动速度的提升保持不变。',
        '进一步加强了对提交到排行榜的记录的验证。',
      ],
    },
  },
  {
    version: '0.70',
    date: '2026-10-20',
    changes: {
      ko: [
        '랭킹에 올라가는 기록의 검증을 강화했습니다.',
        '저장 데이터가 보호됩니다. 게임 밖에서 고친 이어하기 저장본은 불러오지 않고, 고친 패시브는 초기화됩니다.',
      ],
      en: [
        'Runs handed in to the ranking are checked more closely.',
        'Saved data is now protected: a saved run changed outside the game is not loaded, and passives changed that way start over.',
      ],
      ja: [
        'ランキングに登録される記録の検証を強化しました。',
        '保存データが保護されます。ゲームの外で書き換えた続きのデータは読み込まれず、書き換えたパッシブは初期化されます。',
      ],
      zh: [
        '加强了对提交到排行榜的记录的验证。',
        '存档数据受到保护：在游戏外修改过的继续存档不会被读取，修改过的被动会被重置。',
      ],
    },
  },
  {
    version: '0.69',
    date: '2026-10-20',
    changes: {
      ko: ['한 번 접속한 채로 판을 여러 번 하면, 화면 왼쪽 위의 효과 아이콘(무기 · 패시브 · 뼈다귀)이 첫 판의 것으로 남아 있던 문제를 고쳤습니다.'],
      en: ['Playing several runs in one visit no longer leaves the effect icons at the top left (weapon, passives, Bones) showing the first run’s.'],
      ja: ['一度の接続で何回も遊ぶと、画面左上の効果アイコン（武器 · パッシブ · 骨）が最初の回のまま残っていた問題を修正しました。'],
      zh: ['修复了在一次访问中连续游玩多局时，画面左上角的效果图标（武器 · 被动 · 骨头）一直显示第一局内容的问题。'],
    },
  },
  {
    version: '0.68',
    date: '2026-10-19',
    changes: {
      ko: ['타이틀 화면 빈 곳에 무지개색 안내문이 생겼습니다: 게임 갈아엎는 중.... ㅠㅜ'],
      en: ['The title screen now has a rainbow notice in its empty space: the game is being torn apart and rebuilt.... T_T'],
      ja: ['タイトル画面の空いた場所に虹色のお知らせが出ます：ゲームを作り直し中.... T_T'],
      zh: ['标题画面的空白处出现了彩虹色公告：游戏推倒重做中.... T_T'],
    },
  },
  {
    version: '0.67',
    date: '2026-10-19',
    changes: {
      ko: [
        '맵에 지나갈 수 없는 바위가 생겼습니다. 판마다 모양과 자리가 무작위로 정해지며, 생존자도 적도 통과하지 못합니다. 적은 바위를 돌아서 다가오고, 투사체는 바위 위로 날아가며, 아이템은 바위 위에 떨어지지 않습니다. 이어하기를 하면 같은 배치가 나옵니다.',
        '새로운 적 키메라가 추가되었습니다. 기행종처럼 뛰어다니며 우두머리처럼 사방으로 하얀 가시를 던지고, 체력은 우두머리와 같으며, 얼려도 멈추지 않습니다.',
        '14분이 되면 화면이 흔들리며 모든 적이 사라지고, 그때부터는 맵 한가운데에서 5초마다 키메라만 나타납니다.',
        '적이 처음 나오는 시간이 바뀌었습니다: 질주 30초, 거구·사수 1분, 기행종 1분 30초.',
        '사수가 투사체를 쏘기 시작하는 거리가 2배로 늘었습니다.',
      ],
      en: [
        'The map now has rocks nothing can pass through. Their shapes and places are new every run, and neither you nor an enemy can walk through them. Enemies walk round, shots fly over, and nothing drops onto one. A resumed run has the same rocks.',
        'New enemy: the Chimera. It hops like an Oddity, throws white thorns all around like a Boss, has a Boss’s health, and freezing does not stop it.',
        'At 14 minutes the screen shakes and every enemy vanishes; from then on only Chimeras come, one out of the middle of the map every 5 seconds.',
        'Enemies first appear at new times: Runners at 30s, Brutes and Shooters at 1 minute, Oddities at 1 minute 30s.',
        'Shooters start firing from twice as far away.',
      ],
      ja: [
        'マップに通り抜けられない岩ができました。形と場所は毎回ランダムで、生存者も敵も通れません。敵は岩を回り込んで近づき、投射物は岩の上を飛び、アイテムは岩の上には落ちません。続きから遊ぶと同じ配置になります。',
        '新しい敵キメラが追加されました。奇行種のように跳ね回り、ボスのように白い棘を四方に放ち、体力はボスと同じで、凍らせても止まりません。',
        '14 分になると画面が揺れてすべての敵が消え、それからはマップの中央から 5 秒ごとにキメラだけが現れます。',
        '敵が最初に現れる時間が変わりました：俊足 30 秒、巨漢・射手 1 分、奇行種 1 分 30 秒。',
        '射手が投射物を撃ち始める距離が 2 倍になりました。',
      ],
      zh: [
        '地图上出现了无法穿过的岩石。每局的形状和位置都是随机的，生存者和敌人都无法穿过。敌人会绕过岩石靠近，投射物从岩石上方飞过，物品不会掉在岩石上。继续游戏时岩石位置不变。',
        '新增敌人奇美拉。它像奇行种一样跳跃，像首领一样向四周射出白色尖刺，生命值与首领相同，冰冻也无法让它停下。',
        '到 14 分钟时画面震动、所有敌人消失，此后只会从地图中央每 5 秒出现一只奇美拉。',
        '敌人首次出现的时间改变：疾走者 30 秒，巨汉、射手 1 分钟，奇行种 1 分 30 秒。',
        '射手开始发射投射物的距离提高到 2 倍。',
      ],
    },
  },
  {
    version: '0.66',
    date: '2026-10-18',
    changes: {
      ko: [
        '시간에 따른 적 체력 증가 방식이 바뀌었습니다. 3분이 지나면 분당 체력 증가가 2배, 6분이 지나면 3배가 되고(현재 분당 +15.4% → +30.8% → +46.2%), 10분부터 증가가 5배로 뛰던 방식은 없어졌습니다. 중반은 더 단단해지고, 10분 이후의 급격한 벽은 완만해집니다.',
        '사수가 투사체를 쏘기 시작하는 거리가 1.5배로 늘었습니다.',
      ],
      en: [
        'Enemy health now rises differently over time: after minute 3 its rise per minute doubles, and after minute 6 it triples (currently +15.4% → +30.8% → +46.2% a minute), while the jump to five times the rise at minute 10 is gone. The middle of a run is tougher and the wall after ten minutes is gentler.',
        'Shooters start firing from 1.5 times as far away.',
      ],
      ja: [
        '時間による敵の体力の増え方が変わりました。3 分を過ぎると毎分の体力増加が 2 倍、6 分を過ぎると 3 倍になり（現在は毎分 +15.4% → +30.8% → +46.2%）、10 分から増加が 5 倍に跳ね上がる方式はなくなりました。中盤はより硬くなり、10 分以降の急な壁はなだらかになります。',
        '射手が投射物を撃ち始める距離が 1.5 倍になりました。',
      ],
      zh: [
        '敌人生命随时间增长的方式改变：过了第 3 分钟，每分钟的生命增长变为 2 倍，过了第 6 分钟变为 3 倍（当前为每分钟 +15.4% → +30.8% → +46.2%），第 10 分钟起增长变为 5 倍的方式已取消。中盘更耐打，10 分钟后的陡峭难度变得平缓。',
        '射手开始发射投射物的距离提高到 1.5 倍。',
      ],
    },
  },
  {
    version: '0.65',
    date: '2026-10-18',
    changes: {
      ko: [
        '어제의 랭킹에 내 순위도 표시됩니다(전날 기록한 계정 수 중 몇 위인지와 피해량).',
        '랭킹과 내 기록에 오르지 않는 판(개발자 도구를 썼거나 밸런스 실험 중인 판)은 이제 끝난 화면에 그 이유를 표시하고, 밸런스 실험 중이면 판을 시작할 때도 알려 줍니다.',
      ],
      en: [
        'Yesterday’s Ranking also shows your own place (out of how many accounts ran that day, with your damage).',
        'A run that goes on neither the ranking nor My runs (developer tools used, or a balance experiment on) now says why on its end screen, and a balance experiment is also mentioned as the run starts.',
      ],
      ja: [
        '昨日のランキングに自分の順位も表示されます（前日に記録したアカウント数のうち何位か、とダメージ）。',
        'ランキングと自分の記録に載らない回（開発者ツールを使った、またはバランス実験中の回）は、終了画面にその理由を表示し、バランス実験中なら回の開始時にも知らせます。',
      ],
      zh: [
        '昨日排行榜也会显示我的排名（在前一天有记录的账号中排第几，以及伤害）。',
        '不会登上排行榜和我的记录的对局（使用了开发者工具或处于平衡实验中）现在会在结束画面显示原因；处于平衡实验中时，开局时也会提示。',
      ],
    },
  },
  {
    version: '0.64',
    date: '2026-10-18',
    changes: {
      ko: [
        '매일 오전 5시 랭킹이 초기화된 뒤 처음 게임에 들어오면 전날 1·2·3위가 표시됩니다. 한 번 확인하면 그날은 다시 나오지 않으며, 로그인한 계정은 다른 기기에서도 다시 나오지 않습니다.',
      ],
      en: [
        'The first time you come in after the ranking resets each day at 05:00 (KST), the day before’s first, second and third are shown. Once seen it does not come back that day — and, signed in, not on your other devices either.',
      ],
      ja: [
        '毎日午前 5 時にランキングがリセットされた後、最初にゲームに入ると前日の 1・2・3 位が表示されます。一度確認するとその日は再表示されず、ログインしたアカウントでは他の端末でも表示されません。',
      ],
      zh: [
        '每天早上 5 点排行榜重置后首次进入游戏时，会显示前一天的第 1、2、3 名。查看过一次后当天不再显示；登录的账号在其他设备上也不会再显示。',
      ],
    },
  },
  {
    version: '0.63',
    date: '2026-10-18',
    changes: {
      ko: [
        '타격이 보이는 대로 맞습니다. 휘두른 범위가 적의 모습에 닿으면 맞으며, 몸집이 큰 우두머리를 중심까지 다가가야만 맞히던 문제가 사라졌습니다.',
        '저장된 판은 저장할 때의 무기로 이어집니다. 무기를 바꾸면 인벤토리 위쪽에 이어하기에 쓰일 무기가 함께 표시되고, 불러오기 정보에도 그 무기가 나옵니다. 바꾼 무기는 새 게임부터 쓰입니다.',
      ],
      en: [
        'Strike lands the way it looks: a swing that touches an enemy as drawn hits it, so a big Boss no longer has to be reached at its very middle.',
        'A saved run goes on with the weapon it was saved with. After a swap the inventory says which weapon Continue will use, and the saved run’s line names it too; the new weapon is used from the next new run.',
      ],
      ja: [
        '打撃が見た目どおりに当たります。振った範囲が敵の姿に触れれば当たり、大きなボスに中心まで近づかないと当たらなかった問題がなくなりました。',
        'セーブした回は保存時の武器で続きます。武器を替えるとインベントリの上部に続きで使われる武器が表示され、ロードの情報にもその武器が出ます。替えた武器は次の新しいゲームから使われます。',
      ],
      zh: [
        '打击按看到的范围命中：挥击碰到敌人的外形即可命中，不再需要贴近体型庞大的首领中心才能打中。',
        '存档的对局会用保存时的武器继续。更换武器后，物品栏上方会标明继续时使用的武器，读取存档的信息里也会显示；新武器从下一局新游戏开始使用。',
      ],
    },
  },
  {
    version: '0.62',
    date: '2026-10-18',
    changes: {
      ko: [
        '랭킹에 올리는 기록에 그 판의 내역(게임 버전, 적 종류별 처치 수, 뼈다귀, 장비, 스킬, 패시브)이 함께 저장됩니다. 다른 플레이어에게는 보이지 않으며, 비정상적인 기록을 가려내는 데만 쓰입니다.',
        '비슷한 시간 동안 버틴 다른 기록들과 크게 차이 나는 기록은 운영자가 확인한 뒤 랭킹에서 지울 수 있습니다.',
      ],
      en: [
        'A run put on the ranking now carries its detail (game version, kills by enemy kind, bones, weapon, skills, passives). It is never shown to other players and is used only to spot records that are out of line.',
        'A run far out of line with other runs of a like length can be checked and taken off the ranking by the operator.',
      ],
      ja: [
        'ランキングに登録する記録に、その回の内容（ゲームのバージョン、敵の種類ごとの撃破数、骨、装備、スキル、パッシブ）が一緒に保存されます。他のプレイヤーには表示されず、異常な記録を見分けるためだけに使われます。',
        '近い時間を生き延びた他の記録と大きくかけ離れた記録は、運営が確認したうえでランキングから削除できます。',
      ],
      zh: [
        '登上排行榜的记录会一并保存该局的详情（游戏版本、各类敌人的击杀数、骨头、装备、技能、被动）。其他玩家看不到，仅用于甄别异常记录。',
        '与相近时长的其他记录相差悬殊的记录，运营者确认后可从排行榜删除。',
      ],
    },
  },
  {
    version: '0.61',
    date: '2026-10-18',
    changes: {
      ko: [
        '치명타 피해가 1.3배에서 2배로 올랐습니다.',
        '장비의 피해 속성을 다시 맞췄습니다 — 강력·광포 +21/16/11/7/5%, 치명(기본 치명타 확률)·잔혹(치명타 피해) +90/72/54/36/24%(1티어부터).',
        '치명과 잔혹은 서로 곱해지므로 한 줄씩은 강력·광포보다 약하지만, 함께 갖추면 같은 티어의 강력·광포 조합과 비슷한 피해를 냅니다(1티어 3줄 기준 약 +72%). 지난 버전의 치명·잔혹 조합은 이보다 훨씬 강했습니다.',
      ],
      en: [
        'Critical hits now deal ×2 damage instead of ×1.3.',
        'Weapon damage lines are retuned — Mighty and Frenzied +21/16/11/7/5%, Deadly (base critical chance) and Cruel (critical damage) +90/72/54/36/24% (from tier 1).',
        'Deadly and Cruel multiply each other, so one line of either is weaker than Mighty or Frenzied, but together they do about what Mighty and Frenzied do at the same tier (about +72% for three tier-1 lines). Last version’s Deadly and Cruel pairing was far stronger than that.',
      ],
      ja: [
        'クリティカルダメージが 1.3 倍から 2 倍になりました。',
        '装備のダメージ属性を調整しました — 剛力・狂乱 +21/16/11/7/5%、致命（基本クリティカル率）・残酷（クリティカルダメージ）+90/72/54/36/24%（1 ティアから）。',
        '致命と残酷は互いに掛け合わさるため、1 行ずつでは剛力・狂乱より弱いですが、そろえると同じティアの剛力・狂乱の組み合わせと同程度のダメージになります（1 ティア 3 行で約 +72%）。前バージョンの致命・残酷の組み合わせはこれよりはるかに強力でした。',
      ],
      zh: [
        '暴击伤害由 1.3 倍提高到 2 倍。',
        '重新调整装备的伤害词缀：强力、狂乱 +21/16/11/7/5%，致命（基础暴击几率）、残酷（暴击伤害）+90/72/54/36/24%（从 1 阶起）。',
        '致命与残酷会相乘，单独一条不如强力、狂乱，但凑齐后与同阶的强力、狂乱组合伤害相近（1 阶 3 条约 +72%）。上个版本的致命与残酷组合远比这强。',
      ],
    },
  },
  {
    version: '0.60',
    date: '2026-10-18',
    changes: {
      ko: [
        '우두머리가 제단을 남길 확률이 100%에서 10%가 되었습니다. 고대 두개골로 우두머리가 쏟아지는 판에서 제단이 넘쳐나던 문제가 사라집니다.',
        '고대 두개골을 넣어도 제단이 부르는 희귀 적은 우두머리로 바뀌지 않고, 적힌 그대로 희귀 적으로 나옵니다(예전에는 몇 마리만 우두머리가 되고 나머지는 평범한 적이 됐습니다).',
        '기본 치명타 확률이 3%에서 20%로 올랐고, 장비의 강력·광포·치명·잔혹이 같은 티어끼리 비슷한 피해 기댓값(1티어부터 +15/12/9/6/4%)을 갖도록 다시 맞췄습니다 — 강력·광포 +15/12/9/6/4%, 치명(기본 치명타 확률) +265/210/160/105/70%, 잔혹 +80/64/48/32/21%.',
        '강력은 이제 장비 공격력만이 아니라 모든 스킬의 피해를 올립니다. 그래서 낮은 티어 장비에서도 적힌 만큼 강해집니다.',
        '아이템 필터에서 끈 아이템도 이제 떨어집니다. 바닥에서 보이지도 들리지도 않을 뿐, 밟거나 자석으로 그대로 얻습니다.',
        '저장했다 불러온 판에서 그 전까지의 가한 피해와 처치 수가 사라지던 문제를 고쳤습니다. 이제 판 전체가 결과·랭킹·골드에 반영됩니다.',
        '모바일 — 브라우저 주소창·툴바 뒤로 화면 아래가 가려지던 문제를 고치고, 버튼이 화면 가장자리에 붙지 않도록 화면 둘레에 여백을 두었습니다.',
      ],
      en: [
        'A Boss now leaves an altar 10% of the time instead of every time, so a run full of Ancient Skull Bosses is no longer buried in altars.',
        'An Ancient Skull no longer turns an altar’s rare pack into Bosses: the pack comes rare, as written (only a few used to become Bosses, the rest plain).',
        'The base critical chance goes from 3% to 20%, and a weapon’s Mighty, Frenzied, Deadly and Cruel lines are retuned so each rung adds about the same damage on average (+15/12/9/6/4% from tier 1): Mighty and Frenzied +15/12/9/6/4%, Deadly (base critical chance) +265/210/160/105/70%, Cruel +80/64/48/32/21%.',
        'Mighty now raises every skill’s damage rather than only the weapon’s attack, so it is worth what it says on a low-tier weapon too.',
        'Items switched off in the Item Filter now still drop: they are neither seen nor heard on the ground, and walking over them or a Magnet still picks them up.',
        'A resumed run no longer loses the damage and kills from before it was saved: the whole run counts towards the results, the ranking and the gold.',
        'Mobile — the bottom of the game no longer hides behind the browser’s bars, and the game keeps a margin from the screen’s edges so no button sits under them.',
      ],
      ja: [
        'ボスが祭壇を残す確率が 100% から 10% になりました。古代の頭蓋骨でボスが大量に出る回で祭壇があふれる問題がなくなります。',
        '古代の頭蓋骨を入れても、祭壇が呼ぶレア敵はボスに変わらず、書かれたとおりレア敵として出ます（以前は数体だけボスになり、残りは普通の敵になっていました）。',
        '基本クリティカル率が 3% から 20% に上がり、装備の剛力・狂乱・致命・残酷が同じティア同士で同程度のダメージ期待値（1 ティアから +15/12/9/6/4%）になるよう調整しました — 剛力・狂乱 +15/12/9/6/4%、致命（基本クリティカル率）+265/210/160/105/70%、残酷 +80/64/48/32/21%。',
        '剛力は装備の攻撃力だけでなく、すべてのスキルのダメージを上げるようになりました。低いティアの装備でも書かれたとおりに強くなります。',
        'アイテムフィルターでオフにしたアイテムも落ちるようになりました。床では見えず音もしませんが、踏むか磁石でそのまま拾えます。',
        'セーブして再開した回で、それまでの与ダメージと撃破数が消える問題を修正しました。回全体が結果・ランキング・ゴールドに反映されます。',
        'モバイル — 画面の下がブラウザのアドレスバーやツールバーの裏に隠れる問題を直し、ボタンが画面の端に付かないよう周囲に余白を設けました。',
      ],
      zh: [
        '首领留下祭坛的几率由 100% 改为 10%，用远古头骨刷出大量首领的对局里不再满地祭坛。',
        '放入远古头骨后，祭坛召唤的稀有敌人不再变成首领，而是照写的那样以稀有敌人出现（以前只有几只变成首领，其余变成普通敌人）。',
        '基础暴击几率由 3% 提高到 20%，并重新调整装备的强力、狂乱、致命、残酷，使同阶词缀的伤害期望相近（从 1 阶起 +15/12/9/6/4%）：强力、狂乱 +15/12/9/6/4%，致命（基础暴击几率）+265/210/160/105/70%，残酷 +80/64/48/32/21%。',
        '强力现在提高所有技能的伤害，而不只是装备的攻击力，低阶装备上也能发挥写明的效果。',
        '物品过滤中关闭的物品现在也会掉落：在地上既看不见也听不到，走过去或用磁铁照样拾取。',
        '修复读取存档后，存档前的造成伤害与击杀数消失的问题。现在整局都会计入结果、排行与金币。',
        '移动端 — 修复画面下方被浏览器地址栏与工具栏遮住的问题，并在画面四周留出边距，按钮不再贴在屏幕边缘。',
      ],
    },
  },
  {
    version: '0.59',
    date: '2026-10-18',
    changes: {
      ko: [
        '떨어지는 장비에 속성이 붙을 확률이 한 줄마다 60%가 되었습니다. 열에 여섯은 속성을 하나 이상 달고 나옵니다.',
        '체력 포션(강화를 모두 마친 스킬의 포션 효과 포함)은 장비로 늘어난 최대 체력까지 포함한 최종 최대 체력에 비례해 회복합니다.',
      ],
      en: [
        'Each modifier on a dropped weapon is now a 60% roll: six drops in ten carry at least one.',
        'Health potions (and the potion a fully upgraded skill turns into) now heal a share of your final max health, gear included.',
      ],
      ja: [
        '落ちる装備に属性が付く確率は 1 行ごとに 60% になりました。10 個のうち 6 個は属性を 1 つ以上持ちます。',
        '体力ポーション（強化しきったスキルのポーション効果を含む）は、装備で増えた分も含めた最終的な最大体力に比例して回復します。',
      ],
      zh: [
        '掉落装备每条词缀出现的几率改为 60%：十件里有六件至少带一条词缀。',
        '生命药水（含技能全部强化后的药水效果）改为按包含装备加成在内的最终最大生命值比例回复。',
      ],
    },
  },
  {
    version: '0.58',
    date: '2026-10-17',
    changes: {
      ko: [
        '떨어지는 장비에 속성이 붙을 확률이 한 줄마다 20%에서 70%로 올랐습니다. 이제 열에 일곱은 속성을 하나 이상 달고 나오고, 아홉에 하나꼴로 속성 6개가 모두 찬 장비가 나옵니다.',
      ],
      en: [
        'The chance of each modifier on a dropped weapon goes from 20% to 70% a line: seven drops in ten now carry at least one, and about one in nine comes out with all six.',
      ],
      ja: [
        '落ちる装備に属性が付く確率が 1 行ごとに 20% から 70% に上がりました。10 個のうち 7 個は属性を 1 つ以上持ち、およそ 9 個に 1 個は属性 6 つがすべて付いた装備です。',
      ],
      zh: [
        '掉落装备每条词缀出现的几率由 20% 提高到 70%：如今十件里有七件至少带一条词缀，约九件里就有一件六条词缀全满。',
      ],
    },
  },
  {
    version: '0.57',
    date: '2026-10-17',
    changes: {
      ko: [
        '제한이 없던 강화 선택지(투사체 속도 · 회전 속도 · 사정거리)도 스킬마다 최대 20회까지만 고를 수 있습니다.',
        '강화를 모두 마친 스킬의 레벨업이 체력 포션 효과로 바뀔 때, 플레이어 위에 「포션 효과!」와 회복량이 뜨고 초록 빛이 퍼지며, 어떤 스킬 때문인지 알림으로 알려 줍니다.',
      ],
      en: [
        'The upgrades that had no ceiling (shot speed, orbit speed, range) now stop at 20 picks per skill too.',
        'When a fully upgraded skill’s level-up turns into a health potion, “Potion!” and the health it gave rise over you in a green burst, and a toast names the skill.',
      ],
      ja: [
        '上限のなかった強化（投射物速度 · 回転速度 · 射程）も、スキルごとに最大 20 回までになりました。',
        '強化しきったスキルのレベルアップが体力ポーションの効果に変わるとき、プレイヤーの上に「ポーション効果！」と回復量が出て緑の光が広がり、どのスキルによるものか通知で知らせます。',
      ],
      zh: [
        '原本没有上限的强化（投射物速度 · 旋转速度 · 射程）也改为每个技能最多 20 次。',
        '技能全部强化后，升级改为生命药水效果时，玩家头上会出现「药水效果！」和回复量并扩散绿光，同时以通知说明是哪个技能。',
      ],
    },
  },
  {
    version: '0.56',
    date: '2026-10-17',
    changes: {
      ko: [
        '자석 — 줍는 순간 맵에 있는 모든 아이템과 경험치를 바로 획득합니다(끌어오던 도중 레벨업으로 멈추던 문제 해결). 아껴 둘 수 있는 하얀 망고 · 자석 · 포션 · 제단은 그대로 남습니다.',
        '한 장비 안의 같은 종류 속성은 곱하지 않고 더합니다. 최대 체력 +50%가 둘이면 +100%입니다.',
        '장비의 치명 속성은 기본 치명타 확률을 그 비율만큼 올립니다. 50%짜리가 둘이면 기본 치명타 확률의 2배입니다(예전에는 확률에 그대로 더해졌습니다).',
        '기기와 계정의 기록이 다를 때, 아래쪽 「이 기기의 기록 쓰기」 · 「계정의 기록 쓰기」 버튼 대신 기록 카드를 누르면 무엇이 사라지는지 알려 주는 확인 창이 한 번 더 뜹니다.',
        '하얀 망고를 먹으면 남은 시간이 플레이어를 둘러싼 고리로 표시됩니다.',
      ],
      en: [
        'Magnet — picking it up now collects every item and XP gem on the map at once (a level-up used to stall the pull). What you might save for later — White Mangos, Magnets, potions and altars — stays where it lies.',
        'Modifiers of one kind on one weapon now add up instead of multiplying: two of +50% health are +100%.',
        'A weapon’s Deadly lines now raise the base critical chance by that share of itself: two of 50% double it (they used to add straight onto the chance).',
        'When this device and your account hold different records, the Keep buttons at the bottom are gone: press a record card, and a confirm popup says what will be lost.',
        'While a White Mango lasts, a ring round you shows how much of it is left.',
      ],
      ja: [
        '磁石 — 拾った瞬間にマップ上のすべてのアイテムと経験値を手に入れます（引き寄せ中のレベルアップで止まる問題を修正）。取っておける白いマンゴー · 磁石 · ポーション · 祭壇はそのまま残ります。',
        '1 つの装備の同じ種類の属性は、掛け合わせずに足し合わせます。最大体力 +50% が 2 つなら +100% です。',
        '装備の致命属性は基本クリティカル率をその割合だけ上げます。50% が 2 つなら基本クリティカル率の 2 倍です（以前は確率にそのまま加算されていました）。',
        '端末とアカウントの記録が異なるとき、下の「この端末の記録を使う」・「アカウントの記録を使う」ボタンの代わりに、記録のカードを押すと何が失われるかを示す確認画面がもう一度出ます。',
        '白いマンゴーを食べると、残り時間がプレイヤーを囲む輪で表示されます。',
      ],
      zh: [
        '磁铁 — 拾取的瞬间就获得地图上所有物品与经验（修复了吸取途中因升级而停住的问题）。可以留着以后用的白芒果 · 磁铁 · 药水 · 祭坛会留在原地。',
        '同一件装备上同类词缀改为相加而非相乘：两条最大生命 +50% 即 +100%。',
        '装备的致命词缀改为按其比例提高基础暴击几率：两条 50% 即为基础暴击几率的 2 倍（以前是直接加到几率上）。',
        '本设备与账号的记录不同时，下方的「使用本设备的记录」·「使用账号的记录」按钮改为点选记录卡片，并再弹出一次确认窗口说明会丢失什么。',
        '吃下白芒果后，剩余时间会以环绕玩家的圆环显示。',
      ],
    },
  },
  {
    version: '0.55',
    date: '2026-10-17',
    changes: {
      ko: [
        '스킬 강화 선택지에 강화되는 능력치의 현재 값과 강화 후 값, 그 능력치를 지금까지 강화한 횟수와 최대 강화 횟수가 표시됩니다(최대가 없는 능력치는 「최대 제한 없음」).',
        '강화 선택지가 두 줄로 나뉘는 좁은 화면에서도 제목과 안내문을 가리지 않습니다.',
        '새 제단 — 기행종 20마리를 부르는 제단과, 도망자 3마리를 부르는 제단이 추가되었습니다.',
      ],
      en: [
        'Skill upgrade cards now show the stat’s current value and its value after the pick, and how many times it has been upgraded out of its maximum (or “no limit”).',
        'On a narrow screen, where the cards wrap onto two rows, they no longer cover the title and the hint.',
        'New altars: one calls up 20 Oddities, another 3 Runaways.',
      ],
      ja: [
        'スキル強化の選択肢に、強化される能力の現在値と強化後の値、その能力をこれまで強化した回数と最大強化回数が表示されます（上限のない能力は「上限なし」）。',
        '選択肢が 2 段になる狭い画面でも、タイトルと案内を覆わなくなりました。',
        '新しい祭壇 — 奇行種 20 体を呼ぶ祭壇と、逃亡者 3 体を呼ぶ祭壇が加わりました。',
      ],
      zh: [
        '技能强化选项现在会显示被强化属性的当前值和强化后的值，以及该属性已强化次数与最大强化次数（没有上限的属性显示「无上限」）。',
        '在选项分成两行的窄屏上，也不再遮住标题与提示。',
        '新祭坛 — 召唤 20 只奇行种的祭坛，以及召唤 3 名逃亡者的祭坛。',
      ],
    },
  },
  {
    version: '0.54',
    date: '2026-10-17',
    changes: {
      ko: [
        '인벤토리에서 구슬 버튼을 누르면 구슬 사용 창이 열립니다. 구슬의 모든 효과와 선택한 장비를 함께 보여 주고, 위쪽 줄에서 다른 구슬로 바꿀 수 있습니다.',
        '구슬 사용 창에서 사용할 때마다 결과를 알려 주고 바뀐 속성을 구슬 색으로 표시하며, 창이 닫히지 않아 계속 쓸 수 있습니다. 장비가 파괴되면 파괴 알림이 뜹니다.',
        '폭발의 구슬을 속성이 모두 1티어인 장비에 쓰면, 속성 하나가 장비에 없는 다른 1티어 속성으로 바뀝니다. 파괴 확률은 그대로이고 망고 상태도 똑같이 막아 줍니다.',
      ],
      en: [
        'An orb button in the Inventory now opens Use an Orb: every rule of the orb beside the selected weapon, with the row along the top to switch orbs.',
        'Each use there says what happened and lights the changed modifiers in the orb’s colour, and the window stays open for the next. A destroyed weapon gets a notice of its own.',
        'An Explosion Orb on a weapon whose modifiers are all tier 1 now swaps one for a different tier-1 modifier the weapon does not have. The destroy chance is the same, and Mango state guards it the same way.',
      ],
      ja: [
        'インベントリで球のボタンを押すと「球を使う」画面が開きます。球のすべての効果と選んだ装備を一緒に表示し、上の列でほかの球に切り替えられます。',
        '使うたびに結果を知らせ、変わった属性を球の色で示します。画面は閉じないので続けて使えます。装備が壊れたときは破壊の通知が出ます。',
        '属性がすべて 1 ティアの装備に爆発の球を使うと、属性 1 つが装備にない別の 1 ティア属性に変わります。破壊確率は同じで、マンゴー状態も同じように守ります。',
      ],
      zh: [
        '在背包中点宝珠按钮会打开「使用宝珠」窗口，一并显示宝珠的全部效果和所选装备，并可在上方一排切换其他宝珠。',
        '每次使用都会显示结果，并以宝珠颜色标出变化的词缀；窗口不会关闭，可以继续使用。装备被摧毁时会弹出摧毁提示。',
        '对词缀全为 1 阶的装备使用爆炸宝珠时，会把其中一条换成装备上没有的另一条 1 阶词缀。摧毁几率不变，芒果状态也同样能挡下。',
      ],
    },
  },
  {
    version: '0.53',
    date: '2026-10-17',
    changes: {
      ko: [
        '새 드랍 아이템 자석 — 어떤 적을 잡아도 하얀 망고와 같은 0.1% 확률로 떨어집니다. 주우면 그 순간 맵에 있는 모든 아이템과 경험치가 날아와 주워집니다(체력이 가득하면 포션은 남겨둡니다). 아이템 필터에서 끌 수 있습니다.',
        '망고 상태는 폭발의 구슬을 한 번 쓰면 결과와 상관없이 사라집니다. 그 한 번은 장비를 파괴하지 못합니다.',
      ],
      en: [
        'New drop: the Magnet — 0.1% off any kill, the same as the White Mango. Picking it up brings every item and XP gem on the map flying to you and collects them (a potion stays put while your health is full). It can be switched off in the item filter.',
        'Mango state is now spent by one Explosion Orb whatever it rolls, and that one cannot destroy the weapon.',
      ],
      ja: [
        '新しいドロップアイテム「磁石」 — どの敵からも白いマンゴーと同じ 0.1% の確率で落ちます。拾うとマップ上のすべてのアイテムと経験値が飛んできて拾われます（体力が満タンならポーションは残ります）。アイテムフィルターでオフにできます。',
        'マンゴー状態は爆発の球を 1 回使うと結果に関係なく消えます。その 1 回では装備は壊れません。',
      ],
      zh: [
        '新掉落物「磁铁」 — 击杀任何敌人都有与白芒果相同的 0.1% 几率掉落。拾取后，地图上的所有物品与经验都会飞来并被拾取（生命值满时药水会留在原地）。可在物品过滤中关闭。',
        '芒果状态在使用一次爆炸宝珠后无论结果如何都会消失，而那一次不会摧毁装备。',
      ],
    },
  },
  {
    version: '0.52',
    date: '2026-10-16',
    changes: {
      ko: [
        '타격의 아이콘이 검에서 주먹으로 바뀌어, 장착한 장비(검) 아이콘과 헷갈리지 않습니다.',
        '우두머리 머리 위 체력 숫자가 정수로만 표시됩니다.',
      ],
      en: [
        'Strike’s icon is now a fist instead of a sword, so it is not mistaken for your equipped sword.',
        'The Boss’s health count above its head shows whole numbers only.',
      ],
      ja: [
        '打撃のアイコンが剣から拳に変わり、装備中の剣のアイコンと紛らわしくなくなりました。',
        'ボスの頭上の体力の数字が整数だけで表示されます。',
      ],
      zh: [
        '打击的图标由剑改为拳头，不会再与装备中的剑图标混淆。',
        '首领头顶的生命值数字只显示整数。',
      ],
    },
  },
  {
    version: '0.51',
    date: '2026-10-16',
    changes: {
      ko: [
        '우두머리가 회색 거인이 되었고, 투사체를 쏠 때 화면 위에서 굴러가듯 돌지 않고 제자리에서 옆으로 한 바퀴 돌아섭니다(옆모습 → 뒷모습 → 반대쪽 옆모습 → 앞모습).',
        '전투 중 스킬 아이콘 왼쪽에 지금 받고 있는 효과(장비 · 패시브 · 뼈다귀 · 버프 · 디버프)가 아이콘으로 표시됩니다. 마우스를 올리면 내용을 볼 수 있습니다.',
        '저장된 게임이 있어도 장비를 바꿀 수 있습니다. 저장된 게임을 불러오면 그 게임을 시작할 때 장착했던 장비의 효과가 그대로 적용됩니다.',
        '설정에 효과음 음량이 추가되었습니다.',
        '낙뢰가 사거리 안에서 가장 가까운 적에게 떨어집니다.',
        '공허구체 — 구체는 최대 8개까지 늘어나고(장비로 늘어나는 구체 포함), 피해 배율이 1.2에서 1로 바뀌었습니다.',
      ],
      en: [
        'Bosses are now grey giants, and when they throw their bolts they turn round on the spot (side, back, other side, front) instead of rolling over on the screen.',
        'In combat, icons left of your skills show what is acting on you (gear, passives, Bones, buffs, debuffs). Hover over one to read it.',
        'You can swap your gear while a run is saved. Loading the saved run applies the gear it was started with.',
        'Settings now has an effects volume.',
        'Thunderstrike falls on the nearest enemy in range.',
        'Void Orb — at most 8 orbs (gear’s extra orb included), and its damage multiplier goes from 1.2 to 1.',
      ],
      ja: [
        'ボスが灰色の巨人になり、投射物を放つときは画面上で転がるように回らず、その場で横向きに一回転します（横顔 → 背中 → 反対の横顔 → 正面）。',
        '戦闘中、スキルアイコンの左に今受けている効果（装備・パッシブ・骨・バフ・デバフ）がアイコンで表示されます。マウスを重ねると内容を確認できます。',
        'セーブした回があっても装備を替えられます。セーブした回を再開すると、その回を始めたときの装備の効果がそのまま適用されます。',
        '設定に効果音の音量が加わりました。',
        '落雷が射程内でいちばん近い敵に落ちます。',
        '虚無球 — 球は最大 8 個まで（装備で増える球を含む）、ダメージ倍率が 1.2 から 1 になりました。',
      ],
      zh: [
        '首领变成灰色巨人，发射投射物时不再像在屏幕上翻滚那样旋转，而是原地转身一圈（侧面 → 背面 → 另一侧 → 正面）。',
        '战斗中，技能图标左侧会以图标显示当前受到的效果（装备・被动・骨头・增益・减益），鼠标悬停即可查看。',
        '有存档时也能更换装备。读取存档时，会沿用该局开局时所装备武器的效果。',
        '设置中新增音效音量。',
        '落雷会落在射程内最近的敌人身上。',
        '虚空球 — 最多 8 颗（含装备增加的球），伤害倍率由 1.2 改为 1。',
      ],
    },
  },
  {
    version: '0.50',
    date: '2026-10-16',
    changes: {
      ko: [
        '우두머리가 왕관을 쓴 뚱뚱한 거인이 되었습니다. 걸을 때 다리와 팔이 번갈아 움직이고, 투사체를 사방으로 쏠 때 제자리에서 한 바퀴 돕니다. 금색 테두리는 발밑의 금색 고리로 바뀌었습니다.',
        '전투 중 피해량 숫자에 소수점이 표시되지 않습니다.',
      ],
      en: [
        'Bosses are now fat, crowned giants. Their legs and arms swing as they walk, and they spin on the spot when they throw their ring of bolts. The gold frame is now a gold ring at their feet.',
        'Damage numbers in combat no longer show decimals.',
      ],
      ja: [
        'ボスが王冠をかぶった太った巨人になりました。歩くと脚と腕が交互に動き、投射物を全方向に放つときはその場で一回転します。金色の枠は足元の金色の輪に変わりました。',
        '戦闘中のダメージ表示に小数点が出なくなりました。',
      ],
      zh: [
        '首领变成了头戴王冠的胖巨人。行走时腿和手臂交替摆动，向四周发射投射物时会原地转一圈。金色边框改为脚下的金色光环。',
        '战斗中的伤害数字不再显示小数。',
      ],
    },
  },
  {
    version: '0.49',
    date: '2026-10-16',
    changes: {
      ko: [
        '패시브 트리를 마우스나 손가락으로 끌어 상하좌우로 옮길 수 있습니다. 마우스 휠로도 움직입니다. 노드는 끌지 않고 눌렀을 때만 선택됩니다.',
        '랭킹 표의 칸 사이 간격을 좁히고(트로피 칸은 그대로), 탭 · 초기화 시간 · 표 사이를 조금 더 띄웠습니다.',
      ],
      en: [
        'The passive tree can be dragged in any direction with the mouse or a finger, and moved with the mouse wheel. A node is picked only by a press that does not drag.',
        'The ranking table’s columns sit closer together (the cups column keeps its room), with a little more space between the tabs, the reset time and the table.',
      ],
      ja: [
        'パッシブツリーをマウスや指でドラッグして上下左右に動かせます。マウスホイールでも動きます。ノードはドラッグせずに押したときだけ選択されます。',
        'ランキング表の列の間隔を詰め（トロフィー列はそのまま）、タブ・リセット時刻・表の間を少し広げました。',
      ],
      zh: [
        '被动技能树可以用鼠标或手指向任意方向拖动，也可以用鼠标滚轮移动。只有不拖动地按下时才会选中节点。',
        '排行表的列间距缩小（奖杯列保持不变），标签、重置时间与表格之间的间距稍微加大。',
      ],
    },
  },
  {
    version: '0.48',
    date: '2026-10-16',
    changes: {
      ko: [
        '스킬 각성 레벨이 20에서 10으로 낮아졌습니다.',
        '연쇄번개의 각성 효과가 「남은 연쇄 횟수 1회당 피해 10% 증폭」으로 바뀌었습니다. 연쇄의 첫 타가 가장 세고, 마지막 타는 증폭이 없습니다. 이미 맞은 적에게 다시 연쇄하던 효과는 없어졌습니다.',
        '랭킹 화면을 정리했습니다. 순위 · 국가 · 이름 · 스킬 · 트로피 · 가한 피해가 같은 간격의 칸으로 나뉘고 칸마다 이름이 붙으며, 화면 요소 사이 간격이 넓어졌습니다.',
      ],
      en: [
        'Skills now awaken at level 10 instead of 20.',
        'Chain Lightning’s awakening is now "each strike deals 10% more for every jump still to come" — the first strike of an arc hits hardest and the last gets nothing extra. It no longer chains back to enemies it has already struck.',
        'The ranking screen is tidied up: place, flag, name, skill, cups and damage dealt are evenly spaced columns, each with a heading, and everything on the screen has more room.',
      ],
      ja: [
        'スキルの覚醒レベルが 20 から 10 に下がりました。',
        '連鎖雷の覚醒効果が「残り連鎖回数 1 回につきダメージ 10% 増幅」に変わりました。連鎖の最初の一撃が最も強く、最後の一撃は増幅されません。すでに当たった敵に再び連鎖する効果はなくなりました。',
        'ランキング画面を整理しました。順位・国・名前・スキル・トロフィー・与ダメージが等間隔の列に分かれて列ごとに見出しが付き、画面の要素の間隔が広がりました。',
      ],
      zh: [
        '技能觉醒等级由 20 降为 10。',
        '连锁闪电的觉醒效果改为「每剩余一次连锁，伤害提高 10%」— 连锁的第一击最强，最后一击没有加成。不再连锁回已经击中过的敌人。',
        '整理了排行界面：名次、国家、名字、技能、奖杯、造成伤害分成等间距的列并各有标题，界面元素之间的间距也加大了。',
      ],
    },
  },
  {
    version: '0.47',
    date: '2026-10-16',
    changes: {
      ko: [
        'PC에서 전체 랭킹이 몇 시간 동안 갱신되지 않던 문제를 고쳤습니다. 브라우저가 예전 랭킹을 붙들고 있었습니다.',
        '전체 랭킹에 금 트로피와 함께 일일 랭킹 2위 횟수(은 트로피 ×N)와 3위 횟수(동 트로피 ×N)가 표시되고, 시작 화면의 2위·3위 옆에도 은·동 트로피가 붙습니다. 지난 날들의 2위·3위도 함께 세었습니다.',
      ],
      en: [
        'Fixed the shared ranking not updating for hours on PC — the browser was holding on to an old board.',
        'Next to the gold cups, the shared ranking now shows how many days each account finished second (a silver cup ×N) and third (a bronze cup ×N), and 2nd and 3rd on the title wear silver and bronze cups. Past days’ second and third places are counted too.',
      ],
      ja: [
        'PC で全体ランキングが数時間更新されなかった問題を修正しました。ブラウザが古いランキングを保持していました。',
        '全体ランキングに金トロフィーと並んで、デイリーランキング 2 位の回数（銀トロフィー ×N）と 3 位の回数（銅トロフィー ×N）が表示され、タイトル画面の 2 位・3 位にも銀・銅のトロフィーが付きます。過去の日の 2 位・3 位も数えています。',
      ],
      zh: [
        '修复了 PC 上全部排行数小时不更新的问题 — 浏览器一直保留着旧的排行。',
        '全部排行在金奖杯旁新增每日排行第二名次数（银奖杯 ×N）与第三名次数（铜奖杯 ×N），标题画面的第 2、3 名旁也会显示银、铜奖杯。过去各天的第二、三名也已计入。',
      ],
    },
  },
  {
    version: '0.46',
    date: '2026-10-16',
    changes: {
      ko: [
        '패시브 화면이 트리로 바뀌었습니다. 포인트에서 두 갈래(피해 → 공격속도, 이동속도 → 행운)로 뻗고, 공격속도와 행운은 앞의 패시브에 1단계를 넣으면 열립니다. 이미 올린 단계는 그대로 남습니다.',
        '폭발의 구슬은 1티어 속성에는 쓰이지 않고, 성공하면 반드시 한 티어 높은 속성이 됩니다. 1티어 속성만 있는 장비에는 바를 수 없습니다.',
        '얼음창의 기본 사거리가 180에서 144로 줄고, 화염구의 기본 사거리가 100에서 120, 투사체 속도가 230에서 276으로 늘었습니다.',
        '아이템 획득 알림에서 「인벤토리에서 사용」 같은 안내 문구를 뺐습니다.',
      ],
      en: [
        'The Passives screen is now a tree. It branches from your points into two lines (Damage → Attack Speed, Move Speed → Luck); Attack Speed and Luck open once the passive before them has one rank. Ranks already bought stay.',
        'An Orb of Explosion no longer works on a tier-1 modifier, and a success always lands one tier higher. It cannot be used on a weapon whose modifiers are all tier 1.',
        'Ice Spear’s base range drops from 180 to 144; Fireball’s base range rises from 100 to 120 and its shot speed from 230 to 276.',
        'Pickup notices no longer add where to use the item (such as "use it from the Inventory").',
      ],
      ja: [
        'パッシブ画面がツリーになりました。ポイントから 2 本の枝（ダメージ → 攻撃速度、移動速度 → 幸運）に伸び、攻撃速度と幸運は手前のパッシブに 1 段階入れると開きます。上げ済みの段階はそのまま残ります。',
        '爆発の球は 1 ティアの属性には使われず、成功すると必ず 1 ティア上の属性になります。1 ティアの属性しかない装備には使えません。',
        '氷槍の基本射程が 180 から 144 に、火炎球の基本射程が 100 から 120、投射物速度が 230 から 276 になりました。',
        'アイテム獲得の通知から「インベントリで使用」などの案内を外しました。',
      ],
      zh: [
        '被动界面改为技能树。从点数分出两条分支（伤害 → 攻击速度，移动速度 → 幸运）；攻击速度和幸运在前一个被动投入 1 阶后开启。已投入的阶数保持不变。',
        '爆炸之球不再作用于 1 阶词缀，成功时必定升高一阶。词缀全为 1 阶的装备无法使用。',
        '冰枪的基础射程由 180 降为 144；火球的基础射程由 100 提高到 120，投射物速度由 230 提高到 276。',
        '物品获得提示不再附带「在背包中使用」等说明。',
      ],
    },
  },
  {
    version: '0.45',
    date: '2026-10-16',
    changes: {
      ko: [
        '전체 랭킹에 그 판을 시작할 때 고른 스킬 아이콘과, 계정마다 역대 일일 랭킹 1위를 한 횟수(트로피 ×N)가 표시됩니다. 하루가 끝날 때마다 그날의 1위에게 1회가 더해집니다.',
      ],
      en: [
        'The shared ranking now shows the skill each run started on, and how many days each account has finished first (a cup ×N). Each day’s first place is added when the day ends.',
      ],
      ja: [
        '全体ランキングに、その回の最初に選んだスキルのアイコンと、アカウントごとの歴代デイリーランキング 1 位の回数（トロフィー ×N）が表示されます。1 日が終わるたびに、その日の 1 位に 1 回加わります。',
      ],
      zh: [
        '全部排行现在会显示该局开局所选技能的图标，以及每个账号历来获得每日排行第一的次数（奖杯 ×N）。每天结束时，当天的第一名会加一次。',
      ],
    },
  },
  {
    version: '0.44',
    date: '2026-10-16',
    changes: {
      ko: [
        '장비 합성에 성공하면 인벤토리 커서가 결과물로 옮겨 가고, 합성에 실패하거나 장비를 판 뒤에는 첫 칸으로 돌아가지 않고 원래 자리에 머뭅니다.',
        '공허구체 — 한 구체가 같은 적을 연달아 때리지는 않지만, 구체마다 따로 피해를 줍니다.',
        '얼음창에 투사체 속도 강화가 생기고, 관통은 최대 5까지 올라갑니다. 낙뢰의 사거리 강화는 없어졌습니다.',
        '낙뢰의 각성 효과가 「적을 처치하면 반드시 다시 떨어짐」으로 바뀌었습니다.',
      ],
      en: [
        'After a successful combine the Inventory cursor moves onto the new sword; after a failed combine or a sale it stays where it was instead of jumping to the first cell.',
        'Void Orb — one orb still does not hit the same enemy twice in a row, but every orb deals its own damage.',
        'Ice Spear gains a shot-speed upgrade, and its pierce now goes up to 5. Thunderstrike no longer offers range.',
        'Thunderstrike’s awakening is now "a kill always calls down another bolt".',
      ],
      ja: [
        '装備合成に成功するとインベントリのカーソルが完成品に移り、合成に失敗したときや売ったあとは最初のマスに戻らず元の位置に残ります。',
        '虚無球 — 1 つの球が同じ敵を続けて打つことはありませんが、球ごとにそれぞれダメージを与えます。',
        '氷槍に投射物速度の強化が加わり、貫通は最大 5 までになりました。落雷の射程強化はなくなりました。',
        '落雷の覚醒効果が「敵を倒すと必ずもう一度落ちる」に変わりました。',
      ],
      zh: [
        '装备合成成功后背包光标会移到成品上；合成失败或出售后，光标留在原位，不再跳回第一格。',
        '虚空球 — 同一颗球不会连续击中同一敌人，但每颗球都会各自造成伤害。',
        '冰枪新增投射物速度强化，贯穿最多 5。落雷不再提供射程强化。',
        '落雷的觉醒效果改为“击杀敌人时必定再次落下”。',
      ],
    },
  },
  {
    version: '0.43',
    date: '2026-10-16',
    changes: {
      ko: [
        '새 구슬 망고의 구슬 — 모든 적에게서 0.01%(폭발의 구슬의 10분의 1) 확률로 떨어집니다. 장비에 바르면 망고 상태가 되어, 구슬로 인한 파괴를 한 번 막고 사라집니다. 막을 때는 장비가 그대로 남습니다.',
        '망고 상태인 장비는 인벤토리 칸 구석에 망고가 붙고, 이름 아래에 망고 상태가 표시됩니다.',
      ],
      en: [
        'New orb, the Mango Orb — drops from any enemy at 0.01%, a tenth of the Explosion Orb. It puts a weapon in Mango state, which stops one orb from destroying it and is then spent; the weapon is left as it was.',
        'A weapon in Mango state wears a mango in the corner of its Inventory cell, and says so under its name.',
      ],
      ja: [
        '新しい球「マンゴーの球」— すべての敵から 0.01%（爆発の球の 10 分の 1）の確率で落ちます。装備に使うとマンゴー状態になり、球による破壊を 1 回防いで消えます。防いだときは装備がそのまま残ります。',
        'マンゴー状態の装備は、インベントリのマスの隅にマンゴーが付き、名前の下にマンゴー状態と表示されます。',
      ],
      zh: [
        '新宝珠「芒果宝珠」— 所有敌人都有 0.01%（爆炸宝珠的十分之一）几率掉落。用在装备上会进入芒果状态，抵挡一次宝珠造成的摧毁后消失，装备保持原样。',
        '处于芒果状态的装备会在背包格子角落显示芒果，并在名称下方标示芒果状态。',
      ],
    },
  },
  {
    version: '0.42',
    date: '2026-10-16',
    changes: {
      ko: [
        '장비 버리기가 팔기로 바뀌었습니다. 녹슨 검 100 · 무쇠 검 200 · 강철 검 300 · 룬 각인 검 400 · 오니고로시 500골드이고, 속성 하나마다 그 값의 10%가 더해집니다.',
        '전투 중 안내(아이템 획득, 우두머리 등장 등)가 화면 오른쪽 위의 알림으로 바뀌었습니다. 알림은 2초 동안 보이고, 5개가 넘으면 오래된 것부터 사라집니다.',
      ],
      en: [
        'Discarding a sword is now selling it: Rusty Sword 100, Iron Sword 200, Steel Sword 300, Runed Sword 400, Onigoroshi 500 gold, plus 10% of that for each affix.',
        'Messages during a run (pickups, a Boss arriving and so on) are now notices in the top-right corner. Each stays 2 seconds, and past 5 the oldest goes first.',
      ],
      ja: [
        '装備の「捨てる」が「売る」になりました。錆びた剣 100 · 鉄の剣 200 · 鋼の剣 300 · ルーンの剣 400 · 鬼殺し 500 ゴールドで、属性 1 つにつきその 10% が加わります。',
        '戦闘中の案内（アイテム入手、ボス出現など）が画面右上の通知になりました。通知は 2 秒間表示され、5 件を超えると古いものから消えます。',
      ],
      zh: [
        '装备「丢弃」改为「出售」：生锈的剑 100 · 铁剑 200 · 钢剑 300 · 符文剑 400 · 鬼杀 500 金币，每条词缀再加其 10%。',
        '战斗中的提示（获得物品、首领出现等）改为画面右上角的通知。每条显示 2 秒，超过 5 条时最旧的先消失。',
      ],
    },
  },
  {
    version: '0.41',
    date: '2026-10-16',
    changes: {
      ko: [
        '기행종이 훨씬 위협적이 되었습니다 — 점프 거리가 5배(266px), 속도가 3배(420)로 늘었고, 플레이어가 점프 한 번 거리 안에 들어오면 곧장 플레이어에게 뛰어듭니다.',
      ],
      en: [
        'The Oddity is a real threat now — each hop goes five times as far (266px) and three times as fast (420), and once you are within one hop it leaps straight at you.',
      ],
      ja: [
        '奇行種がはるかに危険になりました — 跳躍距離が 5 倍（266px）、速さが 3 倍（420）になり、1 回の跳躍距離に入るとまっすぐプレイヤーへ飛びかかります。',
      ],
      zh: [
        '奇行种变得危险多了 — 跳跃距离变为 5 倍（266px）、速度变为 3 倍（420），一旦进入一次跳跃的距离就会直扑玩家。',
      ],
    },
  },
  {
    version: '0.40',
    date: '2026-10-16',
    changes: {
      ko: [
        '새 적 기행종 — 체력은 일반 적과 같지만, 이리저리 무작위로 점프하다가 이따금 질주보다 조금 느린 속도로 플레이어에게 곧장 뛰어듭니다. 45초부터 나타납니다.',
        '강화를 모두 마친 스킬은 레벨업하거나 다시 주우면 체력 포션 하나만큼 회복됩니다. 메인 스킬을 다 강화해도 레벨업이 다른 스킬로 넘어가지 않습니다.',
        '공허구체 각성의 끌어당기기가 약해지고, 구체가 아니라 플레이어 쪽으로 끌어당깁니다.',
      ],
      en: [
        'New enemy, the Oddity — a plain enemy’s health, but it hops about at random and now and then hops straight at you, a little slower than a Runner. It appears from 45 seconds.',
        'A skill with every upgrade taken heals you a potion’s worth on a level-up or a pickup. Once the main skill is maxed, level-ups no longer move on to another skill.',
        'Void Orb’s awakening pulls more gently, and toward you rather than onto an orb.',
      ],
      ja: [
        '新しい敵「奇行種」— 体力は雑兵と同じですが、でたらめに跳ね回り、ときどき俊足より少し遅い速さでこちらへ一気に跳んできます。45 秒から現れます。',
        '強化をすべて終えたスキルは、レベルアップや再取得のときに回復ポーション 1 つ分回復します。メインスキルを強化しきっても、レベルアップがほかのスキルに移らなくなりました。',
        '虚無球の覚醒の引き寄せが弱まり、球ではなくプレイヤーのほうへ引き寄せます。',
      ],
      zh: [
        '新敌人「奇行种」— 生命与杂兵相同，却会毫无规律地四处跳跃，偶尔以略慢于疾走者的速度猛地朝你跳来。从 45 秒开始出现。',
        '已全部强化的技能在升级或再次拾取时，改为恢复一瓶生命药水的生命。主技能强化完毕后，升级不再转到其他技能。',
        '虚空球觉醒的吸引变弱，并且改为拉向玩家而不是拉向球体。',
      ],
    },
  },
  {
    version: '0.39',
    date: '2026-10-16',
    changes: {
      ko: [
        '밸런스 수치를 업데이트 없이 서버에서 조정할 수 있게 되었습니다. 조정된 값은 진행 중인 판에는 영향을 주지 않고, 다음 판부터 적용됩니다.',
      ],
      en: [
        'Balance numbers can now be adjusted on the server without an update. A change never touches a run in progress; it applies from your next run.',
      ],
      ja: [
        'バランスの数値をアップデートなしでサーバーから調整できるようになりました。調整は進行中の回には影響せず、次の回から適用されます。',
      ],
      zh: [
        '现在无需更新即可在服务器上调整平衡数值。调整不会影响正在进行的一局，从下一局开始生效。',
      ],
    },
  },
  {
    version: '0.38',
    date: '2026-10-16',
    changes: {
      ko: [
        '레벨업은 이제 판을 시작할 때 고른 메인 스킬만 강화합니다. 게임 도중 다른 스킬을 주워도 메인 스킬이 바뀌지 않습니다. 메인 스킬의 강화를 모두 마친 뒤에만 다른 스킬로 넘어갑니다.',
        '스킬 각성 — 스킬이 20레벨이 되면 화려한 연출과 함께 각성해 효과가 하나 더 붙고, 아이콘이 금테로 바뀝니다. 타격: 공격 범위 안의 적 투사체도 파괴 · 화염구: 터진 자리에 5초 동안 화염지대(초당 화염구 피해의 20%) · 연쇄번개: 이미 맞은 적에게도 다시 연쇄 · 얼음창: 이미 냉각된 적을 맞히면 0.1초 동안 얼어붙음 · 공허구체: 주변 적을 천천히 끌어당김 · 낙뢰: 한 번에 2개씩.',
        '새 뼈다귀 척추 — 그 판의 희귀 적 등장 확률이 2배가 됩니다. 한 판에 하나만 넣을 수 있고, 모든 적에게서 0.1% 확률로 떨어집니다.',
      ],
      en: [
        'Level-ups now upgrade only your main skill, the one you picked at the start of the run. Picking up another skill mid-run no longer changes it; levels go to other skills only once the main one has every upgrade.',
        'Awakening — a skill that reaches level 20 awakens with a burst of fanfare, gains one more effect and gets a gold-edged icon. Strike: also destroys enemy projectiles within reach · Fireball: leaves a fire zone for 5s where it bursts (20% of its damage per second) · Chain Lightning: can chain back to enemies already struck · Ice Spear: freezes an already chilled enemy for 0.1s · Void Orb: slowly pulls nearby enemies in · Thunderstrike: 2 bolts at once.',
        'New bone, the Spine — rare enemies are twice as likely that run. One per run; it drops from any enemy at 0.1%.',
      ],
      ja: [
        'レベルアップは、回の最初に選んだメインスキルだけを強化するようになりました。途中でほかのスキルを拾ってもメインスキルは変わりません。メインスキルの強化をすべて終えてから、ほかのスキルに移ります。',
        'スキル覚醒 — スキルが 20 レベルになると派手な演出とともに覚醒し、効果が 1 つ増え、アイコンが金色の枠になります。打撃: 攻撃範囲内の敵の投射物も破壊 · 火球: 爆発した場所に 5 秒間の炎の地帯（毎秒 火球ダメージの 20%） · 連鎖雷: すでに当たった敵にも再び連鎖 · 氷槍: すでに冷却された敵に当たると 0.1 秒凍りつく · 虚無球: 周りの敵をゆっくり引き寄せる · 落雷: 一度に 2 本。',
        '新しい骨「脊椎」— その回のレア敵の出現確率が 2 倍になります。1 回に 1 つだけ入れられ、すべての敵から 0.1% の確率で落ちます。',
      ],
      zh: [
        '升级现在只强化开局所选的主技能。中途拾取其他技能不会改变主技能；主技能的强化全部完成后才会转到其他技能。',
        '技能觉醒 — 技能达到 20 级时伴随华丽演出觉醒，额外获得一个效果，图标变为金框。打击: 同时摧毁攻击范围内的敌方投射物 · 火球: 在爆炸处留下持续 5 秒的火焰地带（每秒火球伤害的 20%） · 连锁闪电: 可以再次连锁已击中过的敌人 · 冰枪: 命中已被冷却的敌人时冻结 0.1 秒 · 虚空球: 缓慢吸引周围的敌人 · 落雷: 一次 2 道。',
        '新骨头「脊椎」— 该局稀有敌人出现几率变为 2 倍。每局只能放入一个，所有敌人都有 0.1% 几率掉落。',
      ],
    },
  },
  {
    version: '0.37',
    date: '2026-10-16',
    changes: {
      ko: [
        '장비마다 그림이 달라졌습니다 — 녹슨 검·무쇠 검·강철 검·룬 각인 검·오니고로시를 인벤토리와 바닥, 필터에서 그림만 보고 구별할 수 있습니다.',
        '장비 합성 연출이 약 5초에서 2초 남짓으로, 구슬 사용 연출도 더 짧아졌습니다.',
      ],
      en: [
        'Every sword has its own picture now — the Rusty, Iron, Steel and Runed Swords and Onigoroshi can be told apart at a glance in the Inventory, on the ground and in the Filter.',
        'Combining swords now takes a little over 2 seconds instead of about 5, and spending an orb is quicker too.',
      ],
      ja: [
        '装備ごとに絵が変わりました — 錆びた剣・鉄の剣・鋼の剣・ルーンの剣・鬼殺しを、インベントリ・地面・フィルターで絵だけで見分けられます。',
        '装備合成の演出が約 5 秒から 2 秒あまりに、球を使う演出も短くなりました。',
      ],
      zh: [
        '每种装备都有了自己的图标 — 在背包、地面和过滤中一眼就能分辨生锈的剑、铁剑、钢剑、符文剑和鬼杀。',
        '装备合成的演出从约 5 秒缩短到 2 秒多，使用宝珠的演出也更短了。',
      ],
    },
  },
  {
    version: '0.36',
    date: '2026-10-16',
    changes: {
      ko: [
        '시작 화면에 전체 랭킹 3위까지 표시됩니다. 1위는 트로피와 함께 금빛으로 빛나고 반짝이며, 2·3위는 그 아래 줄에 나옵니다. 누르면 랭킹 화면이 열립니다.',
      ],
      en: [
        'The title screen now shows the top three of the shared ranking. First place shines in gold with a cup and sparks; second and third sit on the line below. Tap them to open the ranking.',
      ],
      ja: [
        'タイトル画面に全体ランキングの 3 位までが表示されます。1 位はトロフィーとともに金色に輝き、2・3 位はその下の行に並びます。押すとランキング画面が開きます。',
      ],
      zh: [
        '标题画面会显示全部排行的前三名。第一名带着奖杯闪耀金光，第二、三名在下一行。点击即可打开排行榜。',
      ],
    },
  },
  {
    version: '0.35',
    date: '2026-10-15',
    changes: {
      ko: [
        '아이템 필터 — 시작 화면 모서리의 필터에서 아이템마다 켜고 끌 수 있습니다. 끈 아이템은 게임에서 떨어지지 않습니다. 장비는 등급(일반·마법·희귀)과 종류가 모두 켜져 있어야 떨어집니다.',
        '폭발의 구슬이 우두머리뿐 아니라 모든 적에게서 0.1% 확률로 떨어집니다.',
        '갈비뼈도 모든 적에게서 혼돈의 구슬과 같은 0.1% 확률로 떨어집니다.',
        '변화의 구슬 드랍률이 0.5%, 혼돈의 구슬이 0.1%로 바뀌었습니다.',
        '카카오 로그인을 없앴습니다.',
      ],
      en: [
        'Item Filter — Filter in the corner of the title screen switches each kind of drop on or off. Anything switched off never drops in a run. A weapon drops only when both its rarity (Normal, Magic, Rare) and its kind are on.',
        'The Explosion Orb now drops from any enemy at 0.1%, not only from Bosses.',
        'The Rib now drops from any enemy too, at the same 0.1% as the Chaos Orb.',
        'The Transmutation Orb drops 0.5% of the time and the Chaos Orb 0.1%.',
        'Kakao sign-in has been removed.',
      ],
      ja: [
        'アイテムフィルター — タイトル画面の隅のフィルターでアイテムごとにオン・オフできます。オフにしたアイテムはゲームで落ちません。装備は等級（ノーマル・マジック・レア）と種類の両方がオンのときだけ落ちます。',
        '爆発の球がボスだけでなく、すべての敵から 0.1% の確率で落ちるようになりました。',
        '肋骨もすべての敵から、混沌の球と同じ 0.1% の確率で落ちます。',
        '変化の球のドロップ率が 0.5%、混沌の球が 0.1% になりました。',
        'Kakao ログインをなくしました。',
      ],
      zh: [
        '物品过滤 — 在标题画面角落的过滤中可以逐项开关物品。关闭的物品不会在游戏中掉落。装备需等级（普通·魔法·稀有）和种类都开启才会掉落。',
        '爆炸宝珠现在不只首领，所有敌人都会以 0.1% 几率掉落。',
        '肋骨也会从所有敌人身上以与混沌宝珠相同的 0.1% 几率掉落。',
        '变化宝珠的掉落率改为 0.5%，混沌宝珠改为 0.1%。',
        '移除了 Kakao 登录。',
      ],
    },
  },
  {
    version: '0.34',
    date: '2026-10-15',
    changes: {
      ko: [
        '게임을 켜 둔 채로 새 버전이 나오면, 타이틀 화면에 있을 때 자동으로 업데이트됩니다. 진행 중인 판이나 열려 있는 창은 건드리지 않고, 판이 끝나 타이틀로 돌아오면 그때 적용됩니다.',
      ],
      en: [
        'If a new version comes out while the game is open, it updates itself on the title screen. A run in progress or an open screen is never interrupted — it is applied when you are back on the title.',
      ],
      ja: [
        'ゲームを開いたまま新しいバージョンが出ると、タイトル画面にいるときに自動で更新されます。進行中の回や開いている画面には触れず、タイトルに戻ったときに適用されます。',
      ],
      zh: [
        '游戏开着时若有新版本，会在标题画面自动更新。不会打断正在进行的一局或打开的画面，回到标题画面时才会应用。',
      ],
    },
  },
  {
    version: '0.33',
    date: '2026-10-15',
    changes: {
      ko: [
        '전체 랭킹이 매일 오전 5시(한국 시간)에 초기화됩니다. 랭킹 화면에 초기화까지 남은 시간이 표시됩니다. 내 기록은 초기화되지 않습니다.',
        '오니고로시의 고정 속성이 흡혈에서 \'30% 확률로 적의 투사체를 막아냄\'으로 바뀌었습니다.',
        '모든 무기의 기본 공격력이 절반이 되었습니다 — 녹슨 검 5 · 무쇠 검 10 · 강철 검 15 · 룬 각인 검 20 · 오니고로시 25.',
        '패시브의 피해와 공격속도가 포인트당 +10%에서 +3%로 바뀌었습니다.',
        '하얀 망고의 드랍률이 0.1%로 내려가고, 희귀 적·우두머리·갈비뼈로 오르지 않습니다.',
        '거미줄이 10초 동안만 남고, 더 옅게 보입니다.',
      ],
      en: [
        'The shared ranking now starts over every day at 05:00 Korea time, and the ranking screen counts down to it. My runs are not reset.',
        'Onigoroshi’s implicit is now "30% chance to block enemy projectiles" instead of life leech.',
        'Every weapon’s base attack is halved — Rusty Sword 5, Iron Sword 10, Steel Sword 15, Runed Sword 20, Onigoroshi 25.',
        'The Damage and Attack Speed passives give +3% a point instead of +10%.',
        'The White Mango drops 0.1% of the time, and rares, bosses and Ribs no longer raise it.',
        'Webs last only 10 seconds and are fainter.',
      ],
      ja: [
        '全体ランキングが毎日 5:00（韓国時間）にリセットされ、ランキング画面にリセットまでの残り時間が表示されます。自分の記録はリセットされません。',
        '鬼殺しの固定属性が吸血から「30% の確率で敵の投射物を防ぐ」に変わりました。',
        '全ての武器の基本攻撃力が半分になりました — 錆びた剣 5 · 鉄の剣 10 · 鋼の剣 15 · ルーンの剣 20 · 鬼殺し 25。',
        'パッシブのダメージと攻撃速度が 1 ポイントあたり +10% から +3% になりました。',
        '白いマンゴーのドロップ率が 0.1% に下がり、レア敵・ボス・肋骨で上がらなくなりました。',
        '蜘蛛の巣は 10 秒だけ残り、より薄く見えます。',
      ],
      zh: [
        '全部排行现在每天 5:00（韩国时间）重置，排行榜画面会显示距离重置的剩余时间。我的记录不会重置。',
        '鬼杀的固定属性由吸血改为“30% 几率格挡敌人的投射物”。',
        '所有武器的基础攻击力减半 — 生锈的剑 5 · 铁剑 10 · 钢剑 15 · 符文剑 20 · 鬼杀 25。',
        '被动的伤害与攻击速度由每点 +10% 改为 +3%。',
        '白芒果的掉落率降为 0.1%，且不再受稀有敌人、首领和肋骨的提高。',
        '蛛网只保留 10 秒，并且更淡。',
      ],
    },
  },
  {
    version: '0.32',
    date: '2026-10-15',
    changes: {
      ko: [
        'F1 개발자 기능은 이제 관리자 계정만 쓸 수 있습니다. 개발자 기능을 쓴 판은 랭킹과 내 기록에 남지 않습니다.',
        '랭킹 화면 아래의 \'임시 랭킹\' 문구를 없앴습니다.',
      ],
      en: [
        'The F1 developer tools are now for admin accounts only. A run they were used in goes on neither the ranking nor My runs.',
        'The ranking screen no longer calls itself temporary.',
      ],
      ja: [
        'F1 の開発者機能は管理者アカウントだけが使えるようになりました。開発者機能を使った回はランキングにも自分の記録にも残りません。',
        'ランキング画面下の「暫定ランキング」の文言をなくしました。',
      ],
      zh: [
        'F1 开发者功能现在仅限管理员账号使用。使用过开发者功能的一局不会进入排行榜和我的记录。',
        '去掉了排行榜画面下方的“临时排行榜”字样。',
      ],
    },
  },
  {
    version: '0.31',
    date: '2026-10-15',
    changes: {
      ko: [
        '랭킹 등록이 완료됐다고 나오는데 랭킹에 올라가지 않던 문제를 고쳤습니다. 그동안 등록하지 못한 기록은 다시 올려야 합니다.',
        '랭킹 화면이 전체 랭킹과 내 기록 탭으로 나뉩니다. 전체 랭킹에는 계정마다 최고 기록 하나만 오르고, 내 기록에는 로그인과 상관없이 내가 끝낸 판 중 상위 20개가 날짜 · 레벨 · 버틴 시간과 함께 남습니다.',
        '랭킹 등록 화면에 지난번에 쓴 이름 · 아이콘 · 국기가 미리 채워집니다.',
        '휴대폰에서 레벨업 스킬을 고른 뒤 이동 패드가 움직이지 않던 문제를 고쳤습니다.',
        '뼈다귀 화면을 그림 위주로 바꿨습니다. 뼈다귀 그림을 누르면 칸에 들어가고, 칸을 누르면 다시 빠지며, 효과와 합계가 바로 아래에 나옵니다.',
        '장비창에서 구슬을 쓰면 구슬이 검으로 날아 들어가 터지고, 바뀐 속성 줄이 구슬 색으로 잠시 빛납니다. 폭발의 구슬로 검이 부서지면 화면이 흔들립니다.',
      ],
      en: [
        'Fixed runs that said they were entered on the ranking but never showed up on it. Runs that were lost this way need to be entered again.',
        'The ranking screen has two tabs, Everyone and My runs. The shared ranking holds one best run per account; My runs keeps your own top 20 runs, signed in or not, with the date, level and time survived.',
        'The ranking entry screen fills in the name, icon and flag you used last time.',
        'Fixed the movement pad on phones not responding after picking a level-up skill.',
        'The Bones screen is now pictures: press a bone to drop it into a slot, press a slot to take it back out, and what they do and add up to is shown right below.',
        'Spending an orb in the Inventory now shows it: the orb flies into the sword and bursts, and the affix lines it changed glow in the orb’s colour for a moment. A sword lost to an Explosion Orb shakes the screen.',
      ],
      ja: [
        'ランキング登録が完了したと表示されるのにランキングに載らなかった問題を修正しました。これまで登録できなかった記録は、もう一度登録する必要があります。',
        'ランキング画面が「全体ランキング」と「自分の記録」のタブに分かれました。全体ランキングにはアカウントごとに最高記録 1 つだけが載り、自分の記録にはログインの有無に関係なく上位 20 回が日付・レベル・生存時間とともに残ります。',
        'ランキング登録画面に、前回使った名前・アイコン・国旗があらかじめ入ります。',
        'スマートフォンでレベルアップのスキルを選んだあと、移動パッドが動かなくなる問題を修正しました。',
        '骨の画面を絵中心に変えました。骨の絵を押すと枠に入り、枠を押すと外れ、効果と合計がすぐ下に表示されます。',
        '装備画面で球を使うと、球が剣に飛び込んではじけ、変わった属性の行が球の色でしばらく光ります。爆発の球で剣が壊れると画面が揺れます。',
      ],
      zh: [
        '修复了显示排行榜登记完成、却没有出现在排行榜上的问题。之前没能登记的记录需要重新提交。',
        '排行榜画面分为「全部排行」和「我的记录」两个标签页。全部排行中每个账号只保留一条最佳记录；我的记录无论是否登录，都会保留自己前 20 局，附带日期、等级与存活时间。',
        '排行榜登记画面会预先填入上次使用的名字、图标和国旗。',
        '修复了手机上选择升级技能后移动摇杆无法操作的问题。',
        '骨头画面改为以图标为主：点击骨头放入格子，点击格子即可取下，效果与合计显示在正下方。',
        '在装备画面使用宝珠时，宝珠会飞进剑里炸开，被改变的属性行会以宝珠的颜色短暂发光。剑被爆炸宝珠摧毁时画面会震动。',
      ],
    },
  },
  {
    version: '0.30',
    date: '2026-10-15',
    changes: {
      ko: [
        '계정이 생겼습니다 — 시작 화면 모서리의 로그인 아이콘에서 Google 계정으로 로그인할 수 있습니다. 다른 로그인은 준비되는 대로 추가됩니다. 로그인은 선택이며, 하지 않아도 지금처럼 플레이할 수 있습니다.',
        '로그인하면 장비·패시브·구슬·뼈다귀·저장된 판·설정이 계정에 저장되어 다른 기기에서도 이어서 할 수 있습니다. 이 기기와 계정의 기록이 서로 다르면 어느 쪽을 쓸지 묻습니다.',
        '랭킹은 이제 로그인한 계정만 올릴 수 있고, 계정마다 이름 하나와 최고 기록 하나만 올라갑니다. 로그인하지 않았다면 기록 등록 화면에서 바로 로그인하러 갈 수 있고, 돌아오면 그 기록이 올라갑니다. 랭킹 화면에 내 최고 기록과 순위도 표시됩니다.',
        '개인정보처리방침과 데이터 삭제 안내 페이지를 추가했습니다. 로그인에는 계정 고유번호와 표시 이름만 쓰며 이메일은 받지 않고, 계정 화면에서 언제든 계정을 삭제할 수 있습니다.',
      ],
      en: [
        'Accounts are here — sign in with Google from the sign-in icon in the corner of the title screen; more ways to sign in will follow. Signing in is optional, and you can keep playing as before without it.',
        'Signed in, your gear, passives, orbs, Bones, saved run and settings are kept on your account, so you can carry on from another device. If this device and your account hold different records, you are asked which to keep.',
        'Only signed-in accounts can put runs on the ranking now, with one name and one best run per account. If you are not signed in, the entry screen takes you to sign in and the run goes on when you are back. The ranking screen also shows your own best and where it stands.',
        'Added a privacy policy and a data-deletion page. Signing in uses only your account’s ID and display name — no email — and you can delete your account from the Account screen at any time.',
      ],
      ja: [
        'アカウントができました — タイトル画面の隅にあるログインアイコンから Google アカウントでログインできます。ほかのログインは準備ができ次第追加します。ログインは任意で、しなくても今まで通り遊べます。',
        'ログインすると装備・パッシブ・球・骨・セーブした回・設定がアカウントに保存され、ほかの端末でも続きから遊べます。この端末とアカウントの記録が異なる場合は、どちらを使うか確認します。',
        'ランキングに登録できるのはログインしたアカウントだけになり、アカウントごとに名前 1 つと最高記録 1 つだけが載ります。ログインしていなければ登録画面からそのままログインでき、戻るとその記録が登録されます。ランキング画面には自分の最高記録と順位も表示されます。',
        'プライバシーポリシーとデータ削除の案内ページを追加しました。ログインにはアカウントの固有番号と表示名だけを使い、メールアドレスは受け取りません。アカウント画面からいつでもアカウントを削除できます。',
      ],
      zh: [
        '新增账号 — 可以在标题画面角落的登录图标处用 Google 账号登录，其他登录方式准备好后陆续加入。登录是可选的，不登录也可以照常游玩。',
        '登录后，装备·被动·宝珠·骨头·存档·设置会保存到账号，可以在其他设备上继续游玩。本设备与账号的记录不同时，会询问要保留哪一份。',
        '现在只有已登录的账号可以登上排行榜，每个账号只有一个名字和一条最佳记录。未登录时可以从登记画面直接去登录，回来后这条记录会登上榜单。排行榜画面也会显示自己的最佳记录和名次。',
        '新增隐私政策和数据删除说明页面。登录只使用账号的唯一编号和显示名称，不收集电子邮箱，随时可以在账号画面删除账号。',
      ],
    },
  },
  {
    version: '0.29',
    date: '2026-10-15',
    changes: {
      ko: [
        '게임이 새 주소 exiledsurvivors.com 으로 이사했습니다. 옛 주소로 들어오면 이 브라우저의 기록(장비·패시브·구슬·뼈다귀·저장된 판·설정)을 챙겨 새 주소로 자동으로 옮겨 갑니다. 새 주소에 이미 기록이 있으면 바꿀지 먼저 묻습니다.',
        '랭킹이 게임 전용 서버로 옮겨 가며 새로 시작합니다. 서버가 기록을 확인해 말이 안 되는 수치나 너무 잦은 제출은 받지 않고, 보이지 않는 사람 확인을 거칩니다(필요할 때만 확인 상자가 나타납니다). 두 사람이 동시에 올려도 기록이 사라지지 않습니다.',
        '배경음악 용량을 5.6MB에서 1.7MB로 줄여 처음 들어올 때 더 빨리 열립니다.',
      ],
      en: [
        'The game has moved to exiledsurvivors.com. Coming in through the old address takes this browser’s records along (gear, passives, orbs, Bones, the saved run, settings) and moves you over automatically. If you already have records at the new address, you are asked first.',
        'The ranking has its own server now and starts over. The server checks every run, turning down impossible numbers and too-frequent entries, behind an invisible check that you are a person (a box only appears when it is needed). Two runs entered at once no longer overwrite each other.',
        'The music is down from 5.6 MB to 1.7 MB, so the game opens faster the first time.',
      ],
      ja: [
        'ゲームは新しいアドレス exiledsurvivors.com に引っ越しました。以前のアドレスから入ると、このブラウザの記録（装備・パッシブ・球・骨・セーブした回・設定）を持って自動で新しいアドレスへ移ります。新しいアドレスにすでに記録がある場合は、置き換えるか先に確認します。',
        'ランキングはゲーム専用のサーバーに移り、新しく始まります。サーバーが記録を確認し、ありえない数値や頻繁すぎる送信は受け付けず、見えない人間確認を通します（必要なときだけ確認ボックスが出ます）。同時に送っても記録が消えなくなりました。',
        'BGM の容量を 5.6MB から 1.7MB に減らし、初回の起動が速くなりました。',
      ],
      zh: [
        '游戏已搬到新地址 exiledsurvivors.com。从旧地址进入时，会带上本浏览器的记录（装备·被动·宝珠·骨头·存档·设置）自动前往新地址。新地址已有记录时会先询问是否替换。',
        '排行榜搬到游戏专用服务器并重新开始。服务器会检查每条记录，拒绝不合理的数值和过于频繁的提交，并经过不可见的真人验证（只在需要时出现勾选框）。两人同时提交也不会再互相覆盖。',
        '背景音乐由 5.6MB 缩小到 1.7MB，首次进入时打开更快。',
      ],
    },
  },
  {
    version: '0.28',
    date: '2026-10-15',
    changes: {
      ko: [
        '장비 합성 — 인벤토리 장비 탭의 합성 버튼(키보드 C)으로 착용하지 않은 같은 검 3자루를 고르면, 20% 확률로 한 티어 위의 검을 속성 없이 얻습니다. 실패해도 넣은 검 3자루는 사라집니다. 가장 높은 티어인 오니고로시는 합성할 수 없습니다.',
        '합성하면 고른 검마다 빛이 빠져나와 한 곳으로 모이고, 3초 동안 점점 밝게 빛나다가 실패하면 펑 하고 흩어지며, 성공하면 화면이 번쩍이고 새 검이 나타납니다.',
        '희귀 등급의 드랍(속성 5개 이상의 검, 희귀 구슬, 고대 두개골, 하얀 망고, 신성한 조각)이 반투명한 흰 빛기둥 안에 놓여 멀리서도 보입니다.',
      ],
      en: [
        'Combining — the Combine button on the Inventory’s Gear tab (C on a keyboard) takes 3 of the same sword, not the one in hand, for a 20% chance at the sword one tier up, with no affixes. The three are spent even if it fails. Onigoroshi, the top tier, cannot be combined.',
        'When you combine, light leaves each sword and gathers in one place, shines brighter for three seconds, then bursts apart on a failure, or flashes the screen and shows the new sword on a success.',
        'Rare drops (swords with 5 or more affixes, rare orbs, the Ancient Skull, the White Mango, Divine Shards) stand in a pale pillar of white light, visible from across the field.',
      ],
      ja: [
        '装備の合成 — インベントリの装備タブの合成ボタン（キーボードは C）で、装備していない同じ剣を 3 本選ぶと、20% の確率で 1 ティア上の剣を属性なしで得られます。失敗しても入れた 3 本は消えます。最高ティアの鬼殺しは合成できません。',
        '合成すると選んだ剣から光が抜け出して 1 か所に集まり、3 秒間だんだん明るく輝いてから、失敗ならパンと弾け、成功なら画面が閃いて新しい剣が現れます。',
        'レア等級のドロップ（属性 5 個以上の剣、レアの球、古代の頭蓋骨、白いマンゴー、神聖な欠片）が半透明の白い光の柱の中に置かれ、遠くからでも見えます。',
      ],
      zh: [
        '装备合成 — 在背包装备标签中用合成按钮（键盘 C）选择 3 把未装备的同种剑，有 20% 几率获得高一阶的无属性剑。失败时放入的 3 把也会消失。最高阶的鬼杀无法合成。',
        '合成时光芒从所选的每把剑中飞出汇聚到一处，3 秒内越来越亮，失败时砰地炸散，成功时画面一闪并出现新剑。',
        '稀有等级的掉落物（5 个以上属性的剑、稀有宝珠、远古头骨、白芒果、神圣碎片）会立在半透明的白色光柱中，远处也能看见。',
      ],
    },
  },
  {
    version: '0.27',
    date: '2026-10-15',
    changes: {
      ko: [
        '게임 가이드를 새로 정리했습니다 — 기본 · 전투 · 스킬 · 적 · 아이템 · 영구 성장 여섯 장으로 나누고, 장마다 하위 탭을 두었습니다. ↑↓로 장, ←→로 탭을 넘기고, 장과 탭은 눌러서도 고를 수 있습니다.',
        '내용은 테두리를 두른 카드로 보여 주고, 다루는 대상에 따라 색을 나눴습니다 — 스킬은 금색, 적은 빨간색, 희귀와 속성은 주황색, 장비는 구리색, 구슬은 보라색.',
        '빠져 있던 내용을 채웠습니다 — 무작위 스킬, 하얀 망고, 치명타와 피해 계산, 난이도 상승, 우두머리가 남기는 것, 속성 전체와 무기 티어별 수치, 검마다의 고정 속성과 드랍 확률, 구슬, 뼈다귀, 패시브, 인벤토리, 랭킹.',
        '옛 내용을 바로잡았습니다 — 첫 스킬은 슬롯머신이 아니라 카드 3장 중에서 고르고, 무기 착용은 인벤토리에서 합니다.',
        '패치노트도 버전마다 카드로 나뉘어 읽기 쉬워졌고, 스크롤할 때 내용이 제목 위로 넘쳐 보이던 문제가 없어졌습니다.',
      ],
      en: [
        'The guide has been rewritten — six chapters (Basics, Combat, Skills, Enemies, Items, Progression), each with its own tabs. ↑↓ turn the chapter and ←→ the tab, and both can be tapped as well.',
        'Everything is laid out on bordered cards, coloured by what they are about — skills gold, enemies red, rares and affixes orange, gear copper, orbs purple.',
        'What was missing is in — random skills, the White Mango, crits and how damage is worked out, the difficulty ramp, what a Boss leaves, every affix with its weapon tiers, each sword’s implicit and drop chance, orbs, Bones, passives, the Inventory and the ranking.',
        'Outdated lines are fixed — the first skill is picked from three cards rather than a slot machine, and weapons are equipped from the Inventory.',
        'The patch notes are a card per version too, and scrolling no longer lets the page show over the title.',
      ],
      ja: [
        '遊び方を作り直しました — 基本 · 戦闘 · スキル · 敵 · アイテム · 永続成長の 6 章に分け、章ごとにタブを設けました。↑↓ で章、←→ でタブを切り替え、章とタブはタップでも選べます。',
        '内容は枠付きのカードで表示し、扱う対象ごとに色を分けました — スキルは金、敵は赤、レアと属性は橙、装備は銅、球は紫。',
        '抜けていた内容を補いました — ランダムスキル、白いマンゴー、クリティカルと被害の計算、難易度の上昇、ボスが残すもの、全属性と武器のティア別数値、剣ごとの固定属性とドロップ率、球、骨、パッシブ、インベントリ、ランキング。',
        '古い内容を直しました — 最初のスキルはスロットマシンではなくカード 3 枚から選び、武器はインベントリで装備します。',
        'パッチノートもバージョンごとのカードになって読みやすくなり、スクロール時に内容がタイトルの上にはみ出して見える問題がなくなりました。',
      ],
      zh: [
        '重新整理了游戏指南 — 分为基础 · 战斗 · 技能 · 敌人 · 道具 · 永久成长六章，每章都有子标签。↑↓ 切换章节，←→ 切换标签，也可以直接点击章节和标签。',
        '内容以带边框的卡片显示，并按对象区分颜色 — 技能金色、敌人红色、稀有与属性橙色、装备铜色、宝珠紫色。',
        '补上了缺失的内容 — 随机技能、白芒果、暴击与伤害计算、难度提升、首领留下的东西、全部属性及武器各阶数值、每把剑的固定属性与掉落率、宝珠、骨头、被动、背包、排行榜。',
        '修正了过时的内容 — 第一个技能是从 3 张卡中选择而不是老虎机，武器在背包中装备。',
        '更新日志也按版本分成卡片，更易阅读，滚动时内容不再溢出到标题上方。',
      ],
    },
  },
  {
    version: '0.26',
    date: '2026-10-15',
    changes: {
      ko: [
        '죽은 뒤 다시하기를 골라도 게임 시작과 똑같이 뼈다귀 창이 먼저 열립니다. 뒤로 가면 결과 화면으로 돌아가고, 서랍이 비어 있으면 곧바로 다음 판이 시작됩니다.',
        '검마다 고정 속성이 생겼습니다. 접두어·접미어 개수와 상관없이 늘 붙어 있고, 인벤토리에서 공격력 옆에 표시됩니다. 그 자리에 있던 공격속도 합계는 속성 줄과 겹쳐서 뺐습니다.',
        '오니고로시 — 가한 피해의 0.1%만큼 흡혈. 룬 각인 검 — 스킬의 투사체 +1개(화염구·얼음창은 한 번에 한 발 더, 다음으로 가까운 적을 노림 / 공허구체는 구체 +1). 강철 검 — 피해 +10%. 무쇠 검 — 공격속도 +10%. 녹슨 검 — 타격의 공격속도 +20%.',
        '스킬 DPS 카드에도 고정 속성이 반영됩니다 — 피해 줄에 장비 피해 배율이, 대상 수에 추가 투사체가 들어갑니다.',
      ],
      en: [
        'Choosing Run again after a death now opens the Bones screen first, the same as New Run. Backing out returns to the results, and with an empty drawer the next run starts straight away.',
        'Every sword now has an implicit of its own. It is always there, regardless of how many prefixes and suffixes it has, and the Inventory shows it beside attack power. The attack-speed total that used to sit there repeated the affix lines, so it is gone.',
        'Onigoroshi — leeches 0.1% of damage dealt as life. Runed Sword — +1 projectile on skills (Fireball and Ice Spear throw one more per cast, at the next nearest enemy; Void Orb keeps one more orb). Steel Sword — +10% damage. Iron Sword — +10% attack speed. Rusty Sword — +20% Strike attack speed.',
        'A skill’s DPS card counts the implicit too — the weapon’s damage multiplier on the damage line, and the extra projectile in the target count.',
      ],
      ja: [
        '倒れた後に「もう一度」を選んでも、ゲーム開始と同じく骨の画面が先に開きます。戻ると結果画面に戻り、引き出しが空ならすぐに次の回が始まります。',
        '剣にそれぞれ固定属性が付きました。接頭辞・接尾辞の数とは関係なく常に付いていて、インベントリでは攻撃力の横に表示されます。そこにあった攻撃速度の合計は属性の行と重なるため外しました。',
        '鬼殺し — 与えた被害の 0.1% を吸血。ルーンの剣 — スキルの投射物 +1 個（火球・氷槍は 1 回に 1 発多く、次に近い敵を狙う／虚無球は球 +1）。鋼の剣 — 被害 +10%。鉄の剣 — 攻撃速度 +10%。錆びた剣 — 打撃の攻撃速度 +20%。',
        'スキルの DPS カードにも固定属性が反映されます — 被害の行に装備の被害倍率が、対象数に追加の投射物が入ります。',
      ],
      zh: [
        '死亡后选择「再来一局」时，也会像开始游戏一样先打开骨头界面。返回则回到结算画面，抽屉为空时直接开始下一局。',
        '每把剑都有了自己的固定属性。与词缀前缀、后缀的数量无关，始终存在，并在背包中显示在攻击力旁边。原先位于该处的攻击速度合计与属性行重复，因此移除。',
        '鬼杀 — 造成伤害的 0.1% 转为吸血。符文剑 — 技能投射物 +1 个（火球、冰枪每次多发一枚，瞄准下一个最近的敌人；虚空球多一个球体）。钢剑 — 伤害 +10%。铁剑 — 攻击速度 +10%。生锈的剑 — 打击的攻击速度 +20%。',
        '技能 DPS 卡片也会计入固定属性 — 伤害一行加入装备伤害倍率，目标数加入额外投射物。',
      ],
    },
  },
  {
    version: '0.25',
    date: '2026-10-15',
    changes: {
      ko: [
        '무기 티어는 이제 속성 티어처럼 숫자가 낮을수록 강합니다 — 오니고로시(1티어, 공격력 50) > 룬 각인 검(2티어, 40) > 강철 검(3티어, 30) > 무쇠 검(4티어, 20) > 녹슨 검(5티어, 10).',
        '오니고로시는 가장 강한 검이 되었고, 우두머리가 룬 각인 검보다도 드물게 떨어뜨립니다.',
        '그에 맞춰 무기 드랍 규칙을 바로잡았습니다 — 1·2티어(오니고로시, 룬 각인 검)는 우두머리만 떨어뜨리고, 3~5티어는 일반 적도 드물게 떨어뜨립니다(강철 검 0.1%, 무쇠 검 0.15%, 녹슨 검 0.2%, 희귀 적과 우두머리 보너스 적용).',
        '화염구의 사거리 강화가 없어졌습니다. 대신 투사체 스킬(화염구, 얼음창)의 사거리 — 적을 찾고 발사하는 거리와 날아가는 거리 — 가 투사체 속도에 비례해 늘어납니다. 투사체 속도 +15%면 사거리도 +15%입니다.',
        '사수의 체력이 240에서 180으로 줄었습니다.',
        '공허구체의 구체가 커졌습니다(반지름 9 → 15). 크기만큼 적에게 닿는 범위도 넓어집니다.',
      ],
      en: [
        'Weapon tiers now work like affix tiers — the lower the number, the stronger: Onigoroshi (tier 1, 50 attack) > Runed Sword (tier 2, 40) > Steel Sword (tier 3, 30) > Iron Sword (tier 4, 20) > Rusty Sword (tier 5, 10).',
        'Onigoroshi is now the strongest sword, and Bosses leave it even more rarely than the Runed Sword.',
        'The weapon drop rule follows suit — tiers 1 and 2 (Onigoroshi, Runed Sword) come only from Bosses, and tiers 3 to 5 also rarely drop from any enemy (Steel Sword 0.1%, Iron Sword 0.15%, Rusty Sword 0.2%, raised by rare and Boss bonuses).',
        'Fireball no longer has a range upgrade. Instead, a projectile skill’s range (Fireball, Ice Spear) — how far it looks for a target and fires, and how far the shot flies — grows with its projectile speed: +15% speed is +15% range.',
        'Shooters have 180 health instead of 240.',
        'Void Orb’s orbs are bigger (radius 9 → 15), and reach enemies that much sooner.',
      ],
      ja: [
        '武器のティアは属性のティアと同じく、数字が小さいほど強くなりました — 鬼殺し（ティア 1、攻撃力 50）> ルーンの剣（ティア 2、40）> 鋼の剣（ティア 3、30）> 鉄の剣（ティア 4、20）> 錆びた剣（ティア 5、10）。',
        '鬼殺しは最も強い剣になり、ボスがルーンの剣よりもまれに落とします。',
        'それに合わせて武器のドロップ規則を直しました — ティア 1・2（鬼殺し、ルーンの剣）はボスだけが落とし、ティア 3〜5 は通常の敵もまれに落とします（鋼の剣 0.1%、鉄の剣 0.15%、錆びた剣 0.2%、レア敵とボスの補正が適用されます）。',
        '火球の射程強化がなくなりました。代わりに投射物スキル（火球、氷槍）の射程 — 敵を探して撃つ距離と飛ぶ距離 — が弾速に比例して伸びます。弾速 +15% なら射程も +15% です。',
        '射手の体力が 240 から 180 に下がりました。',
        '虚無球の球が大きくなりました（半径 9 → 15）。大きくなった分、敵に当たる範囲も広がります。',
      ],
      zh: [
        '武器阶数现在与属性阶数一样，数字越小越强 — 鬼杀（1 阶，攻击力 50）> 符文剑（2 阶，40）> 钢剑（3 阶，30）> 铁剑（4 阶，20）> 生锈的剑（5 阶，10）。',
        '鬼杀成为最强的剑，首领掉落它的几率比符文剑还低。',
        '武器掉落规则随之修正 — 1、2 阶（鬼杀、符文剑）只由首领掉落，3～5 阶普通敌人也会偶尔掉落（钢剑 0.1%、铁剑 0.15%、生锈的剑 0.2%，适用稀有敌人与首领加成）。',
        '火球不再有射程强化。取而代之，投射物技能（火球、冰枪）的射程 — 索敌与发射的距离以及飞行距离 — 随弹速等比例增加：弹速 +15% 即射程 +15%。',
        '射手的生命值由 240 降为 180。',
        '虚空球的球体变大了（半径 9 → 15），碰到敌人的范围也随之变大。',
      ],
    },
  },
  {
    version: '0.24',
    date: '2026-10-15',
    changes: {
      ko: [
        '사수가 50초 대신 1분 30초부터 나타납니다.',
        '우두머리가 1분마다 대신, 2분에 처음 나타나고 그 뒤로 2분마다 나타납니다.',
        '하얀 망고가 떨어질 확률이 0.1%에서 0.3%로 3배가 되었습니다.',
        '새 1티어 무기 오니고로시 — 녹슨 검과 같은 공격력의 검으로, 우두머리가 떨어뜨립니다.',
        '무기 드랍 규칙이 바뀌었습니다 — 1·2티어 무기는 우두머리만 떨어뜨리고, 3·4티어 무기는 일반 적도 드물게 떨어뜨립니다(강철 검 0.1%, 룬 각인 검 0.05%, 희귀 적과 우두머리 보너스 적용). 우두머리는 여전히 처치할 때마다 무기 한 자루를 반드시 떨어뜨립니다.',
        '연쇄번개의 피해 보정이 -40%에서 -30%로, 낙뢰의 공격속도가 초당 1회에서 1.2회로 올랐습니다.',
      ],
      en: [
        'Shooters now first appear at 1:30 instead of 0:50.',
        'Bosses no longer come every minute: the first arrives at 2:00, then one every two minutes.',
        'White Mango drops three times as often — 0.3% instead of 0.1%.',
        'New tier-1 weapon, Onigoroshi — a sword as strong as the Rusty Sword, left by Bosses.',
        'New weapon drop rule — tier 1 and 2 weapons come only from Bosses, while tier 3 and 4 weapons can also drop from any enemy, rarely (Steel Sword 0.1%, Runed Sword 0.05%, raised by rare and Boss bonuses). A Boss still always leaves one weapon.',
        'Chain Lightning’s damage balance goes from -40% to -30%, and Thunderstrike attacks 1.2 times a second instead of once.',
      ],
      ja: [
        '射手が 50 秒ではなく 1 分 30 秒から現れます。',
        'ボスは 1 分ごとではなく、2 分に最初に現れ、その後は 2 分ごとに現れます。',
        '白いマンゴーのドロップ率が 0.1% から 0.3% へ 3 倍になりました。',
        '新しいティア 1 武器「鬼殺し」— 錆びた剣と同じ攻撃力の剣で、ボスが落とします。',
        '武器のドロップ規則が変わりました — ティア 1・2 の武器はボスだけが落とし、ティア 3・4 の武器は通常の敵もまれに落とします（鋼の剣 0.1%、ルーンの剣 0.05%、レア敵とボスの補正が適用されます）。ボスは引き続き倒すたびに必ず武器を一振り落とします。',
        '連鎖雷の被害補正が -40% から -30% に、落雷の攻撃速度が毎秒 1 回から 1.2 回に上がりました。',
      ],
      zh: [
        '射手改为从 1 分 30 秒起出现，而不是 50 秒。',
        '首领不再每分钟出现：第一只在 2 分钟时出现，之后每 2 分钟一只。',
        '白芒果的掉落率由 0.1% 提高到 0.3%，为原来的 3 倍。',
        '新的 1 阶武器「鬼杀」— 与生锈的剑攻击力相同的剑，由首领掉落。',
        '武器掉落规则改变 — 1、2 阶武器只由首领掉落，3、4 阶武器普通敌人也会偶尔掉落（钢剑 0.1%、符文剑 0.05%，适用稀有敌人与首领加成）。首领仍然每次击杀必定掉落一把武器。',
        '连锁闪电的伤害修正由 -40% 改为 -30%，落雷的攻击速度由每秒 1 次提高到 1.2 次。',
      ],
    },
  },
  {
    version: '0.23',
    date: '2026-10-14',
    changes: {
      ko: [
        '전투 화면 왼쪽 위의 스킬 현황이 글줄 대신 보유 스킬 아이콘으로 바뀌었습니다. 아이콘 귀퉁이의 숫자가 그 스킬의 레벨입니다.',
        '스킬 아이콘에 마우스를 올리면 그 스킬의 DPS 계산식이 나옵니다 — 한 번의 피해(기본 × 패시브 + 장비, 그리고 강화), 초당 횟수(망고 포함), 한 번에 맞히는 대상 수, 그리고 이 셋을 곱한 DPS. 치명타는 들어가지 않은 값입니다.',
        '마우스를 올려 스킬 계산식이나 희귀 적의 속성을 읽는 동안에는 전투가 멈춥니다. 마우스를 떼면 이어집니다. 터치 화면에서는 이동하는 손가락과 겹치기 때문에 멈추지 않습니다.',
        '모든 생존자의 기본 치명타 확률이 5%에서 3%로, 치명타 피해가 1.5배에서 1.3배로 낮아졌습니다(잔혹 속성은 여전히 그 위에 더해집니다).',
        '스킬별 피해 보정 — 연쇄번개 -40%, 얼음창 -20%, 낙뢰 -20%, 공허구체 +20%. 계산식 카드에는 보정으로 표시됩니다.',
      ],
      en: [
        'The skill readout at the top left is now a row of icons for the skills you hold instead of lines of text. The number in each icon’s corner is that skill’s level.',
        'Hovering a skill icon shows how its DPS is worked out — damage per hit (base × passive + weapon, then upgrades), hits per second (mango included), how many enemies one hit reaches, and the DPS those three multiply to. Crits are not counted.',
        'The fight pauses while the mouse is reading a skill’s formula or a rare’s affixes, and carries on when it moves away. On a touch screen it does not pause, since the finger reading is usually the one steering.',
        'Every survivor’s base crit chance drops from 5% to 3%, and a crit is worth 1.3× instead of 1.5× (Cruel still adds on top).',
        'Per-skill damage balance — Chain Lightning -40%, Ice Spear -20%, Thunderstrike -20%, Void Orb +20%. The formula card shows it as balance.',
      ],
      ja: [
        '戦闘画面左上のスキル状況が、文字の行から所持スキルのアイコンに変わりました。アイコンの隅の数字がそのスキルのレベルです。',
        'スキルアイコンにマウスを乗せると、そのスキルの DPS の計算式が出ます — 1 回の被害（基本 × パッシブ + 装備、そして強化）、毎秒の回数（マンゴー込み）、1 回で当たる対象の数、そしてその 3 つを掛けた DPS。クリティカルは含まない値です。',
        'マウスを乗せてスキルの計算式やレア敵の属性を読んでいる間は戦闘が止まります。マウスを離すと続きます。タッチ画面では移動する指と重なるため止まりません。',
        '全ての生存者の基本クリティカル率が 5% から 3% に、クリティカル被害が 1.5 倍から 1.3 倍に下がりました（残酷の属性は引き続きその上に加算されます）。',
        'スキルごとの被害補正 — 連鎖雷 -40%、氷槍 -20%、落雷 -20%、虚無球 +20%。計算式カードには補正として表示されます。',
      ],
      zh: [
        '战斗画面左上的技能状况由文字行改为持有技能的图标。图标角落的数字是该技能的等级。',
        '将鼠标移到技能图标上会显示该技能的 DPS 计算式 — 单次伤害（基础 × 被动 + 装备，再乘强化）、每秒次数（含芒果）、一次命中的目标数，以及三者相乘得到的 DPS。不含暴击。',
        '用鼠标查看技能计算式或稀有敌人的属性时，战斗会暂停；移开鼠标后继续。触屏上因为查看的手指通常也在操控移动，所以不会暂停。',
        '所有幸存者的基础暴击率由 5% 降为 3%，暴击伤害由 1.5 倍降为 1.3 倍（残酷属性仍在其上叠加）。',
        '各技能伤害修正 — 连锁闪电 -40%、冰枪 -20%、落雷 -20%、虚空球 +20%。计算式卡片中以修正显示。',
      ],
    },
  },
  {
    version: '0.22',
    date: '2026-10-14',
    changes: {
      ko: [
        '새 아이템 하얀 망고 — 적이 0.1% 확률로 떨어뜨립니다. 먹으면 5초 동안 피해를 받지 않고, 모든 스킬의 공격속도와 이동속도가 100% 오르며, 그동안 몸이 무지개빛으로 빛납니다.',
        '드랍률 규칙을 하나로 맞췄습니다 — 희귀 적은 속성 하나당 모든 드랍률 +10%, 우두머리는 +200%. 우두머리만 떨어뜨리는 것(장비, 신성한 조각, 폭발의 구슬, 갈비뼈)과 반드시 떨어지는 것은 빼고 적용됩니다.',
        '그래서 희귀 적의 스킬 드랍 보너스는 속성당 +50%에서 +10%로 바뀌었고, 고대 두개골도 같은 규칙을 따라 이제 우두머리가 기본 확률의 3배로 떨어뜨립니다.',
        '10분부터는 매 분 적에게 붙는 강화가 5배가 됩니다 — 체력은 분당 +10%에서 +50%(곱연산), 희귀 적 확률은 분당 +1%p에서 +5%p.',
        '스킬의 피해량과 공격속도 강화는 각각 20번까지 고를 수 있습니다. 더 올릴 것이 없는 스킬은 레벨업 선택지에 나오지 않습니다.',
        '새 희귀 적 속성 거미 — 죽은 자리에 1분 동안 거미줄을 남겨, 그 안에서는 이동속도가 30% 느려집니다. 거미가 겹쳐 붙은 적일수록 거미줄이 넓습니다. 거미줄 여러 개가 겹쳐도 더 느려지지는 않습니다.',
        '얼음창의 냉각이 이동속도 -15%에서 -30%로 강해졌습니다.',
        '연쇄번개가 옮겨붙는 거리를 30% 줄였습니다(120 → 84). 첫 적을 노리는 사거리는 그대로입니다.',
        '고친 것 — 맵 가장자리에서 쓰러진 우두머리의 제단이 맵 바깥에 생기던 문제. 이제 모든 드랍이 맵 안에 떨어지고, 제단은 위가 막혀 있으면 아래쪽에 놓입니다.',
      ],
      en: [
        'New item, White Mango — enemies leave one 0.1% of the time. Eating it makes you untouchable for 5 seconds and doubles every skill’s attack speed and your move speed, and you glow through the rainbow while it lasts.',
        'One drop rule for everything — each affix on a rare raises every drop chance by 10%, and a Boss raises them by 200%. It does not apply to what only a Boss leaves (gear, Divine Shards, the Explosion Orb, the Rib) or to drops that are certain.',
        'So a rare’s skill-drop bonus is +10% per affix instead of +50%, and the Ancient Skull follows the same rule — a Boss now drops it at three times the base chance.',
        'From minute 10, each minute’s enemy buff is five times as strong — health goes from +10% to +50% a minute (compounding), and the rare chance from +1 to +5 points a minute.',
        'Damage and attack-speed upgrades can be taken 20 times each per skill. A skill with nothing left to take is no longer offered on a level-up.',
        'New rare affix, Spider — it leaves a web where it dies for a minute, and inside it you move 30% slower. The more Spider a rare carries, the wider the web. Standing in two webs is no slower than in one.',
        'Ice Spear’s chill is stronger — -30% move speed instead of -15%.',
        'Chain Lightning jumps 30% shorter (120 → 84). Its range to the first enemy is unchanged.',
        'Fixed: a Boss killed at the edge of the map could leave its altar outside it. Every drop now lands inside the map, and an altar with no room above goes below.',
      ],
      ja: [
        '新アイテム「白いマンゴー」— 敵が 0.1% の確率で落とします。食べると 5 秒間被害を受けず、全スキルの攻撃速度と移動速度が 100% 上がり、その間体が虹色に光ります。',
        'ドロップ率の規則をひとつにまとめました — レア敵は属性 1 個につき全ドロップ率 +10%、ボスは +200%。ボスだけが落とすもの（装備、神聖な欠片、爆発の球、肋骨）と確定ドロップには適用されません。',
        'そのためレア敵のスキルドロップ補正は属性ごとに +50% から +10% になり、古代の頭蓋骨も同じ規則に従ってボスが基本確率の 3 倍で落とすようになりました。',
        '10 分からは毎分敵に付く強化が 5 倍になります — 体力は毎分 +10% から +50%（乗算）、レア敵の確率は毎分 +1%p から +5%p。',
        'スキルの被害と攻撃速度の強化はそれぞれ 20 回まで選べます。上げるものが残っていないスキルはレベルアップの選択肢に出ません。',
        '新しいレア敵の属性「蜘蛛」— 倒れた場所に 1 分間蜘蛛の巣を残し、その中では移動速度が 30% 遅くなります。蜘蛛が重なって付いた敵ほど巣が広くなります。巣が重なってもそれ以上は遅くなりません。',
        '氷槍の冷却が移動速度 -15% から -30% に強くなりました。',
        '連鎖雷が移る距離を 30% 短くしました（120 → 84）。最初の敵を狙う射程はそのままです。',
        '修正 — マップの端で倒れたボスの祭壇がマップの外に出ていた問題。すべてのドロップがマップ内に落ち、祭壇は上に余地がなければ下に置かれます。',
      ],
      zh: [
        '新道具「白芒果」— 敌人有 0.1% 概率掉落。吃下后 5 秒内不受伤害，所有技能的攻击速度与移动速度提高 100%，期间身体会发出彩虹光。',
        '统一了掉落率规则 — 稀有敌人每个属性使所有掉落率 +10%，首领 +200%。只有首领掉落的物品（装备、神圣碎片、爆炸宝珠、肋骨）与必定掉落的不适用。',
        '因此稀有敌人的技能掉落加成由每个属性 +50% 改为 +10%，远古头骨也遵循同一规则，首领现在会以基础概率的 3 倍掉落它。',
        '从第 10 分钟起，每分钟附加给敌人的强化变为 5 倍 — 生命由每分钟 +10% 变为 +50%（乘算），稀有敌人概率由每分钟 +1%p 变为 +5%p。',
        '技能的伤害与攻击速度强化各最多可选 20 次。没有可强化项的技能不会出现在升级选项中。',
        '新稀有敌人属性「蜘蛛」— 死亡处留下持续 1 分钟的蛛网，在其中移动速度降低 30%。身上蜘蛛属性越多，蛛网越大。多张蛛网重叠也不会更慢。',
        '冰枪的冰冷效果由移动速度 -15% 增强为 -30%。',
        '连锁闪电的跳跃距离缩短 30%（120 → 84），瞄准第一个敌人的射程不变。',
        '修复 — 在地图边缘被击杀的首领，其祭坛会出现在地图外的问题。现在所有掉落都会落在地图内，上方没有空间时祭坛会放在下方。',
      ],
    },
  },
  {
    version: '0.21',
    date: '2026-10-14',
    changes: {
      ko: [
        '스킬 카드(시작 스킬, 무작위 스킬)를 마우스로 고를 때 커서가 따라가지 않고, 어느 카드를 눌러도 첫 번째 카드가 선택되던 문제를 고쳤습니다.',
      ],
      en: [
        'Fixed choosing a skill card (starting skill, Random skill) with the mouse: the cursor did not follow, and clicking any card took the first one.',
      ],
      ja: [
        'スキルカード（開始スキル、ランダムスキル）をマウスで選ぶとき、カーソルが追従せず、どのカードを押しても 1 枚目が選ばれていた問題を修正しました。',
      ],
      zh: [
        '修复了用鼠标选择技能卡（初始技能、随机技能）时光标不跟随、点击任何一张都会选中第一张的问题。',
      ],
    },
  },
  {
    version: '0.20',
    date: '2026-10-14',
    changes: {
      ko: [
        '체력과 피해 수치를 모두 10배로 적고, 적이 주는 피해는 거기서 20% 더 올렸습니다 — 생존자 체력 200, 일반 적 체력 240, 접촉 피해 12(거구 36, 우두머리 60), 사수 탄 36, 우두머리 탄막 60. 골드(피해 1000당 1)와 경험치가 쌓이는 속도는 예전 그대로입니다.',
        '적과 닿으면 닿은 적마다 따로 피해를 줍니다 — 적마다 0.6초 쿨다운이 따로 있어, 셋에게 둘러싸이면 세 번 맞습니다. 투사체는 예전처럼 맞은 뒤 잠깐 무적입니다.',
        '기본 공격이 없어졌습니다 — 판을 시작하면 스킬 세 장 중 하나를 골라 그 스킬 하나로 시작합니다. 타격도 이제 다른 스킬처럼 떨어집니다.',
        '레벨이 오르면 가진 스킬 중 하나가 무작위로 골라지고, 그 스킬의 강화 선택지가 나옵니다. 창에 어느 스킬인지 적혀 있습니다.',
        '새 드랍 무작위 스킬 — 적이 1% 확률로 떨어뜨립니다. 주우면 스킬 세 장 중 하나를 고르고, 이미 가진 스킬을 고르면 그 스킬의 강화 선택지가 열립니다. 대신 특정 스킬이 떨어질 확률은 3%에서 1.5%로 줄었고, 우두머리는 그대로 반드시 떨어뜨립니다.',
        '새 스킬 낙뢰 (오라 · 주문 · 번개) — 1초마다 주위 200 안의 적 하나에게 벼락을 내립니다. 피해 96. 그 적이 죽으면 50% 확률로 곧바로 한 번 더 떨어지고, 다시 죽으면 또 굴립니다.',
        '화염구가 처음 맞은 적 자리에서 터집니다 — 반경 30 안의 다른 적도 같은 피해를 받습니다.',
        '스킬 기본 피해 — 타격·화염구 180, 얼음창 120, 낙뢰 96, 연쇄번개 72, 공허구체 60. 연쇄번개는 초당 0.96회 시전하고, 공허구체는 구체 3개로 시작합니다.',
        '새 적 도망자 — 공격하지 않고, 체력 2400에 아주 빠릅니다. 맞을 때마다 플레이어 반대쪽 무작위 방향으로 달아났다 멈춥니다. 잡으면 스킬을 반드시 떨어뜨리고, 나타난 지 1분 뒤엔 사라집니다. 무지개빛으로 색이 바뀌는 별 모양이며, 화면 밖에 있으면 가장자리에 금빛 화살표가 가리킵니다. 40초에 처음, 그 뒤 75초마다 한 마리씩 나타납니다.',
        '제단이 생겼습니다 — 우두머리를 처치하면 반드시, 다른 적은 1% 확률로(갈비뼈 적용) 남습니다. 위에 적힌 적들을 불러내며, 가까이 다가가야만 깨어납니다 — 우두머리 3마리, 희귀 사수 10마리, 희귀 거구 6마리, 희귀 일반 15마리, 질주 40마리 중 하나.',
        '제단은 쓰러진 자리에서 조금 떨어져 놓여 전리품을 줍다 실수로 깨우지 않으며, 발밑에 놓이면 한 번 벗어났다 다시 다가가야 깨어납니다. 다른 드랍처럼 1분 뒤 사라집니다.',
        '고대 두개골을 적용한 판에서는 희귀 적이 나오지 않습니다 — 희귀 적이 나올 자리에 우두머리가 나오고, 우두머리가 이미 3마리면 일반 적이 나옵니다. 제단이 부르는 희귀 적도 마찬가지입니다.',
        '장비 속성에서 예리(공격력 +)와 재생(5초당 체력 +)을 없앴습니다. 고정 공격력은 검의 단계에서만, 체력 회복은 물약에서만 얻습니다. 둘이 붙어 있던 무기는 그 줄만 빠집니다.',
        '장비창이 인벤토리가 되었습니다 — 장비 탭과 소모품 탭이 있고, 각 탭은 가로 6칸 세로 12칸 격자에 아이콘으로 담깁니다. 테두리 색이 희귀도, 착용 중인 무기엔 모서리 표시. 72개를 넘으면 쪽이 넘어갑니다.',
        '방향키·마우스 올리기·칸 누르기로 고르면 오른쪽(세로 화면은 아래)에 설명과 할 수 있는 일이 나옵니다. 칸을 누르기만 해서는 착용하지 않습니다 — 착용 버튼이나 Space. Tab(또는 Q·E)으로 탭을 바꿉니다.',
        '랭킹이 생겼습니다 — 시작 화면 오른쪽 위 트로피에서 가한 피해 1~20위를 보고, 로고 아래에 1위가 표시됩니다. 모든 플레이어가 함께 보는 임시 랭킹이며, 연결되지 않으면 이 기기의 기록을 보여줍니다.',
        '판이 끝나 20위 안에 들면 이름을 남깁니다 — 알파벳 3자, 이모지 1개, 국기(한국·일본·중국·미국·인도·태국·캐나다·멕시코·러시아·대만). ▲ ▼로 고르거나 키보드로 바로 입력하며, 건너뛰어도 게임 오버 화면의 랭킹 등록으로 다시 할 수 있습니다.',
        '패시브에 이동속도 +1%와 행운 +1%가 생겼습니다. 행운은 아직 효과가 없고, 효과가 생기면 그동안 찍은 점수가 그대로 적용됩니다.',
        '타이틀과 전투 화면을 뺀 모든 화면 왼쪽 위에 돌아가기 버튼이 생겼습니다(세로 화면에선 화살표만). 영어·일본어·중국어 화면에 한국어로 남아 있던 이름도 모두 옮겼습니다.',
        '고친 것 — 게임 가이드가 1.5%를 2%로 반올림해 보여주던 것, 시작 화면에서 Tab으로 고른 아이콘의 Enter/Space가 게임 시작까지 누르던 것.',
      ],
      en: [
        'Every health and damage figure is written ten times larger, and enemies hit 20% harder on top of that — survivor health 200, a Grunt 240, contact 12 (Brute 36, Boss 60), Shooter bolts 36, the Boss ring 60. Gold (one per 1000 damage) and XP keep their old pace.',
        'Every enemy touching you hurts, each on its own 0.6s cooldown — surrounded by three, you take three hits. Bolts still give the short invulnerable window they always did.',
        'There is no basic attack any more — a run starts with one skill picked from three cards. Strike drops like every other skill.',
        'A level-up picks one of the skills you hold at random and offers upgrades for it; the window says which.',
        'New drop, Random skill — enemies leave one 1% of the time. Walking over it offers three skills; picking one you hold opens its upgrades. In exchange a specific skill now drops 1.5% of the time instead of 3%; a Boss still always drops one.',
        'New skill, Thunderstrike (aura · spell · lightning) — every second a bolt falls on one enemy within 200 of you, for 96. If it dies, there is a 50% chance another falls at once, and again on the next kill.',
        'Fireball bursts where it first hits — every other enemy within 30 takes the same damage.',
        'Skill base damage — Strike and Fireball 180, Ice Spear 120, Thunderstrike 96, Chain Lightning 72, Void Orb 60. Chain Lightning casts 0.96 times a second, and Void Orb starts with 3 orbs.',
        'New enemy, the Runaway — never attacks, has 2400 health and is very fast. Each hit sends it running in a random direction away from you, and it stops a way on. Kill it for a guaranteed skill; a minute after it arrives it is gone. A rainbow star; off screen, a gold arrow on the rim points at it. The first turns up at 40s, then one every 75s.',
        'Altars: every Boss leaves one, and other enemies 1% of the time (a Rib raises that). It calls up the enemies written over it, and only wakes when you walk up to it — 3 Bosses, 10 rare Shooters, 6 rare Brutes, 15 rare Grunts or 40 Runners.',
        'An altar lands a little way from the kill so picking up the loot does not wake it, and one that lands under your feet has to be stepped away from first. Like any drop, it is gone after a minute.',
        'Under an Ancient Skull no rare enemy appears at all — a Boss walks in where a rare would have, and once three are up it is an ordinary enemy instead. An altar’s rares follow the same rule.',
        'The Honed (flat attack) and Regrowth (life every 5s) modifiers are gone from weapons. Flat attack comes only from the sword’s tier, life only from potions. A weapon that carried either loses just that line.',
        'The gear screen is now the Inventory — a Gear tab and a Consumables tab, each a grid six across and twelve down, one icon per cell. Border colour is rarity; the carried weapon has a corner mark. Past 72 it turns pages.',
        'Move with the arrows, hover or tap a cell, and what it is and what you can do with it appear to the right (below, held upright). Tapping a cell does not equip it — use Equip or Space. Tab (or Q / E) switches tabs.',
        'A ranking — the trophy at the top right of the title lists the 20 highest damage totals, and first place shows under the logo. It is a temporary board shared by every player; when it cannot be reached you see this device’s records.',
        'A run that makes the top 20 leaves a name — up to 3 letters, 1 emoji and a flag (Korea, Japan, China, the US, India, Thailand, Canada, Mexico, Russia, Taiwan), picked with ▲ ▼ or typed. Skipped, it can still be entered from Game Over.',
        'Two new passives: Move speed +1% and Luck +1%. Luck does nothing yet — once it does, every rank already bought counts.',
        'Every screen but the title and the run has a back button at the top left (just the arrow, held upright). Everything still showing in Korean on the English, Japanese and Chinese screens has been translated.',
        'Fixed: the guide rounding 1.5% up to 2%, and Tab-ing to a title icon then pressing Enter/Space also starting a run.',
      ],
      ja: [
        '体力と被害の数値をすべて 10 倍で表記し、さらに敵の与える被害を 20% 上げました — 生存者の体力 200、雑兵の体力 240、接触被害 12（巨漢 36、ボス 60）、射手の弾 36、ボスの弾幕 60。ゴールド（被害 1000 ごとに 1）と経験値の伸びは以前と同じです。',
        '敵に触れると、触れている敵ごとに被害を受けます — 敵ごとに 0.6 秒のクールダウンがあり、3 体に囲まれれば 3 回当たります。投射物は以前どおり当たった後に少し無敵になります。',
        '基本攻撃がなくなりました — 回はスキル 3 枚から 1 つを選んで始まります。打撃も他のスキルと同じくドロップします。',
        'レベルが上がると、持っているスキルからひとつが無作為に選ばれ、その強化選択肢が出ます。どのスキルかは画面に表示されます。',
        '新しいドロップ「ランダムスキル」— 敵が 1% の確率で落とします。拾うと 3 枚のスキルから 1 つを選び、持っているスキルならその強化選択肢が開きます。代わりに特定スキルのドロップ率は 3% から 1.5% になり、ボスは変わらず必ず落とします。',
        '新スキル「落雷」（オーラ · 呪文 · 雷）— 1 秒ごとに周囲 200 以内の敵ひとりに雷を落とします。被害 96。その敵が倒れると 50% の確率ですぐもう一度落ち、また倒せばまた判定します。',
        '火球が最初に当たった場所で弾けます — 半径 30 以内の他の敵も同じ被害を受けます。',
        'スキルの基本被害 — 打撃・火球 180、氷槍 120、落雷 96、連鎖雷 72、虚無球 60。連鎖雷は毎秒 0.96 回詠唱し、虚無球は球 3 個で始まります。',
        '新しい敵「逃亡者」— 攻撃せず、体力 2400 でとても速い敵です。攻撃を受けるたびにプレイヤーと反対側の無作為な方向へ逃げ、少し先で止まります。倒すとスキルが確定で落ち、現れて 1 分で消えます。虹色に変わる星形で、画面外では端に金の矢印が出ます。40 秒に初登場、以後 75 秒ごとに現れます。',
        '祭壇を追加しました — ボスを倒すと必ず、他の敵は 1% の確率で（肋骨の効果あり）残ります。上に書かれた敵を呼び出し、近づいたときだけ目覚めます — ボス 3 体、レア射手 10 体、レア巨漢 6 体、レア雑兵 15 体、俊足 40 体のいずれか。',
        '祭壇は倒れた場所から少し離れて置かれ、戦利品を拾うときに誤って目覚めません。足元に置かれた祭壇は一度離れてから近づき直すと目覚めます。他のドロップと同じく 1 分で消えます。',
        '古代の頭蓋骨を使った回ではレア敵が出現しません — レア敵の代わりにボスが現れ、ボスがすでに 3 体いれば通常の敵が出ます。祭壇が呼ぶレア敵も同じです。',
        '装備の属性から鋭利（攻撃力 +）と再生（5 秒ごとに体力 +）を削除しました。固定攻撃力は剣の段階からのみ、体力回復はポーションからのみ得られます。付いていた武器はその行だけが外れます。',
        '装備画面がインベントリになりました — 装備タブと消耗品タブがあり、各タブは横 6 × 縦 12 マスの格子にアイコンで並びます。枠の色がレア度、装備中の武器は角に印。72 個を超えるとページが切り替わります。',
        '方向キー・マウスを乗せる・マスを押すで選ぶと、右（縦画面では下）に説明とできることが出ます。マスを押すだけでは装備しません — 装備ボタンか Space。Tab（または Q・E）でタブを切り替えます。',
        'ランキングを追加しました — タイトル右上のトロフィーから与えた被害の 1〜20 位が見られ、ロゴの下に 1 位が表示されます。全プレイヤーで共有する暫定ランキングで、接続できないときはこの端末の記録を表示します。',
        '回が終わって 20 位以内に入ると名前を残せます — 英字 3 文字、絵文字 1 つ、国旗（韓国・日本・中国・アメリカ・インド・タイ・カナダ・メキシコ・ロシア・台湾）。▲ ▼ で選ぶかキーボードで入力し、スキップしてもゲームオーバー画面から登録できます。',
        'パッシブに移動速度 +1% と幸運 +1% が加わりました。幸運はまだ効果がなく、効果が付けばそれまでに上げた分がそのまま適用されます。',
        'タイトルと戦闘画面以外のすべての画面の左上に戻るボタンが付きました（縦画面では矢印のみ）。英語・日本語・中国語の画面に韓国語のまま残っていた名前もすべて訳しました。',
        '修正 — ガイドが 1.5% を 2% と表示していた問題、タイトルで Tab で選んだアイコンの Enter/Space がゲーム開始まで押していた問題。',
      ],
      zh: [
        '所有生命与伤害数值都改为原来的 10 倍，并在此之上将敌人造成的伤害提高 20% — 幸存者生命 200，杂兵生命 240，接触伤害 12（巨汉 36、首领 60），射手弹 36，首领弹幕 60。金币（每 1000 伤害 1 枚）与经验的积累速度保持不变。',
        '接触敌人时，每个接触的敌人都会分别造成伤害 — 每个敌人有各自 0.6 秒冷却，被三只包围就会受到三次伤害。弹射物仍像以前一样在命中后给予短暂无敌。',
        '取消了基础攻击 — 每局从三张技能卡中选一张开始。打击也会像其他技能一样掉落。',
        '升级时会从持有的技能中随机选一个并给出它的强化选项，窗口中会写明是哪个技能。',
        '新掉落「随机技能」— 敌人有 1% 概率掉落。拾取后三选一，选择已持有的技能会打开它的强化选项。作为交换，特定技能的掉落率从 3% 降到 1.5%，首领仍然必定掉落。',
        '新技能「落雷」（光环 · 法术 · 闪电）— 每 1 秒劈向你周围 200 内的一名敌人，伤害 96。若其死亡，有 50% 概率立刻再落一道，再次击杀则再判定。',
        '火球会在首次命中处炸开 — 半径 30 内的其他敌人也会受到同样的伤害。',
        '技能基础伤害 — 打击、火球 180，冰枪 120，落雷 96，连锁闪电 72，虚空球 60。连锁闪电每秒施放 0.96 次，虚空球开局即有 3 个球体。',
        '新敌人「逃亡者」— 不攻击，生命 2400 且非常快。每次受击都会朝远离玩家的随机方向逃开，跑一段后停下。击杀必定掉落技能，出现 1 分钟后消失。外形是彩虹变色的星形，在画面外时边缘会有金色箭头指向它。40 秒首次出现，之后每 75 秒一只。',
        '新增祭坛 — 击杀首领必定留下，其他敌人有 1% 概率留下（肋骨效果适用）。它会召唤上方写明的敌人，只有走近时才会苏醒 — 首领 3 名、稀有射手 10 名、稀有巨汉 6 名、稀有杂兵 15 名或疾走者 40 名之一。',
        '祭坛会落在离倒下处稍远的地方，以免捡战利品时误触；落在脚下的祭坛需要先离开再走回去才会苏醒。与其他掉落物一样，1 分钟后消失。',
        '使用远古头骨的一局中不再出现稀有敌人 — 稀有敌人的位置会出现首领，若首领已有 3 名则改为普通敌人。祭坛召唤的稀有敌人同样如此。',
        '装备词缀中删除了锐利（攻击力 +）与再生（每 5 秒生命 +）。固定攻击力只来自剑的阶级，生命回复只来自药水。带有它们的武器只会去掉那一行。',
        '装备界面改为背包 — 包含装备与消耗品两个标签，每个标签都是横 6 × 纵 12 格的网格，每格一个图标。边框颜色代表稀有度，正在装备的武器角上有标记。超过 72 个会翻页。',
        '用方向键、鼠标悬停或点击格子选择后，右侧（竖屏时在下方）会显示说明与可执行的操作。仅点击格子不会装备 — 请用装备按钮或 Space。Tab（或 Q、E）切换标签。',
        '新增排行榜 — 在标题画面右上角的奖杯处查看造成伤害的第 1~20 名，标志下方显示第 1 名。这是所有玩家共享的临时排行榜，无法连接时会显示本设备的记录。',
        '一局结束时进入前 20 名即可留下名字 — 最多 3 个字母、1 个表情和一面国旗（韩国、日本、中国、美国、印度、泰国、加拿大、墨西哥、俄罗斯、台湾）。用 ▲ ▼ 选择或直接输入，跳过后仍可在游戏结束画面登记。',
        '被动新增移动速度 +1% 与幸运 +1%。幸运目前没有效果，生效后之前投入的点数都会照常计算。',
        '除标题与战斗画面外，所有界面左上角都有返回按钮（竖屏时只显示箭头）。英语、日语、中文界面上仍以韩语显示的名称也已全部翻译。',
        '修复 — 指南把 1.5% 显示为 2% 的问题，以及在标题画面用 Tab 选中图标后按 Enter/Space 会同时开始游戏的问题。',
      ],
    },
  },
  {
    version: '0.19',
    date: '2026-10-13',
    changes: {
      ko: [
        "'강화효과'를 '속성'으로 부릅니다. 적과 장비 모두 같은 말을 씁니다.",
        '속성이 10종으로 늘었습니다 — 접두어는 강력 · 치명 · 잔혹 · 광포 · 예리, 접미어는 거대 · 신속 · 재생 · 회피 · 자력.',
        '새 속성은 장비 전용입니다. 적에게 걸 자리가 없는 것들이라 적에게는 붙지 않습니다.',
        '땅에 떨어진 검이 "무쇠 검+3"처럼 속성 갯수를 함께 보여줍니다.',
        '패시브가 생겼습니다 — 피해 +10%, 공격속도 +10%, 5초당 체력 +1 세 가지이며 각각 10단계까지 올립니다.',
        '우두머리가 50% 확률로 신성한 조각을 떨어뜨립니다. 10개를 모으면 신성한 구슬이 되어 패시브 포인트 1점이 됩니다.',
        '장비와 패시브는 시작 화면 우측 상단의 아이콘에서 엽니다. 키보드는 Tab으로 이동합니다.',
        '플레이어에게 걸리는 효과는 패시브 → 장비 → 전투 중 강화 순서로 적용됩니다. 전투 중 얻은 강화는 카드에 적힌 값 그대로 마지막에 더해집니다.',
        '드랍 효과음이 희귀도에 따라 달라집니다 — 속성이 없으면 일반, 1~2개면 매직, 3개 이상이면 레어. 레어 소리는 울림까지 한 파일로 합쳐 재생합니다.',
        '장비 공격력을 크게 낮췄습니다 — 녹슨 검 1, 단계마다 +1(1/2/3/4). 예리도 +3에서 +1로 내렸습니다.',
        '얼음창의 관통이 돌아왔습니다 — 기본 2회 관통이며, 강화 선택지도 사정거리에서 관통 횟수로 되돌렸습니다.',
        '바닥에 떨어진 것의 이름표가 희귀도에 따라 세 가지로 나뉩니다 — 일반은 테두리만 두른 글씨, 마법은 파란 테두리의 어두운 판, 희귀는 예전 스킬 이름표의 흰 판에 붉은 글씨이며 천천히 숨 쉽니다.',
        '분류 — 스킬은 일반, 무기는 속성 2개까지 일반 · 3~4개 마법 · 5~6개 희귀, 신성한 조각은 희귀입니다. 드랍 효과음도 같은 기준을 씁니다.',
        '모바일 이동이 “터치 위치에 패드 생성” 하나로 통일되었습니다. 고정 패드와 패드 위치 설정은 사라졌고, 패드 크기는 그대로 조절할 수 있습니다.',
        '강화 선택지가 % 로 바뀌었습니다 — 공격력 +20%, 공격속도 +20%, 사정거리 +15%, 투사체·회전 속도 +15~20%. 연쇄·관통·구체 수는 개수라서 그대로 +1입니다.',
        '증가는 모두 그 스킬의 기본값 기준으로 더해집니다 — 기본 피해 10에 +3%를 열 번 고르면 13이 됩니다. 1.03을 열 번 곱하지 않습니다.',
        '단계끼리는 곱해집니다 — 기본 10에 패시브 +30%, 전투 중 +50%면 10 × 1.3 × 1.5 입니다. 패시브 한 점은 전투 중에 쌓은 것 전부를 같이 올려줍니다.',
        '우두머리 등장 알림창을 없앴습니다 — 화면 한가운데를 가렸습니다. 등장은 뿔소리로 알립니다.',
        '게임이 끝나면 통계표가 나옵니다 — 가한 피해, 처치 수, 적 종류별 마릿수, 그리고 사망 시점의 스킬 레벨과 DPS.',
        '가한 피해 100당 골드 1을 얻습니다. 과잉 피해는 세지 않고, 적이 실제로 받은 만큼만 셉니다.',
        '골드 100으로 패시브 화면에서 신성한 조각을 살 수 있습니다. 산 조각도 주운 조각과 똑같이 10개가 모이면 신성한 구슬이 됩니다.',
        '사수의 투사체가 느려졌습니다 — 속도 230에서 184로, 20% 감폭.',
        '사수의 발사 간격이 2초에서 4초로 늘었습니다. 한 마리가 포탑처럼 굴지 않습니다.',
        '우두머리가 5초마다 전방향으로 투사체 18개를 뿌립니다. 노리는 곳은 없고 틈 사이가 길입니다. 옆에 서 있는 것은 이제 선택입니다.',
        '장비창이 속성의 효과를 함께 보여줍니다 — 줄마다 접두어인지 접미어인지, 이름, 그리고 그것이 무엇을 하는지.',
        '장비창이 화면에 맞춰 접힙니다 — 가로 화면은 목록과 설명을 좌우로, 세로 화면은 위아래로 놓고, 목록이 길어지면 ▲ ▼ 로 넘깁니다.',
        '장비를 버릴 수 있습니다 — 설명 아래의 버리기 버튼, 키보드는 Del. 한 번 누르면 묻고 두 번째에 버립니다.',
        '착용 중인 무기는 버릴 수 없습니다. 손이 빌 일이 없도록, 다른 것을 먼저 착용하세요.',
        '녹슨 검도 버릴 수 있게 되었습니다. 가진 것이 하나도 없을 때만 다시 주어집니다.',
        '버틸수록 어려워집니다 — 1분마다 새로 나오는 적의 최대 체력이 +10%, 곱연산으로 쌓입니다. 10분이면 2.59배입니다.',
        '같은 1분마다 희귀 적 등장 확률이 +1%p 오릅니다 (기본 10%).',
        '난이도는 분 단위로 계단처럼 오릅니다. 우두머리가 들어오는 그 순간 뒤따르는 것들도 함께 단단해집니다.',
        '우두머리는 플레이어와 같은 방식의 체력바를 답니다 — 이름과 남은 수치가 머리 위에 붙습니다. 그 아래 등급은 달지 않습니다.',
        '패시브의 5초당 체력 회복을 삭제했습니다. 체력 회복은 무기의 재생 속성 몫입니다.',
        '장비의 거대 속성을 절반으로 낮췄습니다 — 최대 체력 +50% 에서 +25% 로. 적에게 붙는 거대는 그대로 +50% 입니다.',
        '사수의 투사체 속도를 230으로 되돌렸습니다. 발사 간격 4초는 그대로 둡니다.',
        '적 투사체 피해를 올렸습니다 — 사수 2에서 3으로, 우두머리의 탄막 4에서 5로. 느리게, 드물게, 대신 아프게.',
        '신성한 조각이 이름표와 같은 희귀 효과음으로 떨어집니다. 이름표는 희귀인데 소리만 일반이었습니다.',
        '적끼리 덜 겹칩니다 — 띄우는 거리를 고정값이 아니라 두 적의 크기에서 읽습니다. 거구는 거구만큼, 질주는 질주만큼 자리를 차지합니다.',
        '덩치가 클수록 덜 밀립니다. 일반 스무 마리가 우두머리를 밀어내지 못하고, 우두머리 안으로 숨어들지도 못합니다.',
        '적이 플레이어 스프라이트 위에 올라타지 않습니다. 접촉 피해는 그대로 들어가되, 한 마리가 정중앙에 겹쳐 앉아 내 위치를 가리는 일은 없습니다.',
        '소모품 구슬 세 가지가 추가되었습니다. 모든 적이 떨어뜨리며, 장비창에서 무기에 사용합니다.',
        '변화의 구슬 (1%, 마법) — 속성을 1~2개로 다시 굴립니다.',
        '혼돈의 구슬 (0.3%, 희귀) — 속성을 2~4개로 다시 굴립니다.',
        '각성의 구슬 (0.1%, 희귀) — 속성 1개를 더합니다. 이미 6개면 쓸 수 없고, 소모되지도 않습니다.',
        '다시 굴리면 전에 있던 속성은 사라집니다. 혼돈의 구슬은 4줄짜리를 2줄로 만들 수도 있습니다 — 그래서 망설일 값어치가 있습니다.',
        '구슬 버튼도 한 번 누르면 묻고 두 번째에 씁니다. 키보드는 1~3. 가진 구슬이 있으면 메인화면 장비 아이콘에 점이 붙습니다.',
        '이어하기로 시작한 판에서 죽은 뒤 다시하기를 누르면 이어했던 지점이 아니라 0에서 시작합니다. 죽으면 저장은 지워지는데, 다시하기가 불러온 판의 정보를 들고 있었습니다.',
        '화면 밖에 있는 것들을 가장자리에 작은 아이콘과 화살표로 표시합니다 — 우두머리, 장비, 신성한 조각, 구슬, 스킬, 물약. 가까운 것부터 최대 10개까지입니다.',
        '우두머리를 가리키는 화살표는 금색입니다. 바닥에서 두르는 고리와 같은 색입니다.',
        '구슬 세 가지에 각각 다른 아이콘이 생겼습니다 — 변화는 고리, 혼돈은 네 갈래 별, 각성은 십자. 색만으로는 어두운 바닥에서 구분되지 않았습니다.',
        '장비 아이콘이 검 모양으로 바뀌었습니다. 바닥에 떨어진 것, 메인화면 구석의 아이콘, 착용 중 줄이 모두 같은 그림입니다.',
        '모든 생존자가 기본 치명타 확률 5%, 치명타 피해 150%를 가집니다. 치명 속성은 이제 유일한 출처가 아니라 그 위에 더해집니다.',
        '치명타 숫자가 크게 튀어오른 뒤 가라앉습니다 — 1.5배 크기, 테두리, 더 긴 체류. 볼 값어치가 있는 유일한 숫자이므로 보이게 그립니다.',
        '속성에 티어가 생겼습니다. 1티어가 가장 강하고 5티어가 가장 약하며, 약한 티어가 훨씬 흔합니다 — 1티어는 서른다섯 번에 한 번꼴입니다.',
        '장비창이 접두어 세 칸과 접미어 세 칸을 항상 그립니다. 채워진 칸은 「1티어 치명 치명타 확률 +50%」처럼 읽고, 빈 칸은 줄로 그립니다. 무기가 더 받을 수 있는 자리도 읽을 값어치가 있습니다.',
        '티어 이전에 저장된 속성은 가운데 티어(3티어)로 돌아옵니다. 그때 가지고 있던 값과 대체로 같습니다.',
        '같은 속성이라도 티어가 다르면 다른 물건입니다. 구슬로 다시 굴릴 이유가 하나 더 생겼습니다.',
        '기울여서 이동하는 방식은 그대로 있습니다 — 설정 > 모바일 이동 방식에서 ◀ ▶ 로 바꿉니다. 없어진 것은 고정 패드뿐이었습니다.',
        '그 설정 줄에 서면 지금 설정되지 않은 쪽의 이름을 알려줍니다. 있는 줄 모르는 설정은 없는 것과 같습니다.',
        '설정 화면 아래 안내문이 좁은 화면에서 양쪽으로 잘려 나가던 것을 고쳤습니다.',
        '기울이기를 고르면 곧바로 터치 방식으로 되돌아가던 문제를 고쳤습니다. 센서 권한이 거부되면 설정을 되돌리고 있었습니다 — 이제 선택은 그대로 두고 이유만 말합니다. 권한이 실제로 거부된 판만 패드로 돌아갑니다.',
        '마법·희귀 이름표의 배경판을 없앴습니다. 글자와 테두리만 남고 색은 그대로입니다 — 판이 드랍이 놓인 바닥을 가렸고, 셋이 한꺼번에 뜨면 전투를 가렸습니다.',
        '뼈다귀가 생겼습니다. 판을 시작하기 전에 적용하고, 그 판에만 듣고, 시작하면 사라집니다. 한 판에 최대 3개입니다.',
        '고대 두개골 — 그 판에서 희귀 적 대신 우두머리가 나옵니다. 중복 적용은 되지 않습니다. 동시에 3마리까지만 바뀌고 그 뒤로는 평소대로 희귀 적이 나옵니다.',
        '갈비뼈 — 모든 적의 체력 +100%, 드랍률 +50%. 중복 적용이 되며 곱해집니다. 둘이면 체력 4배에 드랍률 2.25배입니다.',
        '고대 두개골은 일반 적이 0.1%로 떨어뜨리고, 희귀 적은 속성 한 줄마다 그만큼씩 더 떨어뜨립니다 (여섯 줄이면 0.7%). 우두머리는 떨어뜨리지 않습니다.',
        '갈비뼈는 우두머리가 5%로 떨어뜨립니다.',
        '게임 시작을 누르면 뼈다귀 화면이 먼저 나옵니다. 각 뼈다귀가 무엇을 하는지, 세 칸에 무엇이 들어갔는지, 합쳐서 얼마가 되는지 모두 적혀 있습니다. 가진 뼈다귀가 없으면 건너뜁니다.',
        '저장된 판이 있으면 장비를 교체할 수 없습니다. 그 판은 손에 든 무기로 이어지므로, 지금 바꾸면 나가지도 않은 검을 쥐여주는 셈이었습니다.',
        '희귀 이름표의 글씨에 흰 테두리를 둘렀습니다. 붉은 글씨는 어두운 바닥 위에서 뒤가 밝아야 읽힙니다.',
        '폭발의 구슬을 추가했습니다 — 우두머리가 1%로 떨어뜨립니다. 장비의 속성 하나를 다른 속성으로 바꾸되 한 티어 높게 만들고, 20% 확률로 장비를 파괴합니다. 속성이 없는 장비에는 쓸 수 없습니다.',
        '구슬을 쓰면 무엇을 했는지 한 줄로 말해줍니다 — 「폭발의 구슬 — 치명 2티어 → 강력 1티어」처럼. 누르기 전에는 무엇을 할 것인지 말해줍니다.',
        '적 속성에 연발이 생겼습니다 — 투사체 +2. 원거리로 싸우는 적에게만 붙습니다. 걸어와서 때리는 것들에게는 걸 자리가 없습니다.',
        '연발을 단 사수는 부채꼴로 쏩니다. 한 걸음 옆으로는 부족합니다.',
      ],
      en: [
        'Modifiers on enemies and on equipment now share one name, so the same word means the same thing on both.',
        'There are ten of them — prefixes Mighty · Deadly · Cruel · Frenzied · Honed, suffixes Giant · Swift · Regrowth · Evasive · Magnetic.',
        'The new ones are weapon-only: there is nowhere on an enemy to hang them, so they are not rolled there.',
        'A sword on the ground reads “Iron Sword+3” — the base, and how many modifiers it carries.',
        'Passives have arrived — damage +10%, attack speed +10% and +1 life every 5s, each up to ten ranks.',
        'Half of Boss kills leave a Divine Shard. Ten make a Divine Orb, which is one passive point.',
        'Equipment and passives open from the icons in the top-right of the title screen; Tab walks them on a keyboard.',
        'What is applied to you goes in one order: passives, then the weapon, then whatever the run itself has added — so an upgrade card is worth exactly what it says, whenever you take it.',
        'A drop sounds like how rare it is — nothing on it is normal, one or two modifiers is magic, three or more is rare. The rare one plays as a single mixed file, swell and all.',
        'Equipment attack power is far lower — the Rusty Sword is 1, and one step up the roster is +1 (1/2/3/4). Honed went from +3 to +1.',
        'Ice Spear pierces again — two bodies by default, and its upgrade is pierce count once more rather than range.',
        'A name on the ground now comes in three dresses — ordinary is outlined text, magic is a dark plate with a lit blue edge, and rare keeps the white-on-red plate every drop used to wear, breathing slowly.',
        'Skills are ordinary; a weapon is ordinary up to two modifiers, magic at three or four, rare at five or six; a Divine Shard is rare. The drop sound follows the same ladder.',
        'Mobile steering is one thing now: the pad appears under your finger. The pinned pad and its position setting are gone; pad size still adjusts.',
        'Upgrade cards are percentages — damage +20%, attack speed +20%, range +15%, projectile and orbit speed +15–20%. Chains, pierces and orbs are counts, so they stay at +1.',
        'Increases add up on that skill’s base: ten picks of +3% on a base of 10 is 13, not 1.03 to the tenth.',
        'Layers multiply with each other: a base of 10 with +30% from the tree and +50% from the run is 10 × 1.3 × 1.5. A passive point therefore lifts everything the run has already built.',
        'The Boss arrival banner is gone — it covered the middle of the screen. The horn still announces one.',
        'A run ends on a table now: damage dealt, kills, a breakdown by enemy kind, and the skills as they stood at death with their level and DPS.',
        'Every 100 damage dealt is a gold. Overkill does not count — only what the enemy actually absorbed.',
        'A Divine Shard costs 100 gold on the Passives screen. Bought shards finish a Divine Orb exactly as found ones do.',
        'A Shooter bolt travels slower — 230 down to 184, a fifth off.',
        'And it is thrown half as often: one every four seconds rather than every two. A Shooter is a nuisance, not a turret.',
        'Every five seconds a Boss throws a ring of eighteen bolts outward. It aims at nothing; the gaps between them are the way out. Standing beside one is now a decision.',
        'The gear screen spells out what each modifier does — a line per one, saying whether it is a prefix or a suffix, its name, and what it is worth.',
        'The gear screen folds to the screen: side by side in landscape, stacked upright, and a stash longer than the room it has scrolls with ▲ ▼.',
        'A weapon can be thrown away — the Discard button under the read-out, or Del on a keyboard. The first press asks; the second does it.',
        'What is being carried cannot be thrown away. Put something else on first, which is what keeps a hand from ever being empty.',
        'That includes the Rusty Sword now. It only comes back when there is nothing else at all.',
        'Lasting is itself a difficulty: every whole minute, enemies spawn with +10% maximum health, compounding. Ten minutes in they walk in with 2.59 times what they started with.',
        'The same minute adds a point of a percent to how many of them come up rare, from a base of 10%.',
        'It steps on the minute rather than creeping, so the Boss walks in and everything behind it is tougher than it was.',
        'A Boss now wears the survivor’s own health bar, name and count above it. Nothing below that rank carries one.',
        'The regeneration passive is gone. Life back over time is the Regrowth modifier on a weapon, and only that.',
        'Giant on a weapon is worth half what it was: +25% maximum life rather than +50%. On an enemy it is still +50%.',
        'A Shooter bolt travels at 230 again. The four-second gap between shots stays.',
        'Enemy fire hits harder: a Shooter bolt is 3 rather than 2, and a bolt from the Boss’s ring is 5 rather than 4. Slower and rarer, but worth stepping around.',
        'A Divine Shard now lands on the rare clip, the one its nameplate already said it deserved.',
        'Enemies overlap far less: the room a pair keeps is read off their own two sizes rather than one flat number, so a Brute takes a Brute’s worth of space.',
        'And the bigger one gives less ground, so a crowd cannot walk a Boss off its line or hide inside it.',
        'An enemy no longer stands on top of the survivor. Contact still hurts, but nothing sits dead centre on the sprite and hides where you are.',
        'Three consumable orbs have arrived. Any kill can leave one, and they are spent on a weapon in the gear screen.',
        'Transmutation Orb (1%, magic) — rerolls the weapon to one or two modifiers.',
        'Chaos Orb (0.3%, rare) — rerolls it to between two and four.',
        'Awakening Orb (0.1%, rare) — adds one more modifier. On a weapon already carrying six it cannot be used, and is not spent.',
        'A reroll throws away what was there. A Chaos Orb can turn four lines into two, which is exactly why it is worth hesitating over.',
        'An orb button asks once and acts on the second press, like Discard. The keyboard uses 1-3, and the Equipment icon wears a dot while the drawer has anything in it.',
        'Dying in a run picked up with Continue and then pressing Run again now starts from nothing. The save was thrown away on death, but the restart was still holding the loaded run.',
        'What is off the edge of the screen is marked on the rim — Bosses, weapons, Divine Shards, orbs, skills and potions, as a small icon with an arrow. The nearest ten.',
        'The arrow pointing at a Boss is gold, the colour of the ring it wears on the floor.',
        'Each orb has its own mark now — a ring, a four-pointed star, a cross. Three colours alone did not tell them apart on a dark floor.',
        'The Equipment icon is a sword. The thing on the ground, the icon in the corner of the title screen and the line beside the carried weapon are all the same picture.',
        'Every survivor now crits: 5% of hits, for 150% damage. Deadly on a weapon adds to that rather than being the only way to have any.',
        'A critical hit pops and settles — half again the size, outlined, and it hangs about longer. It is the one number worth looking at, so it is drawn to be looked at.',
        'Modifiers have tiers. Tier 1 is the best and tier 5 the weakest, and the weak ones are far commoner — tier 1 is about one roll in thirty-five.',
        'The gear screen draws three prefix slots and three suffix slots, always. A filled one reads “T1 Deadly Critical chance +50%”; an empty one is a rule. What a weapon could still take is worth reading too.',
        'A modifier saved before tiers existed comes back at the middle rung, which is about what it was worth then.',
        'The same modifier at a different rung is a different thing, which is one more reason to spend an orb on a weapon that already has the right one.',
        'Steering by tilting the phone is still there — Settings > Mobile movement, ◀ ▶ to change it. Only the pinned pad ever went away.',
        'Standing on that row now names the way it is not set to. A setting nobody can tell is there may as well not be.',
        'And the line along the bottom of Settings no longer runs off both sides of a phone.',
        'Choosing Tilt no longer flicks straight back to the pad. A refused sensor was putting the setting back; now the choice stands and only the reason is said. A run falls back to the pad when permission is actually refused, not when the sensor is merely slow.',
        'Magic and rare nameplates have lost their plates. The words and their outline remain, in the same colours — a slab behind a name covered the floor the drop was lying on, and three at once covered the fight.',
        'Bones have arrived. They are applied before a run, they change that run alone, and they are gone once it starts. Three to a run.',
        'Ancient Skull — every rare that would have walked in is a Boss instead. It does not stack, and at most three are swapped at a time; past that, rares come up as usual.',
        'Rib — every enemy has +100% health and everything is +50% likelier to drop. It stacks, and stacking compounds: two of them is four times the health for 2.25 times the drops.',
        'An Ancient Skull comes off one ordinary kill in a thousand, and off a rare by how many modifiers it was carrying — a six-line rare is seven times likelier. A Boss never leaves one.',
        'A Rib comes off a Boss, one in twenty.',
        'New Run now stops at the Bones screen: what each one does, what is in the three slots, and what the lot of them comes to. With an empty drawer it is skipped.',
        'Equipment cannot be swapped while a run is saved. That run is resumed with whatever is in hand, so swapping would have handed it a sword it never went out with.',
        'A rare nameplate is outlined in white. Red on near-black needs the light behind it.',
        'Explosion Orb — one Boss kill in a hundred. It takes one modifier off the weapon, rolls a different one in its place and puts that one a rung better. A fifth of the time the weapon does not survive it, and it cannot be spent on a weapon with no modifiers at all.',
        'An orb now says what it did: “Explosion Orb — Deadly T2 → Mighty T1”. Before the second press, it says what it is about to do.',
        'A new enemy modifier, Volleying: +2 bolts a shot. It rolls only on the kinds that fight at range — there is nowhere to put it on something that walks up to you.',
        'A Shooter wearing it throws its bolts in a fan, so one step aside is no longer enough.',
      ],
      ja: [
        '「強化効果」を「属性」と呼びます。敵と装備で同じ言葉を使います。',
        '属性が 10 種になりました — 接頭辞は強力・致命・残酷・狂乱・鋭利、接尾辞は巨大・俊敏・再生・回避・磁力。',
        '新しい属性は装備専用です。敵に載せる場所がないため、敵には付きません。',
        '地面に落ちた剣が「鉄の剣+3」のように属性の数を表示します。',
        'パッシブが入りました — ダメージ +10%、攻撃速度 +10%、5 秒ごとに体力 +1 の三つで、それぞれ 10 段階まで上げられます。',
        'ボスは 50% の確率で神聖な欠片を落とします。10 個で神聖なオーブになり、パッシブポイント 1 点になります。',
        '装備とパッシブはタイトル画面右上のアイコンから開きます。キーボードは Tab で移動します。',
        'プレイヤーにかかる効果はパッシブ → 装備 → 戦闘中の強化の順に適用されます。戦闘中の強化はカードに書かれた値のまま最後に加算されます。',
        'ドロップ音がレアリティで変わります — 属性なしは通常、1〜2 個はマジック、3 個以上はレア。レア音は響きまで一つのファイルに合成して再生します。',
        '装備の攻撃力を大きく下げました — 錆びた剣は 1、段階ごとに +1（1/2/3/4）。鋭利も +3 から +1 にしました。',
        '氷槍の貫通が戻りました — 既定で 2 体貫通し、強化の選択肢も射程から貫通回数に戻しました。',
        '地面に落ちたものの名札がレアリティで三種になりました — 通常は縁取りだけの文字、マジックは青い縁の暗い板、レアは以前のスキル名札の白地に赤文字で、ゆっくり呼吸します。',
        '分類 — スキルは通常、武器は属性 2 個までが通常・3〜4 個がマジック・5〜6 個がレア、神聖な欠片はレアです。ドロップ音も同じ基準です。',
        'モバイルの移動が「触れた位置に出す」一つになりました。固定パッドと位置設定はなくなり、大きさは引き続き変えられます。',
        '強化の選択肢が % 表記になりました — 攻撃力 +20%、攻撃速度 +20%、射程 +15%、弾速・回転速度 +15〜20%。連鎖・貫通・球の数は個数なので +1 のままです。',
        '増加はそのスキルの基本値に加算されます — 基本ダメージ 10 に +3% を十回選べば 13 です。1.03 を十回掛けるのではありません。',
        '段階どうしは掛け算になります — 基本 10 にパッシブ +30%、戦闘中 +50% なら 10 × 1.3 × 1.5 です。パッシブ 1 点が戦闘中に積んだもの全体を押し上げます。',
        'ボス出現の通知を削除しました — 画面の中央を覆っていました。出現は角笛で知らせます。',
        'ゲーム終了時に戦績表が出ます — 与ダメージ、撃破数、敵の種類別の数、そして死亡時のスキルのレベルと DPS。',
        '与ダメージ 100 ごとに 1 ゴールド入ります。過剰ダメージは数えず、敵が実際に受けた分だけ数えます。',
        '100 ゴールドでパッシブ画面から神聖な欠片を買えます。買った欠片も拾った欠片と同じく 10 個で神聖なオーブになります。',
        '射手の弾が遅くなりました — 速度 230 から 184 へ、20% 減。',
        '射手の発射間隔が 2 秒から 4 秒になりました。一体で砲台のように振る舞いません。',
        'ボスが 5 秒ごとに全方向へ弾を 18 発ばらまきます。狙いはなく、隙間が逃げ道です。横に立ち続けるのは選択になりました。',
        '装備画面が属性の効果まで表示します — 一行ごとに接頭辞か接尾辞か、その名前、そして何をするか。',
        '装備画面が画面に合わせて畳まれます — 横向きは一覧と説明を左右に、縦向きは上下に。一覧が長ければ ▲ ▼ で送ります。',
        '装備を捨てられます — 説明の下の捨てるボタン、キーボードは Del。一度押すと確認し、二度目で捨てます。',
        '装備中の武器は捨てられません。手が空かないよう、先に別のものを装備してください。',
        '錆びた剣も捨てられるようになりました。何も持っていないときにだけ戻ってきます。',
        '長く生き延びるほど難しくなります — 1 分ごとに新しく出る敵の最大体力が +10%、乗算で積み重なります。10 分で 2.59 倍です。',
        '同じ 1 分ごとに、レア敵の出現率が +1%p 上がります（基本 10%）。',
        '難易度は分単位で階段状に上がります。ボスが入ってくるその瞬間、後に続くものも一緒に硬くなります。',
        'ボスはプレイヤーと同じ形式の体力バーを持ちます — 名前と残量が頭上に出ます。それ未満の格の敵には付きません。',
        'パッシブの 5 秒ごとの体力回復を削除しました。体力回復は武器の再生属性の役目です。',
        '装備の巨大属性を半分に下げました — 最大体力 +50% から +25% へ。敵に付く巨大は +50% のままです。',
        '射手の弾速を 230 に戻しました。4 秒の発射間隔はそのままです。',
        '敵の弾のダメージを上げました — 射手は 2 から 3、ボスの弾幕は 4 から 5 へ。遅く、まばらに、その代わり痛く。',
        '神聖な欠片が、名札と同じレアの効果音で落ちるようになりました。',
        '敵同士の重なりが大幅に減りました — 空ける距離を固定値ではなく二体の大きさから読みます。巨体は巨体の分だけ場所を取ります。',
        '大きいほど押されにくくなります。雑魚の群れがボスを押しのけることも、中に隠れることもできません。',
        '敵がプレイヤーの真上に乗らなくなりました。接触ダメージはそのままですが、一体が中央に重なって自分の位置を隠すことはありません。',
        '消耗品の球を三種類追加しました。どの敵も落とし、装備画面で武器に使います。',
        '変化の球（1%・マジック）— 属性を 1〜2 個に振り直します。',
        '混沌の球（0.3%・レア）— 属性を 2〜4 個に振り直します。',
        '覚醒の球（0.1%・レア）— 属性を 1 個足します。すでに 6 個なら使えず、消費もされません。',
        '振り直すと元の属性は消えます。混沌の球は 4 行を 2 行にすることもあります — だから迷う価値があります。',
        '球のボタンも一度押すと確認し、二度目で使います。キーボードは 1〜3。手持ちがあればタイトルの装備アイコンに点が付きます。',
        '続きから始めた回で死んだあと「もう一度」を押すと、再開地点ではなく最初から始まります。死亡時にセーブは消えていましたが、再開情報を持ったままでした。',
        '画面の外にあるものを縁に小さなアイコンと矢印で表示します — ボス、装備、神聖な欠片、球、スキル、ポーション。近いものから最大 10 件です。',
        'ボスを指す矢印は金色です。床で纏っている輪と同じ色です。',
        '球の三種それぞれに別のアイコンが付きました — 変化は輪、混沌は四芒星、覚醒は十字。色だけでは暗い床で見分けがつきませんでした。',
        '装備アイコンが剣になりました。床に落ちたもの、タイトル隅のアイコン、装備中の行がすべて同じ絵です。',
        'すべての生存者が基本クリティカル率 5%、クリティカルダメージ 150% を持ちます。致命属性はその上に加算されます。',
        'クリティカルの数字が大きく跳ねてから落ち着きます — 1.5 倍の大きさ、縁取り、長めの表示。見る価値のある唯一の数字だからです。',
        '属性にティアが付きました。1 ティアが最強、5 ティアが最弱で、弱いティアのほうがはるかに多く出ます — 1 ティアは三十五回に一度ほどです。',
        '装備画面が接頭辞三枠と接尾辞三枠を常に描きます。埋まった枠は「T1 致命 クリティカル率 +50%」のように読み、空き枠は罫線です。まだ入る余地も読む価値があります。',
        'ティア導入前に保存された属性は中間（3 ティア）で戻ります。当時の値とほぼ同じです。',
        '同じ属性でもティアが違えば別物です。球で振り直す理由がもう一つ増えました。',
        '傾けて動かす操作はそのままあります — 設定 > モバイル移動方式、◀ ▶ で切り替えます。無くなったのは固定パッドだけでした。',
        'その行に合わせると、今選ばれていないほうの名前を教えます。あると気づけない設定は、無いのと同じです。',
        '設定画面下部の案内文が狭い画面で左右にはみ出していたのを直しました。',
        '傾けを選ぶとすぐタッチ方式に戻ってしまう問題を直しました。センサーが拒否されると設定を戻していました — 今は選択はそのままで、理由だけを伝えます。',
        'マジックとレアの名札から背景板を外しました。文字と縁取りだけが残り、色はそのままです。',
        '骨が入りました。開始前に適用し、その回だけに効き、始めると無くなります。1 回につき 3 つまでです。',
        '古代の頭蓋骨 — その回はレア敵の代わりにボスが出ます。重複適用はできません。同時に 3 体までで、それ以降は通常どおりレア敵が出ます。',
        'あばら骨 — 敵の体力 +100%、ドロップ率 +50%。重複でき、掛け算で積み重なります。2 つで体力 4 倍、ドロップ 2.25 倍です。',
        '古代の頭蓋骨は通常の敵が 0.1% で落とし、レア敵は属性 1 行ごとにその分だけ上がります（6 行で 0.7%）。ボスは落としません。',
        'あばら骨はボスが 5% で落とします。',
        'ゲーム開始を押すと骨の画面が先に出ます。何も持っていなければ飛ばします。',
        'セーブ中の回があるときは装備を変更できません。その回は手に持っている武器で再開されるためです。',
        'レアの名札の文字に白い縁取りを付けました。暗い床の上の赤文字は後ろが明るくないと読めません。',
        '爆発の球を追加しました — ボスが 1% で落とします。装備の属性 1 つを別の属性に変え、1 ティア上げます。20% の確率で装備が壊れます。',
        '球を使うと何をしたのかを 1 行で伝えます。押す前には何をするのかを伝えます。',
        '敵の属性に連発が入りました — 投射物 +2。遠距離で戦う敵にのみ付きます。',
        '連発を付けた射手は扇状に撃ちます。横に一歩では足りません。',
      ],
      zh: [
        '敌人与装备上的「强化效果」统一改称「属性」。',
        '属性增加到 10 种 — 前缀为强力、致命、残酷、狂乱、锐利；后缀为巨大、迅捷、再生、闪避、磁力。',
        '新属性仅限装备。敌人身上没有可承载之处，因此不会出现在敌人身上。',
        '地上的剑会显示属性数量，例如「铁剑+3」。',
        '新增被动 — 伤害 +10%、攻击速度 +10%、每 5 秒回复 1 点生命，各可提升至 10 级。',
        '首领有 50% 概率掉落神圣碎片。集满 10 个合成神圣宝珠，即 1 点被动点数。',
        '装备与被动从主界面右上角的图标进入；键盘可用 Tab 切换。',
        '作用在玩家身上的效果按被动 → 装备 → 战斗中强化的顺序生效。战斗中获得的强化按卡片数值在最后相加。',
        '掉落音效按稀有度区分 — 无属性为普通，1~2 个为魔法，3 个以上为稀有。稀有音效连同回响已合成为单个文件播放。',
        '大幅下调装备攻击力 — 生锈的剑为 1，每升一级 +1（1/2/3/4）。锐利也从 +3 降为 +1。',
        '冰枪的穿透回归 — 默认穿透 2 名敌人，强化选项也从射程改回穿透次数。',
        '地上掉落物的名牌按稀有度分为三种 — 普通为仅带描边的文字，魔法为蓝边深色底板，稀有沿用过去技能名牌的白底红字，并会缓慢呼吸。',
        '分类 — 技能为普通；武器属性 2 个以内为普通、3~4 个为魔法、5~6 个为稀有；神圣碎片为稀有。掉落音效也采用同一标准。',
        '移动方式统一为「触点生成摇杆」。固定摇杆及其位置设置已移除，摇杆大小仍可调整。',
        '强化选项改为百分比 — 攻击力 +20%、攻击速度 +20%、射程 +15%、弹速与旋转速度 +15~20%。连锁、穿透与球体数量是个数，仍为 +1。',
        '提升均以该技能的基础值相加 — 基础伤害 10 选十次 +3% 即为 13，而非 1.03 的十次方。',
        '不同层之间相乘 — 基础 10 加被动 +30%、战斗中 +50%，结果为 10 × 1.3 × 1.5。因此一点被动会抬高战斗中积累的全部收益。',
        '移除了首领出现的提示框 — 它会遮住屏幕中央。出现仍由号角提示。',
        '游戏结束时会显示统计表 — 造成伤害、击杀数、按敌人种类的数量，以及死亡时各技能的等级与 DPS。',
        '每造成 100 点伤害获得 1 金币。溢出伤害不计，只计敌人实际承受的部分。',
        '在被动界面可用 100 金币购买神圣碎片。购买的碎片与拾取的碎片一样，集满 10 个合成神圣宝珠。',
        '射手的弹速降低 — 从 230 降至 184，减少 20%。',
        '射手的射击间隔由 2 秒延长为 4 秒。一只射手是骚扰，而不是炮台。',
        '首领每 5 秒向四面八方射出 18 发弹幕。它不瞄准任何人，弹与弹之间的空隙就是活路。站在它旁边从此是一种选择。',
        '装备界面会一并显示属性的效果 — 每行标明是前缀还是后缀、名称，以及它的作用。',
        '装备界面会随屏幕折叠 — 横屏时列表与说明左右并排，竖屏时上下排列；列表过长时用 ▲ ▼ 翻动。',
        '可以丢弃装备 — 说明下方的丢弃按钮，键盘为 Del。第一次按下询问，第二次才真正丢弃。',
        '装备中的武器无法丢弃。请先装备其它武器，这样手上永远不会空。',
        '生锈的剑现在也可以丢弃。只有在一件都没有时才会重新给予。',
        '活得越久越难 — 每过 1 分钟，新出现的敌人最大生命 +10%，以乘法累积。10 分钟时为 2.59 倍。',
        '同样每过 1 分钟，稀有敌人的出现率提升 1 个百分点（基础 10%）。',
        '难度以分钟为单位阶梯式上升。首领走进来的那一刻，跟在它后面的一切也一同变硬。',
        '首领会显示与玩家相同形式的生命条 — 名称与剩余量显示在头顶。低于该等级的敌人没有。',
        '移除了被动的每 5 秒回复生命。生命回复交给武器的再生属性。',
        '装备的巨大属性降低一半 — 最大生命从 +50% 改为 +25%。敌人身上的巨大仍为 +50%。',
        '射手的弹速恢复为 230。4 秒的发射间隔维持不变。',
        '提高了敌人弹幕的伤害 — 射手由 2 改为 3，首领弹幕由 4 改为 5。更慢、更稀疏，但更痛。',
        '神圣碎片现在使用与其名牌一致的稀有音效掉落。',
        '敌人之间的重叠大幅减少 — 彼此保持的距离改为依据两者的体型，而非一个固定值。大体型占据大体型应有的空间。',
        '体型越大越不易被推开。杂兵群既无法把首领挤离路线，也无法藏进它体内。',
        '敌人不再站到玩家身上。接触伤害照常生效，但不会有敌人正好压在中央挡住你的位置。',
        '新增三种消耗品宝珠。任何敌人都可能掉落，在装备界面用于武器。',
        '变化宝珠（1%，魔法）— 将属性重掷为 1~2 个。',
        '混沌宝珠（0.3%，稀有）— 将属性重掷为 2~4 个。',
        '觉醒宝珠（0.1%，稀有）— 增加 1 个属性。已有 6 个时无法使用，也不会被消耗。',
        '重掷会清除原有属性。混沌宝珠可能把 4 行变成 2 行 — 这正是它值得犹豫的原因。',
        '宝珠按钮同样是第一次询问、第二次才生效，与丢弃一致。键盘为 1~3。持有宝珠时主界面的装备图标会带一个点。',
        '从「继续游戏」开始的一局中死亡后再按「重新开始」，现在会从头开始。死亡时存档已被清除，但重新开始仍持有读取的进度。',
        '屏幕外的目标会在边缘以小图标与箭头标出 — 首领、装备、神圣碎片、宝珠、技能与药水。按距离最多显示 10 个。',
        '指向首领的箭头为金色，与它在地面上佩戴的光环同色。',
        '三种宝珠各有了自己的图标 — 变化为圆环，混沌为四角星，觉醒为十字。仅靠颜色在暗色地面上难以分辨。',
        '装备图标改为剑形。地面掉落物、主界面角落的图标与装备中那一行现在是同一张图。',
        '所有幸存者都拥有基础暴击率 5%、暴击伤害 150%。致命属性在此基础上叠加，而非唯一来源。',
        '暴击数字会先弹大再回落 — 1.5 倍大小、描边、停留更久。它是唯一值得注视的数字，所以画得显眼。',
        '属性有了层级。1 层最强、5 层最弱，弱层出现得远比强层多 — 1 层约三十五次中出现一次。',
        '装备界面固定绘制三个前缀槽与三个后缀槽。已填的槽读作「T1 致命 暴击几率 +50%」，空槽为一条横线。武器还能容纳什么同样值得一读。',
        '在层级出现前保存的属性会以中间层（3 层）回归，与当时的数值大致相当。',
        '同一属性在不同层级就是不同的东西，这又多了一个用宝珠重掷的理由。',
        '倾斜移动一直都在 — 设置 > 移动方式，用 ◀ ▶ 切换。消失的只有固定摇杆。',
        '光标停在该行时会显示当前未选中的那一种名称。无法被察觉的设置等于不存在。',
        '修复了设置界面底部提示在窄屏上向两侧溢出的问题。',
        '修复了选择倾斜后立刻退回触摸方式的问题。传感器权限被拒绝时原本会还原设置 — 现在保留选择，只说明原因。',
        '移除了魔法与稀有名牌的背景板。仅保留文字与描边，颜色不变。',
        '新增骨头。在开局前应用，仅作用于该局，开始后即消耗。每局最多 3 个。',
        '远古头骨 — 该局以首领取代稀有敌人。不可重复应用。同时最多替换 3 只，之后照常出现稀有敌人。',
        '肋骨 — 所有敌人生命 +100%，掉落率 +50%。可重复应用且相乘叠加。两个即为生命 4 倍、掉落 2.25 倍。',
        '远古头骨由普通敌人以 0.1% 掉落，稀有敌人按其属性行数提升（6 行为 0.7%）。首领不掉落。',
        '肋骨由首领以 5% 掉落。',
        '点击开始游戏会先进入骨头界面。若没有任何骨头则直接跳过。',
        '存在存档时无法更换装备。该局会以手上的武器继续，此时更换等于给它一把它从未带出去的剑。',
        '稀有名牌的文字加了白色描边。暗色地面上的红字需要背后的亮色。',
        '新增爆发宝珠 — 首领以 1% 掉落。将装备的一个属性替换为另一个属性并提升一个层级，有 20% 概率摧毁装备。',
        '使用宝珠后会用一行说明它做了什么；按下之前会说明它将要做什么。',
        '敌人属性新增连发 — 弹幕 +2。仅出现在远程作战的敌人身上。',
        '带有连发的射手会以扇形射击，向旁边走一步已不够。',
      ],
    },
  },
  {
    version: '0.18',
    date: '2026-10-13',
    changes: {
      ko: [
        '장비에 강화효과가 생겼습니다 — 적의 강화효과를 그대로 쓰며, 공격적인 것은 접두어, 방어·이동에 관한 것은 접미어로 나뉩니다.',
        '강화효과는 접두어 강력 · 치명, 접미어 거대 · 신속입니다. 접두어와 접미어는 각각 최대 3줄까지 붙습니다.',
        '장비는 이제 우두머리를 처치할 때만 떨어지고, 처치할 때마다 반드시 한 자루 떨어집니다. 일반 적은 더 이상 장비를 떨어뜨리지 않습니다.',
        '떨어진 검은 20% 확률로 강화효과 한 줄을 얻고, 성공하면 같은 확률로 한 줄씩 더 붙습니다.',
        '검이 4종이 되었습니다 — 녹슨 검 · 무쇠 검 · 강철 검 · 룬 각인 검. 단계마다 기본 공격력이 3씩 높습니다.',
        '장비의 공격력은 모든 스킬의 피해에 그대로 더해집니다. 치명 · 거대 · 신속은 각각 치명타 확률, 최대 체력, 이동속도로 들어옵니다.',
        '장비 화면이 들고 있는 검과 그 검의 접두어 · 접미어, 그리고 그것이 합쳐서 무엇이 되는지를 보여줍니다.',
        '게임 종료 후 설정을 열면 두 화면이 겹쳐 보이던 문제를 고쳤습니다.',
        '세로 화면에서 "Exile, do something!" 이 양옆으로 잘리던 문제를 고쳤습니다. 큰 글씨는 화면 폭에 맞춰 줄어듭니다.',
      ],
      en: [
        'Equipment now rolls modifiers — the same ones rare enemies wear, split so the offensive ones are prefixes and the defensive or movement ones are suffixes.',
        'The prefixes are Mighty and Deadly; the suffixes are Giant and Swift. Three of each at most, as on a rare item in Path of Exile.',
        'Equipment now drops only from a Boss, and every one of them leaves a sword. Ordinary enemies no longer drop any.',
        'A dropped sword has a 20% chance of a modifier line, and on a success rolls again at the same odds.',
        'There are four swords — Rusty, Iron, Steel and Runed. Each step up is worth three more attack power.',
        'A weapon’s attack power is added to every skill’s damage. Deadly, Giant and Swift come through as critical chance, maximum life and move speed.',
        'The equipment screen reads out the sword in hand, its prefixes and suffixes, and what the lot adds up to.',
        'Fixed the two screens drawing on top of each other when Settings was opened after a run ended.',
        'Fixed "Exile, do something!" running off both sides of a portrait screen. Big lines now shrink to fit.',
      ],
      ja: [
        '装備に強化効果が付くようになりました — レア敵と同じものを使い、攻撃的なものは接頭辞、防御・移動に関わるものは接尾辞に分かれます。',
        '接頭辞は強力・致命、接尾辞は巨大・迅速です。接頭辞と接尾辞はそれぞれ最大 3 行まで付きます。',
        '装備はボスを倒したときだけ落ち、倒すたびに必ず一振り落ちます。通常の敵は落とさなくなりました。',
        '落ちた剣は 20% で強化効果が 1 行付き、成功すると同じ確率でもう 1 行ずつ付きます。',
        '剣が 4 種になりました — 錆びた剣・鉄の剣・鋼の剣・ルーンの剣。段階ごとに基本攻撃力が 3 ずつ上がります。',
        '装備の攻撃力はすべてのスキルのダメージにそのまま加算されます。致命・巨大・迅速はクリティカル率・最大体力・移動速度として入ります。',
        '装備画面が手にしている剣と、その接頭辞・接尾辞、そして合計で何になるかを表示します。',
        'ゲーム終了後に設定を開くと二つの画面が重なって見える問題を直しました。',
        '縦画面で「Exile, do something!」が左右に切れる問題を直しました。大きな文字は画面幅に合わせて縮みます。',
      ],
      zh: [
        '装备现在会带有强化效果 — 与稀有敌人身上的相同，攻击类归为前缀，防御与移动类归为后缀。',
        '前缀为强力、致命；后缀为巨大、迅捷。前缀与后缀各最多 3 条。',
        '装备现在只会从首领身上掉落，且每次击杀必定掉落一把剑。普通敌人不再掉落装备。',
        '掉落的剑有 20% 概率获得一条强化效果，成功后再以相同概率继续追加。',
        '剑增加到 4 种 — 生锈的剑、铁剑、钢剑、符文剑。每升一级基础攻击力高 3 点。',
        '装备的攻击力会直接加到所有技能的伤害上。致命、巨大、迅捷分别转化为暴击几率、最大生命与移动速度。',
        '装备界面会列出手中的剑、它的前缀与后缀，以及合计的效果。',
        '修复了游戏结束后打开设置时两个界面重叠显示的问题。',
        '修复了竖屏下「Exile, do something!」左右被截断的问题。大号文字会随屏幕宽度缩放。',
      ],
    },
  },
  {
    version: '0.17',
    date: '2026-10-13',
    changes: {
      ko: [
        '화면이 기기 모양에 맞춰집니다 — 세로로 든 휴대폰에서 위아래 검은 띠 없이 꽉 차고, 글씨와 조작부가 두 배 이상 커집니다.',
        '세로 화면에서는 적 수와 스킬 현황표가 겹치지 않도록 자리를 옮기고, 설정의 항목 이름은 왼쪽, 값은 오른쪽에 놓입니다.',
        '강화 선택지가 네 개일 때 좁은 화면에서는 두 줄로 나뉩니다. 전에는 손가락보다 좁은 카드가 넷 늘어섰습니다.',
        '게임 도중 모바일 이동 방식을 바꾸면 바로 적용됩니다 — 전에는 다음 판까지 고정 패드가 그대로였습니다.',
        '장비가 생겼습니다. 메인화면의 장비에서 확인하고 착용합니다.',
        '장비는 게임 도중 떨어지고, 주우면 보관함에 들어갑니다. 착용은 판이 끝난 뒤 메인화면에서 합니다.',
        "기본 장비는 '녹슨 칼'입니다. 장비 효과는 아직 없으며, 능력치는 다음 업데이트에 붙습니다.",
      ],
      en: [
        'The screen now takes the shape of the device — a phone held upright fills it with no black bands, and the text and controls come out more than twice the size.',
        'In portrait the enemy count and the loadout no longer overlap, and a settings row puts its name on the left and its value on the right.',
        'Four upgrade picks wrap onto two rows on a narrow screen, where they used to be four cards narrower than a thumb.',
        'Changing the mobile steering mid-run now applies at once — the pinned pad used to stay until the next run.',
        'Equipment has arrived. Find it under Equipment on the title screen.',
        'A piece can drop during a run; walking over it puts it in your stash. Wearing one is done afterwards, from the title screen.',
        "You start with a Rusty Sword. Equipment does nothing yet — the stats arrive in a later update.",
      ],
      ja: [
        '画面が端末の形に合うようになりました — 縦持ちのスマホでは上下の黒帯がなくなり、文字と操作部が二倍以上の大きさになります。',
        '縦画面では敵の数とスキル一覧が重ならないよう配置を変え、設定の項目名は左、値は右に並びます。',
        '強化の選択肢が四つあるとき、狭い画面では二段に折り返します。以前は指より狭いカードが四枚並んでいました。',
        'ゲーム中にモバイルの移動方式を変えると、すぐに反映されます — 以前は次の回まで固定パッドのままでした。',
        '装備が入りました。タイトル画面の「装備」で確認して身に着けます。',
        '装備はゲーム中に落ち、拾うと保管箱に入ります。装備するのは終わったあと、タイトル画面からです。',
        '初期装備は「錆びた剣」です。装備の効果はまだなく、能力値は次の更新で付きます。',
      ],
      zh: [
        '画面会随设备形状调整 — 竖持手机时不再有上下黑边，文字与操作区大了一倍以上。',
        '竖屏下敌人数量与技能列表不再重叠，设置中的项目名靠左、数值靠右。',
        '强化选项为四个时，窄屏会折成两行。此前是四张比手指还窄的卡片。',
        '游戏途中更改移动方式会立即生效 — 此前要等到下一局才会换掉固定摇杆。',
        '新增装备。在主界面的「装备」中查看与穿戴。',
        '装备会在游戏中掉落，拾取后进入仓库。穿戴则在结束后于主界面进行。',
        '初始装备是「生锈的剑」。装备目前没有效果，属性会在后续更新中加入。',
      ],
    },
  },
  {
    version: '0.16',
    date: '2026-10-13',
    changes: {
      ko: [
        '글씨를 전체적으로 키우고 밝게 바꿨습니다 — 가장 작은 글씨도 이전의 안내 문구보다 큽니다.',
        '모든 글씨에 어두운 테두리가 생겨, 적이나 효과 위에 겹쳐도 묻히지 않습니다.',
        '게임 가이드 · 패치노트 · 설정 화면이 뒤를 완전히 가립니다. 이전에는 로고와 선택지가 글 위로 비쳐 보였습니다.',
        '일시정지 · 레벨 업 · 게임 오버 화면도 바탕을 더 어둡게 해 글이 먼저 읽힙니다.',
        '스킬 현황표가 단일피해 대신 스킬 레벨을 보여줍니다 — 획득하면 Lv 1, 강화할 때마다 1씩 오릅니다.',
        '플레이어 레벨은 체력바 위에만 표시됩니다. 현황표의 스킬 레벨과 헷갈리지 않도록 좌측 상단에서 뺐습니다.',
      ],
      en: [
        'Text is larger and brighter throughout — the smallest line in the game is now bigger than the old hint text.',
        'Every label carries a dark outline, so nothing disappears into an enemy or an effect behind it.',
        'The guide, the patch notes and the settings now cover the screen completely. The logo and the menu used to show through the words.',
        'Pause, level up and game over darken the field further, so the words read first.',
        'The loadout shows a skill’s level instead of its single-hit damage — Lv 1 when you pick it up, one more for every upgrade.',
        'Your own level now appears only above the health bar; it left the top-left corner so it cannot be read as a skill level.',
      ],
      ja: [
        '文字を全体的に大きく、明るくしました — 最小の文字でも以前の案内文より大きくなっています。',
        'すべての文字に暗い縁取りが付き、敵やエフェクトに重なっても埋もれません。',
        '遊び方・パッチノート・設定が背景を完全に覆うようになりました。以前はロゴや項目が文字の上に透けていました。',
        '一時停止・レベルアップ・ゲームオーバーも背景をより暗くし、文字が先に読めるようにしました。',
        'スキル一覧が単発ダメージではなくスキルレベルを表示します — 入手で Lv 1、強化ごとに 1 ずつ上がります。',
        'プレイヤーのレベルは体力バーの上だけに表示します。一覧のスキルレベルと紛れないよう左上から外しました。',
      ],
      zh: [
        '整体放大并提亮了文字 — 游戏中最小的字也比过去的提示文字更大。',
        '所有文字都有深色描边，叠在敌人或特效上也不会被吞没。',
        '游戏指南、补丁说明与设置界面现在完全遮住背景。此前标志和选项会透过文字显现。',
        '暂停、升级与游戏结束界面的背景也更暗，文字更先被读到。',
        '技能列表改为显示技能等级，不再显示单次伤害 — 获得时为 Lv 1，每次强化加 1。',
        '玩家等级只显示在生命条上方；为避免与技能等级混淆，已从左上角移除。',
      ],
    },
  },
  {
    version: '0.15',
    date: '2026-10-12',
    changes: {
      ko: [
        '타격 · 화염구 · 연쇄번개 · 얼음창 · 공허구체에 각자의 아이콘이 생겼습니다 — 바닥에 떨어진 스킬과 강화 화면에서 보입니다.',
        '화염구 · 얼음창 · 공허구체에 효과음이 생겼습니다.',
        '우두머리가 올 때 뿔소리가 울리고, 등장 알림이 금색 글씨와 바탕을 갖춰 한눈에 들어옵니다.',
        '글자를 화면에 늘어나는 배율보다 곱게 그립니다 — 같은 속도로 더 또렷합니다.',
        '적 수가 시간 표시 바로 아래로 옮겨졌습니다.',
        '체력바 위에 현재 레벨과 남은 체력이 함께 표시됩니다.',
        '게임 가이드를 본 뒤 패치노트를 열면 화면이 멈추던 문제를 고쳤습니다.',
      ],
      en: [
        'Strike, Fireball, Chain Lightning, Ice Spear and Void Orb each wear their own icon — where they drop, and on the upgrade screen.',
        'Fireball, Ice Spear and Void Orb have sounds of their own.',
        'A boss arrives on a horn, and its banner now reads in gold on a plate you cannot miss.',
        'Text is drawn finer than the window stretches it — sharper, at the same frame rate.',
        'The enemy count moved directly under the clock.',
        'Your level and the health you have left now sit above the health bar.',
        'Fixed the freeze when the patch notes were opened straight after the guide.',
      ],
      ja: [
        '打撃・火球・連鎖雷・氷槍・虚無球にそれぞれのアイコンが付きました — 地面のドロップと強化画面に出ます。',
        '火球・氷槍・虚無球に専用の効果音が付きました。',
        'ボスが来るときに角笛が鳴り、出現の知らせが金色の文字と下地で目に入りやすくなりました。',
        '文字を画面の拡大率より細かく描くようにしました — 同じ速さでより鮮明です。',
        '敵の数を時間表示のすぐ下に移しました。',
        '体力バーの上に現在のレベルと残り体力を表示します。',
        '遊び方を見た直後にパッチノートを開くと固まる不具合を直しました。',
      ],
      zh: [
        '打击、火球、连锁闪电、冰枪、虚空球各有了自己的图标 — 掉在地上时和强化界面都能看到。',
        '火球、冰枪、虚空球有了各自的音效。',
        '首领到来时会响起号角，出现提示改为金色字配底板，一眼就能看到。',
        '文字以高于画面拉伸倍率的精度绘制 — 帧数不变，更加清晰。',
        '敌人数量移到了计时器正下方。',
        '生命条上方会一并显示当前等级与剩余生命。',
        '修复了看完游戏指南后打开补丁说明会卡住的问题。',
      ],
    },
  },
  {
    version: '0.14',
    date: '2026-10-12',
    changes: {
      ko: [
        '스킬의 기본 위력을 적 체력 기준으로 맞췄습니다 — 단일 대상 스킬은 초당 적 체력의 절반, 여럿을 치는 스킬은 1/3입니다.',
        '스킬 강화 한 번은 그 스킬이 처음 가진 위력의 약 20%만큼 세집니다.',
        '스킬 현황표가 공격력 대신 단일피해와 DPS를 보여줍니다.',
        '공허구체의 공격속도 강화가 회전 속도 강화로 바뀌었습니다.',
        '연쇄번개의 연쇄 횟수는 7회까지 올릴 수 있고, 한계에 닿으면 더 이상 선택지에 나오지 않습니다.',
        '얼음창의 관통이 사라졌습니다. 대신 사정거리를 강화할 수 있습니다.',
        '게임 가이드에 목차가 생겼습니다 — 목표 · 조작 · 성장 · 스킬 · 적을 방향키로 넘깁니다.',
      ],
      en: [
        'Skill power is set against enemy health — a single-target skill does half a plain enemy per second, one that hits several does a third.',
        'One upgrade is worth about a fifth of what that skill started with.',
        'The loadout now reads single-hit damage and DPS rather than attack power.',
        'Void Orb upgrades orbit speed where it used to upgrade attack speed.',
        'Chain Lightning chains up to seven times, and stops being offered once it is there.',
        'Ice Spear no longer pierces; it upgrades its range instead.',
        'The guide has a contents list — goal, controls, growing, skills, enemies — walked with the arrow keys.',
      ],
      ja: [
        'スキルの基本威力を敵の体力に合わせました — 単体スキルは毎秒で敵 1 体の半分、複数を叩くスキルは 1/3 です。',
        '強化 1 回でそのスキルの初期威力の約 2 割だけ強くなります。',
        'スキル一覧が攻撃力ではなく単発ダメージと DPS を表示します。',
        '虚無球の攻撃速度強化が回転速度の強化になりました。',
        '連鎖雷の連鎖回数は 7 回まで。上限に達すると選択肢に出なくなります。',
        '氷槍の貫通をなくし、代わりに射程を強化できるようにしました。',
        '遊び方に目次が付きました — 目的・操作・成長・スキル・敵を方向キーで移動します。',
      ],
      zh: [
        '技能基础强度以敌人生命为准 — 单体技能每秒造成约半只普通敌人的伤害，多目标技能为三分之一。',
        '每次强化约提升该技能初始强度的两成。',
        '技能列表改为显示单次伤害与 DPS，而不是攻击力。',
        '虚空球的攻击速度强化改为旋转速度强化。',
        '连锁闪电最多可连锁 7 次，达到上限后不再出现在选项中。',
        '冰枪不再穿透，改为可强化射程。',
        '游戏指南新增目录 — 目标、操作、成长、技能、敌人，用方向键切换。',
      ],
    },
  },
  {
    version: '0.13',
    date: '2026-10-12',
    changes: {
      ko: [
        '경험치가 적의 강함에 비례하도록 바뀌었습니다 — 체력과 피해량에서 계산되며, 희귀 적은 강화효과만큼 더 줍니다.',
        '저장된 기록이 있을 때 게임 시작을 누르면 경고하고, 이어서 하기 · 새로 시작 · 취소 중에 고를 수 있습니다.',
        '제작자 정보를 설정 하위로 옮겼습니다.',
        '브라우저 탭 아이콘으로 로고를 사용합니다.',
      ],
      en: [
        'XP now follows how strong an enemy is — worked out from its health and damage, and a rare pays for its affixes.',
        'Starting a new run with a save waiting asks first: carry on with it, start fresh, or cancel.',
        'Credits moved under Settings.',
        'The logo is the browser tab icon.',
      ],
      ja: [
        '経験値が敵の強さに比例するようになりました — 体力と攻撃力から算出し、レア敵は強化効果の分だけ多く入ります。',
        'セーブがある状態でゲーム開始を押すと確認し、つづきから・新しく始める・キャンセルから選べます。',
        'クレジットを設定の下に移しました。',
        'ブラウザのタブアイコンにロゴを使います。',
      ],
      zh: [
        '经验值改为与敌人强度成正比 — 由生命与伤害推算，稀有敌人按强化效果额外给予。',
        '已有存档时点击开始游戏会先确认：继续那一局、开始新游戏或取消。',
        '制作人员移到设置之下。',
        '浏览器标签图标改用游戏徽标。',
      ],
    },
  },
  {
    version: '0.12',
    date: '2026-10-12',
    changes: {
      ko: [
        '우두머리 추가 — 1분마다 한 마리씩 등장하며, 처치하면 스킬을 반드시 떨어뜨립니다.',
        '우두머리는 체력 900에 금색 테두리를 두르고, 등장할 때 알려줍니다.',
        '언어는 타이틀 화면에서만 바꿀 수 있습니다. 게임 도중 바꾸면 문제가 생길 수 있어 막았습니다.',
        '메인화면 · 일시정지 · 설정 화면의 선택지에서 테두리를 없애고 가운데 정렬했습니다.',
        '메인화면의 설정 항목은 어느 언어에서나 Settings로 표기됩니다.',
      ],
      en: [
        'Bosses — one arrives every minute, and killing it always leaves a skill.',
        'A boss has 900 health, wears a gold ring, and announces itself.',
        'The language can only be changed from the title screen; changing it mid-run could break things.',
        'The title, pause and settings rows lost their borders and found their centre.',
        'The title’s settings entry reads "Settings" in every language.',
      ],
      ja: [
        'ボスを追加 — 1 分ごとに 1 体現れ、倒すと必ずスキルを落とします。',
        'ボスは体力 900、金色の縁取りを帯び、出現時に知らせます。',
        '言語はタイトル画面でのみ変更できます。ゲーム中の変更は不具合の恐れがあるため塞ぎました。',
        'タイトル・一時停止・設定の項目から枠線を外し、中央揃えにしました。',
        'タイトルの設定項目はどの言語でも Settings と表示されます。',
      ],
      zh: [
        '新增首领 — 每分钟出现一只，击杀后必定掉落技能。',
        '首领拥有 900 生命、金色描边，出现时会有提示。',
        '语言只能在标题画面中更改，游戏途中更改可能导致问题，因此已禁用。',
        '标题、暂停与设置画面的选项去掉了边框并居中显示。',
        '标题画面的设置项在任何语言下都显示为 Settings。',
      ],
    },
  },
  {
    version: '0.11',
    date: '2026-10-12',
    changes: {
      ko: [
        '한국어 · English · 日本語 · 中文 지원을 추가했습니다. 설정의 Language에서 바꿀 수 있습니다.',
        '언어는 처음 실행할 때 브라우저 설정을 따라갑니다.',
      ],
      en: [
        'Added Korean, English, Japanese and Chinese. Change it under Language in Settings.',
        'The first run picks a language from your browser.',
      ],
      ja: [
        '韓国語・英語・日本語・中国語に対応しました。設定の Language から変更できます。',
        '初回起動時はブラウザの設定に従います。',
      ],
      zh: [
        '新增韩语、英语、日语和中文。可在设置的 Language 中切换。',
        '首次运行会跟随浏览器的语言设置。',
      ],
    },
  },
  {
    version: '0.10',
    date: '2026-10-12',
    changes: {
      ko: [
        '희귀 적의 강화효과 최대치를 6개로 늘렸습니다. 같은 효과가 중복될 수 있으며 효과는 누적됩니다.',
        '강화효과가 많을수록 테두리 색이 진해집니다 — 금색에서 시작해 6개에서 가장 진한 붉은색이 됩니다.',
        '강화효과 하나를 더 가질 확률은 45%입니다. 6개를 모두 가진 적은 희귀 적 중에서도 드뭅니다.',
        '시작 화면과 일시정지 화면에 패치노트와 게임 가이드를 추가했습니다.',
        '설정에서 마우스·터치로도 값을 내릴 수 있도록 ◀ ▶ 버튼을 실제 버튼으로 바꿨습니다.',
        '게임 오버 화면에서 다시하기 · 메인화면 · 옵션 중에 고를 수 있습니다.',
      ],
      en: [
        'A rare can now carry up to six affixes. Repeats are allowed and their effects stack.',
        'The ring deepens with every affix — gold at one, deep red at six.',
        'Each affix beyond the first has a 45% chance to appear, so a full stack is rare even among rares.',
        'Patch notes and a how-to-play guide, from both the title and the pause screen.',
        'The ◀ ▶ in Settings are real buttons now, so a mouse or finger can turn a value down.',
        'The end screen offers another run, the title, or the settings.',
      ],
      ja: [
        'レア敵の強化効果が最大 6 個になりました。同じ効果が重複し、効果は累積します。',
        '強化効果が多いほど縁の色が濃くなります — 1 個の金色から 6 個の濃い赤まで。',
        '2 個目以降が付く確率は 45% です。6 個そろった敵はレアの中でも稀です。',
        'タイトルと一時停止画面にパッチノートと遊び方を追加しました。',
        '設定の ◀ ▶ を実際のボタンにし、マウスやタッチでも値を下げられるようにしました。',
        'ゲームオーバー画面で「もう一度・タイトルへ・設定」から選べます。',
      ],
      zh: [
        '稀有敌人的强化效果上限提升到 6 个，可以重复且效果叠加。',
        '强化效果越多描边颜色越深 — 1 个为金色，6 个为最深的红色。',
        '第二个之后每个强化效果的出现概率为 45%，集满 6 个的敌人即便在稀有敌人中也很少见。',
        '标题画面与暂停画面新增更新日志和游戏指南。',
        '设置中的 ◀ ▶ 改为真正的按钮，鼠标和触摸也能调低数值。',
        '结算画面可以选择再来一局、返回标题或设置。',
      ],
    },
  },
  {
    version: '0.9',
    date: '2026-10-12',
    changes: {
      ko: [
        '희귀 적 추가 — 10% 확률로 등장하며 테두리를 두릅니다.',
        '희귀 적은 거대 · 신속 · 치명 · 강력 중에서 강화효과를 가집니다.',
        '희귀 적을 가리키면 강화효과 목록이 표시됩니다. 일시정지 중에도 확인할 수 있습니다.',
        '희귀 적은 강화효과 1개당 스킬 드랍률이 50% 올라갑니다.',
        '체력 포션 드랍률을 5% → 1%로 조정했습니다.',
      ],
      en: [
        'Rare enemies — one spawn in ten, wearing a ring.',
        'They carry affixes drawn from Giant, Swift, Deadly and Mighty.',
        'Point at one to list what it is carrying; this works while paused too.',
        'Each affix raises that enemy’s skill drop chance by 50%.',
        'Health potions now drop at 1% rather than 5%.',
      ],
      ja: [
        'レア敵を追加 — 10% の確率で現れ、縁取りを帯びます。',
        '巨大・俊敏・致命・剛力から強化効果を持ちます。',
        'レア敵を指すと強化効果の一覧が出ます。一時停止中でも確認できます。',
        '強化効果 1 個につきスキルのドロップ率が 50% 上がります。',
        '回復ポーションのドロップ率を 5% → 1% に調整しました。',
      ],
      zh: [
        '新增稀有敌人 — 10% 概率出现，带有描边。',
        '它们会从巨大、迅捷、致命、强力中获得强化效果。',
        '指向稀有敌人即可查看强化效果列表，暂停时同样可用。',
        '每个强化效果使其技能掉落率提高 50%。',
        '生命药水掉落率由 5% 调整为 1%。',
      ],
    },
  },
  {
    version: '0.8',
    date: '2026-10-12',
    changes: {
      ko: [
        '스킬 공허구체 추가 — 플레이어 주위를 시계방향으로 공전하며 스치는 적을 공격합니다.',
        '체력 포션 추가 — 최대 체력의 10%를 회복합니다.',
        '타격과 연쇄번개에 효과음을 넣었습니다. 변형이 여러 개면 무작위로 재생됩니다.',
        '모바일 이동 방식을 고정 패드 · 터치 위치에 생성 · 기울이기 세 가지에서 고를 수 있습니다.',
        '강화 선택 화면에서 방향키로 커서를 옮길 수 있습니다. 확정은 Space · 클릭 · 터치 · 숫자키입니다.',
      ],
      en: [
        'New skill, Void Orb — orbs ride around you clockwise and hurt what they sweep through.',
        'Health potions — worth a tenth of your maximum.',
        'Strike and Chain Lightning have sounds, picked at random when there are several.',
        'Mobile movement: fixed pad, a pad under your finger, or tilt.',
        'The upgrade screen takes the arrow keys for the caret again; Space, a click, a tap or a number takes the card.',
      ],
      ja: [
        '新スキル「虚無球」— 球が時計回りに周回し、触れた敵を攻撃します。',
        '回復ポーションを追加 — 最大体力の 10% を回復します。',
        '打撃と連鎖雷に効果音を追加。複数あるものはランダムで鳴ります。',
        'モバイル操作を固定パッド・触れた位置に出す・傾け操作の三つから選べます。',
        '強化選択画面で方向キーのカーソル移動が戻りました。決定は Space・クリック・タッチ・数字キーです。',
      ],
      zh: [
        '新技能「虚空球」— 球体顺时针环绕角色，扫到的敌人都会受伤。',
        '新增生命药水 — 回复最大生命的 10%。',
        '为打击与连锁闪电加入音效，多个版本时随机播放。',
        '移动端操作可在固定摇杆、触点生成摇杆、重力感应之间选择。',
        '强化选择界面恢复方向键移动光标，确认改为 Space、点击、触摸或数字键。',
      ],
    },
  },
  {
    version: '0.7',
    date: '2026-10-12',
    changes: {
      ko: [
        '시작 화면을 추가했습니다 — 게임 시작 · 불러오기 · 설정 · 제작자 정보.',
        '일시정지를 추가했습니다 — Esc · 모바일 뒤로가기 · 좌측 상단 버튼.',
        '자동 저장과 불러오기를 추가했습니다. 사망 시 저장은 삭제됩니다.',
        '설정 추가 — 터치패드 크기와 위치, 기울이기, 배경음 음량.',
        '배경음 Constance를 추가했습니다.',
      ],
      en: [
        'A title screen — new run, continue, settings, credits.',
        'Pausing, with Esc, the Android back gesture, or the corner button.',
        'Autosave and Continue. Dying clears the save.',
        'Settings — pad size and position, tilt, music volume.',
        'Constance plays as the background music.',
      ],
      ja: [
        'タイトル画面を追加 — ゲーム開始・つづきから・設定・クレジット。',
        '一時停止を追加 — Esc・モバイルの戻る・左上のボタン。',
        'オートセーブと「つづきから」を追加。死亡するとセーブは消えます。',
        '設定を追加 — パッドの大きさと位置、傾け操作、BGM 音量。',
        'BGM「Constance」を追加しました。',
      ],
      zh: [
        '新增标题画面 — 开始游戏、继续游戏、设置、制作人员。',
        '新增暂停 — Esc、移动端返回键、左上角按钮。',
        '新增自动存档与继续游戏，死亡后存档会被清除。',
        '新增设置 — 摇杆大小与位置、重力感应、背景音量。',
        '加入背景音乐 Constance。',
      ],
    },
  },
  {
    version: '0.6',
    date: '2026-10-11',
    changes: {
      ko: [
        '적 종류를 넷으로 늘렸습니다 — 일반 · 거구 · 질주 · 사수.',
        '사수는 거리를 두고 원거리 공격을 합니다.',
        '시간이 지나면 새로운 적 종류가 등장합니다.',
        '스킬 얼음창 추가 — 적을 관통하고 냉각(이동속도 -15%)을 겁니다.',
        '스킬 연쇄번개 추가 — 적 사이로 번개가 옮겨붙습니다.',
      ],
      en: [
        'Four kinds of enemy — Grunt, Brute, Runner and Shooter.',
        'Shooters keep their distance and fire.',
        'New kinds join the spawn as the run goes on.',
        'New skill, Ice Spear — pierces enemies and chills them (-15% move speed).',
        'New skill, Chain Lightning — jumps between enemies.',
      ],
      ja: [
        '敵の種類を 4 つに増やしました — 雑兵・巨漢・俊足・射手。',
        '射手は距離を取って撃ってきます。',
        '時間が経つと新しい種類が出現します。',
        '新スキル「氷槍」— 敵を貫通し、冷却（移動速度 -15%）を与えます。',
        '新スキル「連鎖雷」— 敵の間を雷が移ります。',
      ],
      zh: [
        '敌人种类增加到四种 — 杂兵、巨汉、疾走者、射手。',
        '射手会保持距离进行远程攻击。',
        '随着时间推移会出现新的敌人种类。',
        '新技能「冰枪」— 穿透敌人并附加冰冷（移动速度 -15%）。',
        '新技能「连锁闪电」— 在敌人之间跳跃。',
      ],
    },
  },
];
