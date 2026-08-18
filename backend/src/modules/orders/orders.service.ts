import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Optional,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { OrderStatus } from '@prisma/client';
import type { CreateOrderDto } from './dto/create-order.dto';
import type { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { TrackingGateway } from '../tracking/tracking.gateway';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly trackingGateway?: TrackingGateway,
  ) {}

  private generateOrderNumber(): string {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    return `BB-${year}-${random}`;
  }

  async createOrder(userId: string, dto: CreateOrderDto) {
    // Validate all menu items exist and calculate server-side total
    const menuItemIds = dto.items.map((i) => i.menuItemId);
    const menuItems = await this.prisma.menuItem.findMany({
      where: { id: { in: menuItemIds }, isAvailable: true },
    });

    if (menuItems.length !== menuItemIds.length) {
      throw new BadRequestException('One or more menu items are invalid or unavailable');
    }

    const itemMap = new Map(menuItems.map((m) => [m.id, m]));
    let subtotal = 0;

    const orderItems = dto.items.map((item) => {
      const menuItem = itemMap.get(item.menuItemId)!;
      const unitPrice = menuItem.price + (item.supplementsPrice ?? 0);
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;
      return {
        menuItemId: item.menuItemId,
        name: menuItem.name,
        unitPrice,
        quantity: item.quantity,
        totalPrice,
        supplements: item.supplements ?? null,
        notes: item.notes,
      };
    });

    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: dto.restaurantId },
    });
    if (!restaurant) throw new NotFoundException('Restaurant not found');

    const deliveryFee = dto.type === 'DELIVERY' ? restaurant.deliveryFee : 0;
    const total = subtotal + deliveryFee;

    return this.prisma.order.create({
      data: {
        orderNumber: this.generateOrderNumber(),
        userId,
        restaurantId: dto.restaurantId,
        type: dto.type,
        tableNumber: dto.tableNumber,
        deliveryAddress: dto.deliveryAddress ?? undefined,
        notes: dto.notes,
        subtotal,
        deliveryFee,
        tax: 0,
        discount: 0,
        total,
        items: { create: orderItems },
        statusHistory: {
          create: { status: OrderStatus.PENDING },
        },
      },
      include: {
        items: true,
        payment: true,
        statusHistory: { orderBy: { createdAt: 'asc' } },
      },
    });
  }

  async findByUser(userId: string, page = 1, limit = 10) {
    return this.prisma.order.findMany({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { items: true, restaurant: { select: { name: true, logoUrl: true } } },
    });
  }

  async findById(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        restaurant: true,
        payment: true,
        statusHistory: { orderBy: { createdAt: 'asc' } },
      },
    });
    if (!order) throw new NotFoundException(`Order #${id} not found`);
    return order;
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    await this.findById(id);
    const [updatedOrder] = await this.prisma.$transaction([
      this.prisma.order.update({
        where: { id },
        data: {
          status: dto.status,
          ...(dto.status === OrderStatus.CONFIRMED && { confirmedAt: new Date() }),
          ...(dto.status === OrderStatus.READY && { preparedAt: new Date() }),
          ...(dto.status === OrderStatus.DELIVERED && { deliveredAt: new Date() }),
          ...(dto.status === OrderStatus.CANCELLED && {
            cancelledAt: new Date(),
            cancellationReason: dto.note,
          }),
        },
      }),
      this.prisma.orderStatusHistory.create({
        data: { orderId: id, status: dto.status, note: dto.note },
      }),
    ]);

    // Broadcast status change to all clients tracking this order
    this.trackingGateway?.emitOrderStatus({
      orderId: id,
      status: dto.status,
      etaMinutes: dto.etaMinutes,
      timestamp: new Date().toISOString(),
    });

    return updatedOrder;
  }

  async cancelOrder(id: string, userId: string, reason?: string) {
    const order = await this.findById(id);
    if (order.userId !== userId) throw new BadRequestException('Not your order');
    if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
      throw new BadRequestException('Cannot cancel an order in this state');
    }
    return this.updateStatus(id, { status: OrderStatus.CANCELLED, note: reason });
  }
}
