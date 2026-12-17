// Set the theme before first paint so there is no light/dark flash.
// A file, not an inline script, so the Content-Security-Policy allows it without a hash that goes stale.
try {
  var mode = (JSON.parse(localStorage.getItem('typeshi.settings') || localStorage.getItem('typeright.settings') || '{}').state || {}).theme || 'auto'
  var h = new Date().getHours()
  document.documentElement.dataset.theme = mode === 'auto' ? (h >= 6 && h < 18 ? 'light' : 'dark') : mode
} catch (e) {
  var hh = new Date().getHours()
  document.documentElement.dataset.theme = hh >= 6 && hh < 18 ? 'light' : 'dark'
}
