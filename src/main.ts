import { NestFactory } from '@nestjs/core';
import 'dotenv/config';

import { AppModule } from './app.module';
import { installFatalErrorLogging } from './shared/fatal-error';
import { getAcceptedApiKeys } from './auth/api-key.util';
import { logStructured } from './shared/structured-log';

async function bootstrap() {
  installFatalErrorLogging();
  if (getAcceptedApiKeys().length === 0) {
    logStructured('WARNING', 'PMU_SYNC_API_KEY is not set: every sync route will answer 401', {
      component: 'scheduler-bootstrap',
    });
  }
  const app = await NestFactory.create(AppModule);
  await app.listen(parseInt(process.env.PORT) || 3001);
}
bootstrap();
