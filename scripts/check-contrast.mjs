/**
 * WCAG AA contrast check for the design tokens in both themes.
 *
 * Every foreground/background pair the site actually renders is listed here
 * with the ratio it has to clear: 4.5 for text, 3.0 for large text and
 * non-text UI boundaries. Run via `pnpm contrast`; exits non-zero on a failure.
 */

const THEMES = {
  light: { bg: '#fbfaf7', fg: '#1b1b1b', muted: '#5f5f5f', accent: '#2f5d8a', rule: '#e4e1da' },
  dark: { bg: '#121212', fg: '#e8e6e1', muted: '#a3a09a', accent: '#8fb6e0', rule: '#2a2a2a' },
};

/**
 * Derived surfaces, matching the `color-mix()` calls in global.css so this
 * check covers what the page really paints, not just the five raw tokens.
 */
const DERIVED = {
  'accent-wash': ['accent', 'bg', 0.08], // monogram discs
  surface: ['fg', 'bg', 0.03], // <pre> blocks
};

/** fg, bg, minimum ratio, what renders it. */
const PAIRS = [
  ['fg', 'bg', 4.5, 'body text'],
  ['muted', 'bg', 4.5, 'meta lines, summaries, chips'],
  ['accent', 'bg', 4.5, 'links, active nav'],
  ['bg', 'accent', 4.5, 'primary button label, active filter chip'],
  ['bg', 'fg', 4.5, 'primary button on hover (inverts to --fg)'],
  ['fg', 'surface', 4.5, 'BibTeX and code blocks'],
  ['accent', 'accent-wash', 4.5, 'avatar monogram'],
  ['rule', 'bg', 1.2, 'hairline rules (decorative, informational only)'],
];

const srgbToLinear = (channel) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return (
    0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)
  );
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** sRGB `color-mix(in srgb, a <pct>%, b)`. */
function mix(a, b, weight) {
  const channel = (i) => {
    const av = parseInt(a.slice(i, i + 2), 16);
    const bv = parseInt(b.slice(i, i + 2), 16);
    return Math.round(av * weight + bv * (1 - weight))
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

let failed = 0;

for (const [theme, base] of Object.entries(THEMES)) {
  const tokens = { ...base };
  for (const [name, [a, b, weight]] of Object.entries(DERIVED)) {
    tokens[name] = mix(base[a], base[b], weight);
  }
  console.log(`\n${theme}`);
  for (const [fg, bg, min, usage] of PAIRS) {
    const value = ratio(tokens[fg], tokens[bg]);
    const ok = value >= min;
    const advisory = min < 3;
    if (!ok && !advisory) failed += 1;
    const mark = advisory ? '·' : ok ? '✓' : '✗';
    console.log(
      `  ${mark} ${`--${fg} on --${bg}`.padEnd(24)} ${value.toFixed(2).padStart(5)}:1` +
        `  (needs ${min.toFixed(1)})  ${usage}`,
    );
  }
}

console.log(
  failed === 0 ? '\nAll required token pairs meet WCAG AA.\n' : `\n${failed} pair(s) below AA.\n`,
);
process.exit(failed === 0 ? 0 : 1);
