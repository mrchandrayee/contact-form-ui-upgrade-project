# Contact Form UI Upgrade — Runnable Project

Recreation of the uploaded **“CONTACT FORM UI UPGRADE — HTML | CSS | JS”** video.

## Included UI

### Basic Contact Form
- Name and email fields
- Subject and message fields
- Blue Send Message button
- Required-field and email validation
- Inline success feedback

### Premium Contact Form
- Purple gradient chat icon and “Let's Talk 👋” heading
- Two-column name and email fields
- Subject and message fields with icons
- Floating labels and focus states
- Live 500-character counter
- Purple gradient Send Message button
- Sending animation and green success confirmation
- Privacy reassurance footer
- Responsive layout

## Run locally

No build step or dependencies are required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
contact-form-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Code visibly readable in the video

The final code-screen shows these snippets (transcribed from the visible source panels).

### HTML

```html
<div class="contact-card premium-card">
  <form class="premium-form">
    <div class="premium-field">
      <div class="floating-input">
        <i class="bt bt-person"></i>
        <input type="text" placeholder=" ">
        <label>Your Name</label>
      </div>
    </div>
    <!-- Email -->
    <!-- Subject -->
    <!-- Message -->
    <button type="submit" class="premium-submit">
      <span class="submit-content"></span>
      <span class="submit-animation"></span>
    </button>
  </form>
</div>
```

### CSS

```css
.premium-card {
  border: 1px solid #e4d9ff;
  box-shadow: 0 15px 40px rgba(91, 48, 217, .08);
}

.floating-input input:focus + label,
.floating-input input:not(:placeholder-shown) + label,
.floating-input textarea:focus + label,
.floating-input textarea:not(:placeholder-shown) + label {
  top: -1px;
  left: 14px;
  transform: translateY(-50%);
}

.premium-submit {
  background: linear-gradient(100deg, #6d31df, #873de8);
  box-shadow: 0 10px 22px rgba(106, 47, 216, .20);
}
```

### JavaScript

```javascript
button.classList.add("sending");
setTimeout(() => {
  button.classList.remove("sending");
  button.classList.add("success");
}, 1200);
```

The source panels are small, so only legible portions are transcribed above. The project is a
working reconstruction of the visible design and behavior, not a byte-for-byte extraction of
the original creator's full source. Form submission currently displays a front-end demo
confirmation; connect an API/backend to deliver messages.
