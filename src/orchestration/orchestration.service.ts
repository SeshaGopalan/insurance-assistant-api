import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrchestrationService {
  constructor(private http: HttpService) {}

  async run(prompt: string): Promise<any> {
    try {
      const res = await firstValueFrom(
        this.http.post('http://localhost:5000/run-agent', { prompt })
      );
      return res?.data ?? { error: 'Empty response from orchestration' };
    } catch (err) {
      return { error: 'Failed to reach orchestration service', details: err.message };
    }
  }
}