import { useState } from "react";
import Header from "./components/Header";
import ServiceCard from "./components/ServiceCard";
import ContactForm from "./components/ContactForm";
import Testimonials from "./components/Testimonials";
import { services } from "./data/services";
import { testimonials } from "./data/testimonials";
import wrtImage from "./images/wrt.jpeg";

const stages = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the opportunity.",
    description:
      "We understand your goals, audience and challenges before choosing the right digital solution.",
    items: ["Project discovery", "Business requirements", "Digital strategy"],
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Create with intention.",
    description:
      "We turn ideas into thoughtful interfaces and experiences that are clear, useful and memorable.",
    items: ["UI/UX design", "Wireframes", "Brand direction"],
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Build it properly.",
    description:
      "We develop responsive websites, intelligent systems and digital products around your needs.",
    items: ["Web development", "AI & automation", "Data solutions"],
  },
  {
    number: "04",
    title: "Grow",
    subtitle: "Keep moving forward.",
    description:
      "We help improve visibility, understand performance and make your digital presence work harder.",
    items: ["Digital marketing", "SEO", "Analytics & optimization"],
  },
];

const faqs = [
  {
    q: "What services does Studio Peach offer?",
    a: "Studio Peach offers web development, AI-powered solutions and automation, data analytics, digital marketing, and UI/UX design to help businesses grow digitally.",
  },
  {
    q: "Can businesses hire Studio Peach for individual services?",
    a: "Yes. Studio Peach offers both individual services and comprehensive digital solutions based on each client's requirements.",
  },
  {
    q: "How does the project process work at Studio Peach?",
    a: "Every project begins with understanding the client's goals and requirements, followed by planning, design, development, testing, and final delivery.",
  },
  {
    q: "Are Studio Peach's websites mobile-friendly?",
    a: "Yes. Studio Peach develops responsive websites designed to provide a seamless experience across desktops, tablets, and mobile devices.",
  },
  {
    q: "Does Studio Peach provide website maintenance after launch?",
    a: "Yes. Studio Peach can provide ongoing website maintenance, updates, performance improvements, and technical support after launch.",
  },
];

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="app">
      <Header />

      <main>
        <section className="new-hero" id="home">
          <div className="hero-kicker">
            <span className="live-dot" />
            DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES
          </div>

          <div className="hero-main">
            <div className="hero-copy">
              <h1>
                From bold ideas
                <br />
                to <em>better digital.</em>
              </h1>
              <p>
                We design, develop and grow digital solutions that help
                businesses work smarter, connect better and move forward.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="primary-button">
                  Start a project ↗
                </a>
                <a href="#services" className="secondary-button">
                  Explore our services ↓
                </a>
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-visual">
                <div className="visual-topline">
                  <span>CREATIVE TECHNOLOGY</span>
                  <span>EST. 2026</span>
                </div>

                <div className="visual-orbit orbit-a"></div>
                <div className="visual-orbit orbit-b"></div>

                <div className="visual-glass visual-glass-main">
                  <div className="glass-highlight"></div>
                  <div className="glass-core">
                    <span className="core-symbol">&lt;/&gt;</span>
                    <span className="core-label">BUILD</span>
                  </div>
                </div>

                <div className="visual-glass visual-glass-small">
                  <span>AI</span>
                </div>

                <div className="visual-panel panel-one">
                  <span className="panel-icon">✳</span>
                  <div>
                    <strong>Design</strong>
                    <small>Thoughtful experiences</small>
                  </div>
                </div>

                <div className="visual-panel panel-two">
                  <span className="panel-icon">⌘</span>
                  <div>
                    <strong>Technology</strong>
                    <small>Smart solutions</small>
                  </div>
                </div>

                <div className="visual-panel panel-three">
                  <span className="panel-icon">↗</span>
                  <div>
                    <strong>Growth</strong>
                    <small>Meaningful results</small>
                  </div>
                </div>

                <div className="visual-bottomline">
                  <span>IDEAS INTO IMPACT</span>
                  <span>01 — 03</span>
                </div>
              </div>
              <p>Thoughtful design. Smart technology. Meaningful results.</p>
            </div>
          </div>

          <div className="hero-strip">
            <span>WEB DEVELOPMENT</span>
            <span>AI & AUTOMATION</span>
            <span>DATA ANALYTICS</span>
            <span>DIGITAL GROWTH</span>
          </div>
        </section>

        <section className="statement-section">
          <div className="statement-label">
            <span className="eyebrow">A better way to build</span>
            <span>01 / WHAT WE BELIEVE</span>
          </div>
          <h2>
            Technology should solve problems.
            <em> Design should make it feel effortless.</em>
          </h2>
          <p>
            We bring creative thinking and technical execution together, helping
            businesses turn complex ideas into useful digital experiences.
          </p>
        </section>

        <section className="journey-section section" id="process">
          <div className="section-heading">
            <span className="eyebrow">How we work</span>
            <h2>
              One clear journey. <em>From start to growth.</em>
            </h2>
            <p>
              A thoughtful process that takes your project from the first
              conversation to a solution ready for the real world.
            </p>
          </div>
          <div className="journey-grid">
            {stages.map((stage) => (
              <article className="journey-card" key={stage.number}>
                <div className="journey-card-top">
                  <span>{stage.number}</span>
                  <span>↗</span>
                </div>
                <h3>{stage.title}</h3>
                <h4>{stage.subtitle}</h4>
                <p>{stage.description}</p>
                <ul>
                  {stage.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="services-new section" id="services">
          <div className="section-heading">
            <span className="eyebrow">What we bring to the table</span>
            <h2>
              Everything you need to <em>move forward.</em>
            </h2>
            <p>
              Explore our services, capabilities and the technologies we use.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
        </section>

        <section className="work-section section" id="projects">
          <div className="work-heading">
            <div>
              <span className="eyebrow">Selected inspiration</span>
              <h2>
                Good digital work <em>speaks for itself.</em>
              </h2>
            </div>
            <span className="work-count">01 / FEATURED REFERENCE</span>
          </div>
          <a
            href="https://writingjoyfulmemories.com/"
            target="_blank"
            rel="noreferrer"
            className="featured-project"
          >
            <div className="featured-project-image">
              <img
                src={wrtImage}
                alt="Writing Joyful Memories website preview"
              />
            </div>
            <div className="featured-project-info">
              <div>
                <span className="eyebrow">External website reference</span>
                <h3>Writing Joyful Memories</h3>
                <p>
                  An example of a warm, personal digital experience. Explore the
                  original website.
                </p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </a>
          <p className="reference-note">
            This is a design reference, not a claim of agency project work.
          </p>
        </section>

        <section className="values-section section">
          <div className="values-intro">
            <span className="eyebrow">The way we think</span>
            <h2>
              Good work comes from <em>good decisions.</em>
            </h2>
            <p>
              Our focus is on creating solutions that are useful, considered and
              built around the actual needs of your business.
            </p>
            <a href="#contact" className="text-button">
              Tell us what you're planning ↗
            </a>
          </div>
          <div className="values-list">
            {[
              [
                "01",
                "Purpose before pixels",
                "We understand the problem before deciding what to build.",
              ],
              [
                "02",
                "Clarity over complexity",
                "We make digital experiences easier to understand and use.",
              ],
              [
                "03",
                "Built for real people",
                "We consider the people who will actually use your product.",
              ],
              [
                "04",
                "Always improving",
                "We believe good digital products should keep evolving.",
              ],
            ].map(([number, title, description]) => (
              <article className="value-row" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span>↗</span>
              </article>
            ))}
          </div>
        </section>

        <Testimonials items={testimonials} />

        <section className="faq-section section" id="faq">
          <div className="faq-heading">
            <span className="eyebrow">Good questions</span>
            <h2>
              Things you might <em>want to know.</em>
            </h2>
            <p>Some answers before we get started.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className="faq-item" key={faq.q}>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.q}</span>
                </button>
                {openFaq === index && <p>{faq.a}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="new-contact section" id="contact">
          <div className="new-contact-grid">
            <div className="contact-aside">
              <span>LET'S START A CONVERSATION</span>
              <h3>Every good project starts with a good conversation.</h3>
              <a href="mailto:studiopeachwork@gmail.com">
                studiopeachwork@gmail.com ↗
              </a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="new-footer">
        <a className="logo" href="#home">
          studio<span>peach.</span>
        </a>
        <p>Thoughtful technology. Meaningful experiences.</p>
        <div>
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#feedback">Feedback</a>
          <a href="#contact">Contact</a>
        </div>
        <small>
          © {new Date().getFullYear()} Studio Peach. All rights reserved.
        </small>
      </footer>
    </div>
  );
}
