import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(user: any): string {
    const payload = { username: user.username, role: user.role };
    return this.jwtService.sign(payload); 
  }

  async validateUser(username: string, password: string): Promise<any> {
    
    if (username === 'admin' && password === 'admin123') {
      return { username: 'admin', role: 'admin' };
    }
    return null;
  }
}