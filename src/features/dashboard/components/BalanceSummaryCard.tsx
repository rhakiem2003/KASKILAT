/**
 * @file BalanceSummaryCard.tsx
 * @description Kartu ringkasan saldo kas utama, kas masuk, dan kas keluar bulan ini.
 */

import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Wallet, TrendingUp } from 'lucide-react';
import type { TransactionSummary } from '../../transactions/types/transaction.type';
import type { TemplateType } from '../../../lib/templates';
import { formatRupiah } from '../../transactions/utils/formatRupiah';

interface BalanceSummaryCardProps {
  summary: TransactionSummary;
  template?: TemplateType;
  onScanClick: () => void;
}

export const BalanceSummaryCard: React.FC<BalanceSummaryCardProps> = ({
  summary,
  template = 'umkm',
  onScanClick,
}) => {
  const netProfitMonth = summary.totalIncomeMonth - summary.totalExpenseMonth;

  return (
    <div className="w-full space-y-3">
      {/* Kartu Saldo Utama */}
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ledger text-white p-5 sm:p-6 shadow-lg shadow-ledger/20 border border-white/10">
        <div className="absolute left-0 top-6 bottom-6 w-px bg-white/15" />

        <div className="relative z-10 pl-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-ledger-muted text-xs font-medium mb-1">
              <Wallet className="w-4 h-4 text-cash-in" />
              <span>{template === 'personal' ? 'Total Saldo' : 'Total Saldo Kas Usaha'}</span>
            </div>
            <h2 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-white">
              {formatRupiah(summary.totalBalance)}
            </h2>
            <div className="flex items-center gap-2 mt-2 text-xs text-ledger-muted">
              <span className="flex items-center gap-1 text-ledger-in font-medium">
                <TrendingUp className="w-3.5 h-3.5" />
                Arus Kas Bulan Ini:
              </span>
              <span className={`font-mono font-semibold tabular-nums ${netProfitMonth >= 0 ? 'text-ledger-in' : 'text-ledger-out'}`}>
                {netProfitMonth >= 0 ? '+' : ''}{formatRupiah(netProfitMonth)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onScanClick}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-action text-white font-bold text-sm shadow-md shadow-action/25 active:scale-[0.98] transition-all shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ledger"
          >
            <span>+ Catat Transaksi</span>
          </button>
        </div>

        <div className="relative z-10 pl-4 mt-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-ledger-in/50" />
          <span className="h-2 w-2 rounded-full bg-ledger-in" />
          <span className="h-px flex-1 bg-ledger-out/50" />
        </div>
      </div>

      {/* 2 Kolom Ringkasan: Kas Masuk & Kas Keluar Bulan Ini */}
      <div className="grid grid-cols-2 gap-3">
        {/* Kas Masuk */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40">
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-semibold mb-1">
            <ArrowDownLeft className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Kas Masuk (Bulan Ini)</span>
          </div>
          <p className="text-lg sm:text-xl font-bold tabular-nums text-emerald-800 dark:text-emerald-300">
            {formatRupiah(summary.totalIncomeMonth)}
          </p>
        </div>

        {/* Kas Keluar */}
        <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/40">
          <div className="flex items-center gap-1.5 text-xs text-rose-700 dark:text-rose-400 font-semibold mb-1">
            <ArrowUpRight className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Kas Keluar (Bulan Ini)</span>
          </div>
          <p className="text-lg sm:text-xl font-bold tabular-nums text-rose-800 dark:text-rose-300">
            {formatRupiah(summary.totalExpenseMonth)}
          </p>
        </div>
      </div>
    </div>
  );
};
