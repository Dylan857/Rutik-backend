import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';    
import { Role } from './domain/role.entity';
import { RoleRepositoryImpl } from './infrastructure/repository/role.repository.impl';
import { RoleService } from './application/role.service';
import { RoleController } from './infrastructure/api/controllers/role.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Role])],
    providers: [RoleService, {
        provide: 'ROLEREPOSITORY',
        useClass: RoleRepositoryImpl
    }],
    controllers: [RoleController],
    exports: [RoleService]
})
export class RoleModule {}