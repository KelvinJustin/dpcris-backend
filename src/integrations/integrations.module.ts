import { Module } from '@nestjs/common';
import { ConnectorFrameworkModule } from './connector-framework/connector-framework.module.js';
import { FormatMappersModule } from './format-mappers/format-mappers.module.js';
import { LicensingConnectorModule } from './licensing-connector/licensing-connector.module.js';
import { FinancialConnectorModule } from './financial-connector/financial-connector.module.js';
import { ApiKeysModule } from './api-keys/api-keys.module.js';
import { IntegrationMonitorModule } from './integration-monitor/integration-monitor.module.js';

@Module({
  imports: [ConnectorFrameworkModule, FormatMappersModule, LicensingConnectorModule, FinancialConnectorModule, ApiKeysModule, IntegrationMonitorModule]
})
export class IntegrationsModule {}
