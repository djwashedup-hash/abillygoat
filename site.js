/* ---------- words.txt → the page ----------
   Store links come from words.txt too ([link.*] labels, read by data-href).
   Add ?edit to any page's address to change the words right on the page.
   Edits are kept in this browser across all three pages until you copy the
   whole file and paste it over words.txt on GitHub. */
(function(){
  var root = document.documentElement, KEY = /^\[([\w.\-]+)\]\s*$/;
  var done = function(){ root.classList.add('words'); };
  setTimeout(done, 4000);
  function parse(txt){
    var W = {}, key = null, buf = [];
    txt.split('\n').forEach(function(line){
      var m = line.match(KEY);
      if(m){ if(key) W[key] = buf.join('\n').trim(); key = m[1]; buf = []; }
      else if(key && line.charAt(0) !== '#') buf.push(line);
    });
    if(key) W[key] = buf.join('\n').trim();
    return W;
  }
  (window.WORDS_TXT != null ? Promise.resolve(window.WORDS_TXT) : fetch('words.txt', {cache:'no-cache'}).then(function(r){
    if(!r.ok) throw new Error(r.status);
    return r.text();
  })).then(function(txt){
    txt = txt.replace(/\r/g, '');
    var W = parse(txt);
    document.querySelectorAll('[data-w]').forEach(function(el){
      var v = W[el.getAttribute('data-w')];
      el.textContent = (v == null) ? '[' + el.getAttribute('data-w') + ']' : v;
    });
    document.querySelectorAll('[data-href]').forEach(function(el){
      var k = el.getAttribute('data-href');
      if(!W.hasOwnProperty(k)) return;
      if(/^https?:\/\//.test(W[k])) el.href = W[k];
      else { el.removeAttribute('href'); el.classList.add('soon'); }
    });
    done();
    if(window.WORDS_EDIT || /[?&]edit\b/.test(location.search)) edit(txt, W);
  }).catch(function(){
    /* The words are also written into the HTML by scripts/bake_site_words.py,
       so a failure here leaves a readable page rather than an empty one. The
       note is written from here, not from the HTML, so a reader with no
       JavaScript is never told the words failed when they plainly did not. */
    var note = document.querySelector('.words-failed-note');
    if(note) note.textContent = 'The words didn’t load, so this page may be out of date. Refresh to get the latest.';
    root.classList.add('words-failed');
    done();
  });

  function edit(txt, W){
    var STORE = 'billy-words-edits', saved = {};
    try{ saved = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; }catch(_){}
    function keep(){ try{ localStorage.setItem(STORE, JSON.stringify(saved)); }catch(_){} }
    root.classList.add('editing');
    document.querySelectorAll('[data-w]').forEach(function(el){
      var k = el.getAttribute('data-w');
      if(el.closest('.tabs')) return;
      if(saved.hasOwnProperty(k)){
        if(saved[k] === W[k]) delete saved[k];
        else { el.textContent = saved[k]; el.classList.add('changed'); }
      }
      try{ el.contentEditable = 'plaintext-only'; }catch(_){ el.contentEditable = 'true'; }
      el.addEventListener('input', function(){
        var v = el.innerText.replace(/\u00a0/g, ' ').trim();
        if(v === (W[k] || '')) delete saved[k]; else saved[k] = v;
        el.classList.toggle('changed', saved.hasOwnProperty(k));
        keep(); count(); toCloud();
      });
    });
    keep();
    document.addEventListener('click', function(e){
      var link = e.target.closest && e.target.closest('a');
      if(link && !link.closest('.editbar') && !link.closest('.tabs') && !link.hasAttribute('download')) e.preventDefault();
    }, true);
    window.addEventListener('beforeunload', function(e){
      if(!cloud && Object.keys(saved).length && !root.classList.contains('copied')) e.preventDefault();
    });

    var bar = document.createElement('div');
    bar.className = 'editbar';
    bar.innerHTML = '<span>editing words · <b class="wn">0</b> changed</span>'
      + '<span class="wstatus"></span>'
      + '<button type="button" class="wcopy">copy the whole file</button>'
      + '<button type="button" class="wdl">download words.txt</button>'
      + '<button type="button" class="wclear">start over</button>';
    document.body.appendChild(bar);
    function count(){ bar.querySelector('.wn').textContent = Object.keys(saved).length; root.classList.remove('copied'); }
    count();

    /* On the private editing link, edits also save to the page itself
       (words/edits), so they follow you between phone and laptop and
       Claude can read them back. */
    var cloud = null, cloudTimer = null;
    function status(t){ bar.querySelector('.wstatus').textContent = t; }
    function apply(){
      document.querySelectorAll('[data-w]').forEach(function(el){
        var k = el.getAttribute('data-w');
        if(saved.hasOwnProperty(k) && document.activeElement !== el){ el.textContent = saved[k]; el.classList.add('changed'); }
      });
    }
    function toCloud(){
      if(!cloud) return;
      clearTimeout(cloudTimer); status('saving…');
      cloudTimer = setTimeout(function(){
        cloud.set({edits: saved, updatedAt: new Date().toISOString()}).then(
          function(){ status('saved ✓'); },
          function(){ status('not saved yet. type again in a moment.'); });
      }, 700);
    }
    if(window.claude && window.claude.use){
      window.claude.use('db').then(function(db){
        if(!db) return;
        cloud = db.doc('words/edits');
        bar.classList.add('cloud');
        return cloud.get().then(function(snap){
          var remote = (snap.exists && snap.data().edits) || {};
          Object.keys(remote).forEach(function(k){ saved[k] = remote[k]; });
          apply(); keep(); count(); status('your changes save by themselves');
        });
      }).catch(function(){});
    }

    function build(){
      var lines = txt.split('\n'), out = [], i = 0;
      while(i < lines.length){
        var m = lines[i].match(KEY);
        out.push(lines[i]); i++;
        if(m && saved.hasOwnProperty(m[1])){
          var notes = [];
          while(i < lines.length && !KEY.test(lines[i])){ if(lines[i].charAt(0) === '#') notes.push(lines[i]); i++; }
          out.push(saved[m[1]], '');
          out = out.concat(notes);
        }
      }
      return out.join('\n');
    }
    bar.querySelector('.wcopy').onclick = function(){
      var t = build(), btn = this;
      function ok(){ btn.textContent = 'copied ✓ now paste it over words.txt'; root.classList.add('copied'); }
      function fallback(){
        var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); ta.remove(); ok();
      }
      if(navigator.clipboard) navigator.clipboard.writeText(t).then(ok, fallback); else fallback();
    };
    bar.querySelector('.wdl').onclick = function(){
      var link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([build()], {type:'text/plain'}));
      link.download = 'words.txt'; document.body.appendChild(link); link.click(); link.remove();
      root.classList.add('copied');
    };
    bar.querySelector('.wclear').onclick = function(){ saved = {}; keep(); root.classList.add('copied'); var again = function(){ location.reload(); }; (cloud ? cloud.set({edits: {}, updatedAt: new Date().toISOString()}) : Promise.resolve()).then(again, again); };
  }
})();

/* ---------- on a phone the tabs scroll sideways: show this page's tab ---------- */
(function(){
  var tabs = document.querySelector('.mast .tabs'), cur = tabs && tabs.querySelector('[aria-current]');
  if(cur && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = Math.max(0, cur.offsetLeft - tabs.offsetLeft - 12);
})();

/* ---------- the shader background ---------- */
(function(){
  var cv = document.getElementById('bg');
  if(!cv) return;
  var gl = cv.getContext('webgl', {antialias:false, alpha:false, powerPreference:'low-power'});
  if(!gl) return;
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH','precision highp float;','#else','precision mediump float;','#endif',
    'uniform vec2 r; uniform float t; uniform float m;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<4;k++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
    'void main(){',
    '  vec2 uv=gl_FragCoord.xy/r.y;',
    '  vec2 q=vec2(fbm(uv*1.4+vec2(0.,t*.04)),fbm(uv*1.4+vec2(5.2,-t*.03)));',
    '  float f=fbm(uv*1.8+q*2.);',
    '  float line=1.-smoothstep(0.,.06,abs(fract(f*10.)-.5));',
    /* billy: ink contours on paper, lime where the money pools */
    '  vec3 A=mix(vec3(.980,.973,.945),vec3(.082,.086,.078),line*.13);',
    '  A=mix(A,vec3(.843,.949,.357),line*smoothstep(.58,.66,f));',
    /* parley: the wheel's purple-black stage, lilac contours */
    '  vec3 B=vec3(.071,.039,.125)+line*.09*vec3(.72,.61,1.);',
    '  gl_FragColor=vec4(mix(A,B,m),1.);',
    '}'
  ].join('\n');
  function sh(type, src){ var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uR = gl.getUniformLocation(pr,'r'), uT = gl.getUniformLocation(pr,'t'), uM = gl.getUniformLocation(pr,'m');
  document.documentElement.classList.add('gl');

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mixv = -1, t0 = performance.now(), running = false;
  function target(){
    var dark = null, all = document.querySelectorAll('.dark');
    for(var i = 0; i < all.length; i++){ if(all[i].getClientRects().length){ dark = all[i]; break; } }
    if(!dark) return 0;
    var top = dark.getBoundingClientRect().top / innerHeight;
    return Math.min(1, Math.max(0, (0.6 - top) / 0.3));
  }
  function frame(now){
    var w = Math.ceil(innerWidth * 0.5), h = Math.ceil(innerHeight * 0.5);
    if(cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    if(mixv < 0) mixv = target();
    mixv += (target() - mixv) * (still || document.hidden ? 1 : 0.08);
    gl.uniform2f(uR, w, h); gl.uniform1f(uT, still ? 20 : (now - t0) / 1000); gl.uniform1f(uM, mixv);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if(!still && !document.hidden) requestAnimationFrame(frame); else running = false;
  }
  function kick(){ if(!running){ running = true; requestAnimationFrame(frame); } }
  kick();
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) kick(); });
  addEventListener('scroll', kick, {passive:true});
  addEventListener('resize', kick);
})();
