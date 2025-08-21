import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { CustomException } from '../exceptions/custom-exception';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly JwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.get<boolean>(
      'isPublic',
      context.getHandler(),
    );
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new CustomException('Missing or invalid Authorization header', 401);
    }
    const token = authHeader.replace('Bearer ', '').trim();
    try {
      const payload = this.JwtService.verify(token, {
        secret: this.configService.get<string>('JWTSECRET'),
      });
      request.clientId = payload.clientId;
      return true;
    } catch (err) {
      console.log(err);
      throw new CustomException('Invalid or expired token', 401);
    }
  }
}
