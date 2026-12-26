import type { JSX } from 'react';
import {
  GuideDataWrapper,
  StatCard,
  StatCardDivider,
  StatCardLabel,
  StatCardValue,
  type MarkerGroup,
} from 'src/interface/guide/components';
import SoulShardTracker from './SoulShardTracker';
import { InsetContainer } from 'src/interface/guide/components/BuffUptimeBar';
import { formatDuration, formatPercentage } from 'src/common/format';
import { Tooltip } from 'src/interface';

interface Props {
  tracker: SoulShardTracker;
  startTime: number;
  endTime: number;
  markerGroups?: MarkerGroup[];
}

export default function SoulShardTimeline({
  tracker,
  startTime,
  endTime,
  markerGroups,
}: Props): JSX.Element {
  const updates = tracker.resourceUpdates;
  const dataPoints = updates.map((update) => ({
    timestamp: update.timestamp,
    value: update.current,
  }));

  if (updates.length > 0) {
    const first = updates[0];
    dataPoints.unshift({ timestamp: startTime, value: first.current - (first.change ?? 0) });
  }

  const timeAtMax = dataPoints.reduce((sum, point, i) => {
    const next = dataPoints[i + 1]?.timestamp ?? endTime;
    return point.value >= 5 ? sum + (next - point.timestamp) : sum;
  }, 0);
  const percentAtMax = timeAtMax / (endTime - startTime);

  // spaced in multiples of 30s, with at most ~16 labels so long keys stay readable
  const labelInterval = Math.ceil((endTime - startTime) / 16 / 30000) * 30000;
  const labelTimes: number[] = [];
  for (let time = 0; time <= endTime - startTime; time += labelInterval) {
    labelTimes.push(time);
  }

  return (
    <GuideDataWrapper
      title="Soul Shards"
      subtitle="Timeline"
      stats={
        <>
          <StatCard color="#F44336">
            <StatCardValue>{formatPercentage(percentAtMax, 0)}%</StatCardValue>
            <StatCardDivider />
            <StatCardLabel>At Max</StatCardLabel>
          </StatCard>
          <StatCard color="#888">
            <StatCardValue>{tracker.wasted}</StatCardValue>
            <StatCardDivider />
            <StatCardLabel>Wasted</StatCardLabel>
          </StatCard>
        </>
      }
    >
      <InsetContainer>
        <svg
          width={'100%'}
          height={'200'}
          viewBox="0 0 100 5"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          style={{ display: 'block' }}
          role="img"
          aria-label="Soul Shards over time"
        >
          {dataPoints.map((point, i) => {
            const next = dataPoints[i + 1]?.timestamp ?? endTime;
            return (
              <rect
                key={i}
                x={((point.timestamp - startTime) / (endTime - startTime)) * 100}
                y={5 - point.value}
                width={((next - point.timestamp) / (endTime - startTime)) * 100}
                height={point.value}
                fill={point.value >= 5 ? '#F44336' : '#8788EE'}
              />
            );
          })}
          {[1, 2, 3, 4].map((shards) => (
            <line
              key={shards}
              x1={0}
              x2={100}
              y1={5 - shards}
              y2={5 - shards}
              stroke="rgba(0, 0, 0, 0.35)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </InsetContainer>
      <div style={{ position: 'relative', height: 18, margin: '4px 5px 0' }}>
        {labelTimes.map((time) => (
          <span
            key={time}
            style={{
              position: 'absolute',
              left: `${(time / (endTime - startTime)) * 100}%`,
              transform: 'translateX(-50%)',
            }}
          >
            {formatDuration(time)}
          </span>
        ))}
      </div>
      {markerGroups?.map((group) => (
        <div key={group.label}>
          <div style={{ position: 'relative', height: 12, margin: '4px 5px 0' }}>
            {group.timestamps.map((timestamp) => (
              <Tooltip
                key={timestamp}
                content={`${group.label} at ${formatDuration(timestamp - startTime)}`}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: `${((timestamp - startTime) / (endTime - startTime)) * 100}%`,
                    width: 4,
                    height: '100%',
                    backgroundColor: group.color,
                  }}
                />
              </Tooltip>
            ))}
          </div>
          <small style={{ color: group.color }}>{group.label}</small>
        </div>
      ))}
    </GuideDataWrapper>
  );
}
