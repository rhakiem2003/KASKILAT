import { describe, expect, it } from 'vitest';
import { normalizeDatabase } from '../src/features/database/services/database-utils';

const validTransaction = {
  id: 'tx-1',
  type: 'out',
  amount: 1000,
  transaction_date: '2026-11-28',
  payment_method: 'cash',
};

function databaseWithAmount(amount: unknown) {
  return {
    version: 1,
    transactions: [{ ...validTransaction, amount }],
    categories: [],
    lastUpdated: '2026-11-28T00:00:00.000Z',
  };
}

describe('normalizeDatabase', () => {
  it('accepts positive numeric strings and normalizes them to numbers', () => {
    const result = normalizeDatabase(databaseWithAmount('1000'));
    expect(result?.transactions[0].amount).toBe(1000);
  });

  it('rejects zero and negative amounts from imported backups', () => {
    expect(normalizeDatabase(databaseWithAmount(0))).toBeNull();
    expect(normalizeDatabase(databaseWithAmount(-1000))).toBeNull();
  });
});
