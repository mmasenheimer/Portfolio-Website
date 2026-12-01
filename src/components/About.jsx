import LazyImage from "./LazyImage.jsx";

const About = () => (
  <section id="about" className="about container section">
    <div className="about__content text-pane">
      <h2 className="about__title">About Me</h2>
      <p className="about__description">
        I have academic experience in{" "}
        <strong>data structures & algorithms, discrete math,</strong> calculus,
        and linear algebra along with project and research experience in{" "}
        <strong>
          Java/Spring Boot, Python, C++, Node.js, and PostgreSQL/MongoDB.
        </strong>{" "}
        This summer I am working at{" "}
        <a href="https://www.ibm.com/us-en" target="_blank">
          IBM
        </a>{" "}
        as a Backend Software Engineering Intern, building an agentic BIA
        ingestion pipeline for IBM's Storage Defender product and a LangGraph
        ReAct agent for autonomous governance gap analysis.
      </p>
      <p className="about__description">
        I also work at the University of Arizona{" "}
        <a href="https://lib.arizona.edu/catalyst" target="_blank">
          Libraries' student makerspace
        </a>{" "}
        as the <strong>Maker Studio Fabrication Lead,</strong> leading a team of
        8 studio assistants across 3D printing, laser cutting, CNC milling, and
        woodshop operations for around 25 machines. I also co-lead a team of 15
        as a{" "}
        <a
          href="https://cs.arizona.edu/cs-ambassador-program-csa"
          target="_blank"
        >
          Computer Science Lead Ambassador,
        </a>{" "}
        where I've participated in outreach, tabling, and "TED" style talks to
        schools all around the greater Tucson area.
      </p>
    </div>
    <div className="about__img-wrapper">
      <LazyImage
        className="about__img"
        placeholder="https://placehold.co/1080x1299"
        src="/images/about-mountain.jpg"
        alt="Michael standing on a snowy summit above the clouds"
      />
    </div>
  </section>
);

export default About;
