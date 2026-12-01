import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "How to reach the AuraSync concept project. No support inbox is open yet, this site collects nothing, and nothing here is medical advice.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay-ink">
        Contact
      </p>
      <h1 className="mt-4 font-display text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
        No inbox is open yet.
      </h1>
      <p className="mt-5 text-sm leading-7 text-muted">
        This is an early concept site. There is no support address, contact
        form, or mailing list active, and nothing you enter on this site is sent
        anywhere. Rather than publish an address nobody reads, this page says
        plainly that the route is not open.
      </p>

      <div className="mt-10 space-y-8 border-t border-ink/15 pt-8 text-sm leading-7 text-muted">
        <div>
          <h2 className="font-display text-2xl text-ink">What will open here</h2>
          <p className="mt-2">
            Before any waitlist or pilot opens, this page will list a monitored
            support address, the person who owns it, and what response to
            expect. The project&rsquo;s own delivery rules require a named
            support owner before anyone is asked to take part.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">Health and safety</h2>
          <p className="mt-2">
            Nothing here is medical advice, and this concept does not provide
            care. If you have a health concern, speak to a qualified
            professional. If you need urgent help, contact your local emergency
            number or a crisis service in your country.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">
            Reporting something wrong on this site
          </h2>
          <p className="mt-2">
            Wording that overstates what this concept can do is treated as a
            defect, not marketing. Once the address above opens, reports about
            inaccurate or overstated copy will go there first, and will be
            recorded in the project&rsquo;s public status page.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">
            What this page does not do
          </h2>
          <p className="mt-2">
            There is no form, no email capture, no chat widget, and no
            analytics on this page. The site sets no cookies and has no
            accounts, so there is nothing here to submit or withdraw.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">Status</h2>
          <p className="mt-2">
            No support route is active. When one opens it will be published
            here, in the site footer, and on the privacy page. Until then this
            page exists so the route has a stable address and states its own
            limits.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink/15 pt-8">
        <Link
          href="/privacy"
          className="text-sm font-medium text-clay-ink underline decoration-clay/60 underline-offset-4 hover:decoration-clay-ink"
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          className="text-sm font-medium text-clay-ink underline decoration-clay/60 underline-offset-4 hover:decoration-clay-ink"
        >
          Terms
        </Link>
        <Link
          href="/concept-status"
          className="text-sm font-medium text-clay-ink underline decoration-clay/60 underline-offset-4 hover:decoration-clay-ink"
        >
          See what exists today
        </Link>
      </div>
    </section>
  );
}
