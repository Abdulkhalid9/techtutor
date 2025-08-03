import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BookOpenCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card border-b">
      <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
        <BookOpenCheck className="h-6 w-6 text-primary" />
        <span className="font-bold text-lg font-headline">Techtutorin Lite</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        {/* This would be conditional based on auth state in a real app */}
        <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
        </Button>
        <Button asChild>
            <Link href="/register">Sign Up</Link>
        </Button>
      </nav>
    </header>
  );
}
