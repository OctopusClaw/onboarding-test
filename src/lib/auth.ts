import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-256-bit-secret-key';

export interface AuthUser {
  username: string;
  role: string;
  iat: number;
  exp: number;
}

export class AuthService {
  static generateToken(username: string, role: string = 'user'): string {
    return jwt.sign(
      { username, role },
      JWT_SECRET,
      { expiresIn: '1h', algorithm: 'HS256' }
    );
  }

  static verifyToken(token: string): AuthUser | null {
    try {
      return jwt.verify(token, JWT_SECRET) as AuthUser;
    } catch (error) {
      console.error('JWT verification failed:', error);
      return null;
    }
  }

  static validateCredentials(username: string, password: string): boolean {
    // DEMO ONLY - In production, use proper bcrypt hashing
    const validUsers = {
      'admin': 'secure_password_2024',
      'user': 'demo_password'
    };
    
    return validUsers[username as keyof typeof validUsers] === password;
  }
}