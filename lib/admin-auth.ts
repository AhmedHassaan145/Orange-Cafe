import { scryptSync, timingSafeEqual } from 'crypto';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import type { AdminRole } from '@/lib/admin-types';

type AdminAccount = {
  email: string;
  passwordHash: string;
  role: AdminRole;
};

function requiredEnvironmentValue(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }
  return value;
}

function getAdminAccounts(): AdminAccount[] {
  const owner: AdminAccount = {
    email: requiredEnvironmentValue('ADMIN_OWNER_EMAIL').toLowerCase(),
    passwordHash: requiredEnvironmentValue('ADMIN_OWNER_PASSWORD_HASH'),
    role: 'owner',
  };
  const editorEmail = process.env.ADMIN_PRICE_EDITOR_EMAIL?.trim().toLowerCase();
  const editorPasswordHash =
    process.env.ADMIN_PRICE_EDITOR_PASSWORD_HASH?.trim();

  if (Boolean(editorEmail) !== Boolean(editorPasswordHash)) {
    throw new Error(
      'Both price editor email and password hash must be configured together.',
    );
  }
  if (editorEmail && editorPasswordHash && editorEmail === owner.email) {
    throw new Error('Owner and price editor must use different email addresses.');
  }

  const accounts: AdminAccount[] = [owner];
  if (editorEmail && editorPasswordHash) {
    accounts.push({
      email: editorEmail,
      passwordHash: editorPasswordHash,
      role: 'price_editor',
    });
  }
  return accounts;
}

function verifyPassword(password: string, passwordHash: string) {
  const [algorithm, salt, encodedHash, extra] = passwordHash.split(':');
  if (
    algorithm !== 'scrypt' ||
    !salt ||
    !encodedHash ||
    extra !== undefined ||
    !/^[a-f0-9]{32,128}$/i.test(salt) ||
    !/^[a-f0-9]{128}$/i.test(encodedHash)
  ) {
    throw new Error('An admin password hash has an invalid format.');
  }

  const expected = Buffer.from(encodedHash, 'hex');
  const actual = scryptSync(password, salt, expected.length);
  return timingSafeEqual(actual, expected);
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60,
  },
  pages: {
    signIn: '/admin/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Email and password',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) {
          return null;
        }

        const account = getAdminAccounts().find(
          (configuredAccount) => configuredAccount.email === email,
        );
        if (!account || !verifyPassword(password, account.passwordHash)) {
          return null;
        }

        return {
          id: account.role,
          email: account.email,
          role: account.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.role) {
        session.user.role = token.role;
      }
      return session;
    },
  },
};
