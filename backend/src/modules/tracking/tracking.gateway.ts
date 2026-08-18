import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { LocationUpdateDto, JoinOrderDto } from './dto/location-update.dto';

export interface OrderStatusPayload {
  orderId: string;
  status: string;
  driverInfo?: {
    name: string;
    phone: string;
    rating: number;
    vehicleType: string;
    vehiclePlate: string;
  };
  etaMinutes?: number;
  timestamp: string;
}

export interface DriverLocationPayload {
  orderId: string;
  latitude: number;
  longitude: number;
  heading?: number;
  timestamp: string;
}

@WebSocketGateway({
  namespace: '/tracking',
  cors: {
    origin: '*',
    credentials: false,
  },
  transports: ['websocket', 'polling'],
})
export class TrackingGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(TrackingGateway.name);

  afterInit(server: Server) {
    this.logger.log('TrackingGateway initialised');
  }

  handleConnection(client: Socket) {
    this.logger.debug(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.debug(`Client disconnected: ${client.id}`);
  }

  // ─── Client → Server ───────────────────────────────────────────────────────

  @SubscribeMessage('join_order')
  handleJoinOrder(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: JoinOrderDto,
  ) {
    const room = `order:${data.orderId}`;
    client.join(room);
    this.logger.debug(`${client.id} joined room ${room}`);
    client.emit('joined', { room, orderId: data.orderId });
  }

  @SubscribeMessage('leave_order')
  handleLeaveOrder(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: JoinOrderDto,
  ) {
    const room = `order:${data.orderId}`;
    client.leave(room);
    this.logger.debug(`${client.id} left room ${room}`);
  }

  @SubscribeMessage('driver_location')
  handleDriverLocation(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: LocationUpdateDto,
  ) {
    const room = `order:${data.orderId}`;
    const payload: DriverLocationPayload = {
      orderId: data.orderId,
      latitude: data.latitude,
      longitude: data.longitude,
      heading: data.heading,
      timestamp: new Date().toISOString(),
    };
    // Broadcast to all customers watching this order (excluding the driver sender)
    client.to(room).emit('driver_location', payload);
  }

  // ─── Server → Clients (called programmatically from OrdersService) ─────────

  emitOrderStatus(payload: OrderStatusPayload) {
    const room = `order:${payload.orderId}`;
    this.server.to(room).emit('order_status', payload);
    this.logger.debug(`Emitted order_status to ${room}: ${payload.status}`);
  }

  emitDriverLocation(payload: DriverLocationPayload) {
    const room = `order:${payload.orderId}`;
    this.server.to(room).emit('driver_location', payload);
  }

  emitDriverAssigned(
    orderId: string,
    driverInfo: OrderStatusPayload['driverInfo'],
    etaMinutes: number,
  ) {
    const room = `order:${orderId}`;
    this.server.to(room).emit('driver_assigned', {
      orderId,
      driverInfo,
      etaMinutes,
      timestamp: new Date().toISOString(),
    });
  }
}
