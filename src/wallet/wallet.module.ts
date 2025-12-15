import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { WalletStorageService } from './wallet-storage.service';

@Module({
  controllers: [WalletController],
  providers: [WalletService, WalletStorageService],
  exports: [WalletService],
})
export class WalletModule {}

