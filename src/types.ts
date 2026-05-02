/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Wallet {
  walletId: string;
  openingBalance: number;
  name?: string;
}

export type TransactionType = 'credit' | 'debit';

export interface Transaction {
  id?: string;
  walletId: string;
  amount: number;
  type: TransactionType;
  date: string;
  companyName?: string;
  createdAt: any; // Firestore Timestamp
  userId: string;
}

export interface WalletBalance extends Wallet {
  currentBalance: number;
  totalCredit: number;
  totalDebit: number;
}
