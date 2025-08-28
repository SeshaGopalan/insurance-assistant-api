import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { AdminModule } from './admin/admin.module';
import { UsersModule } from './users/users.module';
import { OrchestrationModule } from './orchestration/orchestration.module';

@Module({
  imports: [
    AuthModule,
    ChatModule,
    AdminModule,
    UsersModule,
    OrchestrationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}