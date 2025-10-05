// script.js
// 1) Attach each example's code (from data-src) to its iframe preview (non-editable).
// 2) Highlight active TOC link while scrolling.
// 3) Small toc toggle for mobile (optional).

document.addEventListener('DOMContentLoaded', () => {
  // Populate previews: each <code data-src="..."> -> the sibling iframe.preview-frame
  const codeBlocks = document.querySelectorAll('pre > code[data-src]');
  codeBlocks.forEach((codeBlock) => {
    const src = codeBlock.getAttribute('data-src') || codeBlock.textContent;
    // find the next .preview-frame inside the same example
    const example = codeBlock.closest('.example');
    if (!example) return;
    const iframe = example.querySelector('.preview-frame');
    if (!iframe) return;
    // set iframe contents (srcdoc)
    iframe.srcdoc = src.trim();
  });

  // TOC active link on scroll
  const sections = Array.from(document.querySelectorAll('main .lesson'));
  const tocLinks = Array.from(document.querySelectorAll('#toc nav a'));

  function setActiveLink() {
    const offset = window.scrollY + (window.innerHeight * 0.15);
    let current = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= offset) current = sec;
    }
    // map id to link
    tocLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current.id}`);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  // Smooth scrolling already provided by CSS scroll-behavior.
  // For mobile toc toggle (small screens)
  const tocToggle = document.querySelector('#toc #toc-toggle');
  if (tocToggle) {
    tocToggle.addEventListener('click', () => {
      const nav = document.querySelector('#toc nav');
      if (!nav) return;
      nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
    });
  }

  // Accessibility: make external links open in new tab safely inside previews
  // (Optional: nothing to do here for now)
});
