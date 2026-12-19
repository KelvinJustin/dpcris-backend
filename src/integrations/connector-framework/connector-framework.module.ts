import { Module } from '@nestjs/common';
import { ConnectorFrameworkService } from './connector-framework.service.js';

@Module({
  providers: [ConnectorFrameworkService]
})
export class ConnectorFrameworkModule {}
