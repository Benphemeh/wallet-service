import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Wallet } from './entities/wallet.entity';
import { Transaction, TransactionType } from './entities/transaction.entity';
import { WalletStorageService } from './wallet-storage.service';
import {
  InsufficientBalanceException,
  InvalidTransferException,
  WalletNotFoundException,
} from './exceptions/wallet.exceptions';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { FundWalletDto } from './dto/fund-wallet.dto';
import { TransferWalletDto } from './dto/transfer-wallet.dto';

@Injectable()
export class WalletService {
  constructor(private readonly storageService: WalletStorageService) {}

  async createWallet(createWalletDto: CreateWalletDto): Promise<Wallet> {
    const walletId = uuidv4();
    const currency = createWalletDto.currency || 'USD';
    const wallet = new Wallet(walletId, currency, 0);

    return this.storageService.createWallet(wallet);
  }

  async fundWallet(walletId: string, fundWalletDto: FundWalletDto): Promise<Wallet> {
    const wallet = this.storageService.getWallet(walletId);
    if (!wallet) {
      throw new WalletNotFoundException(walletId);
    }

    const newBalance = wallet.balance + fundWalletDto.amount;
    const updatedWallet = this.storageService.updateWalletBalance(walletId, newBalance);

    const transaction = new Transaction(
      uuidv4(),
      walletId,
      TransactionType.FUND,
      fundWalletDto.amount,
    );
    this.storageService.addTransaction(walletId, transaction);

    return updatedWallet;
  }

  async transferFunds(
    senderWalletId: string,
    transferDto: TransferWalletDto,
  ): Promise<{ sender: Wallet; receiver: Wallet }> {
    const senderWallet = this.storageService.getWallet(senderWalletId);
    if (!senderWallet) {
      throw new WalletNotFoundException(senderWalletId);
    }

    const receiverWallet = this.storageService.getWallet(transferDto.receiverWalletId);
    if (!receiverWallet) {
      throw new WalletNotFoundException(transferDto.receiverWalletId);
    }

    if (senderWalletId === transferDto.receiverWalletId) {
      throw new InvalidTransferException();
    }

    if (senderWallet.balance < transferDto.amount) {
      throw new InsufficientBalanceException(senderWallet.balance, transferDto.amount);
    }

    const senderNewBalance = senderWallet.balance - transferDto.amount;
    const receiverNewBalance = receiverWallet.balance + transferDto.amount;

    const updatedSender = this.storageService.updateWalletBalance(
      senderWalletId,
      senderNewBalance,
    );
    const updatedReceiver = this.storageService.updateWalletBalance(
      transferDto.receiverWalletId,
      receiverNewBalance,
    );

    const senderTransaction = new Transaction(
      uuidv4(),
      senderWalletId,
      TransactionType.TRANSFER_OUT,
      transferDto.amount,
      transferDto.receiverWalletId,
    );
    const receiverTransaction = new Transaction(
      uuidv4(),
      transferDto.receiverWalletId,
      TransactionType.TRANSFER_IN,
      transferDto.amount,
      senderWalletId,
    );

    this.storageService.addTransaction(senderWalletId, senderTransaction);
    this.storageService.addTransaction(transferDto.receiverWalletId, receiverTransaction);

    return {
      sender: updatedSender,
      receiver: updatedReceiver,
    };
  }

  async getWalletDetails(
    walletId: string,
  ): Promise<{ wallet: Wallet; transactions: Transaction[] }> {
    const wallet = this.storageService.getWallet(walletId);
    if (!wallet) {
      throw new WalletNotFoundException(walletId);
    }

    const transactions = this.storageService.getTransactions(walletId);

    return {
      wallet,
      transactions,
    };
  }
}

