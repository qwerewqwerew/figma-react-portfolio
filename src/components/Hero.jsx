const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-headline">
        <h1 className="hero-title">Title</h1>
        <p className="hero-subtitle">Subtitle</p>
      </div>

      <div className="hero-buttons">
        <a href="#" className="btn btn--light">
          Github
        </a>
        <a href="#" className="btn btn--dark">
          Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
