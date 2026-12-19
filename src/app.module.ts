import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { ConfigModule } from './config/config.module.js';
import { DatabaseModule } from './database/database.module.js';
import { AuditModule } from './audit/audit.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TenantsModule } from './tenants/tenants.module.js';
import { OperatorsModule } from './operators/operators.module.js';
import { ParcelsModule } from './parcels/parcels.module.js';
import { TrackingModule } from './tracking/tracking.module.js';
import { SlasModule } from './slas/slas.module.js';
import { LicensingModule } from './licensing/licensing.module.js';
import { FeesModule } from './fees/fees.module.js';
import { TariffsModule } from './tariffs/tariffs.module.js';
import { RevenueAssuranceModule } from './revenue-assurance/revenue-assurance.module.js';
import { ComplianceRiskModule } from './compliance-risk/compliance-risk.module.js';
import { ComplaintsModule } from './complaints/complaints.module.js';
import { SatisfactionModule } from './satisfaction/satisfaction.module.js';
import { EventsModule } from './events/events.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { IntegrationsModule } from './integrations/integrations.module.js';
import { AnalyticalReportingModule } from './analytical-reporting/analytical-reporting.module.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [CommonModule, ConfigModule, DatabaseModule, AuditModule, AuthModule, TenantsModule, OperatorsModule, ParcelsModule, TrackingModule, SlasModule, LicensingModule, FeesModule, TariffsModule, RevenueAssuranceModule, ComplianceRiskModule, ComplaintsModule, SatisfactionModule, EventsModule, NotificationsModule, IntegrationsModule, AnalyticalReportingModule, HealthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
