import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { JwtGlobalModule } from './jwt/jwt.module';

@Module({
  imports: [AuthModule, JwtGlobalModule],
  controllers: [],
  providers: [],
  exports: [AuthModule, JwtGlobalModule],
})
export class SecurityModule {}
