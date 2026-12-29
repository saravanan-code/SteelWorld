import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  Mail,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { STEEL_PRODUCTS } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { QuoteFormData } from '../../types';

interface QuoteSectionProps {
  preselectedProduct: string;
}

type FormErrors = Partial<Record<keyof QuoteFormData, string>>;

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedProduct }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    customerName: '',
    mobileNumber: '',
    email: '',
    product: preselectedProduct || STEEL_PRODUCTS[0].name,
    quantity: '',
    specifications: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<QuoteFormData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({ ...prev, product: preselectedProduct }));
      setSubmittedEnquiry(null);
    }
  }, [preselectedProduct]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid mobile number (7–15 digits).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.product.trim()) {
      nextErrors.product = 'Please select a steel product.';
    }
    if (!formData.quantity.trim()) {
      nextErrors.quantity = 'Please specify the required quantity (e.g., 10 MT, 500 pcs).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEnquiryText = (data: QuoteFormData): string => {
    return [
      `IRONPEAK STEEL - Quote Enquiry`,
      `--------------------------------`,
      `Customer Name: ${data.customerName}`,
      `Mobile: ${data.mobileNumber}`,
      `Email: ${data.email}`,
      `Product: ${data.product}`,
      `Required Quantity: ${data.quantity}`,
      `Specifications: ${data.specifications || 'Standard / Not specified'}`,
      `Additional Message: ${data.message || 'None'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedEnquiry({ ...formData });
  };

  const handleCopySummary = async () => {
    if (!submittedEnquiry) return;
    try {
      await navigator.clipboard.writeText(buildEnquiryText(submittedEnquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const whatsappUrl = submittedEnquiry
    ? `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
        buildEnquiryText(submittedEnquiry)
      )}`
    : '#';

  const mailtoUrl = submittedEnquiry
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Quote Request: ${submittedEnquiry.product} (${submittedEnquiry.quantity})`
      )}&body=${encodeURIComponent(buildEnquiryText(submittedEnquiry))}`
    : '#';

  return (
    <section id="quote" className="relative border-t border-metallic bg-charcoal-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
              Request a Quote
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Get Direct Mill &amp; Yard Pricing
            </h2>
            <p className="mt-4 text-base leading-relaxed text-steel-300">
              Submit your steel requirements below. Our quotation desk prepares tailored pricing
              based on product grade, quantity, custom dimensions, and delivery location.
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-metallic bg-charcoal-950/75 p-6">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                How Our Quote Workflow Works
              </h3>
              <ol className="space-y-3 text-sm text-steel-400">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-forge-500/20 font-mono text-xs font-bold text-forge-400">
                    01
                  </span>
                  <span>Select your steel product, required tonnage or units, and grade specs.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-forge-500/20 font-mono text-xs font-bold text-forge-400">
                    02
                  </span>
                  <span>Validate and generate your structured enquiry summary instantly.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-forge-500/20 font-mono text-xs font-bold text-forge-400">
                    03
                  </span>
                  <span>
                    Dispatch directly via <strong className="text-white">WhatsApp</strong> or{' '}
                    <strong className="text-white">Email</strong> with one click.
                  </span>
                </li>
              </ol>
            </div>
          </motion.div>

          {/* Right Form / Confirmation Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-metallic bg-charcoal-950 p-6 shadow-2xl sm:p-8">
              {submittedEnquiry ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-white">
                        Enquiry Ready for Dispatch
                      </h3>
                      <p className="mt-1 text-sm text-steel-300">
                        Your quote request has been validated. Choose WhatsApp or Email below to
                        send it directly to our sales desk, or copy the formatted summary.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-lg border border-metallic bg-charcoal-900 p-4 font-mono text-xs leading-relaxed text-steel-200">
                    {buildEnquiryText(submittedEnquiry)}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded bg-forge-500 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-forge-600"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 rounded border border-metallic bg-charcoal-900 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-steel-200 transition hover:border-steel-400/50 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Summary
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedEnquiry(null)}
                      className="ml-auto text-xs font-medium text-steel-400 underline underline-offset-4 hover:text-white"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="customerName"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Customer Name <span className="text-forge-500">*</span>
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({ ...formData, customerName: e.target.value })
                        }
                        placeholder="e.g., Rajesh Sharma"
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                      />
                      {errors.customerName && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Mobile Number <span className="text-forge-500">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        type="tel"
                        value={formData.mobileNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, mobileNumber: e.target.value })
                        }
                        placeholder="e.g., +91 98200 00000"
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Email Address <span className="text-forge-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="procurement@company.com"
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Product Selection */}
                    <div>
                      <label
                        htmlFor="product"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Product Selection <span className="text-forge-500">*</span>
                      </label>
                      <select
                        id="product"
                        value={formData.product}
                        onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white focus:border-forge-500 focus:outline-none"
                      >
                        {STEEL_PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Multiple / Custom Steel Package">
                          Multiple / Custom Steel Package
                        </option>
                      </select>
                      {errors.product && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.product}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Required Quantity */}
                    <div>
                      <label
                        htmlFor="quantity"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Required Quantity <span className="text-forge-500">*</span>
                      </label>
                      <input
                        id="quantity"
                        type="text"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="e.g., 25 Metric Tons"
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                      />
                      {errors.quantity && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.quantity}
                        </p>
                      )}
                    </div>

                    {/* Product Specifications */}
                    <div>
                      <label
                        htmlFor="specifications"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                      >
                        Product Specifications
                      </label>
                      <input
                        id="specifications"
                        type="text"
                        value={formData.specifications}
                        onChange={(e) =>
                          setFormData({ ...formData, specifications: e.target.value })
                        }
                        placeholder="e.g., Fe 500D, 16mm, 12m length"
                        className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel-300"
                    >
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Delivery site location, target timeline, or custom cutting requirements..."
                      className="w-full rounded-md border border-metallic bg-charcoal-900 px-3.5 py-2.5 text-sm text-white placeholder-steel-500 focus:border-forge-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded bg-forge-500 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-forge-500/25 transition hover:bg-forge-600"
                  >
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
