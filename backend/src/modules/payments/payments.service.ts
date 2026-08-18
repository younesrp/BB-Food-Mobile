import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { PaymentStatus, PaymentMethod } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async createPaymentRecord(
    orderId: string,
    method: PaymentMethod,
    amount: number,
  ) {
    return this.prisma.payment.create({
      data: {
        orderId,
        method,
        amount,
        currency: 'EUR',
        status: PaymentStatus.PENDING,
      },
    });
  }

  async markPaid(orderId: string) {
    const payment = await this.prisma.payment.findUnique({ where: { orderId } });
    if (!payment) throw new NotFoundException('Payment not found');
    return this.prisma.payment.update({
      where: { orderId },
      data: { status: PaymentStatus.SUCCEEDED, paidAt: new Date() },
    });
  }

  async getByOrder(orderId: string) {
    return this.prisma.payment.findUnique({ where: { orderId } });
  }
}
