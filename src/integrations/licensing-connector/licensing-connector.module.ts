import { Module } from '@nestjs/common';
import { LicensingConnectorService } from './licensing-connector.service.js';
import { LicensingConnectorController } from './licensing-connector.controller.js';

@Module({
  providers: [LicensingConnectorService],
  controllers: [LicensingConnectorController]
})
export class LicensingConnectorModule {}
