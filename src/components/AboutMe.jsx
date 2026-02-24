import SectionTitle from "./SectionTitle";

const InfoRow = ({ label, value }) => {
  return (
    <div className="info-row">
      <span className="info-row__label">{label} :</span>
      <span className="info-row__value">{value}</span>
    </div>
  );
};

const AboutMe = () => {
  return (
    <section className="about" id="aboutme">
      <SectionTitle
        title="ABOUT ME"
        subtitle="끈기와 열정으로 성장하는 오성의입니다."
      />

      <div className="about-grid">
        {/* 왼쪽: 학력 + 자격사항 */}
        <div className="about-left">
          <div className="about-block">
            <h3 className="about-block__title">학력 및 교육사항</h3>
            <div className="about-block__item">
              <span className="about-block__date">22.10 - 22.10</span>
              <span>UI/UX 반응형 웹디자인 & 웹퍼블리셔 양성과정 수료</span>
            </div>
            <div className="about-block__item">
              <span className="about-block__date">20.02 - 22.10</span>
              <span>경기대학교 식품생물공학과 졸업</span>
            </div>
          </div>

          <div className="about-block">
            <h3 className="about-block__title">자격사항</h3>
            <div className="about-block__item">
              <span className="about-block__date">21.07</span>
              <span>컴퓨터 활용능력 2급</span>
            </div>
          </div>
        </div>

        {/* 오른쪽: 인적사항 */}
        <div className="about-right">
          <h3 className="about-block__title">인적사항</h3>
          <InfoRow label="이름" value="오성의" />
          <InfoRow label="나이" value="1996.05." />
          <InfoRow label="거주지" value="서울시 서초구" />
          <InfoRow label="휴대폰" value="010.9589.5603" />
          <InfoRow label="이메일" value="34715603@naver.com" />
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
