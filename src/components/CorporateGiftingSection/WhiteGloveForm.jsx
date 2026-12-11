
import React, { useState } from "react";
import PrimaryButton from "../../common/PrimaryButton/PrimaryButton";

import "./WhiteGloveForm.css";

// Add two business days to today's date
const getMinShippingDate = () => {
  const date = new Date();
  let businessDays = 0;

  while (businessDays < 2) {
    date.setDate(date.getDate() + 1);

    const day = date.getDay();

    if (day !== 0 && day !== 6) {
      businessDays++;
    }
  }

  return formatDate(date);
};

// Format date for HTML date input
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const WhiteGloveForm = ({
  title = "White-Glove Service",
  subtitle = "Want a more guided approach? Get in touch.",
  onSubmit,
}) => {
  const [dateError, setDateError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const shippingDate = formData.get("shippingDate");
    const selectedDate = new Date(`${shippingDate}T12:00:00`);
    const selectedDay = selectedDate.getDay();

    // Prevent weekend shipping dates
    if (selectedDay === 0 || selectedDay === 6) {
      setDateError("Please select a weekday for your shipping date.");
      return;
    }

    setDateError("");

    const data = Object.fromEntries(formData.entries());

    // Pass form data to the parent component
    onSubmit?.(data);
  };

  return (
    <section className="white-glove-section">

      {/* SECTION HEADER */}
      <div className="white-glove-header">
        <h2 className="white-glove-title">
          {title}
        </h2>

        <p className="white-glove-subtitle">
          {subtitle}
        </p>
      </div>

      {/* FORM */}
      <form
        className="white-glove-form"
        onSubmit={handleSubmit}
      >

        {/* CONTACT INFORMATION */}
        <div className="white-glove-group">

          <h3 className="white-glove-group-title">
            Contact Information
          </h3>

          <div className="white-glove-grid">

            <div className="white-glove-field">
              <label htmlFor="firstName">
                First Name <span>*</span>
              </label>

              <input
                type="text"
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                required
              />
            </div>

            <div className="white-glove-field">
              <label htmlFor="lastName">
                Last Name <span>*</span>
              </label>

              <input
                type="text"
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                required
              />
            </div>

            <div className="white-glove-field">
              <label htmlFor="email">
                Email Address <span>*</span>
              </label>

              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="white-glove-field">
              <label htmlFor="phone">
                Phone Number <span>*</span>
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                required
              />
            </div>

            <div className="white-glove-field white-glove-field--full">
              <label htmlFor="company">
                Company <span>*</span>
              </label>

              <input
                type="text"
                id="company"
                name="company"
                autoComplete="organization"
                required
              />
            </div>

          </div>
        </div>

        {/* ORDER INFORMATION */}
        <div className="white-glove-group">

          <h3 className="white-glove-group-title">
            Order Information
          </h3>

          <div className="white-glove-grid">

            <div className="white-glove-field white-glove-field--full">
              <label htmlFor="shippingDate">
                Select Your Suggested Shipping Date <span>*</span>
              </label>

              <input
                type="date"
                id="shippingDate"
                name="shippingDate"
                min={getMinShippingDate()}
                required
                onChange={() => setDateError("")}
              />

              <small className="white-glove-hint">
                Please choose a weekday at least two business days
                from today. Shipping dates are dependent on
                availability and cannot be guaranteed until payment
                is submitted. Our team will be in touch to confirm
                your date.
              </small>

              {dateError && (
                <p className="white-glove-error" role="alert">
                  {dateError}
                </p>
              )}
            </div>

            <div className="white-glove-field">
              <label htmlFor="recipients">
                Number of Recipients <span>*</span>
              </label>

              <input
                type="number"
                id="recipients"
                name="recipients"
                min="1"
                step="1"
                required
              />
            </div>

            <div className="white-glove-field">
              <label htmlFor="budget">
                Budget Per Recipient <span>*</span>
              </label>

              <input
                type="number"
                id="budget"
                name="budget"
                min="0.01"
                step="0.01"
                placeholder="$50"
                required
              />
            </div>

          </div>
        </div>

        {/* ADDITIONAL INFORMATION */}
        <div className="white-glove-group">

          <h3 className="white-glove-group-title">
            Anything Else We Need to Know?
          </h3>

          <div className="white-glove-field white-glove-field--full">
            <label htmlFor="additionalDetails">
              Share Any Details That Would Help Us Prepare Your Quote
            </label>

            <textarea
              id="additionalDetails"
              name="additionalDetails"
              rows="5"
            />
          </div>

        </div>

        {/* REQUIRED NOTE */}
        <p className="white-glove-required-note">
          Required fields are marked <span>*</span>
        </p>

        {/* SUBMIT */}
        <div className="white-glove-submit">
          <PrimaryButton
            text="Submit Form"
            type="submit"
          />
        </div>

      </form>
    </section>
  );
};

export default WhiteGloveForm;
