import { Module } from '@nestjs/common';
import { TenantsService } from './tenants.service.js';

@Module({
  providers: [TenantsService]
})
export class TenantsModule {}
