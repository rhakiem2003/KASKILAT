// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TransactionCard } from '../src/features/transactions/components/TransactionCard';
import type { Transaction } from '../src/features/transactions/types/transaction.type';

afterEach(cleanup);

const transaction: Transaction = {
  id: 'tx-1',
  type: 'out',
  amount: 1000,
  transaction_date: '2026-11-28',
  merchant: 'Toko Contoh',
  payment_method: 'cash',
};

describe('TransactionCard keyboard access', () => {
  it('opens the transaction with Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<TransactionCard transaction={transaction} onClick={onClick} />);

    const card = screen.getByRole('button', { name: /Toko Contoh/ });
    card.focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');

    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
