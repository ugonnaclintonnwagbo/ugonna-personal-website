const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const params = new URLSearchParams(window.location.search);
const slug = params.get('slug');
const heading = document.getElementById('article-heading');
const contentArea = document.getElementById('article-content');

fetch('posts.json')
  .then(response => {
    if (!response.ok) throw new Error('Could not load articles');
    return response.json();
  })
  .then(data => {
    const post = (data.posts || []).find(item => item.slug === slug);

    if (!post) {
      heading.innerHTML = '<p class="eyebrow">FROM THE JOURNAL</p><h1>Article not found.</h1>';
      contentArea.innerHTML = '<p>This article may have moved or the link may be incorrect.</p><a class="text-link" href="journal.html">Return to the Journal ↗</a>';
      return;
    }

    document.title = post.title + ' | Ugonna Clinton Nwagbo';
    const dateText = post.date
      ? new Date(post.date + 'T00:00:00').toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'})
      : '';

    heading.innerHTML =
      '<p class="eyebrow">' + escapeHTML(post.category || 'Writing') +
      (dateText ? ' · ' + escapeHTML(dateText) : '') +
      '</p><h1>' + escapeHTML(post.title) + '</h1>' +
      (post.excerpt ? '<p>' + escapeHTML(post.excerpt) + '</p>' : '');

    const newline = String.fromCharCode(10);
    const paragraphs = String(post.body || '').trim().split(newline + newline).filter(Boolean);
    contentArea.innerHTML = paragraphs.length
      ? paragraphs.map(paragraph => '<p>' + escapeHTML(paragraph).split(newline).join('<br>') + '</p>').join('')
      : '<p>This article does not have its full text yet.</p>';

    if (post.external_url) {
      contentArea.insertAdjacentHTML('beforeend',
        '<p class="article-source"><a class="text-link" href="' + escapeHTML(post.external_url) +
        '" target="_blank" rel="noopener noreferrer">Read the published version ↗</a></p>');
    }
  })
  .catch(() => {
    heading.innerHTML = '<p class="eyebrow">FROM THE JOURNAL</p><h1>Journal unavailable.</h1>';
    contentArea.innerHTML = '<p>Please return to the Journal and try again.</p>';
  });