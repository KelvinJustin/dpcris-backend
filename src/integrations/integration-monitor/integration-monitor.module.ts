import { Module } from '@nestjs/common';
import { IntegrationMonitorService } from './integration-monitor.service.js';
import { IntegrationMonitorController } from './integration-monitor.controller.js';

@Module({
  providers: [IntegrationMonitorService],
  controllers: [IntegrationMonitorController]
})
export class IntegrationMonitorModule {}
