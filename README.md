# Frontend Mentor - Hotel booking confirmation page solution

This is a solution to the [Hotel booking confirmation page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/hotel-booking-confirmation-page). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Open and close the navigation menu on smaller screens (optional JavaScript)
- Copy the Wi-Fi password to their clipboard using the copy button (optional JavaScript)

### Screenshot

![The booking page at desktop widths](./screenshot.jpg)

### Links

- Solution URL: https://github.com/ChikamsoDev/hotel-booking-confirmation-page-main
- Live Site URL: https://chikamsodev.github.io/hotel-booking-confirmation-page-main/

## My process

I'd study the design and map out what each part was: is it a section or a div, flex or grid? I'd try the idea, and if it worked I moved on. If not, I took it to Claude for solutions, then pushed to Git.

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid and Animations
- Mobile-first workflow

### What I learned

### What I learned

- **CSS Grid:** tracks, lines, `grid-template-columns` and rows, and spanning with `grid-column`.
- **Transforms:** `rotate()` tilts and `translate()` moves an element without changing the layout.
- **Media queries beyond screen size:** `hover: hover`, `prefers-reduced-motion` and `print`.
- **A hamburger menu with only CSS:** a hidden checkbox, a label and `:checked`. The checkbox is visually hidden, not removed, so keyboard users can still open it.
- **Building a file in JavaScript:** a Blob created in memory plus a triggered download is how "Add to calendar" works.

Some code I'm proud of

```css

#menu-toggle {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

#menu-toggle:checked ~ .sidebar-header .hamburger .open {
  display: none;
}

#menu-toggle:checked ~ .sidebar-header .hamburger .close {
  display: inline;
}

.menu {
  display: none;
  flex-direction: column;
  gap: 2rem;
  padding-top: var(--base-spacing);
  flex: 1;
}

#menu-toggle:checked ~ .menu {
  display: flex;
}

@media (prefers-reduced-motion: reduce) {
  .receipt-card,
  .host-card { transition: none; }
}

@media print {
  .sidebar, .page-header, .host-card, .fan-hint, .guest-info, .attribution {
    display: none;
  }
  body, .booking-cards { display: block; }
  .receipt-card { transform: none; box-shadow: none; }
  .receipt-footer {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

```

```js

const calendarBtn = document.getElementById('calendar-btn');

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

```

### Continued development

JavaScript: I want to practise DOM events and async/await by building small projects, writing more of the code myself before asking for review.

### AI Collaboration

- What tool did you use? Claude
- How did you use them? Brainstorming solutions, Claude reviewed my code at each stage, explained concepts, and wrote some of the code i used: the structure of the checkbox menu fixes, the host card, the :has() hide rule, the hover and fan effect, the print CSS, and the base of the copy and calendar scripts (adapted from an .ics example i found online, which we went through line by line). I wrote the layout and styling decisions, the receipt and cards, and the debugging when things broke.
- What worked well? There were often background images whose position we couldn't get right, and colour values that needed rechecking.

## Author

- Website - [Nwoha Chikamso Fredrick](https://chikamsodev.github.io/Personal-Portfolio/)
- Twitter - [@ChikamsoDev](https://x.com/ChikamsoDev)