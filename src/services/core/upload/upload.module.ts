import { Module } from '@nestjs/common';
import { UploadController } from './infrastructure/api/controllers/upload.controller';

@Module({
  controllers: [UploadController],
})
export class UploadModule {}
