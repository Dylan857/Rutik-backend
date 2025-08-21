import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './domain/user.entity';
import { UserController } from './infrastructure/api/controllers/user.controller';
import { UserService } from './application/user.service';
import { UserRepositoryImpl } from './infrastructure/repository/user.repository.impl';
import { RoleModule } from '../role/role.module';
import { ClientModule } from '../client/client.module';
import { TypeIdentificationModule } from '../type_identification/type_identification.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    RoleModule,
    ClientModule,
    TypeIdentificationModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'USERREPOSITORY',
      useClass: UserRepositoryImpl,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
