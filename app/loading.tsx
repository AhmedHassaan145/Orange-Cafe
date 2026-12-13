import { CafeLogoLoader } from '@/components/ui/cafe-logo-loader';

export default function Loading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-background"
      role="status"
    >
      <CafeLogoLoader />
      <span className="sr-only">Loading...</span>
    </main>
  );
}
