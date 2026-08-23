import MachineryClient from "./MachineryClient";

export default function MachineryPage() {
  return (
    <div className="flex flex-col min-h-screen text-body-md">
      <MachineryClient>
        {/* Hero Section */}
        <section className="relative pt-32 pb-section-gap px-margin-edge hero-gradient min-h-[500px] flex items-center border-b border-outline-variant/20">
          <div className="max-w-container-max mx-auto w-full relative z-10">
            <div className="max-w-3xl">
              <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-widest block mb-4">
                Industrial Solutions
              </span>
              <h1 className="font-display-xl text-display-xl text-on-surface mb-6">
                Machinery &amp; Systems
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
                Precision engineering for every stage of processing. Explore
                our comprehensive suite of high-fidelity industrial systems
                designed for maximum efficiency and unparalleled reliability.
              </p>
              <div className="flex gap-4">
                <button className="bg-tertiary text-on-tertiary px-8 py-4 rounded font-body-md font-semibold hover:bg-tertiary-container transition-colors shadow-[0_0_20px_rgba(232,196,68,0.3)]">
                  View Specifications
                </button>
                <button className="border border-outline-variant text-on-surface px-8 py-4 rounded font-body-md font-semibold hover:border-tertiary hover:text-tertiary transition-colors glass-panel">
                  Download Catalog
                </button>
              </div>
            </div>
          </div>
        </section>
      </MachineryClient>

      {/* Footer */}
      <footer className="bg-surface-container-lowest font-body-md text-body-md w-full border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-edge py-section-gap flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-headline-lg font-headline-lg text-on-surface">
              CIT Inc.
            </span>
            <p className="text-on-surface-variant mt-2 text-sm">
              © 2024 CIT Inc. Heavy Industrial Processing. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 justify-center">
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Service Center
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors"
              href="#"
            >
              Global Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
