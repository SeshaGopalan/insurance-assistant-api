import { Injectable } from '@nestjs/common';
import * as fs from 'fs';

@Injectable()
export class UsersService {
    private users: any[];
    constructor() {
        const raw = fs.readFileSync('src/data/users.json', 'utf8');
        this.users = JSON.parse(raw);
    }


  async findOne(username: string) {
    return this.users.find(user => user.username === username);
  }

}
