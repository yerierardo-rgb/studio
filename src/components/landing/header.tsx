import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Code } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-8 w-auto" />
            <span className="hidden font-bold sm:inline-block">
              CreandoTuWeb
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
                <Link href="#services">
                    Servicios
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="#workflow">
                    Proceso
                </Link>
            </Button>
            <Button asChild variant="secondary">
                <Link href="#contact">Hablemos</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
