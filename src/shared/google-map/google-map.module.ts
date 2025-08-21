import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { GoogleMapService } from './google-map.service';

@Module({
  imports: [HttpModule],
  providers: [GoogleMapService],
  exports: [GoogleMapService],
})
export class GoogleMapModule {}
