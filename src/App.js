import React, { useState } from "react";
import "./App.css";

const logo = "/bfc-logo.png";
const FORM_ENDPOINT = "https://formspree.io/f/mvkrrebb";

export default function App() {
  const [age, setAge] = useState("");
  const [status, setStatus] = useState("idle");

  const isMinor = age !== "" && Number(age) < 18;

  async function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="bfc-page">
      <header className="bfc-header">
        <img src={logo} alt="Built For Contact" />
        <span>ATHLETE REGISTRATION</span>
      </header>

      <section className="hero">
        <p className="eyebrow">FOOTBALL PERFORMANCE | BOISE, IDAHO</p>

        <h1>
          BUILT TO TAKE <em>CONTACT.</em>
          <br />
          TRAINED TO DELIVER <em>CONTACT.</em>
        </h1>

        <p className="hero-description">
          Physically dominant. Mentally resilient. Prepared for contact.
        </p>

        <div className="pillars">
          <span>STRENGTH</span>
          <span>POWER</span>
          <span>LOADED MOBILITY</span>
        </div>
      </section>

      <section className="registration-card">
        {status === "success" ? (
          <div className="success-message">
            <h2>WELCOME TO BFC</h2>

            <p>
              Your registration inquiry has been received. Our coaching team
              will contact you to discuss your goals and next steps.
            </p>

            <p>
              BUILT TO TAKE CONTACT.
              <br />
              TRAINED TO DELIVER CONTACT.
            </p>
          </div>
        ) : (
          <>
            <p className="eyebrow">ATHLETE DEVELOPMENT</p>

            <h2>START YOUR DEVELOPMENT</h2>

            <p className="muted">
              Football performance training for high school and college
              athletes.
            </p>

            <form onSubmit={handleSubmit}>
              <label>
                Athlete's Full Name
                <input
                  type="text"
                  name="athleteName"
                  placeholder="First and last name"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Age
                  <input
                    type="number"
                    name="age"
                    min="13"
                    max="99"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Age"
                    required
                  />
                </label>

                <label>
                  Football Position
                  <select name="position" required>
                    <option value="">Select position</option>
                    <option>Quarterback</option>
                    <option>Running Back</option>
                    <option>Wide Receiver</option>
                    <option>Tight End</option>
                    <option>Offensive Line</option>
                    <option>Defensive Line</option>
                    <option>Linebacker</option>
                    <option>Defensive Back</option>
                    <option>Special Teams</option>
                    <option>Multiple Positions</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>

              <label>
                School / College
                <input
                  type="text"
                  name="school"
                  placeholder="School or college name"
                  required
                />
              </label>

              {isMinor && (
                <label>
                  Parent / Guardian Name
                  <input
                    type="text"
                    name="guardianName"
                    placeholder="Parent or guardian name"
                    required
                  />
                </label>
              )}

              <label>
                {isMinor ? "Parent / Guardian Phone" : "Phone Number"}

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  autoComplete="tel"
                  required
                />
              </label>

              <label>
                {isMinor ? "Parent / Guardian Email" : "Email Address"}

                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                Training Interest
                <select name="trainingInterest" required>
                  <option value="">Select an option</option>

                  <option>Small Group Training</option>
                  <option>Individual Training</option>
                  <option>Introductory Assessment</option>
                  <option>Not Sure Yet</option>
                </select>
              </label>

              <fieldset>
                <legend>Performance Goals</legend>

                {[
                  "Strength",
                  "Power & Acceleration",
                  "Muscle Development",
                  "Loaded Mobility",
                  "Durability",
                  "Contact Balance",
                  "On-Field Performance",
                ].map((goal) => (
                  <label className="checkbox" key={goal}>
                    <input type="checkbox" name="goals" value={goal} />

                    {goal}
                  </label>
                ))}
              </fieldset>

              <label>
                Additional Goals (Optional)
                <textarea
                  name="additionalGoals"
                  placeholder="What do you want to improve?"
                  rows="4"
                />
              </label>

              <label>
                How Did You Hear About BFC?
                <select name="referral">
                  <option value="">Select an option</option>

                  <option>High School Coach</option>
                  <option>Flyer</option>
                  <option>Instagram</option>
                  <option>VSG Pro Center</option>
                  <option>Friend or Teammate</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="checkbox consent">
                <input
                  type="checkbox"
                  name="contactConsent"
                  value="yes"
                  required
                />

                {isMinor
                  ? "I am the athlete's parent or legal guardian and agree to be contacted about BFC training."
                  : "I agree to be contacted about BFC training."}
              </label>

              <p className="privacy-note">
                This form is a training inquiry, not a commitment to purchase.
                Please do not include medical or sensitive information. Your
                information will be used to respond to your training inquiry.
              </p>

              <button type="submit" disabled={status === "sending"}>
                {status === "sending"
                  ? "SUBMITTING..."
                  : "BECOME BUILT FOR CONTACT"}
              </button>

              {status === "error" && (
                <p role="alert">
                  Unable to submit. Please try again or call or text (415)
                  272-5024.
                </p>
              )}
            </form>
          </>
        )}
      </section>

      <footer>
        <h3>TRAINING AT VSG PRO CENTER</h3>

        <p>4503 S Federal Way</p>
        <p>Boise, ID 83716</p>

        <p className="eyebrow">CALL OR TEXT TO GET STARTED</p>

        <a href="tel:+14152725024">(415) 272-5024</a>

        <p className="copyright">
          © {new Date().getFullYear()} Built For Contact
        </p>
      </footer>
    </main>
  );
}
