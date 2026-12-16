import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../ui/Button.jsx";
import { email, pages } from "../../data/site.js";
import { apiUrl, hasApi } from "../../data/api.js";
import { findService, serviceGroups } from "../../data/services.js";

const copy = pages.contact.form;
const emptyValues = { name: "", email: "", phone: "", service: "", message: "", website: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2 || values.name.trim().length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = copy.validation.email;
  if (!values.service) errors.service = copy.validation.service;
  if (values.message.trim().length < 10 || values.message.trim().length > 2000) {
    errors.message = "Message must be between 10 and 2000 characters.";
  }
  return errors;
}

export default function ContactForm({ className = "" }) {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(() => {
    const preselected = searchParams.get("service");
    return { ...emptyValues, service: findService(preselected) ? preselected : "" };
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [mailLink, setMailLink] = useState("");
  const loading = status === "loading";

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
      setMailLink("");
    }
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const selected = findService(values.service);

    if (!hasApi) {
      const subject = encodeURIComponent(`Website inquiry: ${selected?.title || "General inquiry"}`);
      const body = encodeURIComponent(
        [
          `Name: ${values.name.trim()}`,
          `Email: ${values.email.trim()}`,
          `Phone: ${values.phone.trim() || "Not provided"}`,
          `Service: ${selected?.title || "Not specified"}`,
          "",
          values.message.trim(),
        ].join("\n")
      );
      const href = `mailto:${email}?subject=${subject}&body=${body}`;
      setMailLink(href);
      setFeedback("Your email app should open now. If it does not, use the link below.");
      setStatus("success");
      setValues(emptyValues);
      window.location.href = href;
      return;
    }

    setStatus("loading");
    setFeedback("");
    setMailLink("");

    try {
      const response = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: selected?.slug || "",
          message: values.message.trim(),
          website: values.website,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (Array.isArray(data.errors)) {
          setErrors((current) => ({
            ...current,
            ...data.errors.reduce((acc, item) => ({ ...acc, [item.field]: item.message }), {}),
          }));
        }
        throw new Error(data.message || copy.errorFallback);
      }

      setValues(emptyValues);
      setFeedback(data.message || copy.successTitle);
      setStatus("success");
    } catch (error) {
      setFeedback(error.message || copy.errorFallback);
      setStatus("error");
    }
  }

  return (
    <form className={`contact-form ${className}`.trim()} onSubmit={submit} noValidate>
      <p className="form-note">{copy.requiredNote}</p>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-10000px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          value={values.website}
          onChange={change}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset className="form-fields" disabled={loading}>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">{copy.name}</label>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={change}
              placeholder={copy.namePlaceholder}
              autoComplete="name"
              maxLength={80}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span className="field-error" id="name-error">
                {errors.name}
              </span>
            )}
          </div>
          <div className="field">
            <label htmlFor="email">{copy.email}</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={change}
              placeholder={copy.emailPlaceholder}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span className="field-error" id="email-error">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="phone">{copy.phone}</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={change}
              placeholder={copy.phonePlaceholder}
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <span className="field-error" id="phone-error">
                {errors.phone}
              </span>
            )}
          </div>
          <div className="field">
            <label htmlFor="service">{copy.service}</label>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={change}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
            >
              <option value="">{copy.servicePlaceholder}</option>
              {serviceGroups.map((group) => (
                <optgroup key={group.slug} label={group.title}>
                  {group.services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.service && (
              <span className="field-error" id="service-error">
                {errors.service}
              </span>
            )}
          </div>
        </div>

        <div className="field">
          <label htmlFor="message">{copy.message}</label>
          <textarea
            id="message"
            name="message"
            value={values.message}
            onChange={change}
            placeholder={copy.messagePlaceholder}
            rows="6"
            maxLength={2000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span className="field-error" id="message-error">
              {errors.message}
            </span>
          )}
        </div>
      </fieldset>

      {status === "success" && (
        <div className="form-feedback success" role="status">
          <strong>{copy.successTitle}</strong>
          <span>{feedback}</span>
          {mailLink && (
            <a href={mailLink} className="form-feedback-link">
              Open email again
            </a>
          )}
        </div>
      )}
      {status === "error" && (
        <div className="form-feedback error" role="alert">
          {feedback}
        </div>
      )}

      <Button type="submit" className="form-submit" disabled={loading}>
        {loading ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
