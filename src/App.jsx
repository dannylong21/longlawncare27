import React, { useState } from "react";
import ownerPortrait from "../Designer.jpg";
import mowingEdgingImage from "./assets/mowing-edging.jpg";
import plantingRemovalImage from "./assets/planting-removal.jpg";
import mulchingBedsImage from "./assets/mulching-beds.jpg";
import seasonalCleanupImage from "./assets/seasonal-cleanup.jpg";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Flower2,
  Handshake,
  Leaf,
  MapPin,
  Menu,
  Phone,
  Scissors,
  ShieldCheck,
  Shovel,
  Snowflake,
  Sprout,
  Star,
  Trees,
  X,
} from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Mowing & edging",
    detail: "A crisp, even cut with clean edges to frame your whole property.",
    image: mowingEdgingImage,
  },
  {
    icon: Sprout,
    title: "Weeding & garden care",
    detail:
      "Thoughtful garden-bed care that keeps your plantings looking their best.",
    image: "photo-1416879595882-3373a0480b5b",
  },
  {
    icon: Shovel,
    title: "Planting & removal",
    detail:
      "New plants, fresh beds, and careful removal when a space needs a reset.",
    image: plantingRemovalImage,
  },
  {
    icon: Flower2,
    title: "Seasonal cleanups",
    detail:
      "Spring and fall visits to clear debris and get your landscape back in shape.",
    image: seasonalCleanupImage,
  },
  {
    icon: Trees,
    title: "Mulching & beds",
    detail: "Fresh mulch and defined beds for a polished, healthy landscape.",
    image: mulchingBedsImage,
  },
  {
    icon: Leaf,
    title: "Landscape design",
    detail: "Practical, beautiful outdoor spaces planned around your home.",
    image: "photo-1470252649378-9c29740c9fa8",
  },
];

const projects = [
  {
    title: "A garden made for lingering",
    place: "Garden City",
    image: "photo-1416879595882-3373a0480b5b",
  },
  {
    title: "A cleaner welcome home",
    place: "Mineola",
    image: "photo-1585320806297-9794b3e4eeae",
  },
  {
    title: "Room to grow",
    place: "East Meadow",
    image: "photo-1501004318641-b39e6451bec6",
  },
];

const photo = (id, width = 900) =>
  id.startsWith("http") || id.startsWith("/")
    ? id
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const closeMenu = () => setMenuOpen(false);
  const goToEstimate = () => {
    closeMenu();
    document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
  };
  const sendEstimateRequest = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionError("");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your request.");
      }

      setSubmitted(true);
    } catch {
      setSubmissionError(
        "We couldn’t send your request right now. Please try again or call 516-902-2161.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="topline">
        <div className="topline-inner">
          <span>
            <MapPin size={14} /> Nassau County, New York
          </span>
          <a href="tel:+15169022161">
            <Phone size={14} /> Call or text: <strong>516-902-2161</strong>
          </a>
          <a className="top-estimate" href="#estimate">
            Free estimates <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          aria-label="Long Lawn Care home"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Leaf size={25} />
            <b>LL</b>
          </span>
          <span className="brand-copy">
            <strong>LONG LAWN CARE</strong>
            <small>& LANDSCAPE DESIGN</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#services" onClick={closeMenu}>
            Services <ChevronDown size={13} />
          </a>
          <a href="#work" onClick={closeMenu}>
            Our work
          </a>
          <a href="#about" onClick={closeMenu}>
            About us
          </a>
          <a href="#reviews" onClick={closeMenu}>
            Reviews
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <button
            className="button button-green nav-cta"
            onClick={goToEstimate}
          >
            <Leaf size={16} /> Get a free estimate
          </button>
        </nav>
      </header>
      <main>
        <section className="hero" id="home">
          <img
            className="hero-image"
            src={photo("photo-1558904541-efa843a96f01", 2000)}
            alt="Fresh green lawn outside a landscaped home"
          />
          <div className="hero-shade" />
          <div className="snowfall" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="hero-inner">
            <p className="eyebrow light">
              Long Lawn Care <span>&</span> Landscape Design
            </p>
            <h1>
              Lawn care & landscaping
              <br />
              for a <em>home you love.</em>
            </h1>
            <p className="hero-lede">
              Thoughtful lawn maintenance, planting, and landscape design for
              Nassau County homes, in every season.
            </p>
            <div className="hero-actions">
              <button className="button button-lime" onClick={goToEstimate}>
                <Leaf size={17} /> Get a free estimate
              </button>
              <a className="button button-outline" href="#work">
                <ArrowDownRight size={17} /> See our work
              </a>
            </div>
            <div className="holiday-note">
              <Snowflake size={14} /> A little extra care for the season{" "}
              <Snowflake size={14} />
            </div>
          </div>
          <div className="hero-caption">
            <span>01</span> Rooted in Nassau County
          </div>
        </section>
        <section className="trust-strip" aria-label="Why choose Long Lawn Care">
          <div>
            <Leaf />
            <span>Reliable service</span>
          </div>
          <div>
            <Star />
            <span>Quality workmanship</span>
          </div>
          <div>
            <Handshake />
            <span>Local & trusted</span>
          </div>
          <div>
            <ShieldCheck />
            <span>Free estimates</span>
          </div>
        </section>
        <section className="about section-wrap" id="about">
          <div className="owner-photo-wrap">
            <img
              src={ownerPortrait}
              alt="Owner of Long Lawn Care & Landscape Design"
            />
            <span className="photo-caption">
              <i /> Nassau County, New York
            </span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> Meet the Owner
            </p>
            <h2>
              The Passion Behind
              <br />
              Long Lawn Care
            </h2>
            <p>
              Hi, I’m the owner of Long Lawn Care & Landscape Design. I started
              this business with a simple goal: help homeowners keep their
              properties looking clean, healthy, and beautiful year-round.
            </p>
            <p>
              I take pride in hands-on work, attention to detail, and building
              lasting relationships with customers throughout Nassau County.
            </p>
            <div className="about-values">
              <div>
                <Sprout />
                <span>
                  Hands-on
                  <br />
                  service
                </span>
              </div>
              <div>
                <Handshake />
                <span>
                  Customer
                  <br />
                  focused
                </span>
              </div>
              <div>
                <MapPin />
                <span>
                  Local to
                  <br />
                  Nassau County
                </span>
              </div>
            </div>
          </div>
          <div className="evergreen-sprig" aria-hidden="true">
            <Snowflake />
          </div>
        </section>
        <section className="services section-wrap" id="services">
          <div className="section-heading">
            <p className="eyebrow centered">
              <span className="eyebrow-line" /> What we do{" "}
              <span className="eyebrow-line" />
            </p>
            <h2>
              Care for every <em>corner</em> of home.
            </h2>
            <p>
              From the first spring mow to a tidy fall garden, we’ll help your
              outdoor space look its best.
            </p>
          </div>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, detail, image }) => (
              <article className="service-card" key={title}>
                <div className="service-image">
                  <img src={photo(image, 640)} alt="" loading="lazy" />
                  <span className="service-icon">
                    <Icon size={20} />
                  </span>
                </div>
                <div className="service-text">
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="seasonal-banner">
            <Snowflake className="banner-sprig" aria-hidden="true" />
            <div>
              <span className="eyebrow light">
                Christmas, thoughtfully handled
              </span>
              <h3>Ready for a little winter polish?</h3>
              <p>
                Ask us about seasonal cleanups and making your landscape shine
                through the holidays.
              </p>
            </div>
            <button className="button button-paper" onClick={goToEstimate}>
              Let’s talk <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <section className="work-section" id="work">
          <div className="section-wrap work-inner">
            <div className="work-heading">
              <div>
                <p className="eyebrow light">
                  <span className="eyebrow-line" /> From around the neighborhood
                </p>
                <h2>
                  Good work.
                  <br />
                  <em>Right at home.</em>
                </h2>
              </div>
              <a className="text-link" href="#estimate">
                Have a project in mind? <ArrowRight size={16} />
              </a>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card project-${index + 1}`}
                  key={project.title}
                >
                  <img
                    src={photo(project.image, 1000)}
                    alt={project.title}
                    loading="lazy"
                  />
                  <div className="project-caption">
                    <span>{project.place}</span>
                    <h3>{project.title}</h3>
                    <ArrowRight size={18} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="review section-wrap" id="reviews">
          <div className="review-mark">
            <Leaf />
          </div>
          <div className="review-content">
            <p className="eyebrow">A straightforward promise</p>
            <blockquote>
              Thoughtful work. Clear communication. A yard that feels like home.
            </blockquote>
            <p>
              We’ll listen, talk through your needs, and provide a free estimate
              with no pressure.
            </p>
          </div>
          <div className="review-side">
            <ShieldCheck />
            <strong>Free estimates</strong>
            <small>Start with a friendly conversation.</small>
          </div>
        </section>
        <section className="estimate-section" id="estimate">
          <div className="estimate-inner section-wrap" id="contact">
            <div className="estimate-copy">
              <p className="eyebrow light">
                <span className="eyebrow-line" /> A better yard starts here
              </p>
              <h2>
                Let’s make your
                <br />
                <em>outside feel right.</em>
              </h2>
              <p>
                Tell us a little about your property. We’ll be in touch to talk
                through what you need and arrange a free estimate.
              </p>
              <a className="estimate-phone" href="tel:+15169022161">
                <Phone />
                <span>
                  <small>Prefer to talk?</small>
                  <strong>516-902-2161</strong>
                </span>
              </a>
            </div>
            <form className="estimate-form" onSubmit={sendEstimateRequest}>
              {submitted ? (
                <div className="form-success">
                  <span>
                    <Check size={24} />
                  </span>
                  <h3>Your request is ready.</h3>
                  <p>
                    Your request was sent to Long Lawn Care. We’ll be in touch
                    soon.
                  </p>
                  <button
                    type="button"
                    className="text-link dark-link"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-heading">
                    <span>01 / 02</span>
                    <h3>Tell us about your place</h3>
                  </div>
                  <div className="form-trap" aria-hidden="true">
                    <label>
                      Leave this field empty
                      <input
                        name="company"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Your name
                      <input
                        name="name"
                        autoComplete="name"
                        placeholder="Name"
                        maxLength={120}
                        required
                      />
                    </label>
                    <label>
                      Phone or email
                      <input
                        name="contact"
                        autoComplete="email"
                        placeholder="How can we reach you?"
                        maxLength={180}
                        required
                      />
                    </label>
                  </div>
                  <label>
                    What can we help with?
                    <select name="service" defaultValue="" required>
                      <option value="" disabled>
                        Choose a service
                      </option>
                      <option>Lawn mowing & edging</option>
                      <option>Garden and landscape care</option>
                      <option>Planting or design</option>
                      <option>Seasonal cleanup</option>
                      <option>Something else</option>
                    </select>
                  </label>
                  <label>
                    A little more about it
                    <textarea
                      name="message"
                      placeholder="Property, timing, or anything else we should know"
                      rows="3"
                      maxLength={2000}
                    />
                  </label>
                  {submissionError && (
                    <p className="form-error" role="alert">
                      {submissionError}
                    </p>
                  )}
                  <button
                    className="button button-lime submit-button"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Request my free estimate"}
                    {!isSubmitting && <ArrowRight size={17} />}
                  </button>
                  <small className="form-note">
                    <ShieldCheck size={14} /> Your details are sent securely to
                    Long Lawn Care.
                  </small>
                </>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">
              <Leaf size={24} />
              <b>LL</b>
            </span>
            <span className="brand-copy">
              <strong>LONG LAWN CARE</strong>
              <small>& LANDSCAPE DESIGN</small>
            </span>
          </a>
          <p>
            Good neighbors. Great lawns.
            <br />
            Proudly serving Nassau County, New York.
          </p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#about">About</a>
            <a href="#estimate">Contact</a>
          </div>
          <a className="footer-call" href="tel:+15169022161">
            <Phone size={15} /> 516-902-2161
          </a>
        </div>
        <div className="footer-bottom section-wrap">
          <span>
            © {new Date().getFullYear()} Long Lawn Care & Landscape Design
          </span>
          <span>
            Made with care in Nassau County <Snowflake size={12} />
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
