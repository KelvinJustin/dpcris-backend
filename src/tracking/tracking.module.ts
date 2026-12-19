import { Module } from '@nestjs/common';
import { TrackingService } from './tracking.service.js';
import { TrackingController } from './tracking.controller.js';

@Module({
  providers: [TrackingService],
  controllers: [TrackingController]
})
export class TrackingModule {}
