import { useId } from 'react';
import type { Reading } from '../lib/types';

type Props = {
  readings: Reading[];
  compact?: boolean;
};

export function GlucoseTrend({ readings, compact = false }: Props) {
  const captionId = useId();
  const ordered = readings.slice(0, compact ? 7 : 10).reverse();
  if (!ordered.length) return null;

  const width = 320;
  const height = compact ? 64 : 140;
  const inset = compact ? 5 : 18;
  const top = compact ? 8 : 20;
  const bottom = height - inset;
  const values = ordered.map(reading => reading.value);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const points = values.map((value, index) => ({
    x: values.length === 1 ? width / 2 : inset + index * (width - 2 * inset) / (values.length - 1),
    y: high === low ? (top + bottom) / 2 : bottom - (value - low) / (high - low) * (bottom - top),
  }));
  const line = points.map(({ x, y }) => `${x},${y}`).join(' ');
  const area = `${points[0].x},${bottom} ${line} ${points[points.length - 1].x},${bottom}`;

  return (
    <figure className={compact ? 'glucose-chart compact' : 'glucose-chart'}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Glucose readings, oldest to newest: ${values.join(', ')} mmol/L`} aria-describedby={captionId}>
        {!compact && [top, (top + bottom) / 2, bottom].map(y =>
          <line key={y} className="chart-grid" x1={inset} x2={width - inset} y1={y} y2={y} />
        )}
        {points.length > 1 && <>
          <polygon className="chart-area" points={area} />
          <polyline className="chart-line" points={line} pathLength={1} />
        </>}
        {points.map(({ x, y }, index) =>
          <circle className="chart-dot" key={ordered[index].id} cx={x} cy={y} r={compact ? 3 : 4}>
            <title>{values[index]} mmol/L</title>
          </circle>
        )}
      </svg>
      <figcaption id={captionId} className="small-label">
        {ordered.length === 1 ? '1 reading' : `${ordered.length} readings · Oldest to newest`}
        {!compact && ` · ${low === high ? low : `${low}–${high}`} mmol/L`}
      </figcaption>
    </figure>
  );
}
