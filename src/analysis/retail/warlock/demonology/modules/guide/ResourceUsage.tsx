import { GuideProps, Section, SubSection } from 'interface/guide';
import { SpellLink } from 'interface';
import SPELLS from 'common/SPELLS';
import TALENTS from 'common/TALENTS/warlock';
import SoulShardTimeline from 'analysis/retail/warlock/shared/resources/SoulShardTimeline';
import CombatLogParser from '../../CombatLogParser';

function ResourceUsage({ modules, info }: GuideProps<typeof CombatLogParser>) {
  const isDiabolist = info.combatant.hasTalent(TALENTS.DIABOLIC_RITUAL_TALENT);
  const tyrant = <SpellLink spell={SPELLS.SUMMON_DEMONIC_TYRANT} />;

  return (
    <Section title="Resource Use">
      <SubSection title="Soul Shards">
        <p>
          Soul Shards are your main spending resource, and you can hold up to 5. Time spent at 5 is
          shown in red, because any shard you generate there is wasted.
        </p>
        {isDiabolist ? (
          <p>
            Being at 5 right before {tyrant} is fine, since you want to save up for it. At any other
            time, spend your shards before you reach 5.
          </p>
        ) : (
          <p>{tyrant} gives you 3 shards, so spend down to 2 before casting it.</p>
        )}
        <SoulShardTimeline
          tracker={modules.soulShardTracker}
          startTime={info.fightStart}
          endTime={info.fightEnd}
          markerGroups={[
            {
              label: 'Summon Demonic Tyrant',
              color: '#10B981',
              timestamps: modules.DemonicTyrant.tyrantData.map((window) => window.cast),
            },
          ]}
        />
      </SubSection>
    </Section>
  );
}

export default ResourceUsage;
