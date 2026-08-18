import { Injectable, Logger } from '@nestjs/common';
import * as admin from 'firebase-admin';

export interface PushNotificationPayload {
  title: string;
  body: string;
  data?: Record<string, string>;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async sendToDevice(deviceToken: string, payload: PushNotificationPayload) {
    try {
      await admin.messaging().send({
        token: deviceToken,
        notification: { title: payload.title, body: payload.body },
        data: payload.data,
        apns: { payload: { aps: { sound: 'default' } } },
        android: { priority: 'high', notification: { sound: 'default' } },
      });
    } catch (error) {
      this.logger.warn(`Push notification failed for token ${deviceToken}: ${error}`);
    }
  }

  async sendToMultiple(tokens: string[], payload: PushNotificationPayload) {
    if (!tokens.length) return;
    const messages = tokens.map((token) => ({
      token,
      notification: { title: payload.title, body: payload.body },
      data: payload.data,
    }));
    try {
      await admin.messaging().sendEach(messages);
    } catch (error) {
      this.logger.warn(`Bulk push notification failed: ${error}`);
    }
  }

  async notifyOrderStatusChange(deviceToken: string, orderNumber: string, status: string) {
    const labels: Record<string, string> = {
      CONFIRMED: 'Commande confirmée',
      PREPARING: 'En préparation',
      READY: 'Commande prête',
      DELIVERED: 'Commande livrée',
      CANCELLED: 'Commande annulée',
    };
    const body = labels[status] ?? `Statut: ${status}`;
    await this.sendToDevice(deviceToken, {
      title: `BB Food · ${orderNumber}`,
      body,
      data: { type: 'ORDER_STATUS', status, orderNumber },
    });
  }
}
