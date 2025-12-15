export enum TransactionType {
  FUND = 'FUND',
  TRANSFER_OUT = 'TRANSFER_OUT',
  TRANSFER_IN = 'TRANSFER_IN',
}

export class Transaction {
  id: string;
  walletId: string;
  type: TransactionType;
  amount: number;
  relatedWalletId?: string;
  createdAt: Date;

  constructor(
    id: string,
    walletId: string,
    type: TransactionType,
    amount: number,
    relatedWalletId?: string,
  ) {
    this.id = id;
    this.walletId = walletId;
    this.type = type;
    this.amount = amount;
    this.relatedWalletId = relatedWalletId;
    this.createdAt = new Date();
  }
}

