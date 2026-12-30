const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const params = new URLSearchParams(window.location.search);
const slug = params.get('slug');
const heading = document.getElementById('article-heading');
const content = document.getElementById('article-content');
fetch('posts.json').then(r=>{if(!r.ok)throw new Error('Could not load articles');return r.json();}).then(data=>{
 const post=(data.posts||[]).find(item=>item.slug===slug);
 if(!post){heading.innerHTML='<p class="eyebrow">FROM THE JOURNAL</p><h1>Article not found.</h1>';content.innerHTML='<p>This article may have moved or the link may be incorrect.</p><a class="text-link" href="journal.html">Return to the Journal ↗</a>';return;}
 document.title=post.title+' | Ugonna Clinton Nwagbo';
 const newline=String.fromCharCode(10);const paragraphs=String(post.body||'').trim().split(newline+newline).filter(Boolean);
 content.innerHTML=paragraphs.length?paragraphs.map(p=>'<p>'+escapeHTML(p).split(newline).join('<br>')+'</p>').join(''):'<p>This article does not have its full text yet.</p>';
 content.innerHTML=paragraphs.length?paragraphs.map(p=>'<p>'+escapeHTML(p).replace(/\\n/g,'<br>')+'</p>').join(''):'<p>This article does not have its full text yet.</p>';
 if(post.external_url){content.insertAdjacentHTML('beforeend','<p style="margin-top:36px"><a class="text-link" href="'+escapeHTML(post.external_url)+'" target="_blank" rel="noopener">Read the published version ↗</a></p>');}
}).catch(()=>{heading.innerHTML='<p class="eyebrow">FROM THE JOURNAL</p><h1>Journal unavailable.</h1>';content.innerHTML='<p>Please return to the Journal and try again.</p>';});