const copyBtn = document.querySelector('.copy-btn');
const password = document.getElementById('wifi-password');
const printBtn = document.getElementById('print-btn');
const calendarBtn = document.getElementById('calendar-btn');
const liveStatus = document.getElementById('live-status');

function announce(message) {
  liveStatus.textContent = message;
  setTimeout(() => { liveStatus.textContent = ''; }, 1500);
}

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(password.textContent.trim());
    copyBtn.textContent = 'Copied';
    announce('Wifi password copied to clipboard');
  } catch {
    announce('Could not copy. Select the password and copy it by hand.');
  }
  setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
});

printBtn.addEventListener('click', () => window.print());

function formatIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function escapeIcsText(text = '') {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function downloadIcsEvent({ uid, title, description, location, start, end, filename }) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Maison Soleil//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

calendarBtn.addEventListener('click', () => {
  downloadIcsEvent({
    uid: 'MS-2026-0421-AH@maison-soleil.example',
    title: 'Stay at Maison Soleil',
    description: 'Room La Garrigue, 4 nights. Booking MS-2026 0421-AH.',
    location: '12 Rue des Oliviers, Cassis',
    start: new Date('2026-04-25T15:00:00+02:00'),
    end: new Date('2026-04-29T11:00:00+02:00'),
    filename: 'maison-soleil-stay.ics',
  });
  announce('Calendar file downloaded');
});