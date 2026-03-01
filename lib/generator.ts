type Variants = Record<string, string[]>;

export function generateVariants(
    attributes: Record<string, string[]>,
    exclude: Record<string, string[]>
): string[] {
    const keys = Object.keys(attributes);

    function helper(index: number, current: string[]): string[][] {
        if (index === keys.length) {
            return [current];
        }

        const key = keys[index];
        const values = attributes[key];
        const results: string[][] = [];

        for (const value of values) {
            results.push(...helper(index + 1, [...current, value]));
        }

        return results;
    }

    // Generate all possible combos
    const all = helper(0, []);
    // Turn "exclude" object into a set of excluded combos
    const excludeKeys = Object.keys(exclude);
    function isExcluded(combo: string[]): boolean {
        const result = excludeKeys.every((key, i) => exclude[key].includes(combo[i]))
        return result;
    }

    const result = excludeKeys.length == 0 ? all.map((combo) => combo.join(" ")) : all
        .filter((combo) => !isExcluded(combo))
        .map((combo) => combo.join(" "))
    return result;
}



export function generateData(attributes: Variants): VariantInputForm[] {
    const entries = Object.entries(attributes);
    const items: VariantInputForm[] = []
    entries.map(v => {
        items.push({
            values: v[1],
            attribute_id: Number(v[0])
        })
    })
    return items;
}


export function deleteByKey<T extends object>(obj: T, key: keyof T): Partial<T> {
    const copy = { ...obj };
    delete copy[key];
    // Remove keys with empty arrays
    Object.keys(copy).forEach(k => {
        if (Array.isArray(copy[k]) && copy[k].length === 0) {
            delete copy[k];
        }
    });
    return copy;
}


export function mergeVariants(a: Variants, b: Variants): Variants {
    const result: Variants = { ...a };
    for (const key of Object.keys(b)) {
        if (result[key]) {
            result[key] = Array.from(new Set([...result[key], ...b[key]]));
        } else {
            result[key] = [...b[key]];
        }
    }
    return result;
}