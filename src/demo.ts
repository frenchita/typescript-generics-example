import { first, getProperty, Store } from './generics.js';

const empty: number[] = [];
const user = { id: 1, name: 'Ada' };

const labels = new Store();
labels.set('status', 'ready');

const counters = new Store(['visits', 0]);

console.log('first:', first([200, 201]));
console.log('empty:', first(empty));
console.log('name:', getProperty(user, 'name'));
console.log('status:', labels.get('status'));
console.log('visits:', counters.get('visits'));
console.log('missing:', counters.get('missing'));
