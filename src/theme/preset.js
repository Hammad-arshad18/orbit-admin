import { definePreset } from '@primeuix/themes';
// The color palettes only (the same in every preset), not a whole preset
import { primitive } from '@primeuix/themes/aura/base';

// Each preset holds styles for every PrimeVue component, so only the one in use is
// downloaded; the others load when someone switches to them.
const loaders = {
    aura: () => import('@primeuix/themes/aura'),
    lara: () => import('@primeuix/themes/lara'),
    nora: () => import('@primeuix/themes/nora')
};
export const presetNames = Object.keys(loaders);

const loaded = {};
/** The base preset by name (falls back to Aura). Resolves at once when already loaded. */
export async function loadPreset(name) {
    const key = loaders[name] ? name : 'aura';
    loaded[key] ??= (await loaders[key]()).default;
    return loaded[key];
}

/**
 * Your own palettes, shades 50–950. Add the name to primaryNames to offer it in the
 * settings panel, e.g. brand: { 50: '#eef6ff', 100: '#d9eaff', …, 950: '#152356' }
 */
export const customPalettes = {};
const palette = (name) => customPalettes[name] || primitive[name] || primitive.violet;

export const primaryNames = ['violet', 'indigo', 'blue', 'sky', 'cyan', 'teal', 'emerald', 'green', 'lime', 'yellow', 'amber', 'orange', 'red', 'rose', 'pink', 'fuchsia', 'purple'];
export const surfaceNames = ['slate', 'gray', 'zinc', 'neutral', 'stone'];

export const primaryPalette = (name) => ({ ...palette(name) });
export const surfacePalette = (name) => ({ 0: '#ffffff', ...palette(name) });
export const swatch = (name) => palette(name)[500];

/** Orbit's theme: a base preset with the chosen primary and surface colors. Load the base with loadPreset(). */
export function createPreset(base, { primary, surface }) {
    return definePreset(base, {
        semantic: {
            primary: primaryPalette(primary),
            colorScheme: {
                light: { surface: surfacePalette(surface) },
                dark: { surface: surfacePalette(surface) }
            }
        }
    });
}
