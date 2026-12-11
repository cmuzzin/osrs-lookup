import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RuneProfileApi } from '../../../../core/runeprofile-api';
import { AchievementDiaryArea, Quest } from '../../../../core/runeprofile.models';
import { SkillValue } from '../../../../core/wom.models';
import { DiaryRequirementsModal } from './diary-requirements-modal';

const quest = (name: string, state: Quest['state'], points = 1, type: Quest['type'] = 'members'): Quest => ({
  id: 0,
  name,
  points,
  type,
  state,
});

const skills = (levels: Record<string, number>): Record<string, SkillValue> =>
  Object.fromEntries(
    Object.entries(levels).map(([metric, level]) => [metric, { metric, level, experience: 0, rank: 0 }]),
  );

function setup(areas: AchievementDiaryArea[], levels: Record<string, number>, quests: Quest[], combatLevel = 100) {
  TestBed.configureTestingModule({
    imports: [DiaryRequirementsModal],
    providers: [{ provide: RuneProfileApi, useValue: { getQuests: () => of(quests) } }],
  });
  const fixture = TestBed.createComponent(DiaryRequirementsModal);
  fixture.componentRef.setInput('rsn', 'Tester');
  fixture.componentRef.setInput('areas', areas);
  fixture.componentRef.setInput('skills', skills(levels));
  fixture.componentRef.setInput('combatLevel', combatLevel);
  fixture.componentRef.setInput('open', true);
  fixture.detectChanges();
  return fixture.componentInstance;
}

const ardougne = (easy: number, medium: number): AchievementDiaryArea => ({
  areaId: 1,
  area: 'Ardougne',
  tiers: [
    { tier: 'Easy', completed: easy, total: 10 },
    { tier: 'Medium', completed: medium, total: 12 },
    { tier: 'Hard', completed: 12, total: 12 },
    { tier: 'Elite', completed: 8, total: 8 },
  ],
});

describe('DiaryRequirementsModal', () => {
  it('lists only unmet skills, quest points, and unfinished quests for unfinished tiers', () => {
    const modal = setup([ardougne(10, 3)], { strength: 40, agility: 20, thieving: 99, magic: 51 }, [
      quest('Enlightened Journey', 'finished', 15),
      quest('Underground Pass', 'in_progress'),
    ]);

    const [area] = modal.requirements();
    expect(area.area).toBe('Ardougne');
    expect(area.tiers.map((t) => t.tier)).toEqual(['Medium']);

    const medium = area.tiers[0];
    expect(medium.skills.find((s) => s.key === 'agility')).toMatchObject({ current: 20, required: 39 });
    expect(medium.skills.some((s) => s.key === 'strength' || s.key === 'magic')).toBe(false);
    expect(medium.questPoints).toEqual({ current: 15, required: 20 });
    expect(medium.quests).toContainEqual({ name: 'Underground Pass', state: 'in_progress' });
    expect(medium.quests).toContainEqual({ name: 'Tower of Life', state: null });
    expect(medium.quests.some((q) => q.name === 'Enlightened Journey')).toBe(false);
  });

  it('treats every non-mini quest as required for Lumbridge & Draynor Elite', () => {
    const lumbridge: AchievementDiaryArea = {
      areaId: 6,
      area: 'Lumbridge & Draynor',
      tiers: [{ tier: 'Elite', completed: 2, total: 6 }],
    };
    const modal = setup([lumbridge], {}, [
      quest('Dragon Slayer I', 'finished'),
      quest('Song of the Elves', 'not_started'),
      quest('Barbarian Training', 'in_progress', 0, 'mini'),
    ]);

    const names = modal.requirements()[0].tiers[0].quests.map((q) => q.name);
    expect(names).toEqual(['Song of the Elves']);
  });

  it('checks a Recipe for Disaster subquest against the whole quest', () => {
    const westernHard: AchievementDiaryArea = {
      areaId: 10,
      area: 'Western Provinces',
      tiers: [{ tier: 'Hard', completed: 0, total: 13 }],
    };
    const rfdMissing = (state: Quest['state']) => {
      TestBed.resetTestingModule();
      const quests = setup([westernHard], {}, [quest('Recipe for Disaster', state)]).requirements()[0].tiers[0].quests;
      return quests.find((q) => q.name === 'Recipe for Disaster/King Awowogei');
    };

    expect(rfdMissing('in_progress')).toEqual({ name: 'Recipe for Disaster/King Awowogei', state: 'in_progress' });
    expect(rfdMissing('finished')).toBeUndefined();
  });

  it('checks a combat requirement against the combat level', () => {
    const morytaniaEasy: AchievementDiaryArea = {
      areaId: 7,
      area: 'Morytania',
      tiers: [{ tier: 'Easy', completed: 0, total: 11 }],
    };
    const combat = setup([morytaniaEasy], {}, [], 15).requirements()[0].tiers[0].skills.find((s) => s.key === 'combat');
    expect(combat).toMatchObject({ label: 'Combat level', current: 15, required: 20 });
  });

  it('lists boosts that cover a skill gap, and none for a skill that cannot be boosted', () => {
    const desertElite: AchievementDiaryArea = {
      areaId: 5,
      area: 'Desert',
      tiers: [{ tier: 'Elite', completed: 0, total: 6 }],
    };
    const skillsMissing = setup([desertElite], { fletching: 93, thieving: 86 }, []).requirements()[0].tiers[0].skills;

    const fletching = skillsMissing.find((s) => s.key === 'fletching')!;
    expect(fletching.boosts.map((b) => b.name)).toContain('Dragonfruit pie');
    expect(fletching.boosts.every((b) => 93 + b.amount >= 95)).toBe(true);

    const thieving = skillsMissing.find((s) => s.key === 'thieving')!;
    expect(thieving.notBoostable).toBe(true);
    expect(thieving.boosts).toEqual([]);
    expect(thieving.bestBoost).toBeNull();
  });

  it('points to the biggest boost when no single boost closes the gap', () => {
    const modal = setup([ardougne(10, 3)], { agility: 20 }, []);
    const agility = modal.requirements()[0].tiers[0].skills.find((s) => s.key === 'agility')!;
    expect(agility.boosts).toEqual([]);
    expect(agility.bestBoost?.amount).toBe(5);
  });

  it('leaves out areas with every tier finished', () => {
    const modal = setup([ardougne(10, 12)], {}, []);
    expect(modal.requirements()).toEqual([]);
  });
});
