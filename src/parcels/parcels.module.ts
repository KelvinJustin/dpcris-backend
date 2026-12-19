import { Module } from '@nestjs/common';
import { ParcelsService } from './parcels.service.js';
import { ParcelsController } from './parcels.controller.js';

@Module({
  providers: [ParcelsService],
  controllers: [ParcelsController]
})
export class ParcelsModule {}
