import { Controller, Post, Body } from '@nestjs/common';
import { OrchestrationService } from '../orchestration/orchestration.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly orchestrationService: OrchestrationService) {}

  @Post('ask')
  async ask(@Body() body: { prompt: string }) {
    return this.orchestrationService.run(body.prompt);
  }
}