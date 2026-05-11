import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant transition-all duration-300">
        <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[32px]">
              precision_manufacturing
            </span>
            <span className="text-headline-md font-headline-lg font-bold text-on-surface tracking-tight">
              CIT Inc.
            </span>
          </Link>
          <div className="hidden md:flex space-x-8 items-center">
            <Link
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              href="/machinery"
            >
              Machinery
            </Link>
            <Link
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              href="/about"
            >
              About
            </Link>
            <Link
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-300"
              href="/contact"
            >
              Contact
            </Link>
          </div>
          <Link href="/contact" className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-tertiary-fixed transition-colors duration-300 scale-95 active:scale-90 hidden md:block">
            Request Quote
          </Link>
          <button className="md:hidden text-on-surface">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center overflow-hidden border-b border-outline-variant bg-surface-container-lowest">
          <div className="absolute inset-0 z-0">
            <Image
              src="/industrial-machinery-background.jpg"
              alt="Industrial Machinery Background"
              fill
              className="object-cover opacity-30 mix-blend-luminosity"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90"></div>
          </div>
          <div className="relative z-10 max-w-container-max mx-auto px-margin-edge text-center flex flex-col items-center">
            <span className="font-label-caps text-label-caps text-tertiary mb-6 tracking-widest uppercase block">
              Precision Engineering
            </span>
            <h1 className="font-display-xl text-display-xl text-on-surface max-w-5xl mb-6">
              The Benchmark in Tobacco{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tertiary to-tertiary-fixed">
                Processing Innovation
              </span>
              .
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-10">
              Providing cost-effective, world-class technology solutions for
              Green Leaf Threshing and Primary Processing.
            </p>
            <div className="flex gap-4">
              <Link href="/machinery" className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-8 py-4 rounded hover:bg-tertiary-fixed transition-colors duration-300">
                Explore Machinery
              </Link>
              <button className="border border-outline-variant text-on-surface font-label-caps text-label-caps px-8 py-4 rounded hover:bg-surface-variant hover:border-outline transition-colors duration-300">
                Technical Specs
              </button>
            </div>
          </div>
        </section>

        {/* Key Solutions Bento Grid */}
        <section className="py-section-gap bg-background border-b border-outline-variant">
          <div className="max-w-container-max mx-auto px-margin-edge">
            <div className="mb-16">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                Core Systems
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Advanced processing lines engineered for maximum yield and
                unparalleled reliability in demanding industrial environments.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
              {/* GLT Card */}
              <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container hover:border-outline transition-colors duration-300 flex flex-col min-h-[500px]">
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/glt-threshing-equipment.jpg"
                    alt="GLT Plant"
                    fill
                    className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent"></div>
                </div>
                <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                  <div className="w-12 h-12 bg-surface-variant rounded flex items-center justify-center mb-6 border border-outline-variant">
                    <span
                      className="material-symbols-outlined text-tertiary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      factory
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                    Green Leaf Threshing Plants
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-md">
                    Comprehensive turnkey solutions designed to process raw leaf
                    with extreme precision, maximizing usable product while
                    minimizing degradation.
                  </p>
                  <a
                    className="inline-flex items-center text-tertiary font-label-caps text-label-caps hover:text-tertiary-fixed transition-colors"
                    href="#"
                  >
                    EXPLORE GLT SYSTEMS{" "}
                    <span className="material-symbols-outlined ml-2 text-sm">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              {/* Primary Processing Card */}
              <div className="group relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container hover:border-outline transition-colors duration-300 flex flex-col min-h-[500px]">
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/primary-processing-drum.jpg"
                    alt="Primary Processing"
                    fill
                    className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent"></div>
                </div>
                <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                  <div className="w-12 h-12 bg-surface-variant rounded flex items-center justify-center mb-6 border border-outline-variant">
                    <span
                      className="material-symbols-outlined text-tertiary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      precision_manufacturing
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                    Primary Processing Equipment
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-md">
                    State-of-the-art conditioning, cutting, and drying systems
                    engineered to deliver consistent, high-quality output for
                    demanding production schedules.
                  </p>
                  <a
                    className="inline-flex items-center text-tertiary font-label-caps text-label-caps hover:text-tertiary-fixed transition-colors"
                    href="#"
                  >
                    VIEW EQUIPMENT{" "}
                    <span className="material-symbols-outlined ml-2 text-sm">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benchmark Excellence */}
        <section className="py-section-gap bg-surface-container-low border-b border-outline-variant relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-surface-variant/30 to-transparent pointer-events-none"></div>
          <div className="max-w-container-max mx-auto px-margin-edge relative z-10">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/2">
                <span className="font-label-caps text-label-caps text-on-surface-variant mb-4 block uppercase tracking-widest">
                  Global Standards
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">
                  Benchmark Excellence
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  CIT Inc. is committed to engineering machinery that sets the
                  global standard for quality and precision. Our systems are
                  built to endure, utilizing robust materials and innovative
                  control architectures to ensure minimal downtime and optimal
                  performance.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="material-symbols-outlined text-tertiary mt-1 mr-4">
                      verified
                    </span>
                    <div>
                      <h4 className="font-mono-data text-mono-data text-on-surface mb-1">
                        ISO 9001 Certified Engineering
                      </h4>
                      <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                        Rigorous quality control at every stage of fabrication.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="material-symbols-outlined text-tertiary mt-1 mr-4">
                      analytics
                    </span>
                    <div>
                      <h4 className="font-mono-data text-mono-data text-on-surface mb-1">
                        Advanced Diagnostics
                      </h4>
                      <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                        Integrated telemetry for real-time performance
                        monitoring.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="relative rounded-lg border border-outline-variant p-2 bg-surface">
                  <Image
                    src="/engineering-blueprints-schematics.jpg"
                    alt="Engineering Excellence"
                    width={800}
                    height={533}
                    className="w-full h-auto rounded opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-section-gap bg-background">
          <div className="max-w-container-max mx-auto px-margin-edge text-center">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">
              Ready to Innovate?
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
              Connect with our engineering team to discuss custom processing
              solutions tailored to your facility&apos;s unique requirements.
            </p>
            <Link href="/contact" className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-8 py-4 rounded hover:bg-tertiary-fixed transition-colors duration-300">
              Contact Sales Engineering
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant text-on-surface font-body-md">
        <div className="max-w-container-max mx-auto px-margin-edge py-section-gap flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="text-headline-md font-headline-md text-primary mb-6 md:mb-0">
            CIT Inc.
          </div>
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              ISO 9001 Certified
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-tertiary transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Quality Standards
            </a>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-edge pb-8 text-sm text-on-surface-variant">
          © 2024 CIT Inc. Precision Engineering. All rights reserved.
        </div>
      </footer>
    </>
  );
}
