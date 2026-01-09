import { Module, APP_INTERCEPTOR } from '@nestjs/common';
import { ThrottlerGuard } from './throttler.guard';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ThrottlerGuard,
    },
  ],
})
export class ThrottlerModule {}
