// The button always gives the newest version. Its number is read from the same file that the app itself reads (src/update.js).
// Without an answer the button keeps leading to the list of the newest version on GitHub
fetch('https://raw.githubusercontent.com/jomata9/avanra-apk/main/version.json', { cache: 'no-cache' }).then(r => r.json()).then(({ version: v }) => {
  if (!/^\d+\.\d+\.\d+$/.test(v)) return;
  document.querySelectorAll('.get').forEach(a => { a.href = `https://github.com/jomata9/avanra-apk/releases/download/v${v}/avanra-${v}.apk`; });
  document.querySelectorAll('.ver').forEach(x => { x.lastElementChild.textContent = v; x.hidden = false; });
}).catch(() => {});
