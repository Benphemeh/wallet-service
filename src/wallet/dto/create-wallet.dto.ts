import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreateWalletDto {
  @ApiProperty({
    description: 'Currency code for the wallet',
    example: 'USD',
    default: 'USD',
    enum: ['USD'],
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsIn(['USD'])
  currency?: string;
}

