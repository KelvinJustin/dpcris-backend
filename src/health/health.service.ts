import { Injectable } from '@nestjs/common';
import { uptime } from 'process';

@Injectable()
export class HealthService {
  check() {
    return { 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
     };
  }
}
