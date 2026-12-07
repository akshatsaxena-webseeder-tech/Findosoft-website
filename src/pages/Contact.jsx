import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  ArrowUpRight,
  MessageCircle,
  Building2,
  Headset,
  ShieldCheck,
  Send,
  CheckCircle2,
  UserRound,
} from "lucide-react";

import {
  SITE_CONFIG,
  ERP_URLS,
} from "../config/siteConfig";

import "./Contact.css";

// ==========================================
// INQUIRY OPTIONS
// ==========================================

const inquiryOptions = [
  {
    value: "sales",
    label: "Sales & Demo",
  },
  {
    value: "trial",
    label: "Free Trial Help",
  },
  {
    value: "support",
    label: "Support",
  },
  {
    value: "partnership",
    label: "Partnership",
  },
];

// ==========================================
// DIRECT CONTACT INFORMATION
// ==========================================

const contactChannels = [
  {
    icon: Mail,
    title: "Support Email",
    value: SITE_CONFIG.supportEmail,
    description: "Email contact details will be provided.",
  },
  {
    icon: MessageCircle,
    title: "Phone / WhatsApp",
    value: SITE_CONFIG.supportPhone,
    description: "Phone and WhatsApp details will be provided.",
  },
  {
    icon: MapPin,
    title: "Office Location",
    value: SITE_CONFIG.location,
    description: "findoSoft business location.",
  },
  {
    icon: Clock3,
    title: "Business Hours",
    value: SITE_CONFIG.businessHours,
    description: "Working hours will be confirmed.",
  },
];

// ==========================================
// CONTACT FORM
// ==========================================

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const [formStatus, setFormStatus] = useState("");

  // Handle input changes

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Remove the error for the edited field

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setFormStatus("");
  };

  // Validate all form fields

  const validateForm = () => {
    const newErrors = {};

    // Name validation

    if (formData.name.trim().length < 2) {
      newErrors.name =
        "Please enter your name (at least 2 characters).";
    }

    // Email validation

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(formData.email.trim())) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    // Phone validation (optional field)

    const phonePattern =
      /^\+?[\d\s().-]{7,20}$/;

    if (
      formData.phone.trim() &&
      !phonePattern.test(formData.phone.trim())
    ) {
      newErrors.phone =
        "Please enter a valid phone number.";
    }

    // Inquiry validation

    if (!formData.inquiryType) {
      newErrors.inquiryType =
        "Please select an inquiry type.";
    }

    // Message validation

    if (formData.message.trim().length < 10) {
      newErrors.message =
        "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission

  const handleSubmit = (event) => {
    event.preventDefault();

    setFormStatus("");

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    /*
      Frontend validation is implemented.

      No backend or contact form submission service
      has been configured yet.

      Therefore, do not send the form or claim that
      the company received the message.
    */

    setFormStatus("not-configured");
  };

  return (
    <div className="contact-form-card">

      <div className="contact-form-card__header">

        <div className="contact-form-card__icon">
          <Send size={21} />
        </div>

        <div>
          <h2>Send Us an Enquiry</h2>

          <p>
            Fill in the details below and prepare
            your enquiry.
          </p>
        </div>

      </div>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
      >

        {/* Name */}

        <div className="form-group">

          <label htmlFor="contact-name">
            Full Name <span>*</span>
          </label>

          <div className="form-input-wrapper">

            <UserRound size={17} />

            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="contact-name-error"
              autoComplete="name"
              required
            />

          </div>

          {errors.name && (
            <span
              id="contact-name-error"
              className="form-error"
              role="alert"
            >
              {errors.name}
            </span>
          )}

        </div>

        {/* Company Name */}

        <div className="form-group">

          <label htmlFor="contact-company">
            Company Name
          </label>

          <div className="form-input-wrapper">

            <Building2 size={17} />

            <input
              id="contact-company"
              name="companyName"
              type="text"
              placeholder="Enter your company name"
              value={formData.companyName}
              onChange={handleChange}
              autoComplete="organization"
            />

          </div>

        </div>

        {/* Email */}

        <div className="form-group">

          <label htmlFor="contact-email">
            Email Address <span>*</span>
          </label>

          <div className="form-input-wrapper">

            <Mail size={17} />

            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby="contact-email-error"
              autoComplete="email"
              required
            />

          </div>

          {errors.email && (
            <span
              id="contact-email-error"
              className="form-error"
              role="alert"
            >
              {errors.email}
            </span>
          )}

        </div>

        {/* Phone */}

        <div className="form-group">

          <label htmlFor="contact-phone">
            Phone / WhatsApp
          </label>

          <div className="form-input-wrapper">

            <Phone size={17} />

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="+971 XX XXX XXXX"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby="contact-phone-error"
              autoComplete="tel"
            />

          </div>

          {errors.phone && (
            <span
              id="contact-phone-error"
              className="form-error"
              role="alert"
            >
              {errors.phone}
            </span>
          )}

        </div>

        {/* Inquiry Type */}

        <div className="form-group form-group--full">

          <label htmlFor="contact-inquiry">
            Inquiry Type <span>*</span>
          </label>

          <select
            id="contact-inquiry"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={handleChange}
            aria-invalid={Boolean(errors.inquiryType)}
            aria-describedby="contact-inquiry-error"
            required
          >

            <option value="" disabled>
              Select your inquiry type
            </option>

            {inquiryOptions.map((option) => (
              <option
                value={option.value}
                key={option.value}
              >
                {option.label}
              </option>
            ))}

          </select>

          {errors.inquiryType && (
            <span
              id="contact-inquiry-error"
              className="form-error"
              role="alert"
            >
              {errors.inquiryType}
            </span>
          )}

        </div>

        {/* Message */}

        <div className="form-group form-group--full">

          <label htmlFor="contact-message">
            Your Message <span>*</span>
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder="Tell us how we can help you..."
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby="contact-message-error"
            required
          />

          <div className="form-message-meta">
            <span>
              Minimum 10 characters
            </span>

            <span>
              {formData.message.length} characters
            </span>
          </div>

          {errors.message && (
            <span
              id="contact-message-error"
              className="form-error"
              role="alert"
            >
              {errors.message}
            </span>
          )}

        </div>

        {/* Submission Information */}

        <div className="contact-form__notice">
          <ShieldCheck size={17} />

          <p>
            This form currently supports frontend validation only.
            A submission service must be configured before
            enquiries can be delivered to findoSoft.
          </p>
        </div>

        {/* Status Message */}

        {formStatus === "not-configured" && (
          <div
            className="form-status form-status--warning"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 size={18} />

            <p>
              Your details passed frontend validation.
              No message was sent because a contact
              submission service is not configured yet.
            </p>
          </div>
        )}

        {/* Submit Button */}

        <button
          type="submit"
          className="contact-form__button"
        >
          Validate Contact Form
          <ArrowUpRight size={18} />
        </button>

      </form>

    </div>
  );
}

// ==========================================
// CONTACT CHANNEL CARD
// ==========================================

function ContactChannel({ channel }) {
  const Icon = channel.icon;

  return (
    <article className="contact-channel">

      <div className="contact-channel__icon">
        <Icon size={21} />
      </div>

      <div>
        <span>{channel.title}</span>

        <strong>{channel.value}</strong>

        <p>{channel.description}</p>
      </div>

    </article>
  );
}

// ==========================================
// EXISTING CUSTOMER CALL OUT
// ==========================================

function ExistingCustomerCard() {
  return (
    <div className="existing-customer-card">

      <div className="existing-customer-card__icon">
        <Headset size={25} />
      </div>

      <span className="existing-customer-card__eyebrow">
        Existing Customers
      </span>

      <h3>
        Already have a findoSoft account?
      </h3>

      <p>
        Sign in to your company portal to raise
        and track support requests directly
        through the built-in helpdesk.
      </p>

      <a
        href={ERP_URLS.login}
        className="existing-customer-card__button"
      >
        Login to Portal
        <ArrowUpRight size={17} />
      </a>

    </div>
  );
}

// ==========================================
// CONTACT PAGE
// ==========================================

function Contact() {
  return (
    <main className="contact-page">

      {/* CONTACT HERO */}

      <section className="contact-hero">

        <div className="container">

          <span className="eyebrow">
            Get in Touch
          </span>

          <h1>
            Let's Talk About
            <span>Your Business Needs.</span>
          </h1>

          <p>
            Have questions about findoSoft, need help
            starting your free trial or want to explore
            our ERP capabilities? Send us an enquiry.
          </p>

          <div className="contact-hero__support">
            <MessageCircle size={17} />

            We're here to help with your enquiry.
          </div>

        </div>

      </section>

      {/* CONTACT MAIN CONTENT */}

      <section className="contact-main section">

        <div className="container contact-layout">

          {/* LEFT: FORM */}

          <div className="contact-layout__form">

            <ContactForm />

          </div>

          {/* RIGHT: CONTACT INFORMATION */}

          <aside className="contact-layout__sidebar">

            <div className="contact-direct">

              <span className="eyebrow">
                Contact Information
              </span>

              <h2>
                Reach Our Team.
              </h2>

              <p>
                Use the available company contact channels
                or submit an enquiry through the form.
              </p>

              <div className="contact-channels">

                {contactChannels.map((channel) => (
                  <ContactChannel
                    channel={channel}
                    key={channel.title}
                  />
                ))}

              </div>

            </div>

            <ExistingCustomerCard />

          </aside>

        </div>

      </section>

    </main>
  );
}

export default Contact;