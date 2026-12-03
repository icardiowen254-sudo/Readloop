import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'readloop-api',
      timestamp: new Date().toISOString(),
    };
  }
}
