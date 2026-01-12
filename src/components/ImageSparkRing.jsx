import { Camera, Coffee } from 'lucide-react';
import { useEffect, useId, useMemo, useState } from 'react';

export default function ImageSparkRing({
  src,
  size = 200,
  ringWidth = 6,
  ringColor = '#facc15',
  rotateDuration = 24, // seconds; set to 0 to disable rotation
  toothCount = 16,
  toothDepth = 10.5,
  imageScale = 0.6, // 0–1, shrink image to give space for teeth
  hubRadius = 70, // optional inner hub outline; set > 0 to show
  sideGearScale = 0.45, // fraction of main size
  sideGearToothCount=8,
  sideGearToothDepth=10.5,
  sideGearRingWidth,
  sideHubRadius = 20,
}) {
  const radius = size / 2;
  const imgRadius = Math.max(0, radius * imageScale);
  const clipId = useId();
  const [showSideGears, setShowSideGears] = useState(false);
  const [hoveredSide, setHoveredSide] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)'); // show side gears at md+
    const handle = (e) => setShowSideGears(e.matches);
    setShowSideGears(mq.matches);
    mq.addEventListener ? mq.addEventListener('change', handle) : mq.addListener(handle);
    return () => {
      mq.removeEventListener ? mq.removeEventListener('change', handle) : mq.removeListener(handle);
    };
  }, []);

  const buildGear = (gearRadius, depth, width, teeth, imageR = 0) => {
    if (!teeth || teeth < 2) return { path: '', outerR: 0, innerR: 0 };

    const depthVal = Math.max(0, depth ?? 10);
    const outerR = gearRadius - width * 0.3;
    const innerR = Math.max(imageR + width * 0.5, outerR - depthVal);
    const step = (Math.PI * 2) / teeth;
    const outerArc = step * 0.45; // portion of the tooth that rides the outer radius

    const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];

    let d = '';
    const [startX, startY] = polar(innerR, 0);
    d += `M ${startX.toFixed(3)} ${startY.toFixed(3)} `;

    for (let i = 0; i < teeth; i += 1) {
      const aStart = i * step;
      const aOuterEnd = aStart + outerArc;
      const aInnerEnd = aStart + step;

      const [outerX, outerY] = polar(outerR, aStart);
      const [outerArcX, outerArcY] = polar(outerR, aOuterEnd);
      const [innerBackX, innerBackY] = polar(innerR, aOuterEnd);
      const [innerArcX, innerArcY] = polar(innerR, aInnerEnd);

      // step out
      d += `L ${outerX.toFixed(3)} ${outerY.toFixed(3)} `;
      // arc along outer radius
      d += `A ${outerR.toFixed(3)} ${outerR.toFixed(3)} 0 0 1 ${outerArcX.toFixed(3)} ${outerArcY.toFixed(3)} `;
      // step back in
      d += `L ${innerBackX.toFixed(3)} ${innerBackY.toFixed(3)} `;
      // arc along inner radius to next valley
      d += `A ${innerR.toFixed(3)} ${innerR.toFixed(3)} 0 0 1 ${innerArcX.toFixed(3)} ${innerArcY.toFixed(3)} `;
    }

    return { path: `${d}Z`, outerR, innerR };
  };

  const mainGear = useMemo(
    () => buildGear(radius, toothDepth, ringWidth, toothCount, imgRadius),
    [radius, toothDepth, ringWidth, toothCount, imgRadius]
  );

  const sideRadius = radius * sideGearScale;
  const sideTeeth = sideGearToothCount ?? toothCount;
  const sideDepth = sideGearToothDepth ?? toothDepth;
  const sideWidth = sideGearRingWidth ?? ringWidth * 0.8;
  const sideDuration = rotateDuration > 0 ? rotateDuration * (sideTeeth / toothCount) : 0;

  const sideGear = useMemo(
    () => (showSideGears ? buildGear(sideRadius, sideDepth, sideWidth, sideTeeth, 0) : { path: '', outerR: 0 }),
    [showSideGears, sideRadius, sideDepth, sideWidth, sideTeeth]
  );

  if (!src || !mainGear.path) return null;

  // Nudge side gears closer so the tooth edges meet the main gear when aligned
  const sideOffset = sideGear.path ? mainGear.outerR + sideGear.outerR - Math.max(ringWidth, sideWidth) * 0.9 : 0;
  const sideVecs = sideGear.path
    ? [
        [Math.cos(Math.PI / 4) * sideOffset, Math.sin(Math.PI / 4) * sideOffset],
        [Math.cos((5 * Math.PI) / 4) * sideOffset, Math.sin((5 * Math.PI) / 4) * sideOffset],
      ]
    : [];
  const baseSideHub = sideGear.path ? sideHubRadius ?? Math.max(0, sideGear.innerR - sideWidth * 0.4) : 0;
  const sideHitR = sideGear.path ? sideGear.outerR + sideWidth : 0;
  const sideIconSize = sideGear.path && baseSideHub > 0 ? Math.max(10, baseSideHub * 0.9) : 0;

  const strokeMain = ringWidth;
  const strokeSide = sideGearRingWidth ?? ringWidth * 0.8;

  const extents = sideGear.path
    ? [
        { x: 0, y: 0, r: mainGear.outerR, s: strokeMain },
        ...sideVecs.map(([x, y]) => ({ x, y, r: sideGear.outerR, s: strokeSide })),
      ]
    : [{ x: 0, y: 0, r: mainGear.outerR, s: strokeMain }];

  const minX = Math.min(...extents.map((p) => p.x - p.r - p.s * 0.5));
  const maxX = Math.max(...extents.map((p) => p.x + p.r + p.s * 0.5));
  const minY = Math.min(...extents.map((p) => p.y - p.r - p.s * 0.5));
  const maxY = Math.max(...extents.map((p) => p.y + p.r + p.s * 0.5));

  const canvasWidth = maxX - minX;
  const canvasHeight = maxY - minY;
  const centerX = -minX;
  const centerY = -minY;

  return (
    <svg width={canvasWidth} height={canvasHeight} viewBox={`0 0 ${canvasWidth} ${canvasHeight}`} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx={centerX} cy={centerY} r={imgRadius} />
        </clipPath>
      </defs>
      <g>
        <image
          href={src}
          x={centerX - imgRadius}
          y={centerY - imgRadius}
          width={imgRadius * 2}
          height={imgRadius * 2}
          clipPath={`url(#${clipId})`}
          preserveAspectRatio="xMidYMid slice"
        />
        <g transform={`translate(${centerX},${centerY})`}>
          {sideGear.path ? (
            <>
              <g
                transform={`translate(${sideVecs[0][0]},${sideVecs[0][1]})`}
                onMouseEnter={() => setHoveredSide(0)}
                onMouseLeave={() => setHoveredSide(null)}
              >
                {sideHitR > 0 ? <circle cx={0} cy={0} r={sideHitR} fill="transparent" stroke="none" /> : null}
                <path
                  d={sideGear.path}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth={sideGearRingWidth ?? ringWidth * 0.8}
                  strokeLinejoin="miter"
                >
                  {rotateDuration > 0 ? (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 0 0"
                      to="-360 0 0"
                      dur={`${sideDuration}s`}
                      repeatCount="indefinite"
                    />
                  ) : null}
                </path>
                {baseSideHub > 0 ? (
                  <circle
                    cx={0}
                    cy={0}
                    r={baseSideHub * (hoveredSide === 0 ? 1.1 : 1)}
                    fill="none"
                    stroke={ringColor}
                    strokeWidth={Math.max(1, sideWidth * 0.75)}
                  />
                ) : null}
                {sideIconSize > 0 ? (
                  (() => {
                    const size = sideIconSize * (hoveredSide === 0 ? 1.1 : 1);
                    return (
                      <g transform={`translate(${-size / 2},${-size / 2})`}>
                        <Camera width={size} height={size} color={ringColor} strokeWidth={2} />
                      </g>
                    );
                  })()
                ) : null}
              </g>
              <g
                transform={`translate(${sideVecs[1][0]},${sideVecs[1][1]})`}
                onMouseEnter={() => setHoveredSide(1)}
                onMouseLeave={() => setHoveredSide(null)}
              >
                {sideHitR > 0 ? <circle cx={0} cy={0} r={sideHitR} fill="transparent" stroke="none" /> : null}
                <path
                  d={sideGear.path}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth={sideGearRingWidth ?? ringWidth * 0.8}
                  strokeLinejoin="miter"
                >
                  {rotateDuration > 0 ? (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 0 0"
                      to="-360 0 0"
                      dur={`${sideDuration}s`}
                      repeatCount="indefinite"
                    />
                  ) : null}
                </path>
                {baseSideHub > 0 ? (
                  <circle
                    cx={0}
                    cy={0}
                    r={baseSideHub * (hoveredSide === 1 ? 1.1 : 1)}
                    fill="none"
                    stroke={ringColor}
                    strokeWidth={Math.max(1, sideWidth * 0.75)}
                  />
                ) : null}
                {sideIconSize > 0 ? (
                  (() => {
                    const size = sideIconSize * (hoveredSide === 1 ? 1.1 : 1);
                    return (
                      <g transform={`translate(${-size / 2},${-size / 2})`}>
                        <Coffee width={size} height={size} color={ringColor} strokeWidth={2} />
                      </g>
                    );
                  })()
                ) : null}
              </g>
            </>
          ) : null}
          <path d={mainGear.path} fill="none" stroke={ringColor} strokeWidth={ringWidth} strokeLinejoin="miter">
            {rotateDuration > 0 ? (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur={`${rotateDuration}s`}
                repeatCount="indefinite"
              />
            ) : null}
          </path>
          {hubRadius > 0 ? (
            <circle
              cx={0}
              cy={0}
              r={hubRadius}
              fill="none"
              stroke={ringColor}
              strokeWidth={Math.max(1, ringWidth * 0.8)}
            />
          ) : null}
        </g>
      </g>
    </svg>
  );
}
