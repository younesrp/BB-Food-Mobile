import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-firebase-jwt';
import { AuthService } from '../auth.service';

@Injectable()
export class FirebaseStrategy extends PassportStrategy(Strategy, 'firebase') {
  constructor(private readonly authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(token: string) {
    const decodedToken = await this.authService.verifyToken(token);
    if (!decodedToken) throw new UnauthorizedException();

    const user = await this.authService.getOrCreateUser(
      decodedToken.uid,
      decodedToken.email ?? '',
      decodedToken.name,
    );

    return user;
  }
}
