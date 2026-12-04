import Link from "next/link";

export const metadata = {
  title: "Returns & Refunds — TumiraThumela",
  description: "Information about our returns and refund policy for South Africa and Zimbabwe.",
};

export default function ReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav className="text-sm text-brand mb-6">
        <Link href="/" className="hover:underline hover:text-brand-ink">Home</Link>
        <span className="mx-1 text-ink-muted">›</span>
        <span className="text-brand-ink">Returns &amp; Refunds</span>
      </nav>

      <h1 className="text-3xl font-normal text-ink mb-2">
        Returns &amp; Refunds
      </h1>
      <p className="text-ink-muted text-sm mb-8">
        Last updated: May 2025
      </p>

      <div className="space-y-8 text-sm text-ink">
        <section>
          <h2 className="text-base font-bold mb-2">30-Day Return Policy</h2>
          <p className="text-ink-muted leading-relaxed">
            Most items sold by TumiraThumela can be returned within 30 days of delivery 
            for a full refund, provided they are in their original condition and packaging. 
            Items must be unused and include all original accessories and documentation.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold mb-2">How to Return an Item</h2>
          <ol className="list-decimal list-inside space-y-2 text-ink-muted">
            <li>Sign in to your account and navigate to <Link href="/orders" className="text-brand hover:underline">Your Orders</Link>.</li>
            <li>Select the order containing the item you wish to return.</li>
            <li>Click &ldquo;Return or Replace Items&rdquo; and follow the instructions.</li>
            <li>Print the return label and drop the parcel at the nearest courier point.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-base font-bold mb-2">Refund Timeline</h2>
          <p className="text-ink-muted leading-relaxed">
            Once we receive and inspect your return, we will process your refund within 
            5–10 business days. Refunds are credited back to your original payment method.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold mb-2">Non-Returnable Items</h2>
          <ul className="list-disc list-inside space-y-1 text-ink-muted">
            <li>Perishable goods</li>
            <li>Digital downloads and software</li>
            <li>Personalized or custom-made items</li>
            <li>Hazardous materials</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold mb-2">Contact Us</h2>
          <p className="text-ink-muted">
            Need help with a return? Email us at{" "}
            <a
              href="mailto:support@tumirathumela.com"
              className="text-brand hover:underline"
            >
              support@tumirathumela.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
