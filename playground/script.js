document.getElementById('run').addEventListener('click', () => {
  const code = document.getElementById('code').innerText;
  const iframe = document.getElementById('preview');
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
});
