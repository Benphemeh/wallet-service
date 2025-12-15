import { Injectable } from '@nestjs/common';
import { Wallet } from './entities/wallet.entity';
import { Transaction } from './entities/transaction.entity';

@Injectable()
export class WalletStorageService {
  private wallets: Map<string, Wallet> = new Map();
  private transactions: Map<string, Transaction[]> = new Map();

  createWallet(wallet: Wallet): Wallet {
    this.wallets.set(wallet.id, wallet);
    this.transactions.set(wallet.id, []);
    return wallet;
  }

  getWallet(walletId: string): Wallet | undefined {
    return this.wallets.get(walletId);
  }

  updateWalletBalance(walletId: string, newBalance: number): Wallet {
    const wallet = this.wallets.get(walletId);
    if (!wallet) {
      throw new Error('Wallet not found');
    }
    wallet.balance = newBalance;
    wallet.updatedAt = new Date();
    return wallet;
  }

  addTransaction(walletId: string, transaction: Transaction): void {
    const transactions = this.transactions.get(walletId) || [];
    transactions.push(transaction);
    this.transactions.set(walletId, transactions);
  }

  getTransactions(walletId: string): Transaction[] {
    return this.transactions.get(walletId) || [];
  }

  walletExists(walletId: string): boolean {
    return this.wallets.has(walletId);
  }
}

