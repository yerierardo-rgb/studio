
const logos = [
  'Samsung',
  'Ford',
  'IBM',
  'Coca-Cola',
  "McDonald's",
  'Google',
];

export function TrustedBy() {
  return (
    <section id="trusted-by" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Confían en Nosotros</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hemos tenido el placer de trabajar con empresas líderes en la industria.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-12">
          {logos.map((logo) => (
            <div key={logo} className="flex justify-center">
              <span className="text-2xl font-semibold text-muted-foreground transition-colors hover:text-foreground">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
