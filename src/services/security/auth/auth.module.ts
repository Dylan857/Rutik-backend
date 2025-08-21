import { Module } from '@nestjs/common';
import { AuthController } from './infrastructure/api/controllers/auth.controller';
import { AuthService } from './application/auth.service';
import { UserModule } from 'src/services/core/user/user.module';
import { JwtGlobalModule } from '../jwt/jwt.module';
@Module({
  imports: [UserModule, JwtGlobalModule],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [],
})
export class AuthModule {}
