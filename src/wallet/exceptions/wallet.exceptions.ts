import { HttpException, HttpStatus } from '@nestjs/common';

export class WalletNotFoundException extends HttpException {
  constructor(walletId: string) {
    super(`Wallet with ID ${walletId} not found`, HttpStatus.NOT_FOUND);
  }
}

export class InsufficientBalanceException extends HttpException {
  constructor(currentBalance: number, requestedAmount: number) {
    super(
      `Insufficient balance. Current balance: ${currentBalance}, Requested amount: ${requestedAmount}`,
      HttpStatus.BAD_REQUEST,
    );
  }
}

export class InvalidTransferException extends HttpException {
  constructor() {
    super('Cannot transfer funds to the same wallet', HttpStatus.BAD_REQUEST);
  }
}
