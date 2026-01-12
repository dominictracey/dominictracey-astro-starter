import { scaleLinear } from 'd3-scale';
import { line } from 'd3-shape';
import { useMemo } from 'react';

export default function Sparkline({ data, width = 160, height = 48, stroke = '#0ea5e9' }) {
  const margin = 4;
  const innerW = width - margin * 2;
  const innerH = height - margin * 2;

  const path = useMemo(() => {
    if (!data?.length) return '';

    const x = scaleLinear().domain([0, data.length - 1]).range([0, innerW]);
    const y = scaleLinear().domain([Math.min(...data), Math.max(...data)]).range([innerH, 0]);
    const generator = line()
      .x((_, i) => x(i))
      .y((d) => y(d));

    return generator(data);
  }, [data, innerW, innerH]);

  if (!path) return null;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <g transform={`translate(${margin},${margin})`}>
        <path d={path} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
