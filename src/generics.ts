export function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

export function getProperty<T extends object, K extends keyof T>(value: T, key: K): T[K] {
  return value[key];
}

export class Store<T = string> {
  private readonly values = new Map<string, T>();

  constructor(initial?: readonly [key: string, value: T]) {
    if (initial !== undefined) {
      this.set(initial[0], initial[1]);
    }
  }

  set(key: string, value: T): void {
    this.values.set(key, value);
  }

  get(key: string): T | undefined {
    return this.values.get(key);
  }
}
