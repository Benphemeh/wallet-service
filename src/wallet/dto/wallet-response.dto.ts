import { ApiProperty } from '@nestjs/swagger';

export class TransactionResponseDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174001' })
  walletId: string;

  @ApiProperty({ enum: ['FUND', 'TRANSFER_OUT', 'TRANSFER_IN'], example: 'FUND' })
  type: string;

  @ApiProperty({ example: 100.5 })
  amount: number;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174002', required: false })
  relatedWalletId?: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;
}

export class WalletResponseDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id: string;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiProperty({ example: 150.75 })
  balance: number;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;

  @ApiProperty({ type: [TransactionResponseDto], required: false })
  transactions?: TransactionResponseDto[];
}

