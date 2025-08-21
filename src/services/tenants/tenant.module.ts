import { Module } from '@nestjs/common';
import { TransportModule } from './transport/transport.module';
import { EducationModule } from './education/education.module';

@Module({
  imports: [TransportModule, EducationModule],
  exports: [TransportModule, EducationModule],
})
export class TenantModule {}
