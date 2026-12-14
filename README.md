<div align="center">

# 📱 QR Code Generator

**An instant, zero-config QR Code Generator for any text or URL built with HTML, CSS, and vanilla JavaScript.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://s0u1k.github.io/qr-code-generator/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./script.js)
[![QR Server API](https://img.shields.io/badge/API-QR%20Server-494eea?style=for-the-badge)](https://goqr.me/api/)

### 🚀 [Launch Live QR Code Generator →](https://s0u1k.github.io/qr-code-generator/)

<br />

<img src="./assets/preview.png" alt="QR Code Generator Live Preview" width="680" />

</div>

---

## ✨ Features

- **Instant QR Generation:** Converts any text, link, or snippet into a crisp `200×200` scannable QR code.
- **Safe URL Encoding:** Encodes special characters cleanly using `encodeURIComponent` before requesting the QR image.
- **Keyboard & Click Support:** Generate by clicking **Generate QR Code** or pressing `Enter`.
- **Accessible Validation & Animations:** Triggers a shake animation, focus cue, and `role="alert"` inline error feedback when input is empty, plus graceful fallback if the image fails to load.
- **Zero-Key Public API:** Works live out of the box over HTTPS with no API key or signup.

## ⚙️ How It Works

| Step | Action |
| :--- | :--- |
| **1. Validate** | Trims `#qrText` input; displays inline error + shake animation if empty. |
| **2. Request** | Calls `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=...` |
| **3. Render** | Reveals `#imgBox` smoothly (`show-Img` transition) with the generated QR image. |

## 📁 Project Structure

```text
qr-code-generator/
├── assets/
│   └── preview.png        # Live app screenshot
├── index.html             # Card markup & accessible input/preview regions
├── style.css              # Centered dark-theme card, transitions & shake keyframes
├── script.js              # Validation, URL encoding & QR image state handling
├── .gitignore
└── README.md
```

## 💻 Run Locally

```bash
git clone https://github.com/S0u1k/qr-code-generator.git
cd qr-code-generator
```

Then open [`index.html`](./index.html) directly in your browser, or use the **[Live Demo](https://s0u1k.github.io/qr-code-generator/)**.

---

<div align="center">
  Built by <a href="https://github.com/S0u1k"><strong>S0u1k</strong></a>
</div>
