import { Logo } from '@/components/logo';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t py-6 md:px-8 md:py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                <Logo className="hidden h-6 w-6 md:block" />
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    Construido por CreandoTuWeb. © {new Date().getFullYear()} Todos los derechos reservados.
                </p>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/code-quality-assistant" className="text-sm text-muted-foreground hover:text-primary">
                    Asistente de IA
                </Link>
            </div>
        </div>
    </footer>
  );
}
