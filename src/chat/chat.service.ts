import { Injectable } from '@nestjs/common';
import * as config from '../config/app.config.json';

@Injectable()
export class ChatService {
  async getModelConfig() {
    console.log(config.apiKey); //Access config values
    return {
      model: config.model,
      temperature: config.temperature,
    };
  }
}