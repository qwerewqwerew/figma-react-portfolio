const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="section-title">
      <div className="section-title__row">
        <div className="section-title__line" />
        <h2 className="section-title__text">{title}</h2>
      </div>
      <p className="section-title__sub">{subtitle}</p>
    </div>
  );
};

export default SectionTitle;
