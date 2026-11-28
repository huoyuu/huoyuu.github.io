(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function () {
    var content = document.querySelector('.article-content');
    if (!content) return;

    var box = document.createElement('div');
    box.id = 'hi-lightbox';
    box.innerHTML = '<button class="hi-lb-close" aria-label="关闭">×</button><img alt="">';
    document.body.appendChild(box);

    var img = box.querySelector('img');
    function close() {
      box.classList.remove('open');
      document.body.style.overflow = '';
    }
    content.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG') return;
      if (t.closest('a')) return;
      e.preventDefault();
      img.src = t.currentSrc || t.src;
      img.alt = t.alt || '';
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    box.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  });
})();
