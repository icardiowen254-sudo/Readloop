import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('AuthService', () => {
  const prisma = {
    user: { findUnique: jest.fn(), create: jest.fn() },
  };
  const jwt = { signAsync: jest.fn() };
  let service: AuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AuthService(prisma as any, jwt as any);
  });

  it('normalizes email, hashes password and returns a token on registration', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');
    prisma.user.create.mockResolvedValue({
      id: 'u1', name: 'Reader', email: 'reader@example.com',
      role: 'LEARNER', createdAt: new Date(),
    });
    jwt.signAsync.mockResolvedValue('signed-token');

    const result = await service.register({
      name: ' Reader ', email: ' READER@EXAMPLE.COM ', password: 'password-123',
    });

    expect(prisma.user.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({
        name: 'Reader', email: 'reader@example.com', passwordHash: 'hashed-password',
      }),
    }));
    expect(bcrypt.hash).toHaveBeenCalledWith('password-123', 12);
    expect(result.accessToken).toBe('signed-token');
    expect(result.user).not.toHaveProperty('passwordHash');
  });

  it('rejects duplicate registrations', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'existing' });
    await expect(service.register({
      name: 'Reader', email: 'reader@example.com', password: 'password-123',
    })).rejects.toBeInstanceOf(ConflictException);
  });

  it('rejects login when the account does not exist', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.login({
      email: 'nobody@example.com', password: 'password-123',
    })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('does not return password hashes after login', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1', name: 'Reader', email: 'reader@example.com',
      role: 'LEARNER', passwordHash: 'hashed-password',
    });
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);
    jwt.signAsync.mockResolvedValue('signed-token');

    const result = await service.login({
      email: 'READER@example.com', password: 'password-123',
    });
    expect(result.user).not.toHaveProperty('passwordHash');
    expect(result.accessToken).toBe('signed-token');
  });
});
