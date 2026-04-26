import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "./ToastContext";

const Contact = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      e.name = "Please enter your name (min 2 characters).";
    }
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = "Please share a few words (min 10 characters).";
    }
    return e;
  };

  const handleChange = (field) => (ev) => {
    setForm({ ...form, [field]: ev.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const eobj = validate();
    if (Object.keys(eobj).length) {
      setErrors(eobj);
      showToast("Please fix the highlighted fields.", "error");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      showToast("Thanks! We'll be in touch within one business day.");
      setForm({ name: "", email: "", message: "" });
      setSubmitting(false);
    }, 600);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-white"
      data-testid="contact-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="text-sm uppercase tracking-[0.2em] font-semibold text-[#047857] mb-4">
            Contact
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Let's build your AI&#8209;ready stack.
          </h2>
          <p className="mt-5 text-base text-gray-600 leading-relaxed">
            Tell us about your goals — consulting, hardware, support or
            something custom. We respond within one business day.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4" data-testid="contact-address">
              <div className="w-10 h-10 bg-[#F0FDF4] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-[#047857]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-gray-500 mb-1">
                  Office
                </div>
                <div className="text-sm text-gray-900 leading-relaxed">
                  Plot 6, Medavakkam Main Road,
                  <br />
                  Madipakkam, Chennai – 600091
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4" data-testid="contact-email">
              <div className="w-10 h-10 bg-[#F0FDF4] flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-[#047857]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-gray-500 mb-1">
                  Email
                </div>
                <a
                  href="mailto:hello@mannitinnovations.com"
                  className="text-sm text-gray-900 hover:text-[#047857] transition-colors"
                >
                  hello@mannitinnovations.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4" data-testid="contact-phone">
              <div className="w-10 h-10 bg-[#F0FDF4] flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-[#047857]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-gray-500 mb-1">
                  Phone
                </div>
                <a
                  href="tel:+919000000000"
                  className="text-sm text-gray-900 hover:text-[#047857] transition-colors"
                >
                  +91 90000 00000
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#F8FAF9] border border-gray-100 p-8 lg:p-10"
            data-testid="contact-form"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-[0.18em] font-semibold text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={`w-full bg-white border px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/40 focus:border-[#047857] transition-all ${
                    errors.name ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Jane Cooper"
                  data-testid="contact-input-name"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-600" data-testid="contact-error-name">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-[0.18em] font-semibold text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  className={`w-full bg-white border px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/40 focus:border-[#047857] transition-all ${
                    errors.email ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="jane@company.com"
                  data-testid="contact-input-email"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600" data-testid="contact-error-email">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-xs uppercase tracking-[0.18em] font-semibold text-gray-700 mb-2"
              >
                How can we help?
              </label>
              <textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={handleChange("message")}
                className={`w-full bg-white border px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#047857]/40 focus:border-[#047857] transition-all resize-none ${
                  errors.message ? "border-red-400" : "border-gray-200"
                }`}
                placeholder="Tell us about your project, infrastructure goals, or what you'd like to deploy."
                data-testid="contact-input-message"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-600" data-testid="contact-error-message">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-7 inline-flex items-center justify-center gap-2 bg-[#047857] text-white px-8 py-4 text-sm font-semibold transition-all hover:bg-[#065F46] hover:-translate-y-0.5 shadow-[0_4px_14px_0_rgba(4,120,87,0.39)] disabled:opacity-60 disabled:cursor-not-allowed"
              data-testid="contact-submit-button"
            >
              {submitting ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
