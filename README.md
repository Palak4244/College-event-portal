# Responsive College Event Portal: ABES FEST 2026

## 1. Project description
A multi-page website for a college festival at ABES Engineering College, Ghaziabad. Students can explore events, check the schedule, register, browse the gallery, read announcements and contact the organisers.

This is a student project demonstration, not an official college website. Dates, venues, rules and announcements are sample content.

## 2. Objectives
- Present festival information in one place.
- Make registration simple, with clear input checks.
- Work well on phones, tablets and computers.
- Practise semantic HTML, modern CSS and DOM manipulation.

## 3. Features
- Homepage with countdown, about, featured events and announcements
- Eight events with category filter and details popup
- Event schedule with start and end times
- Registration form with unique ID and saved entries
- Gallery with lightbox
- Contact page with validated form
- Mobile navigation and responsive layout

## 4. Technologies used
- HTML5
- CSS3
- Vanilla JavaScript (ES6)

## 5. Folder structure
```
college-event-portal/
├── index.html
├── events.html
├── register.html
├── gallery.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
└── README.md
```

## 6. How to run
Extract the zip file and double-click `index.html`. Nothing needs to be installed.

## 7. JavaScript functionality
Mobile menu, countdown, announcements, event cards, category filter, details popup, schedule, form validation, registration ID generation, localStorage demonstration, success and error notifications, and gallery lightbox with next, previous, close and arrow keys.

Smooth scrolling uses the CSS property `scroll-behavior: smooth`.

To change events, dates or announcements, edit the top of `js/script.js`. If you change the festival dates, also update the date line in `index.html`.

## 8. Responsive design
The CSS is mobile-first. Grid layouts change their column count to fit the screen. Below 960px the navigation becomes a menu button. Below 640px the schedule rows become cards and forms use one column. Buttons are at least 44px tall for touch.

## 9. Limitations of frontend-only registration
- Data is stored in localStorage, which exists only in one browser on one device.
- It is not secure and not a central database; anyone using that browser can read or delete it.
- Organisers do not receive registrations or contact messages.
- Duplicate checks work only within the same browser, and the ID is not verified by any server.

Do not collect real students' details with this version.

## 10. Future scope
A server and database for central registrations, student login, an admin panel, email confirmation, online payment and real festival photographs.

## Hosting on GitHub Pages
1. Sign in at github.com and create a new **public** repository named `college-event-portal`.
2. Choose **uploading an existing file**, then drag in everything **inside** the `college-event-portal` folder (including the `css`, `js` and `assets` folders), so that `index.html` is at the top level.
3. Click **Commit changes**.
4. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. After a few minutes the site is live at `https://YOUR-USERNAME.github.io/college-event-portal/`
