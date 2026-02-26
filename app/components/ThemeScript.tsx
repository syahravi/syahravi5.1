// Server Component — no 'use client' directive.
// Renders a synchronous inline <script> that sets the daily theme class
// on <html> before React hydrates, preventing any visual flicker.

const themeScript = `(function(){var days=['sun','mon','tue','wed','thu','fri','sat'];var day=days[new Date().getDay()];document.documentElement.className=document.documentElement.className.replace(/\\btheme-\\S+/g,'').trim();document.documentElement.classList.add('theme-'+day);})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
