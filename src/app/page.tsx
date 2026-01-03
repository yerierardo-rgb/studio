import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Services } from '@/components/landing/services';
import { Workflow } from '@/components/landing/workflow';
import { Benefits } from '@/components/landing/benefits';
import { TrustedBy } from '@/components/landing/trusted-by';
import { Contact } from '@/components/landing/contact';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Workflow />
        <Benefits />
        <TrustedBy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
