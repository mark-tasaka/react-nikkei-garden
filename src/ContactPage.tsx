import React, { useState, useCallback } from 'react';
import './css/Contact.css';
 
/* The address is stored in two pieces and only assembled
   after the visitor clicks, so it never appears as readable
   text in the page HTML for scrapers to harvest. */
const EMAIL_USER = 'info';
const EMAIL_DOMAIN = 'nikkeigarden.ca';
 
const ContactPage: React.FC = () => {
  const [revealed, setRevealed] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
 
  const address = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
 
  const copyAddress = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: the address is visible, so it can be selected by hand. */
      setCopied(false);
    }
  }, [address]);
 
  return (
    <main className="contact-page">
      <h1 className="contact-title">Contact Us</h1>
 
      <div className="contact-card">
        <p className="contact-text">
          Thank you for visiting the <strong>Nikkei Legacy Park</strong> website.
          If you have a question about visiting the park, its history, or would
          like to share photos or stories, we would love to hear from you.
        </p>
 
        <div className="contact-actions">
          {revealed ? (
            <>
              <a href={`mailto:${address}`} className="contact-email">
                {address}
              </a>
              <button
                type="button"
                className="contact-btn contact-btn--secondary"
                onClick={copyAddress}
                aria-live="polite"
              >
                {copied ? 'Copied!' : 'Copy address'}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="contact-btn"
              onClick={() => setRevealed(true)}
            >
              Show email address
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
 
export default ContactPage;
 