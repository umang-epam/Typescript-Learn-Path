type Predicate<T> = (item: T) => boolean;

// type Predicate<T> = (item: T) => boolean;

function filter<T>(items: T[], predicate: Predicate<T>): T[] {
    const result: T[] = [];

    for (const item of items) {
        if (predicate(item)) {
            result.push(item);
        }
    }

    return result;
}