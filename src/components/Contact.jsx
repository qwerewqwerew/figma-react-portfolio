import { useState } from "react";
import SectionTitle from "./SectionTitle";

const EMPTY_FORM = { name: "", surname: "", email: "", message: "" };
const EMPTY_ERRORS = { name: "", surname: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = { ...EMPTY_ERRORS };
  if (!form.name.trim())    errors.name    = "이름을 입력하세요";
  if (!form.surname.trim()) errors.surname = "성을 입력하세요";
  if (!form.email.trim() || !EMAIL_RE.test(form.email))
                            errors.email   = "올바른 이메일 주소를 입력하세요";
  if (form.message.trim().length < 10)
                            errors.message = "메시지를 10자 이상 입력하세요";
  return errors;
}

function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}

const Contact = () => {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    if (status === "success") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = validate(form);
    if (hasErrors(result)) {
      setErrors(result);
      return;
    }
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("success");
    setForm(EMPTY_FORM);
    setErrors(EMPTY_ERRORS);
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors(EMPTY_ERRORS);
    setStatus("idle");
  };

  const isLoading = status === "loading";

  return (
    <section className="contact" id="contacts">
      <SectionTitle
        title="contacts"
        subtitle="끈기와 열정으로 성장하는 오성의입니다."
      />

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label className="form-label" htmlFor="contact-name">Name</label>
          <input
            className={`form-input${errors.name ? " form-input--error" : ""}`}
            type="text"
            id="contact-name"
            name="name"
            placeholder="이름을 입력하세요"
            value={form.name}
            onChange={handleChange}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name && (
            <span className="form-error" id="error-name" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="contact-surname">Surname</label>
          <input
            className={`form-input${errors.surname ? " form-input--error" : ""}`}
            type="text"
            id="contact-surname"
            name="surname"
            placeholder="성을 입력하세요"
            value={form.surname}
            onChange={handleChange}
            aria-describedby={errors.surname ? "error-surname" : undefined}
          />
          {errors.surname && (
            <span className="form-error" id="error-surname" role="alert">
              {errors.surname}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="contact-email">Email</label>
          <input
            className={`form-input${errors.email ? " form-input--error" : ""}`}
            type="email"
            id="contact-email"
            name="email"
            placeholder="이메일을 입력하세요"
            value={form.email}
            onChange={handleChange}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {errors.email && (
            <span className="form-error" id="error-email" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="contact-message">Message</label>
          <textarea
            className={`form-textarea${errors.message ? " form-textarea--error" : ""}`}
            id="contact-message"
            name="message"
            placeholder="메시지를 입력하세요"
            value={form.message}
            onChange={handleChange}
            aria-describedby={errors.message ? "error-message" : undefined}
          />
          {errors.message && (
            <span className="form-error" id="error-message" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        {status === "success" && (
          <div className="form-success" role="alert">
            메시지가 전송되었습니다. 감사합니다!
          </div>
        )}

        <div className="form-buttons">
          <button
            type="button"
            className="form-btn form-btn--cancel"
            onClick={handleReset}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="form-btn form-btn--submit"
            disabled={isLoading}
          >
            {isLoading ? "전송 중..." : "Submit"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
