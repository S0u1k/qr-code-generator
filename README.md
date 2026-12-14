# QR Code Generator

A lightweight, responsive QR Code Generator web app built with HTML, CSS, and vanilla JavaScript using the public [QR Server API](https://goqr.me/api/) — **no API key required**, works live out of the box.

**[Live Demo](https://s0u1k.github.io/qr-code-generator/)**

## Features

- Generate QR codes instantly from any text or URL (URL-encoded safely with `encodeURIComponent`)
- Supports both clicking **Generate QR Code** and pressing `Enter`
- Input validation with shake animation and accessible inline error feedback
- Zero-config public HTTPS QR API (no API key or authentication required)
- Responsive centered card layout

## Local Usage

Open `index.html` directly in your browser or visit the **[Live Demo](https://s0u1k.github.io/qr-code-generator/)**.

## Project Structure

- `index.html` — Page markup and QR generator card layout
- `style.css` — Responsive styling, animations, and error state
- `script.js` — Input validation, URL encoding, and QR code rendering
