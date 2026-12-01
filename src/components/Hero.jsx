import PillButton from "./PillButton.jsx";

const Hero = () => (
  <section className="michael container">
    <img
      className="michael__img"
      src="/images/resume-image-2.jpg"
      alt="Michael Profile Picture"
    />
    <h2 className="michael__subtitle">Michael Masenheimer</h2>
    <h1 className="michael__title">
      COMP SCI '27 @ U OF ARIZONA
      <br />
    </h1>
    <p className="michael__description text-pane">
      I'm a Computer Science and Information Science student at the University
      of Arizona, interested in{" "}
      <strong>back-end and systems software engineering.</strong>
      I've interned at <strong>IBM</strong> for a modern AI infrastructure
      storage product, and conduct ML research for{" "}
      <strong>CERN's Large Hadron Collider.</strong> I have also recently
      accepted an offer with IBM Storage Ceph on the RADOS team as a systems C++
      developer in San Jose.
    </p>
    <PillButton
      className="michael__btn"
      href="https://github.com/mmasenheimer"
      target="_blank"
    >
      GitHub
    </PillButton>
  </section>
);

export default Hero;
