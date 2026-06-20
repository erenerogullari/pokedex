export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};

export class Cache<T> {
    #cache = new Map<string, CacheEntry<T>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add(key: string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val,
        });
    }

    get(key: string) {
        return this.#cache.get(key);
    }

    #reap() {
        const expirationTime = Date.now() - this.#interval;
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < expirationTime) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}
