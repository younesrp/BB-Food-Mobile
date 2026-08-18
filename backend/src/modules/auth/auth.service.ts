import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly usersService: UsersService,
  ) {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: config.get('firebase.projectId'),
          clientEmail: config.get('firebase.clientEmail'),
          privateKey: config.get('firebase.privateKey'),
        }),
      });
    }
  }

  async verifyToken(token: string) {
    try {
      return await admin.auth().verifyIdToken(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  async getOrCreateUser(firebaseUid: string, email: string, displayName?: string) {
    const existing = await this.usersService.findByFirebaseUid(firebaseUid);
    if (existing) return existing;

    return this.usersService.create({
      firebaseUid,
      email,
      fullName: displayName ?? 'User',
    });
  }
}
