export default function Testimonials({ items }) {
  return (
    <section className="section feedback-section" id="feedback">
      <div className="section-heading">
        <span className="eyebrow">Kind words</span>
        <h2>Feedback that <em>matters.</em></h2>
        <p>We value honest feedback and lasting working relationships.</p>
      </div>

      {items.length > 0 ? (
        <div className="testimonial-grid">
          {items.map((item, index) => (
            <article className="testimonial-card" key={index}>
              <p>“{item.quote}”</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </article>
          ))}
        </div>
      ) : (
        <p className="feedback-note">
          Client feedback will appear here once we have permission to share it.
        </p>
      )}
    </section>
  );
}
