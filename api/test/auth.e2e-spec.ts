import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { AuthController } from '../src/auth/auth.controller';
import { AuthService } from '../src/auth/auth.service';

describe('Auth HTTP endpoints (e2e)', () => {
  let app: INestApplication;
  const authService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    await app.init();
  });

  beforeEach(() => jest.clearAllMocks());
  afterAll(async () => app.close());

  it('registers a valid learner payload', async () => {
    authService.register.mockResolvedValue({
      accessToken: 'test-token',
      user: { id: 'u1', name: 'Reader', email: 'reader@example.com', role: 'LEARNER' },
    });

    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ name: 'Reader', email: 'reader@example.com', password: 'password-123' })
      .expect(201)
      .expect(({ body }) => {
        expect(body.accessToken).toBe('test-token');
        expect(body.user.role).toBe('LEARNER');
      });
  });

  it('rejects a registration payload containing an unexpected role', async () => {
    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({
        name: 'Reader',
        email: 'reader@example.com',
        password: 'password-123',
        role: 'ADMIN',
      })
      .expect(400);
    expect(authService.register).not.toHaveBeenCalled();
  });

  it('rejects malformed email and short password', async () => {
    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ name: 'R', email: 'not-an-email', password: '123' })
      .expect(400);
  });
});
