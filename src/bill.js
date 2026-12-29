import { priceOf } from './menu.js';

/**
 * One line of the tab looks like { by: 'Asha', item: 'chai', quantity: 2 }.
 * A shared plate also has sharedBy: ['Asha', 'Ravi'], with everyone who eats from it.
 */
export const lineTotal = (line) => priceOf(line.item) * line.quantity;

const add = (amounts) => amounts.reduce((sum, amount) => sum + amount, 0);

export const billTotal = (lines) => add(lines.map(lineTotal));

/** Everyone on the tab, in the order they joined it. */
export const people = (lines) => [...new Set(lines.flatMap((line) => [line.by, ...(line.sharedBy ?? [])]))];

/** Splits an amount in whole paise. The first few people pay the paise left over. */
export function splitEvenly(amount, count) {
  const each = Math.floor(amount / count);
  const left = amount % count;
  return Array.from({ length: count }, (_, i) => each + (i < left ? 1 : 0));
}

const shareOf = (line, name) => splitEvenly(lineTotal(line), line.sharedBy.length)[line.sharedBy.indexOf(name)];

/** What each person owes. */
export function shares(lines) {
  return people(lines).map((name) => {
    const ordered = lines.filter((line) => line.by === name && !line.sharedBy);
    const shared = lines.filter((line) => line.sharedBy?.includes(name));
    return { name, amount: add(ordered.map(lineTotal)) + add(shared.map((line) => shareOf(line, name))) };
  });
}
