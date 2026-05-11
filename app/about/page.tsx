import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col antialiased selection:bg-tertiary selection:text-on-tertiary">
      {/* Header */}
      <header className="bg-surface text-tertiary border-b border-outline-variant sticky top-0 z-50">
        <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20 w-full relative">
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 text-headline-md font-headline-md font-bold tracking-tight text-on-surface"
            >
              <span className="material-symbols-outlined text-tertiary text-[32px]">
                precision_manufacturing
              </span>
              <span>CIT Inc.</span>
            </Link>
            <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex gap-8">
              <Link
                className="text-on-surface-variant font-label-caps text-label-caps hover:text-tertiary transition-colors duration-300"
                href="/machinery"
              >
                Machinery
              </Link>
              <Link
                className="text-tertiary border-b-2 border-tertiary pb-1 font-label-caps text-label-caps hover:text-tertiary transition-colors duration-300"
                href="/about"
              >
                About
              </Link>
              <Link
                className="text-on-surface-variant font-label-caps text-label-caps hover:text-tertiary transition-colors duration-300"
                href="/contact"
              >
                Contact
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4">
              <button className="text-on-surface-variant hover:text-tertiary transition-colors duration-300 scale-95 active:scale-90">
                <span className="material-symbols-outlined">language</span>
              </button>
              <button className="text-on-surface-variant hover:text-tertiary transition-colors duration-300 scale-95 active:scale-90">
                <span className="material-symbols-outlined">
                  settings_input_component
                </span>
              </button>
            </div>
            <Link
              href="/contact"
              className="bg-tertiary text-on-tertiary px-6 py-3 rounded font-label-caps text-label-caps hover:bg-tertiary-fixed transition-colors duration-300 scale-95 active:scale-90 shadow-[0_0_15px_rgba(232,196,68,0.2)]"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col gap-section-gap pb-section-gap">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-margin-edge overflow-hidden border-b border-surface-container-high">
          <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-container z-0"></div>
          <div
            className="absolute right-0 top-0 w-1/2 h-full opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80')",
              maskImage: "linear-gradient(to right, transparent, black)",
            }}
          ></div>
          <div className="max-w-container-max mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-tertiary block"></span>
                <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-widest">
                  Company Overview
                </span>
              </div>
              <h1 className="font-display-xl text-display-xl text-on-surface">
                Decades of Global
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-tertiary to-tertiary-container">
                  Engineering Excellence
                </span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-4">
                We are a collective of technocrats and processing experts
                dedicated to advancing industrial capabilities worldwide. With
                uncompromising precision, we architect and deploy large-scale
                manufacturing solutions that define industry standards.
              </p>
            </div>
          </div>
        </section>

        {/* The Team Section */}
        <section className="px-margin-edge max-w-container-max mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] w-full rounded border border-outline-variant overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent z-10 opacity-60"></div>
              <Image
                src="/engineering-team-control-room.jpg"
                alt="Engineering Team"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-8 left-8 z-20 flex flex-col gap-2">
                <div className="bg-surface/80 backdrop-blur-md border border-outline-variant px-4 py-2 inline-flex items-center gap-2 rounded">
                  <span className="material-symbols-outlined text-tertiary">
                    engineering
                  </span>
                  <span className="font-mono-data text-mono-data text-on-surface">
                    Processing Experts
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Technocrats at the Helm
              </h2>
              <div className="flex flex-col gap-6 text-on-surface-variant font-body-md text-body-md">
                <p>
                  Our leadership comprises seasoned technocrats with decades of
                  hands-on experience in complex processing, heavy manufacturing,
                  and strategic project management. We do not just consult; we
                  engineer the blueprint for operational dominance.
                </p>
                <p>
                  Every project is overseen by experts who have spent their
                  careers optimizing industrial workflows. We understand the
                  microscopic tolerances required for macroscopic success,
                  ensuring that every facility we touch operates at peak
                  efficiency.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-4">
                <div className="border-l-2 border-tertiary pl-4 flex flex-col gap-1">
                  <span className="font-display-xl text-[48px] font-bold text-on-surface leading-none">
                    35+
                  </span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    Years Experience
                  </span>
                </div>
                <div className="border-l-2 border-tertiary pl-4 flex flex-col gap-1">
                  <span className="font-display-xl text-[48px] font-bold text-on-surface leading-none">
                    150+
                  </span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    Expert Engineers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Expertise Bento Grid */}
        <section className="px-margin-edge max-w-container-max mx-auto w-full bg-surface-container py-16 rounded border border-outline-variant shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="flex flex-col gap-12 relative z-10">
            <div className="flex flex-col gap-2">
              <span className="font-label-caps text-label-caps text-tertiary">
                Our Capabilities
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Uncompromising Expertise
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Card 1 */}
              <div className="bg-surface border border-outline-variant p-8 flex flex-col gap-6 hover:border-tertiary/50 transition-colors duration-300 relative group overflow-hidden rounded">
                <div className="w-12 h-12 bg-primary-container text-tertiary flex items-center justify-center rounded border border-outline-variant">
                  <span className="material-symbols-outlined">
                    precision_manufacturing
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Processing Excellence
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Advanced algorithmic control systems and flow optimization to
                  maximize yield and minimize waste in complex industrial
                  processing environments.
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tertiary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
              {/* Card 2 */}
              <div className="bg-surface border border-outline-variant p-8 flex flex-col gap-6 hover:border-tertiary/50 transition-colors duration-300 relative group overflow-hidden rounded">
                <div className="w-12 h-12 bg-primary-container text-tertiary flex items-center justify-center rounded border border-outline-variant">
                  <span className="material-symbols-outlined">factory</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Manufacturing Precision
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  High-tolerance fabrication and assembly lines designed to
                  operate continuously under extreme conditions with microscopic
                  defect rates.
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tertiary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
              {/* Card 3 */}
              <div className="bg-surface border border-outline-variant p-8 flex flex-col gap-6 hover:border-tertiary/50 transition-colors duration-300 relative group overflow-hidden rounded">
                <div className="w-12 h-12 bg-primary-container text-tertiary flex items-center justify-center rounded border border-outline-variant">
                  <span className="material-symbols-outlined">architecture</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Strategic Project Management
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  End-to-end EPC execution. We navigate logistical bottlenecks
                  and complex regulatory landscapes to deliver turnkey facilities
                  on schedule.
                </p>
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tertiary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="px-margin-edge max-w-container-max mx-auto w-full mt-8">
          <div className="bg-gradient-to-br from-surface-container-high to-surface border border-outline-variant rounded p-12 lg:p-20 flex flex-col items-center text-center gap-8 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-50 z-0"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjMyLCAxOTYsIDY4LCAwLjE1KSIvPjwvc3ZnPg==')",
              }}
            ></div>
            <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Initiate Your Next Industrial Upgrade
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Leverage our expertise to build infrastructure that endures.
                Connect with our engineering division to outline specifications.
              </p>
            </div>
            <Link
              href="/contact"
              className="relative z-10 bg-tertiary text-on-tertiary px-8 py-4 rounded font-label-caps text-label-caps hover:bg-tertiary-fixed transition-colors duration-300 shadow-[0_0_20px_rgba(232,196,68,0.25)] flex items-center gap-2"
            >
              <span>Discuss Your Project with Our Experts</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest text-tertiary border-t border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-edge py-12 flex flex-col md:flex-row justify-between items-center w-full gap-gutter">
          <div className="font-headline-md text-headline-md font-bold text-on-surface">
            CIT INC.
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Cookie Policy
            </a>
            <a
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100"
              href="#"
            >
              Global Compliance
            </a>
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant text-center md:text-right text-sm">
            © 2024 CIT Inc. Industrial Excellence through Precision Engineering.
          </div>
        </div>
      </footer>
    </div>
  );
}
