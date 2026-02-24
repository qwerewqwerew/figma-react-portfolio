import SectionTitle from "./SectionTitle";

const PROJECTS = [
  {
    id: 1,
    number: "Project 01",
    title: "동대문구청",
    stack: "html, css, photoshop, figma",
    deploy: "desktop, mobile",
    period: "2주",
    contribution: "100%",
    browsers: "Chrome / Edge / Opera / Safari",
    pages: "메인페이지 / 접근성 준수",
    links: {
      plan: "#",
      github: "#",
      live: "#",
    },
  },
];

const ProjectItem = ({ project }) => {
  return (
    <div className="project-item">
      <div className="project-desc">
        <div className="project-number">
          <span className="project-dot" />
          <span className="project-number__text">{project.number}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>

        <div className="project-info">
          <div className="project-info__row">
            <span className="project-info__label">기술스택 :</span>
            <span>{project.stack}</span>
          </div>
          <div className="project-info__row">
            <span className="project-info__label">배포매체 :</span>
            <span>{project.deploy}</span>
          </div>
          <div className="project-info__row">
            <span className="project-info__label">작업기간 :</span>
            <span>{project.period}</span>
          </div>
          <div className="project-info__row">
            <span className="project-info__label">본인기여도 :</span>
            <span>{project.contribution}</span>
          </div>
          <div className="project-info__row">
            <span className="project-info__label">브라우저 호환성 :</span>
            <span>{project.browsers}</span>
          </div>
          <div className="project-info__row">
            <span className="project-info__label">페이지수 / 특징 :</span>
            <span>{project.pages}</span>
          </div>
        </div>

        <div className="project-buttons">
          <a href={project.links.plan} className="project-btn">기획서 보기</a>
          <a href={project.links.github} className="project-btn">깃허브 보기</a>
          <a href={project.links.live} className="project-btn">페이지 보기</a>
        </div>
      </div>

      <div className="project-image" />
    </div>
  );
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <SectionTitle
        title="Projects"
        subtitle="끈기와 열정으로 성장하는 오성의입니다."
      />

      {PROJECTS.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </section>
  );
};

export default Projects;
