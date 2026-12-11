import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { RuneProfileApi } from '../../../../core/runeprofile-api';
import { AchievementDiaryArea, Quest, QuestState } from '../../../../core/runeprofile.models';
import { SkillValue } from '../../../../core/wom.models';
import { DIARY_REQUIREMENTS } from '../../../../core/diary-requirements';
import { SKILL_BOOSTS, boostAmount } from '../../../../core/skill-boosts';
import { SKILL_ORDER, formatNumber, skillMeta, wikiImageUrl } from '../../../../core/format.util';

// Boosts shown per skill before "Show more".
const BOOSTS_SHOWN = 4;
import { MetricIcon } from '../../../../shared/metric-icon/metric-icon';

const TIER_ORDER = ['Easy', 'Medium', 'Hard', 'Elite'];

// RuneProfile only tracks Recipe for Disaster as a whole, not its subquests,
// so a subquest requirement is checked against the parent quest.
const QUEST_ALIASES: Record<string, string> = {
  'Recipe for Disaster/King Awowogei': 'Recipe for Disaster',
};

const STATE_LABELS: Record<QuestState, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  finished: 'Finished',
};

interface BoostOption {
  name: string;
  iconUrl: string | null;
  /** Levels gained at the player's current level. */
  amount: number;
  random: boolean;
  effects: string[];
}

interface MissingSkill {
  key: string;
  label: string;
  icon: string;
  required: number;
  current: number;
  notBoostable: boolean;
  /** Boosts big enough to close the gap, smallest first. */
  boosts: BoostOption[];
  /** The biggest boost available when none is big enough, or null if the skill has none. */
  bestBoost: BoostOption | null;
}

/** Every visible boost for a skill, worked out at the player's level, smallest first. */
function boostOptions(skill: string, level: number): BoostOption[] {
  return (SKILL_BOOSTS[skill] ?? [])
    .map((b) => ({
      name: b.name,
      iconUrl: b.image ? wikiImageUrl(b.image.replace(/ /g, '_')) : null,
      amount: boostAmount(b, level),
      random: !!b.random,
      effects: b.effects,
    }))
    .sort((a, b) => a.amount - b.amount || a.name.localeCompare(b.name));
}

interface MissingQuest {
  name: string;
  state: QuestState | null;
}

interface TierRequirements {
  tier: string;
  completed: number;
  total: number;
  skills: MissingSkill[];
  questPoints: { required: number; current: number } | null;
  quests: MissingQuest[];
  other: string[];
}

interface AreaRequirements {
  area: string;
  tiers: TierRequirements[];
}

/**
 * Lists what a player still needs for each unfinished diary tier: skill levels
 * and combat level (from their WOM stats), quest points and quests (from their
 * RuneProfile quest list), plus the wiki's free-text unlocks that no API can
 * check. RuneProfile only reports task counts per tier, not which tasks are done,
 * so this works from each tier's requirements rather than its individual tasks.
 */
@Component({
  selector: 'app-diary-requirements-modal',
  imports: [MetricIcon],
  templateUrl: './diary-requirements-modal.html',
  styleUrl: './diary-requirements-modal.scss',
})
export class DiaryRequirementsModal {
  private readonly runeProfile = inject(RuneProfileApi);

  readonly rsn = input.required<string>();
  readonly areas = input.required<AchievementDiaryArea[]>();
  readonly skills = input.required<Record<string, SkillValue>>();
  readonly combatLevel = input.required<number>();
  /** Limits the list to one area, or shows every area when null. */
  readonly focusArea = input<string | null>(null);
  readonly open = input<boolean>(false);
  readonly closed = output<void>();

  readonly quests = signal<Quest[] | null>(null);
  readonly questsError = signal<string | null>(null);

  private readonly questsByName = computed(() => new Map((this.quests() ?? []).map((q) => [q.name, q])));

  private readonly questPoints = computed(() =>
    (this.quests() ?? []).filter((q) => q.state === 'finished').reduce((sum, q) => sum + q.points, 0),
  );

  readonly requirements = computed<AreaRequirements[]>(() => {
    const focus = this.focusArea();
    const quests = this.quests();
    const byName = this.questsByName();

    return [...this.areas()]
      .filter((a) => !focus || a.area === focus)
      .sort((a, b) => a.area.localeCompare(b.area))
      .map((area) => {
        const tiers = TIER_ORDER.map((tierName) => {
          const progress = area.tiers.find((t) => t.tier === tierName);
          const req = DIARY_REQUIREMENTS[area.area]?.[tierName];
          if (!progress || !req || progress.completed >= progress.total) return null;

          const skills = Object.entries(req.skills)
            .map(([key, required]) => {
              const isCombat = key === 'combat';
              const current = isCombat ? this.combatLevel() : (this.skills()[key]?.level ?? 1);
              const notBoostable = !!req.notBoostable?.includes(key);
              const options = notBoostable ? [] : boostOptions(key, current);
              const boosts = options.filter((b) => current + b.amount >= required);
              return {
                key,
                label: isCombat ? 'Combat level' : skillMeta(key).label,
                icon: isCombat ? '⚔️' : skillMeta(key).icon,
                required,
                current,
                notBoostable,
                boosts,
                bestBoost: boosts.length ? null : (options.at(-1) ?? null),
              };
            })
            .filter((s) => s.current < s.required)
            .sort((a, b) => SKILL_ORDER.indexOf(a.key) - SKILL_ORDER.indexOf(b.key));

          // Until the quest list loads (or if it can't), quest checks are left out
          // rather than every quest being shown as missing.
          let questPoints: TierRequirements['questPoints'] = null;
          let missingQuests: MissingQuest[] = [];
          if (quests) {
            if (req.questPoints && this.questPoints() < req.questPoints) {
              questPoints = { required: req.questPoints, current: this.questPoints() };
            }
            const needed = req.allQuests
              ? quests.filter((q) => q.type !== 'mini').map((q) => q.name)
              : req.quests;
            missingQuests = needed
              .map((name) => ({ name, state: byName.get(QUEST_ALIASES[name] ?? name)?.state ?? null }))
              .filter((q) => q.state !== 'finished');
          }

          return {
            tier: tierName,
            completed: progress.completed,
            total: progress.total,
            skills,
            questPoints,
            quests: missingQuests,
            other: req.other,
          };
        }).filter((t): t is TierRequirements => t !== null);
        return { area: area.area, tiers };
      })
      .filter((a) => a.tiers.length > 0);
  });

  /** Skills (by area|tier|skill) whose full boost list is expanded. */
  readonly expandedBoosts = signal<Set<string>>(new Set());
  readonly boostsShown = BOOSTS_SHOWN;

  readonly formatNumber = formatNumber;
  readonly stateLabel = (state: QuestState | null) => (state ? STATE_LABELS[state] : 'Not tracked');

  // Fetches the quest list on first open; RuneProfileApi caches the response,
  // so this shares the request the quests panel already made.
  private loadedFor: string | null = null;

  constructor() {
    effect(() => {
      if (this.open() && this.loadedFor !== this.rsn()) {
        this.fetchQuests(this.rsn());
      }
    });
  }

  close(): void {
    this.closed.emit();
  }

  isExpanded(key: string): boolean {
    return this.expandedBoosts().has(key);
  }

  toggleBoosts(key: string): void {
    const next = new Set(this.expandedBoosts());
    if (next.has(key)) next.delete(key);
    else next.add(key);
    this.expandedBoosts.set(next);
  }

  private fetchQuests(rsn: string): void {
    this.loadedFor = rsn;
    this.questsError.set(null);
    this.runeProfile.getQuests(rsn).subscribe({
      next: (quests) => this.quests.set(quests),
      error: (err: Error) => this.questsError.set(err.message),
    });
  }
}
