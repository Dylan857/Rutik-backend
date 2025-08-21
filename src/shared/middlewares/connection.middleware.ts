import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import Redis from 'ioredis';
import { Request, Response, NextFunction } from 'express';
import { ClientDatabaseConnectionService } from 'src/services/core/client_database_connection/application/client_database_connection.service';
import { InjectRedis } from '@nestjs-modules/ioredis';

@Injectable()
export class ConnectionMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRedis() private readonly redis: Redis,
    private readonly clientDatabaseConnectionService: ClientDatabaseConnectionService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.split(' ')[1];
    let payload: any;

    try {
      payload = this.jwtService.decode(token);
    } catch (error) {
      console.error('JWT inválido:', error.message);
      return next();
    }

    const clientId = payload?.clientId;
    if (!clientId) return next();

    const redisKey = `client_config:${clientId}`;

    let clientConfig = await this.redis.get(redisKey);

    if (!clientConfig) {
      const databaseConnection = (
        await this.clientDatabaseConnectionService.findByClientId(clientId)
      ).data;

      clientConfig = JSON.stringify({
        dbHost: databaseConnection.dbHost,
        dbName: databaseConnection.dbName,
        dbUser: databaseConnection.dbUser,
        dbPass: databaseConnection.dbPassword,
        dbPort: databaseConnection.dbPort,
      });

      await this.redis.set(redisKey, clientConfig, 'EX', 3600);
    }

    req['connectionData'] = JSON.parse(clientConfig);
    next();
  }
}
