import { getRouteHref } from './pageConfig';
import Wordmark from './Wordmark';
import { useEffect, useState } from 'react';

function Footer() {
  const [studioTime, setStudioTime] = useState('');

  useEffect(() => {
    function updateStudioTime() {
      setStudioTime(new Intl.DateTimeFormat('en-ZA', {
        timeZone: 'Africa/Johannesburg',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()));
    }

    updateStudioTime();
    const timer = window.setInterval(updateStudioTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="site-footer page-shell">
      <Wordmark href={getRouteHref('/')} />
      <p>Visual identity · Editorial design · Digital products</p>
      <div className="footer-studio-status" aria-label={`Johannesburg studio time ${studioTime}`}>
        <span className="footer-status-dot" aria-hidden="true" />
        <span>JHB {studioTime}</span>
        <span>© 2026 Sisonke Miya</span>
      </div>
    </footer>
  );
}

export default Footer;
