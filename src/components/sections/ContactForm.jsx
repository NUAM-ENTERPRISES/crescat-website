import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../../data/siteContent";
import { easePremium } from "../../utils/motion";

const initial = { fullName: "", email: "", subject: "", message: "" };

const quickSubjects = ["Recruitment enquiry", "Employer partnership", "Candidate support"];

const ContactForm = ({ showIntro = true, framed = true, showQuickSubjects = false }) => {
  const reduce = useReducedMotion();
  const { contact } = siteContent;
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: "" }));
    setSent(false);
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) next.subject = "Please enter a subject.";
    if (!form.message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const to = contact.emails[0];
    const subject = `[Website] ${form.subject}`;
    const body = [
      `Full name: ${form.fullName}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm(initial);
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: easePremium }}
      className="w-full max-w-2xl mx-auto lg:max-w-none"
    >
      <div className={`mb-8 sm:mb-10 text-center lg:text-left ${showIntro ? "" : "hidden"}`}>
        <p className="section-eyebrow mb-3">Message with me</p>
        <h2 className="font-['Montserrat'] text-2xl sm:text-3xl font-bold text-[#111111] mb-3">
          Send a message
        </h2>
        <p className="text-[var(--crescat-gray)] text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
          Tell us about your hiring needs or application questions. We typically respond within one business day.
        </p>
      </div>

      {sent && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 border border-[#E6E6E6] bg-[#F3F3F3] p-4 text-sm leading-relaxed text-[#111111]"
          role="status"
        >
          Your email app should open with your message ready to send. If it didn&apos;t open, email us at{" "}
          <a href={`mailto:${contact.emails[0]}`} className="font-semibold text-[#E10600] hover:underline">
            {contact.emails[0]}
          </a>
          .
        </motion.p>
      )}

      <form
        onSubmit={handleSubmit}
        className={`${framed ? "pro-card !p-6 !shadow-[var(--shadow-card)] sm:!p-8" : ""} space-y-5 sm:space-y-6`}
        noValidate
      >
        <motion.div className="form-group">
          <label htmlFor="contact-fullName" className="form-label">
            Full name <span className="text-[#E10600]" aria-hidden>*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={set("fullName")}
            placeholder="Enter your first name here"
            className={`form-input ${errors.fullName ? "form-input-error" : ""}`}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
          />
          {errors.fullName && (
            <p id="contact-fullName-error" className="form-error">
              {errors.fullName}
            </p>
          )}
        </motion.div>

        <motion.div className="form-group">
          <label htmlFor="contact-email" className="form-label">
            Email address <span className="text-[#E10600]" aria-hidden>*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            placeholder="Example: user@website.com"
            className={`form-input ${errors.email ? "form-input-error" : ""}`}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="form-error">
              {errors.email}
            </p>
          )}
        </motion.div>

        {showQuickSubjects && (
          <div className="flex flex-wrap gap-2">
            {quickSubjects.map((label) => {
              const selected = form.subject === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setForm((current) => ({ ...current, subject: label }));
                    setErrors((err) => ({ ...err, subject: "" }));
                    setSent(false);
                  }}
                  aria-pressed={selected}
                  className={`px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] transition-colors duration-300 ${
                    selected ? "bg-[#111111] text-white" : "border border-[#E6E6E6] text-[#5A5A5A] hover:border-[#E10600] hover:text-[#E10600]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        <motion.div className="form-group">
          <label htmlFor="contact-subject" className="form-label">
            Subject <span className="text-[#E10600]" aria-hidden>*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={set("subject")}
            placeholder="How can we help you?"
            className={`form-input ${errors.subject ? "form-input-error" : ""}`}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          />
          {errors.subject && (
            <p id="contact-subject-error" className="form-error">
              {errors.subject}
            </p>
          )}
        </motion.div>

        <motion.div className="form-group">
          <label htmlFor="contact-message" className="form-label">
            Message <span className="text-[#E10600]" aria-hidden>*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={form.message}
            onChange={set("message")}
            placeholder="Write your message here..."
            className={`form-input form-textarea min-h-[8rem] resize-y ${errors.message ? "form-input-error" : ""}`}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="form-error">
              {errors.message}
            </p>
          )}
        </motion.div>

        <button type="submit" className="btn-red btn-shine btn-touch w-full sm:w-auto sm:min-w-[200px]">
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

export default ContactForm;