import { GuideProps, Section, SubSection } from 'interface/guide';
import CombatLogParser from '../../CombatLogParser';
import SoulShardTimeline from '../../../shared/resources/SoulShardTimeline';
import TALENTS from 'common/TALENTS/warlock';
import { SpellLink } from 'interface';
import SPELLS from 'src/common/SPELLS';

function ResourceUsage({ modules, info }: GuideProps<typeof CombatLogParser>) {
  return (
    <Section title="Resource Use">
      <SubSection title="Soul Shards">
        <>
          <p>
            Soul Shards are your main spending resource, and you can hold up to 5. Time spent at 5
            is shown in red, because any shard you generate there is wasted.
          </p>
          <p>
            Some time spent at 5 shards is normal when you're moving or when{' '}
            <SpellLink spell={SPELLS.AGONY} /> is ticking on many targets. Look for long red
            stretches where you could have been spending.
          </p>
          {info.combatant.hasTalent(TALENTS.SHADOW_OF_DEATH_TALENT) && (
            <p>
              <SpellLink spell={TALENTS.SHADOW_OF_DEATH_TALENT} /> generates shards when you cast{' '}
              <SpellLink spell={TALENTS.DARK_HARVEST_TALENT} />, so spend down to about 2 first.
            </p>
          )}
          <SoulShardTimeline
            tracker={modules.soulShardTracker}
            startTime={info.fightStart}
            endTime={info.fightEnd}
            markerGroups={[
              {
                label: 'Dark Harvest',
                color: '#F59E0B',
                timestamps: modules.darkHarvest.casts.map((cast) => cast.timestamp),
              },
              {
                label: 'Summon Darkglare',
                color: '#10B981',
                timestamps: modules.darkglare.casts.map((cast) => cast.timestamp),
              },
            ]}
          />
        </>
      </SubSection>
    </Section>
  );
}

export default ResourceUsage;
