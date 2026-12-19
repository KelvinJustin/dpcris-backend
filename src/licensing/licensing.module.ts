import { Module } from '@nestjs/common';
import { LicensingService } from './licensing.service.js';
import { LicensingController } from './licensing.controller.js';

@Module({
  providers: [LicensingService],
  controllers: [LicensingController]
})
export class LicensingModule {}
