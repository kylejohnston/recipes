// The only source of page colors: evenly spaced stops, top of the document to bottom.
export const stops = ['#2d106e', '#441b82', '#602997', '#7d36a9', '#a347be'];

export const top = stops[0];
export const bottom = stops[stops.length - 1];
export const gradient = `linear-gradient(to bottom, ${stops.join(', ')})`;

// Color of the gradient at position t (0 = top of the document, 1 = bottom).
export function colorAt(t: number) {
	const x = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
	const i = Math.min(Math.floor(x), stops.length - 2);
	const channel = (hex: string, c: number) => parseInt(hex.slice(1 + c * 2, 3 + c * 2), 16);
	const mixed = [0, 1, 2].map((c) =>
		Math.round(channel(stops[i], c) + (channel(stops[i + 1], c) - channel(stops[i], c)) * (x - i))
	);
	return '#' + mixed.map((v) => v.toString(16).padStart(2, '0')).join('');
}
