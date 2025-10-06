// Initialize Firebase (expects firebaseConfig to be defined in firebase-config.js)
if (typeof firebase === 'undefined') {
  console.error('Firebase SDK not loaded. Check your internet connection.');
} else {
  try {
    firebase.initializeApp(firebaseConfig);
  } catch (e) {
    console.warn('Firebase initializeApp error (if already initialized, this can be ignored):', e);
  }
}
const db = firebase.database();

// Helper: escape HTML to avoid XSS
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

// Comment functionality
const commentsNode = document.getElementById('comments');
const nameInput = document.getElementById('comment-name');
const textInput = document.getElementById('comment-text');
const sendBtn = document.getElementById('send-comment');

function addCommentToDOM(data){
  const v = data.val();
  const key = data.key;
  const el = document.createElement('div');
  el.className = 'comment';
  const time = new Date(v.ts || Date.now());
  el.innerHTML = '<div class="meta"><strong>' + escapeHtml(v.name || 'Khách') + '</strong> • ' + time.toLocaleString() + '</div>'
    + '<div class="body">' + escapeHtml(v.text) + '</div>';
  commentsNode.appendChild(el);
  // auto-scroll to bottom
  commentsNode.scrollTop = commentsNode.scrollHeight;
}

// Listen for new comments
db.ref('comments').limitToLast(200).on('child_added', addCommentToDOM);

// Send comment
sendBtn.addEventListener('click', () => {
  const name = nameInput.value.trim() || 'Khách';
  const text = textInput.value.trim();
  if (!text) return alert('Vui lòng nhập lời chúc.');
  const payload = { name, text, ts: Date.now() };
  db.ref('comments').push(payload, (err) => {
    if (err) return alert('Gửi thất bại: ' + err.message);
    textInput.value = '';
  });
});

// Image upload (local preview only)
const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');
fileInput.addEventListener('change', (ev) => {
  const files = ev.target.files;
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Ảnh cưới tải lên';
      gallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
});

// Image click to open large view (simple lightbox)
gallery.addEventListener('click', (ev) => {
  if (ev.target.tagName !== 'IMG') return;
  const src = ev.target.src;
  const overlay = document.createElement('div');
  overlay.style.position='fixed';
  overlay.style.left=0; overlay.style.top=0; overlay.style.right=0; overlay.style.bottom=0;
  overlay.style.background='rgba(0,0,0,0.8)'; overlay.style.display='flex'; overlay.style.alignItems='center'; overlay.style.justifyContent='center';
  overlay.style.zIndex=9999;
  const img = document.createElement('img');
  img.src = src;
  img.style.maxWidth='90%'; img.style.maxHeight='90%'; img.style.borderRadius='8px';
  overlay.appendChild(img);
  overlay.addEventListener('click', () => document.body.removeChild(overlay));
  document.body.appendChild(overlay);
});

// Music controls
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let musicPlaying = false;
musicBtn.addEventListener('click', () => {
  if (!musicPlaying) {
    bgMusic.play().catch(()=>{ /* autoplay blocked; user interaction needed */ });
    musicBtn.textContent = '⏸️ Dừng nhạc';
    musicPlaying = true;
  } else {
    bgMusic.pause();
    musicBtn.textContent = '▶️ Phát nhạc nền';
    musicPlaying = false;
  }
});

// Try to autoplay (may be blocked by browser policies)
bgMusic.volume = 0.25;
bgMusic.play().then(()=>{ musicBtn.textContent='⏸️ Dừng nhạc'; musicPlaying=true; }).catch(()=>{/* ignore */});
