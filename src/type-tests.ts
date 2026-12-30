import { first, getProperty, Store } from './generics.js';

const user = { id: 1, name: 'Ada' };
const name: string = getProperty(user, 'name');
const id: number = getProperty(user, 'id');

// @ts-expect-error
getProperty(user, 'email');

const labels = new Store();
// @ts-expect-error
labels.set('status', 123);

const counters = new Store(['visits', 0]);
counters.set('visits', 42);
// @ts-expect-error
counters.set('visits', 'many');

// @ts-expect-error
const status: number = first([200]);
