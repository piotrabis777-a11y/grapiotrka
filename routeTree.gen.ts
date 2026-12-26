@import "tailwindcss";

@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
  html, body, #root { height: 100%; }
  body {
    margin: 0;
    background: #140e0a;
    color: #f3e6c8;
    font-family: Outfit, system-ui, sans-serif;
  }
}

.realm-scroll { scrollbar-width: thin; scrollbar-color: #c6a15b transparent; }
