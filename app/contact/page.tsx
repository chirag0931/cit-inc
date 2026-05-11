import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-background/95 border-b border-outline-variant/30 backdrop-blur-md shadow-sm">
        <div className="max-w-container-max mx-auto px-margin-edge flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[32px]">
              precision_manufacturing
            </span>
            <span className="text-headline-md font-headline-md font-bold tracking-tight text-on-surface">
              CIT Inc.
            </span>
          </Link>
          <nav className="hidden md:flex space-x-gutter">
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
              className="font-label-caps text-label-caps text-tertiary font-bold border-b-2 border-tertiary pb-1 active:scale-95 transition-transform"
              href="/contact"
            >
              Contact
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/contact" className="bg-tertiary text-on-tertiary font-label-caps text-label-caps px-6 py-3 rounded hover:bg-tertiary-container transition-colors active:scale-95 flex items-center gap-2">
              Request Quote
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative py-section-gap px-margin-edge border-b border-outline-variant/30 bg-surface-container overflow-hidden">
          <div className="absolute inset-0 hero-texture opacity-50"></div>
          <div className="max-w-container-max mx-auto relative z-10 flex flex-col items-center text-center">
            <h1 className="font-display-xl text-display-xl text-on-surface mb-6">
              Contact Our Engineering Team
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
              Global support, technical sales, and custom heavy industrial
              solutions. Reach out to our specialized teams for meticulous
              precision and unwavering reliability.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-section-gap px-margin-edge max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter lg:gap-16">
            {/* Contact Form */}
            <div className="metallic-gradient border border-outline-variant/50 rounded-lg p-8 shadow-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">
                Send an Inquiry
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
                      Name
                    </label>
                    <input
                      className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors"
                      placeholder="Full Name"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
                      Company
                    </label>
                    <input
                      className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors"
                      placeholder="Company Name"
                      type="text"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
                    Email Address
                  </label>
                  <input
                    className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors"
                    placeholder="corporate@email.com"
                    type="email"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
                    Subject
                  </label>
                  <select className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors appearance-none">
                    <option>Technical Sales</option>
                    <option>Global Support</option>
                    <option>ISO Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors"
                    placeholder="Detailed inquiry specifications..."
                    rows={5}
                  ></textarea>
                </div>
                <button
                  className="w-full bg-tertiary text-on-tertiary font-label-caps text-label-caps py-4 rounded hover:bg-tertiary-container transition-colors active:scale-95"
                  type="submit"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col space-y-10">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                  Global Headquarters
                </h2>
                <div className="flex items-start gap-4 mb-6">
                  <span className="material-symbols-outlined text-tertiary text-2xl">
                    location_on
                  </span>
                  <div>
                    <p className="font-body-lg text-body-lg text-on-surface">
                      CIT Industrial Park, Bldg 4
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      1000 Precision Way
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Detroit, MI 48201, USA
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                  Direct Lines
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-surface-container p-4 border border-outline-variant/30 rounded">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-tertiary">
                        support_agent
                      </span>
                      <span className="font-mono-data text-mono-data text-on-surface">
                        Global Support
                      </span>
                    </div>
                    <span className="font-mono-data text-mono-data text-tertiary">
                      +1 (800) 555-0199
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-surface-container p-4 border border-outline-variant/30 rounded">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-tertiary">
                        monetization_on
                      </span>
                      <span className="font-mono-data text-mono-data text-on-surface">
                        Technical Sales
                      </span>
                    </div>
                    <span className="font-mono-data text-mono-data text-tertiary">
                      +1 (800) 555-0200
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto">
                <div className="bg-surface-container-high border-l-4 border-tertiary p-6 rounded-r">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                    Priority Email
                  </h3>
                  <a
                    className="font-mono-data text-mono-data text-tertiary hover:underline text-lg"
                    href="mailto:support@citinc.com"
                  >
                    support@citinc.com
                  </a>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                    Guaranteed 4-hour response time for SLA contract holders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence / Regional Operations */}
        <section className="py-section-gap px-margin-edge bg-surface-container border-y border-outline-variant/30">
          <div className="max-w-container-max mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-12 text-center">
              Regional Operations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              <div className="metallic-gradient p-6 border border-outline-variant/50 rounded-lg hover:border-tertiary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl">
                    public
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    North America
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hub
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      Detroit, USA
                    </span>
                  </li>
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hours
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      24/7 Ops
                    </span>
                  </li>
                </ul>
              </div>

              <div className="metallic-gradient p-6 border border-outline-variant/50 rounded-lg hover:border-tertiary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl">
                    public
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    Europe
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hub
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      Frankfurt, DE
                    </span>
                  </li>
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hours
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      08:00 - 18:00 CET
                    </span>
                  </li>
                </ul>
              </div>

              <div className="metallic-gradient p-6 border border-outline-variant/50 rounded-lg hover:border-tertiary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl">
                    public
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    Asia Pacific
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hub
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      Tokyo, JP
                    </span>
                  </li>
                  <li className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Hours
                    </span>
                    <span className="font-mono-data text-mono-data text-on-surface">
                      09:00 - 17:00 JST
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-section-gap px-margin-edge max-w-container-max mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
            Requires Immediate Assistance?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
            Access our dedicated Service Center portal for urgent technical
            diagnostics, manual downloads, and maintenance scheduling.
          </p>
          <button className="bg-transparent border border-outline-variant text-on-surface font-label-caps text-label-caps px-8 py-4 rounded hover:bg-surface-container-high hover:border-tertiary transition-all duration-300">
            Access Service Center
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full mt-section-gap bg-surface-container-lowest border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-edge py-section-gap flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="text-headline-lg font-headline-lg text-on-surface">
            CIT Inc.
          </div>
          <nav className="flex flex-wrap gap-6">
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors font-body-md text-body-md"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors font-body-md text-body-md"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors font-body-md text-body-md"
              href="#"
            >
              Service Center
            </a>
            <a
              className="text-on-surface-variant hover:text-tertiary-container transition-colors font-body-md text-body-md"
              href="#"
            >
              Global Support
            </a>
          </nav>
          <div className="text-tertiary font-body-md text-body-md">
            © 2024 CIT Inc. Heavy Industrial Processing. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
