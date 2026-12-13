'use client';

import { useState, type FormEvent } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/components/language-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const text = {
  en: {
    title: 'Admin sign in',
    subtitle: 'Sign in to manage the Orange Café menu.',
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
    signingIn: 'Signing in…',
    invalid: 'Email or password is incorrect.',
    unexpected: 'Sign in failed. Please try again.',
    back: 'Back to menu',
  },
  ar: {
    title: 'تسجيل دخول الإدارة',
    subtitle: 'سجّل الدخول لإدارة قائمة أورانج كافيه.',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    submit: 'تسجيل الدخول',
    signingIn: 'جارٍ تسجيل الدخول…',
    invalid: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    unexpected: 'تعذّر تسجيل الدخول. حاول مرة أخرى.',
    back: 'العودة إلى القائمة',
  },
};

export function AdminLoginForm() {
  const { language } = useLanguage();
  const router = useRouter();
  const labels = text[language];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
        callbackUrl: '/admin',
      });
      if (result?.error) {
        setError(labels.invalid);
        return;
      }
      router.replace('/admin');
      router.refresh();
    } catch {
      setError(labels.unexpected);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-secondary/30 px-4 py-10"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <section className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-9">
        <Link
          href="/"
          className="text-sm font-semibold text-primary hover:underline"
        >
          {labels.back}
        </Link>
        <h1 className="mt-7 font-display text-3xl font-semibold">
          {labels.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{labels.subtitle}</p>

        <form className="mt-7 space-y-5" onSubmit={submit}>
          <label className="block space-y-2 text-sm font-medium">
            <span>{labels.email}</span>
            <Input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={isSubmitting}
              autoFocus
            />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            <span>{labels.password}</span>
            <Input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </label>
          {error ? (
            <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? labels.signingIn : labels.submit}
          </Button>
        </form>
      </section>
    </main>
  );
}
