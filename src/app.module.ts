import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { CoreModule } from './services/core/core.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SecurityModule } from './services/security/security.module';
import { RedisModule, RedisModuleOptions } from '@nestjs-modules/ioredis';
import { ConnectionMiddleware } from './shared/middlewares/connection.middleware';
import { ConnectionDatasourceMiddleware } from './shared/middlewares/connection_datasource.middleware';
import { TenantContextMiddleware } from './shared/middlewares/tenant-context.middleware';
import { TenantModule } from './services/tenants/tenant.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtGuard } from './shared/guards/jwt-guard.guard';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: configService.get<string>('DB_TYPE') as any,
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [__dirname + '/services/core/**/domain/*.entity{.ts,.js}'],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    RedisModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): RedisModuleOptions => ({
        type: 'single',
        options: {
          host: configService.get<string>('REDIS_HOST', 'localhost'),
          port: configService.get<number>('REDIS_PORT', 6379),
        },
      }),
    }),
    CoreModule,
    SecurityModule,
    TenantModule,
    HttpModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtGuard,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(
        ConnectionMiddleware,
        ConnectionDatasourceMiddleware,
        TenantContextMiddleware,
      )
      .exclude(
        { path: 'auth', method: RequestMethod.ALL },
        { path: 'user', method: RequestMethod.ALL },
        { path: 'client', method: RequestMethod.ALL },
      )
      .forRoutes({ path: '*path', method: RequestMethod.ALL });
  }
}
