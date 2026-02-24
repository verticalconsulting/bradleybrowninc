import React from "react"
import { Container, Row, Col } from "reactstrap"
import { useStaticQuery, graphql } from "gatsby"
import PageHeader from "../components/pageHeader"

import "./contact.scss"

import Smartphone from "../assets/svg/smartphone.svg"
import Telephone from "../assets/svg/phone.svg"
import Mail from "../assets/svg/mail.svg"
import Pin from "../assets/svg/map-pin.svg"

import FacebookSVG from "../assets/svg/facebook.svg"
import TwitterSVG from "../assets/svg/twitter.svg"
import InstagramSVG from "../assets/svg/instagram.svg"
import LinkedinSVG from "../assets/svg/linkedin.svg"

const ContactPage = () => {
  const data = useStaticQuery(graphql`
    query ContactdataQuery {
      site {
        siteMetadata {
          title
          email
          social {
            facebook
            twitter
            instagram
            linkedin
          }
          contact {
            mobile
            telephone
          }
          address
          serviceAreas
          map
        }
      }
    }
  `)

  const { title, email, social, contact, address, serviceAreas, map } =
    data.site.siteMetadata

  // Track phone call conversions
  const trackPhoneClick = () => {
    if (typeof window !== "undefined" && typeof window.gtag !== "undefined") {
      window.gtag("event", "conversion", {
        send_to: "AW-17864041271/CKLvCOWk3_IbELfGnsZC",
      })
    }
  }
  return (
    <section id="contact">
      <PageHeader title="Contact" />
      <Container>
        <main className="contact-page section-lg">
          <Row>
            <Col lg="8" className="contact-form border-right pl-5 pr-5">
              <h2 className="header-title text-center font-weight-bold">
                Get in Touch
              </h2>
              <p className="contact-description font-size-90 text-center text-muted mb-4">
                No job is too big, or too small! As a licensed and insured
                builder, we're here to help with all your home remodeling needs.
                Contact us by phone, email, or use our quick contact form below.
              </p>
              <form action="https://formspree.io/f/mykgnqee" method="POST">
                <input
                  type="hidden"
                  name="_next"
                  value="https://bradleybrowninc.com/thank-you"
                />
                <Row>
                  <Col className="mb-4" md="6">
                    <input
                      className="form-control"
                      type="text"
                      name="name"
                      id="userName"
                      placeholder="Your Name*"
                    />
                  </Col>
                  <Col className="mb-4" md="6">
                    <input
                      className="form-control"
                      type="number"
                      name="phone"
                      id="userName"
                      placeholder="Phone"
                    />
                  </Col>
                  <Col className="mb-4" md="12">
                    <label htmlFor="projectType" className="form-label">
                      What type of project are you considering?
                    </label>
                    <select
                      className="form-control"
                      name="projectType"
                      id="projectType"
                    >
                      <option value="">Select a project type</option>
                      <option value="Kitchen Remodel">Kitchen Remodel</option>
                      <option value="Bathroom Remodel">Bathroom Remodel</option>
                      <option value="Whole House Renovation">
                        Whole House Renovation
                      </option>
                      <option value="Room Addition">Room Addition</option>
                      <option value="Basement Finishing">
                        Basement Finishing
                      </option>
                      <option value="Outdoor Living Space">
                        Outdoor Living Space
                      </option>
                      <option value="Custom Home Build">
                        Custom Home Build
                      </option>
                      <option value="Repair/Maintenance">
                        Repair/Maintenance
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </Col>
                  <Col className="mb-1" md="12">
                    <textarea
                      className="form-control"
                      type="textarea"
                      name="message"
                      id="message"
                      placeholder="Your Message*"
                      rows="7"
                      required
                    ></textarea>
                  </Col>
                  <Col className="mb-4" md="12">
                    <input
                      className="form-control-file"
                      type="file"
                      name="file"
                      id="attachedFile"
                    />
                  </Col>
                  <Col className="mb-4" md="6">
                    <input
                      className="form-control"
                      type="email"
                      name="email"
                      id="userEmail"
                      placeholder="E-mail*"
                      required
                    />
                  </Col>
                  <Col className="mb-4" md="6">
                    <button
                      className="text-dark font-weight-bold text-uppercase btn btn-secondary btn-block"
                      type="submit"
                    >
                      Send Message
                    </button>
                  </Col>
                </Row>
              </form>
            </Col>
            <Col lg="4" className="contact-info pl-5 pr-5">
              <aside className="contact-info">
                <section className="get-social border-bottom mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">Get Social</p>
                  <Row className="ml-0">
                    <a
                      href={social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FacebookSVG className="fill-svg" />
                    </a>
                    <a
                      href={social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <TwitterSVG className="fill-svg" />
                    </a>
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <InstagramSVG className="stroke-svg" />
                    </a>
                    <a
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkedinSVG className="stroke-svg" />
                    </a>
                  </Row>
                </section>
                <section className="telephone border-bottom mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">
                    Telephone/Fax
                  </p>
                  <Row className="ml-0">
                    <a
                      href={`tel:${contact.telephone.replace(/\D/g, "")}`}
                      onClick={trackPhoneClick}
                      className="text-dark text-decoration-none"
                    >
                      <Telephone className="fill-svg fill-color" />{" "}
                      {contact.telephone}
                    </a>
                  </Row>
                </section>
                <section className="mobilephone border-bottom mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">
                    Mobile Phone
                  </p>
                  <Row className="ml-0">
                    <a
                      href={`tel:${contact.mobile.replace(/\D/g, "")}`}
                      onClick={trackPhoneClick}
                      className="text-dark text-decoration-none"
                    >
                      <Smartphone className="stroke-svg stroke-color" />{" "}
                      {contact.mobile}
                    </a>
                  </Row>
                </section>
                <section className="email border-bottom mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">E-mail</p>
                  <Row className="ml-0">
                    <Mail className="stroke-svg stroke-color" /> {email}
                  </Row>
                </section>
                <section className="address border-bottom mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">Address</p>
                  <Row className="ml-0 flex-nowrap">
                    <Pin className="fill-svg fill-color" /> <p>{address}</p>
                  </Row>
                </section>
                <section className="service-areas mb-4 pb-4">
                  <p className="text-uppercase font-weight-bold">
                    Service Areas
                  </p>
                  <ul className="ml-0 pl-3">
                    {serviceAreas &&
                      serviceAreas.map((area, index) => (
                        <li key={index} className="text-muted">
                          {area}
                        </li>
                      ))}
                  </ul>
                </section>
              </aside>
            </Col>
          </Row>
        </main>
      </Container>
      <iframe
        src={map}
        width="100%"
        height="450"
        frameborder="0"
        allowfullscreen=""
        title={`${title} office map`}
      ></iframe>
    </section>
  )
}

export default ContactPage
