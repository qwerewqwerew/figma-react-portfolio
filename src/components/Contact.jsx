import { useState } from "react";
import SectionTitle from "./SectionTitle";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("제출 데이터:", form);
    alert("메시지가 전송되었습니다!");
  };

  const handleReset = () => {
    setForm({ name: "", surname: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contacts">
      <SectionTitle
        title="contacts"
        subtitle="끈기와 열정으로 성장하는 오성의입니다."
      />

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            type="text"
            name="name"
            placeholder="이름을 입력하세요"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Surname</label>
          <input
            className="form-input"
            type="text"
            name="surname"
            placeholder="성을 입력하세요"
            value={form.surname}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            name="email"
            placeholder="이메일을 입력하세요"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Message</label>
          <textarea
            className="form-textarea"
            name="message"
            placeholder="메시지를 입력하세요"
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <div className="form-buttons">
          <button
            type="button"
            className="form-btn form-btn--cancel"
            onClick={handleReset}
          >
            Cancel
          </button>
          <button type="submit" className="form-btn form-btn--submit">
            Submit
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
