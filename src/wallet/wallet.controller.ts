import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { WalletService } from './wallet.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { FundWalletDto } from './dto/fund-wallet.dto';
import { TransferWalletDto } from './dto/transfer-wallet.dto';
import { WalletResponseDto } from './dto/wallet-response.dto';

@ApiTags('Wallets')
@Controller('wallets')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new wallet',
    description: 'Creates a new wallet with USD currency and zero balance',
  })
  @ApiBody({
    type: CreateWalletDto,
    examples: {
      default: {
        value: {
          currency: 'USD',
        },
        description: 'Create wallet with default USD currency',
      },
      empty: {
        value: {},
        description: 'Create wallet without specifying currency (defaults to USD)',
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Wallet created successfully',
    type: WalletResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      currency: 'USD',
      balance: 0,
      createdAt: '2024-01-15T10:30:00.000Z',
      updatedAt: '2024-01-15T10:30:00.000Z',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid input',
  })
  async createWallet(@Body() createWalletDto: CreateWalletDto): Promise<WalletResponseDto> {
    const wallet = await this.walletService.createWallet(createWalletDto);
    return {
      id: wallet.id,
      currency: wallet.currency,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    };
  }

  @Post(':id/fund')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Fund a wallet',
    description: 'Adds a positive amount to the wallet balance',
  })
  @ApiParam({
    name: 'id',
    description: 'Wallet ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiBody({
    type: FundWalletDto,
    examples: {
      example1: {
        value: {
          amount: 100.5,
        },
        description: 'Fund wallet with $100.50',
      },
      example2: {
        value: {
          amount: 50,
        },
        description: 'Fund wallet with $50',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Wallet funded successfully',
    type: WalletResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      currency: 'USD',
      balance: 100.5,
      createdAt: '2024-01-15T10:30:00.000Z',
      updatedAt: '2024-01-15T10:35:00.000Z',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid amount or validation error',
  })
  @ApiResponse({
    status: 404,
    description: 'Wallet not found',
  })
  async fundWallet(
    @Param('id') walletId: string,
    @Body() fundWalletDto: FundWalletDto,
  ): Promise<WalletResponseDto> {
    const wallet = await this.walletService.fundWallet(walletId, fundWalletDto);
    return {
      id: wallet.id,
      currency: wallet.currency,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    };
  }

  @Post(':id/transfer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Transfer funds between wallets',
    description: 'Transfers funds from the specified wallet to another wallet',
  })
  @ApiParam({
    name: 'id',
    description: 'Sender wallet ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiBody({
    type: TransferWalletDto,
    examples: {
      example1: {
        value: {
          receiverWalletId: '123e4567-e89b-12d3-a456-426614174001',
          amount: 50.25,
        },
        description: 'Transfer $50.25 to another wallet',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Transfer completed successfully',
    schema: {
      type: 'object',
      properties: {
        sender: {
          type: 'object',
          example: {
            id: '123e4567-e89b-12d3-a456-426614174000',
            currency: 'USD',
            balance: 50.25,
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-15T10:40:00.000Z',
          },
        },
        receiver: {
          type: 'object',
          example: {
            id: '123e4567-e89b-12d3-a456-426614174001',
            currency: 'USD',
            balance: 50.25,
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-15T10:40:00.000Z',
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Insufficient balance, invalid transfer, or validation error',
  })
  @ApiResponse({
    status: 404,
    description: 'Wallet not found (sender or receiver)',
  })
  async transferFunds(
    @Param('id') senderWalletId: string,
    @Body() transferDto: TransferWalletDto,
  ) {
    const result = await this.walletService.transferFunds(senderWalletId, transferDto);
    return {
      sender: {
        id: result.sender.id,
        currency: result.sender.currency,
        balance: result.sender.balance,
        createdAt: result.sender.createdAt,
        updatedAt: result.sender.updatedAt,
      },
      receiver: {
        id: result.receiver.id,
        currency: result.receiver.currency,
        balance: result.receiver.balance,
        createdAt: result.receiver.createdAt,
        updatedAt: result.receiver.updatedAt,
      },
    };
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get wallet details',
    description: 'Retrieves wallet information and transaction history',
  })
  @ApiParam({
    name: 'id',
    description: 'Wallet ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Wallet details retrieved successfully',
    type: WalletResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      currency: 'USD',
      balance: 150.75,
      createdAt: '2024-01-15T10:30:00.000Z',
      updatedAt: '2024-01-15T10:40:00.000Z',
      transactions: [
        {
          id: '123e4567-e89b-12d3-a456-426614174010',
          walletId: '123e4567-e89b-12d3-a456-426614174000',
          type: 'FUND',
          amount: 100.5,
          createdAt: '2024-01-15T10:35:00.000Z',
        },
        {
          id: '123e4567-e89b-12d3-a456-426614174011',
          walletId: '123e4567-e89b-12d3-a456-426614174000',
          type: 'TRANSFER_OUT',
          amount: 50.25,
          relatedWalletId: '123e4567-e89b-12d3-a456-426614174001',
          createdAt: '2024-01-15T10:40:00.000Z',
        },
      ],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Wallet not found',
  })
  async getWalletDetails(@Param('id') walletId: string): Promise<WalletResponseDto> {
    const { wallet, transactions } = await this.walletService.getWalletDetails(walletId);
    return {
      id: wallet.id,
      currency: wallet.currency,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
      transactions: transactions.map((t) => ({
        id: t.id,
        walletId: t.walletId,
        type: t.type,
        amount: t.amount,
        relatedWalletId: t.relatedWalletId,
        createdAt: t.createdAt,
      })),
    };
  }
}

