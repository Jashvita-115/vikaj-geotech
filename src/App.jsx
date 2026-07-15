import "./App.css";

function App() {
  const services = [
  {
    number: "01",
    title: "Digital Land Survey",
    text: "Accurate digital land surveying and site measurement services using modern surveying methods for land, property and development projects.",
  },
  {
    number: "02",
    title: "Engineering Labs",
    text: "Professional engineering laboratory services supporting technical assessment, testing and project requirements.",
  },
  {
    number: "03",
    title: "Approved Valuers",
    text: "Professional property valuation services providing reliable assessment and valuation support for property and project requirements.",
  },
];

  return (
    <div className="website">
      <nav className="navbar">
        <a className="logo" href="#home">
          <span className="logo-mark">V</span>

          <div>
            <h2>VIKAJ GEOTECH</h2>
            <p>SURVEY • VALUATION • GEOTECHNICAL</p>
          </div>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="quote-button">
          Get a Quote
        </a>
      </nav>

      <main className="hero" id="home">
        <div className="hero-content">
          <p className="hero-label">PRECISION. EXPERTISE. TRUST.</p>

          <h1>
            Building Confidence
            <br />
            From the <span>Ground Up.</span>
          </h1>

          <p className="hero-description">
            Professional digital land surveying, engineering laboratory and
            approved valuation services delivered with precision and technical
            expertise.  
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-button">
              Explore Our Services →
            </a>

            <a href="#contact" className="secondary-button">
              Contact Us
            </a>
          </div>
        </div>

        <div className="stats">
          <div>
            <h3>Precision</h3>
            <p>Accurate technical work</p>
          </div>

          <div>
            <h3>Expertise</h3>
            <p>Professional solutions</p>
          </div>

          <div>
            <h3>Trust</h3>
            <p>Reliable project support</p>
          </div>
        </div>
      </main>

      <section className="about section" id="about">
        <div className="about-image">
          <div className="experience-card">
            <strong>V</strong>
            <span>Technical Excellence</span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-label">ABOUT VIKAJ GEOTECH</p>

          <h2>
            Technical Expertise.
            <br />
            Reliable <span>Results.</span>
          </h2>

          <p>
            Vikaj Geotech provides professional surveying, valuation and
            geotechnical services focused on precision, technical quality and
            dependable project support.
          </p>

          <p>
            We work to provide clear technical insights that help clients make
            informed decisions throughout the planning and development process.
          </p>

          <a href="#contact" className="dark-button">
            Work With Us →
          </a>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <p className="section-label">WHAT WE DO</p>
            <h2>
              Our Professional
              <br />
              <span>Services.</span>
            </h2>
          </div>

          <p>
            Technical services designed to provide accurate information,
            professional assessment and reliable project support.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact">Discuss Your Project →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="why-us section">
        <div>
          <p className="section-label gold-label">WHY VIKAJ GEOTECH</p>

          <h2>
            Accuracy at Every
            <br />
            <span>Stage.</span>
          </h2>
        </div>

        <div className="why-grid">
          <div>
            <span>01</span>
            <h3>Precision Focused</h3>
            <p>
              Careful technical work with attention to accuracy and detail.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Professional Approach</h3>
            <p>
              Clear communication and dependable support throughout the project.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Technical Expertise</h3>
            <p>
              Practical engineering knowledge applied to real project
              requirements.
            </p>
          </div>

          <div>
            <span>04</span>
            <h3>Client Focused</h3>
            <p>
              Solutions developed around the requirements of every client and
              project.
            </p>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR WORK</p>
            <h2>
              Projects Built on
              <br />
              <span>Precision.</span>
            </h2>
          </div>

          <p>
            Supporting property, development and engineering projects with
            professional technical services.
          </p>
        </div>

        <div className="project-grid">
          <div className="project-card project-one">
            <div>
              <p>LAND SURVEYING</p>
              <h3>Boundary & Site Survey</h3>
            </div>
          </div>

          <div className="project-card project-two">
            <div>
              <p>VALUATION</p>
              <h3>Property Assessment</h3>
            </div>
          </div>

          <div className="project-card project-three">
            <div>
              <p>GEOTECHNICAL</p>
              <h3>Ground Investigation</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy">
          <p className="section-label gold-label">START A PROJECT</p>

          <h2>
            Need Technical
            <br />
            <span>Expertise?</span>
          </h2>

          <p>
            Tell us about your project and requirements. Vikaj Geotech is ready
            to discuss the technical services your project needs.
          </p>

          <div className="contact-details">
           <p>
             <strong>Email</strong>
              <span>vikajgeotech@gmail.com</span>
           </p>

          <p>
            <strong>Phone</strong>
            <span>+91 90006 23672</span>
          </p>

         <p>
           <strong>Location</strong>
        <span>
         SLR Sai Aishwarya Excellencia,
        <br />
         Uppal Bhagath, Hyderabad
        </span>
       </p>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <label>
            Your Name
            <input type="text" placeholder="Enter your name" />
          </label>

          <label>
            Email Address
            <input type="email" placeholder="Enter your email" />
          </label>

          <label>
            Service Required
            <select defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Digital Land Survey</option>
              <option>Engineering Labs</option>
              <option>Approved Valuers</option>
            </select>
          </label>

          <label>
            Project Details
            <textarea
              rows="5"
              placeholder="Tell us about your project"
            ></textarea>
          </label>

          <button type="submit">Send Enquiry →</button>
        </form>
      </section>

      <footer className="footer">
        <div className="logo footer-logo">
          <span className="logo-mark">V</span>

          <div>
            <h2>VIKAJ GEOTECH</h2>
            <p>SURVEY • VALUATION • GEOTECHNICAL</p>
          </div>
        </div>

        <p>
          Digital land survey, engineering laboratory and approved valuation services.
        </p>

        <p>© 2026 Vikaj Geotech. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;