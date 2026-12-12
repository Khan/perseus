// Perseus Native change: mergeTheme from @khanacademy/wonder-blocks-theming,
// which depends on React 18 and aphrodite, as a small deep merge.
export const mergeTheme = <T extends object>(base: T, overrides: Record<string, unknown>): T => {
    const result: any = {...base};
    for (const [key, value] of Object.entries(overrides)) {
        const current = (base as any)[key];
        result[key] =
            value != null && typeof value === 'object' && current != null && typeof current === 'object'
                ? mergeTheme(current, value as any)
                : value;
    }
    return result;
};
