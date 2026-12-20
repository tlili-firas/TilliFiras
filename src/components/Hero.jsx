// Put your CV file in /public and make sure this path matches its name.
const CV_PATH = "/Tlili_Firas_CV.pdf";

export default function Hero() {
  return (
    <section className="hero" id="intro">
      <div className="hero__content">
        <p className="eyebrow">Software Engineering Student</p>
        <h1 className="hero__title">
          I'm <br />
          <span className="hero__title-accent">Tlili Firas.</span>
        </h1>
        <p className="hero__lead">
          I'm passionate about programming and computer science, with a strong interest in low-level
          systems and how things work under the hood. I enjoy building efficient solutions to real
          problems — software that's not just functional, but well-crafted.
        </p>
        <div className="hero__cta-wrap">
          <a className="btn-primary" href="#works">Examine the Archives</a>
          <a className="btn-outline" href={CV_PATH} download>Download CV</a>
        </div>
      </div>
      <div className="hero__media">
        <div className="hero__frame">
          <div className="hero__frame-overlay"></div>
          <img
            className="hero__image"
            alt="A dark gothic illustration in charcoal style of a monolithic brutalist structure surrounded by mist and subtle ancient script."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFcALrZLpkUx4_qTI2YFHGL4Jn3lr0iZ31InmPyWHTZYP5S-BEhs2Dn0qC1zkkgvg08DiuGeUDqiWu7ls4kBObQ4jVPmMAxbGd3bsMgG_1OG3GTS1_CqErEGpk94yH63Q2qR9GuMPPWviwHoeXblD_DckgwwA2esPx58SKxYvuJ_oyY9Ob9IaL8___cr1a3oH87KYnMNLwdPZqhVqbJJNZDjOBY9nnsMbr_XOm56ymXjDFyOatUjcR"
          />
        </div>
      </div>
    </section>
  );
}
