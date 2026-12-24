import { useState, type FormEvent } from 'react';
import ArrowIcon from '../ArrowIcon';
import { GlitchHeading } from '../GlitchHeading';
import GlitchSlogan from '../GlitchSlogan';

const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim();
if (formspreeId && !/^[A-Za-z0-9_-]+$/.test(formspreeId)) {
  throw new Error('VITE_FORMSPREE_FORM_ID must contain only letters, numbers, underscores, or hyphens.');
}

function getBookingUrl(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error('VITE_BOOKING_URL must be a valid HTTPS URL.');
  }

  if (url.protocol !== 'https:') {
    throw new Error('VITE_BOOKING_URL must use HTTPS.');
  }
  return url.href;
}

const bookingUrl = getBookingUrl(import.meta.env.VITE_BOOKING_URL);

function ContactPage() {
  const [customBudget, setCustomBudget] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [submitStatus, setSubmitStatus] = useState('');
  const [submitError, setSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailAddress = '0420nathi@gmail.com';

  async function copyEmailAddress() {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      setCopyStatus('Copying is unavailable here. Select the address and copy it manually.');
      return;
    }

    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Could not copy the address. Select it and copy it manually.');
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const service = formData.get('service');
    const selectedBudget = formData.get('budget');
    const budget = selectedBudget === 'custom'
      ? formData.get('customBudget') ? `R${formData.get('customBudget')}` : 'Custom amount not specified'
      : selectedBudget || 'Not specified';
    const subject = `Project enquiry from ${formData.get('name')}${service ? ` — ${service}` : ''}`;
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Service: ${formData.get('service') || 'Not specified'}`,
      `Timeline: ${formData.get('timeline') || 'Not specified'}`,
      `Estimated budget: ${budget}`,
      '',
      'Project overview:',
      formData.get('project'),
    ].join('\n');

    if (!formspreeId) {
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');
    setSubmitError(false);
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!response.ok) {
        setSubmitError(true);
        setSubmitStatus(`The enquiry could not be sent (HTTP ${response.status}). Please email ${emailAddress} instead.`);
        return;
      }
      setSubmitStatus('Thanks - your enquiry was sent successfully.');
    } catch (error) {
      setSubmitError(true);
      const reason = error instanceof Error ? ` (${error.message})` : '';
      setSubmitStatus(`Could not reach the contact service${reason}. Please email ${emailAddress} instead.`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="inner-page page-shell contact-page" id="contact">
      <p className="eyebrow"><span className="eyebrow-line" /> <GlitchSlogan messages={['Hello, interesting person', 'Well hello, good idea', 'A project is plotting something']} /></p>
      <div className="contact-content">
        <div className="contact-main">
          <GlitchHeading as="h2" className="page-title">Have a good idea?<br /><span className="serif-word">Let’s give it a go.</span></GlitchHeading>
          <p className="large-copy">For visual identity, editorial design, web or mobile, audio, moving image, or application systems, tell me what you’re making and what a good result looks like.</p>
          <p className="contact-aside">A rough brief is welcome. So is a first draft. They can both arrive in their comfortable clothes.</p>
          <div className="contact-email-actions">
            <a className="contact-email" href={`mailto:${emailAddress}`}>
              {emailAddress} <ArrowIcon diagonal />
            </a>
            <button className="contact-copy-email" type="button" onClick={copyEmailAddress}>
              Copy email
            </button>
            <span className="contact-copy-status" role="status">{copyStatus}</span>
          </div>
          {bookingUrl && (
            <a className="text-link contact-booking-link" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Book an introductory call <ArrowIcon diagonal />
            </a>
          )}
          <form className="contact-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
            <label>
              Your name
              <input autoComplete="name" name="name" required />
            </label>
            <label>
              Email address
              <input autoComplete="email" name="email" required type="email" />
            </label>
            <label>
              What kind of help do you need?
              <select name="service" defaultValue="">
                <option value="">Choose a service (optional)</option>
                <option>Visual identity and editorial design</option>
                <option>Web and mobile products</option>
                <option>Audio and moving image</option>
                <option>Application systems</option>
                <option>Something else</option>
              </select>
            </label>
            <div className="contact-form-row">
              <label>
                Ideal timing
                <select name="timeline" defaultValue="">
                  <option value="">Still figuring it out</option>
                  <option>As soon as possible</option>
                  <option>Within 1–3 months</option>
                  <option>Within 3–6 months</option>
                  <option>Flexible</option>
                </select>
              </label>
              <label>
                Estimated budget (ZAR)
                <select
                  name="budget"
                  defaultValue=""
                  onChange={(event) => setCustomBudget(event.target.value === 'custom')}
                >
                  <option value="">Still figuring it out</option>
                  <option>Under R10,000</option>
                  <option>R10,000–R25,000</option>
                  <option>R25,000–R50,000</option>
                  <option>R50,000–R80,000</option>
                  <option>R100,000+</option>
                  <option value="custom">I have a different amount</option>
                </select>
              </label>
            </div>
            {customBudget && (
              <label>
                Your budget (ZAR)
                <input
                  autoComplete="off"
                  inputMode="decimal"
                  min="0"
                  name="customBudget"
                  placeholder="e.g. 42,000"
                  required
                  type="number"
                />
              </label>
            )}
            <label>
              Tell me about the project
              <textarea name="project" required rows={5} placeholder="What are you making, who is it for, and what would a good result look like?" />
            </label>
            <button className="button button-dark" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : formspreeId ? 'Send enquiry' : 'Open the email'} <ArrowIcon />
            </button>
            <p className="contact-form-note">
              {formspreeId
                ? 'Your enquiry is sent securely through Formspree. Your details are not stored on this website.'
                : 'Your email app opens with your enquiry drafted. Add a Formspree form ID to enable direct sending.'}
            </p>
            <p className="contact-submit-status" role={submitError ? 'alert' : 'status'}>{submitStatus}</p>
          </form>
          <div className="contact-guidance">
            <p className="eyebrow"><span className="eyebrow-line" /> Helpful project details</p>
            <p>
              A useful starting point: what the project is, who it is for,
              what you need made, and when you hope to launch. A budget range
              helps shape a realistic scope. If some details are still
              mysterious, “not sure yet” is a perfectly good answer.
            </p>
          </div>
        </div>
        <aside className="contact-location" aria-label="Studio location">
          <p className="eyebrow"><span className="eyebrow-line" /> Johannesburg studio</p>
          <div className="contact-map">
            <iframe
              title="Map of Johannesburg, South Africa"
              src="https://www.openstreetmap.org/export/embed.html?bbox=27.9260%2C-26.2868%2C28.1705%2C-26.1215&amp;layer=mapnik&amp;marker=-26.2041%2C28.0473"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="contact-location-copy">
            <strong>Johannesburg, South Africa</strong>
            <span>UTC+02:00 · Working worldwide</span>
            <a
              className="text-link"
              href="https://www.openstreetmap.org/?mlat=-26.2041&amp;mlon=28.0473#map=12/-26.2041/28.0473"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open map <ArrowIcon diagonal />
            </a>
          </div>
        </aside>
      </div>
      <div className="contact-footer">
        <span>Johannesburg, GP</span>
        <a href="https://github.com/Sisonke0420" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon diagonal /></a>
      </div>
    </section>
  );
}

export default ContactPage;
