import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class TransferWalletDto {
  @ApiProperty({
    description: 'ID of the wallet to transfer funds to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty({ message: 'Receiver wallet ID is required' })
  @IsString({ message: 'Receiver wallet ID must be a string' })
  @IsUUID('4', { message: 'Receiver wallet ID must be a valid UUID' })
  receiverWalletId: string;

  @ApiProperty({
    description: 'Amount to transfer',
    example: 50.25,
    minimum: 0.01,
  })
  @IsNotEmpty({ message: 'Amount is required' })
  @IsNumber({}, { message: 'Amount must be a number' })
  @IsPositive({ message: 'Amount must be positive' })
  @Min(0.01, { message: 'Amount must be at least 0.01' })
  amount: number;
}

