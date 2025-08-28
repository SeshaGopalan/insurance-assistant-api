import request from 'supertest';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import * as fs from 'fs';
import * as path from 'path';

describe('AdminController (e2e)', () => {
  let app: INestApplication;
  let access_token: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    // Load token from JSON file
    const tokenPath = path.join(__dirname, 'fixtures', 'auth-token.json');
    const raw = fs.readFileSync(tokenPath, 'utf8');
    access_token = JSON.parse(raw).access_token;
  });

  it('/admin/admin-only (GET) should return admin data', async () => {
    const res = await request(app.getHttpServer())
      .get('/admin/admin-only')
      .set('Authorization', `Bearer ${access_token}`)
      .expect(200);

    expect(res.text).toBe('Only admins can access this data');
  });

  afterAll(async () => {
    await app.close();
  });
});