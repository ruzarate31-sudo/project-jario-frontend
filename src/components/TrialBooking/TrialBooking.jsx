import "./TrialBooking.css";

function TrialBooking() {
  return (
    <section
      className="trial-booking"
      id="booking"
      aria-labelledby="trial-booking-heading"
    >
      <div className="trial-booking__content">
        <p className="trial-booking__eyebrow">Step 1 · Pick a time</p>

        <h2 className="trial-booking__heading" id="trial-booking-heading">
          Book your free trial class.
        </h2>

        <p className="trial-booking__description">
          Choose an available time in your local time zone. There is no payment
          or commitment required to book a trial class.
        </p>

        <ul className="trial-booking__benefits">
          <li>Meet your teacher and share your goals</li>
          <li>Get a feel for our friendly teaching style</li>
          <li>Try a class with no payment or commitment</li>
        </ul>
      </div>

      <div className="trial-booking__calendar">
        <p className="trial-booking__timezone-notice" role="note">
          <span aria-hidden="true">🕒</span>
          <span>
            Choose a time that works for you. Google Calendar will show the
            available appointments and confirm your booking.
          </span>
        </p>
        <div className="trial-booking__google-calendar">
          <span className="trial-booking__calendar-icon" aria-hidden="true">
            📅
          </span>
          <h3>Choose your free trial time</h3>
          <p>
            View available times and book your class through our Google
            Calendar appointment page.
          </p>
          <a
            className="trial-booking__calendar-link"
            href="https://calendar.app.google/tGsK3DwvraHpHDjHA"
            target="_blank"
            rel="noopener noreferrer"
          >
            View available times <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default TrialBooking;
