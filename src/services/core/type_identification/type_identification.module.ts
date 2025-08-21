import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeIdentification } from './domain/type_identification.entity';
import { TypeIdentificationController } from './infrastructure/api/controllers/type_identification.controller';
import { TypeIdentificationRepositoryImpl } from './infrastructure/repository/type_identification.repository.impl';
import { TypeIdentificationService } from './application/type_identification.service';

@Module({
  imports: [TypeOrmModule.forFeature([TypeIdentification])],
  controllers: [TypeIdentificationController],
  providers: [
    {
      provide: 'TYPEIDENTIFICATIONREPOSITORY',
      useClass: TypeIdentificationRepositoryImpl,
    },
    TypeIdentificationService,
  ],
  exports: [TypeIdentificationService],
})
export class TypeIdentificationModule {}
