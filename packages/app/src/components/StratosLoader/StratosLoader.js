import {useRef} from 'react';

import css from './StratosLoader.module.less';

let nextId = 0;

// Geometry from the Stratos brand v3 loader spec (LOADER-SPEC.md), in viewBox units.
// Large: 112 box (splash, page loads, buffering). Small: 24 box, heavier moon and trail.
const LARGE = {
	box: 112, planet: 20, orbit: 34, moon: 5.5, rim: 1.75, trail: 3.5,
	tail: [22.743, 48.931], offsets: [0, 0.3, 0.67, 1], alphas: [0, 0.18, 0.48, 0.78]
};
const SMALL = {
	box: 24, planet: 4.4, orbit: 8.5, moon: 1.9, rim: 1.15, trail: 1.7,
	tail: [3.686, 10.233], offsets: [0, 0.28, 0.65, 1], alphas: [0, 0.24, 0.52, 0.86]
};

// The Stratos loading indicator: a planet with a moon circling it and a fading trail.
// The planet stays still; only a wrapper holding the moon and trail rotates (one CSS
// transform, cheap on Tizen). prefers-reduced-motion slows the turn to 4 s.
const StratosLoader = ({size = 112, label = 'Loading'}) => {
	const idRef = useRef(null);
	if (!idRef.current) idRef.current = `stratosLoader${++nextId}`;
	const id = idRef.current;
	const g = size <= 40 ? SMALL : LARGE;
	const c = g.box / 2;
	const sky = '#38BDF8';
	const px = size + 'px';
	const arc = `M${g.tail[0]} ${g.tail[1]} A${g.orbit} ${g.orbit} 0 0 1 ${c} ${c - g.orbit}`;

	return (
		<div className={css.stratosLoader} role="status" aria-label={label} style={{width: px, height: px}}>
			<svg className={css.layer} viewBox={`0 0 ${g.box} ${g.box}`} width={size} height={size} aria-hidden="true" focusable="false">
				<defs>
					<linearGradient id={`${id}b`} x1="0%" y1="0%" x2="80%" y2="100%">
						<stop stopColor={g === LARGE ? sky : '#2563EB'} />
						<stop offset="0.43" stopColor="#2563EB" />
						<stop offset="1" stopColor="#1D4ED8" />
					</linearGradient>
					{g === LARGE && (
						<radialGradient id={`${id}h`}>
							<stop offset="0.64" stopColor={sky} stopOpacity="0.16" />
							<stop offset="1" stopColor={sky} stopOpacity="0" />
						</radialGradient>
					)}
				</defs>
				{g === LARGE && <circle cx={c} cy={c} r="31" fill={`url(#${id}h)`} />}
				<circle cx={c} cy={c} r={g.planet} fill={`url(#${id}b)`} />
				<circle cx={c} cy={c} r={g.planet} fill="none" stroke={sky} strokeWidth={g.rim} strokeOpacity="0.85" />
			</svg>
			<div className={css.orbit}>
				<svg className={css.layer} viewBox={`0 0 ${g.box} ${g.box}`} width={size} height={size} aria-hidden="true" focusable="false">
					<defs>
						<linearGradient id={`${id}f`} gradientUnits="userSpaceOnUse" x1={g.tail[0]} y1={g.tail[1]} x2={c} y2={c - g.orbit}>
							{g.offsets.map((o, i) => (
								<stop key={o} offset={o} stopColor={sky} stopOpacity={g.alphas[i]} />
							))}
						</linearGradient>
					</defs>
					<path d={arc} fill="none" stroke={`url(#${id}f)`} strokeWidth={g.trail} strokeLinecap="round" />
					<circle cx={c} cy={c - g.orbit} r={g.moon} fill={sky} />
				</svg>
			</div>
		</div>
	);
};

export default StratosLoader;
