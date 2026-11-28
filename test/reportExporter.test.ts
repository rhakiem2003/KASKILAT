import { describe, expect, it, vi } from 'vitest';
import { exportTransactionsToCSV } from '../src/features/reports/utils/reportExporter';
import type { Transaction } from '../src/features/transactions/types/transaction.type';
import type { Category } from '../src/features/categories/types/category.type';

const transaction: Transaction = {
  id: '=1+1',
  type: 'out',
  amount: 12500,
  transaction_date: '2026-11-28',
  merchant: '=HYPERLINK("https://example.com")',
  category_id: 'cat-1',
  payment_method: 'cash',
  description: '+SUM(A1:A2)',
};

const category: Category = {
  id: 'cat-1',
  name: '@SUM(1+1)',
  type: 'out',
  color: '#fff',
  icon: 'tag',
};

describe('exportTransactionsToCSV', () => {
  it('neutralizes spreadsheet formulas in every user-controlled text cell', () => {
    let csv = '';
    const createObjectURL = vi.fn((blob: Blob) => {
      void blob.text().then((text) => {
        csv = text;
      });
      return 'blob:report';
    });

    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL: vi.fn() });
    vi.stubGlobal('document', {
      createElement: vi.fn(() => ({
        setAttribute: vi.fn(),
        click: vi.fn(),
      })),
      body: {
        appendChild: vi.fn(),
        removeChild: vi.fn(),
      },
    });

    exportTransactionsToCSV([transaction], [category]);

    return vi.waitFor(() => {
      expect(csv).toContain(`"'=1+1"`);
      expect(csv).toContain(`"'=HYPERLINK(""https://example.com"")"`);
      expect(csv).toContain(`"'@SUM(1+1)"`);
      expect(csv).toContain(`"'+SUM(A1:A2)"`);
    });
  });
});
