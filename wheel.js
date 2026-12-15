/* parley's wheel of eight kinds of wealth, drawn the way the app draws it
   (parley: lib/widgets/wealth/wealth_ring_dial.dart and theme/wealth_colors.dart).
   Each kind is a petal of facets, violet at the hub warming to lime at the
   rim. The points drift in from a scatter and settle, grass green turning
   to colour, and the rim breathes on a nine-second loop. Drag a slice out to
   warm it up, in to cool it down; letting go throws a lime hairline outward.
   Left alone, it grades a slice on its own every few seconds. */
(function(){
  var RAMP = [[106,61,240],[154,92,255],[199,125,255],[231,184,255],[241,240,214],[227,247,154],[215,242,78]];
  var GRASS = [142,210,102], INK = [244,237,250], LIME = [215,242,78], LILAC = [183,156,255], SOFT = [203,189,224];
  var LABELS = ['MONEY','TRUST','SKILLS','LAND','CULTURE','SPIRIT','SAY','CARE'];
  var N = 8, RINGS = 4, SPOKES = 5, GAP = 0.06, TAU = Math.PI * 2, SWEEP = TAU / N - GAP;

  function clamp(x, a, b){ return x < a ? a : x > b ? b : x; }
  function mixc(a, b, t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; }
  function heat(t){ t = clamp(t,0,1) * (RAMP.length-1); var i = Math.min(RAMP.length-2, Math.floor(t)); return mixc(RAMP[i], RAMP[i+1], t-i); }
  function css(c, a){ return 'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+clamp(a,0,1).toFixed(3)+')'; }
  function hash(a, b, c){ var x = Math.sin(a*12.9898 + b*78.233 + c*37.719) * 43758.5453; return x - Math.floor(x); }
  function easeOut(t){ return 1 - Math.pow(1-t, 3); }
  function sliceStart(f){ return -Math.PI/2 + f*TAU/N + GAP/2; }

  document.querySelectorAll('canvas.wheel').forEach(function(cv){
    var ctx = cv.getContext('2d'); if(!ctx) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var goal = (cv.getAttribute('data-grades') || '60,40,70,25,55,80,35,45').split(',').map(Number);
    var shown = goal.slice();
    var W = 0, H = 0, cx = 0, cy = 0, outer = 0, inner = 0;
    var settle = still ? 1 : 0, sel = 5, drag = -1, scan = null, pending = -1;
    var visible = false, running = false, last = 0, lastTouch = -1e9, nextDemo = 0, demoStep = 0;

    function size(){
      var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      cx = W/2; cy = H/2; outer = Math.min(W,H)/2 - 46; inner = outer * 0.30;
    }
    function temp(x, y){ return clamp((Math.hypot(x-cx, y-cy) - inner) / (outer - inner), 0, 1); }
    function point(f, k, j, reach, bt){
      var ringGap = (reach - inner) / RINGS;
      var an = (j > 0 && j < SPOKES-1) ? (hash(f,k,j) - 0.5) * 0.4 * (SWEEP/(SPOKES-1)) : 0;
      var rn = (k > 0 && k < RINGS) ? (hash(f,j,k+11) - 0.5) * 0.6 * ringGap : 0;
      var br = (k === RINGS && f !== drag && !still) ? 1.6 * Math.sin(TAU*(bt + j/(SPOKES-1)*0.18 + f*0.7)) : 0;
      var r = inner + ringGap*k + rn + br, a = sliceStart(f) + SWEEP*j/(SPOKES-1) + an;
      var x = cx + Math.cos(a)*r, y = cy + Math.sin(a)*r;
      if(settle < 1){
        var e = easeOut(clamp((settle - hash(f,k,j)*0.3) / 0.7, 0, 1));
        var sx = cx + (hash(j,f,k+3) - 0.5) * W, sy = cy + (hash(k,j,f+7) - 0.5) * H;
        x = sx + (x-sx)*e; y = sy + (y-sy)*e;
      }
      return [x, y];
    }
    function grown(c){ return settle < 1 ? mixc(GRASS, c, settle*settle) : c; }
    function edge(a, b, alpha){
      ctx.strokeStyle = css(grown(heat(temp((a[0]+b[0])/2, (a[1]+b[1])/2))), alpha);
      ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke();
    }

    function draw(now){
      var bt = (now/9000) % 1, present = clamp(settle*1.4, 0, 1), f, k, j;
      ctx.clearRect(0,0,W,H);

      for(f = 0; f < N; f++){
        var s = sliceStart(f);
        ctx.beginPath(); ctx.arc(cx,cy,outer,s,s+SWEEP); ctx.arc(cx,cy,inner,s+SWEEP,s,true); ctx.closePath();
        ctx.lineWidth = f === sel ? 1.2 : 1;
        ctx.strokeStyle = f === sel ? css(LIME, 0.85*present) : css(LILAC, 0.16*present);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx,cy,inner-10,0,TAU); ctx.lineWidth = 1; ctx.strokeStyle = css(LILAC, 0.22*present); ctx.stroke();

      for(f = 0; f < N; f++){
        var reach = Math.max(inner+3, inner + (outer-inner)*shown[f]/100), v = [];
        for(k = 0; k <= RINGS; k++){ v.push([]); for(j = 0; j < SPOKES; j++) v[k].push(point(f,k,j,reach,bt)); }
        ctx.lineWidth = 0.7;
        for(k = 0; k < RINGS; k++) for(j = 0; j < SPOKES-1; j++){
          var A = v[k][j], B = v[k][j+1], C = v[k+1][j+1], D = v[k+1][j];
          var even = (k+j) % 2 === 0, tris = even ? [[A,B,C],[A,C,D]] : [[A,B,D],[B,C,D]];
          for(var t = 0; t < 2; t++){
            var p = tris[t], mx = (p[0][0]+p[1][0]+p[2][0])/3, my = (p[0][1]+p[1][1]+p[2][1])/3;
            ctx.fillStyle = css(grown(heat(temp(mx,my))), present*(0.08 + 0.2*hash(f, k*5+t, j)));
            ctx.beginPath(); ctx.moveTo(p[0][0],p[0][1]); ctx.lineTo(p[1][0],p[1][1]); ctx.lineTo(p[2][0],p[2][1]); ctx.closePath(); ctx.fill();
          }
          edge(A, B, present*0.8); edge(A, D, present*0.8);
          if(j === SPOKES-2) edge(B, C, present*0.8);
          if(even) edge(A, C, present*0.8); else edge(B, D, present*0.8);
        }
        var rim = v[RINGS];
        ctx.beginPath(); ctx.moveTo(rim[0][0], rim[0][1]);
        for(j = 1; j < SPOKES; j++) ctx.lineTo(rim[j][0], rim[j][1]);
        ctx.lineJoin = 'round'; ctx.lineWidth = 1.4; ctx.strokeStyle = css(grown(INK), present*0.95); ctx.stroke();
        ctx.fillStyle = css(grown(heat(temp(rim[2][0], rim[2][1]))), present);
        for(j = 0; j < SPOKES; j++){ ctx.beginPath(); ctx.arc(rim[j][0], rim[j][1], 1.6, 0, TAU); ctx.fill(); }
      }

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '500 ' + Math.max(9, Math.round(outer*0.075)) + 'px "DM Mono", ui-monospace, monospace';
      for(f = 0; f < N; f++){
        var m = sliceStart(f) + SWEEP/2, lr = outer + 22;
        ctx.fillStyle = f === sel ? css(INK, present) : css(SOFT, 0.75*present);
        ctx.fillText(LABELS[f], cx + Math.cos(m)*lr, cy + Math.sin(m)*lr);
      }
      ctx.fillStyle = css(LILAC, 0.9*present);
      ctx.fillText(('0'+(sel+1)).slice(-2) + ' · ' + LABELS[sel], cx, cy);

      if(scan){
        var q = (now - scan.t) / 800;
        if(q >= 1 || q < 0) scan = null;
        else {
          var ss = sliceStart(scan.f), rr = scan.r + (outer + 14 - scan.r)*easeOut(q);
          ctx.beginPath(); ctx.arc(cx,cy,rr,ss,ss+SWEEP); ctx.lineWidth = 1.2; ctx.strokeStyle = css(LIME, (1-q)*0.9); ctx.stroke();
        }
      }
    }

    function tick(now){
      var dt = last ? Math.min(64, now - last) : 16; last = now;
      if(settle < 1) settle = Math.min(1, settle + dt/1500);
      for(var f = 0; f < N; f++){
        if(f === drag) continue;
        shown[f] += still ? goal[f] - shown[f] : (goal[f] - shown[f]) * Math.min(1, dt/220);
      }
      if(pending >= 0 && Math.abs(goal[pending] - shown[pending]) < 1){
        scan = {f: pending, r: inner + (outer-inner)*shown[pending]/100, t: now}; pending = -1;
      }
      if(!still && settle >= 1 && drag < 0){
        if(!nextDemo) nextDemo = now + 1800;
        if(now - lastTouch > 7000 && now > nextDemo){
          demoStep++; sel = (sel + 3) % N;
          goal[sel] = Math.round(20 + 75*hash(demoStep, sel, 3)); pending = sel; nextDemo = now + 3400;
        }
      }
      draw(now);
      if(visible && !document.hidden && !still) requestAnimationFrame(tick); else running = false;
    }
    function kick(){ if(!running){ running = true; last = 0; requestAnimationFrame(tick); } }

    function local(e){ var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function sliceAt(x, y){ var a = Math.atan2(y-cy, x-cx) + Math.PI/2; a = ((a % TAU) + TAU) % TAU; return Math.floor(a/(TAU/N)) % N; }
    /* Mouse and pen grade straight away. A finger only grades after a short
       press and hold, so a swipe over the wheel still scrolls the page. */
    cv.addEventListener('pointerdown', function(e){
      if(e.pointerType === 'touch') return;
      var p = local(e), d = Math.hypot(p[0]-cx, p[1]-cy);
      if(d < inner-12 || d > outer+12) return;
      drag = sel = sliceAt(p[0], p[1]); pending = -1; lastTouch = performance.now();
      try{ cv.setPointerCapture(e.pointerId); }catch(_){}
      e.preventDefault(); kick();
    });
    cv.addEventListener('pointermove', function(e){
      if(drag < 0 || e.pointerType === 'touch') return;
      var p = local(e);
      goal[drag] = shown[drag] = temp(p[0], p[1]) * 100; lastTouch = performance.now(); kick();
    });
    function up(){
      if(drag < 0) return;
      scan = {f: drag, r: inner + (outer-inner)*shown[drag]/100, t: performance.now()};
      drag = -1; lastTouch = performance.now(); kick();
    }
    cv.addEventListener('pointerup', function(e){ if(e.pointerType !== 'touch') up(); });
    cv.addEventListener('pointercancel', function(e){ if(e.pointerType !== 'touch') up(); });

    var hold = null, holdAt = null;
    function tlocal(t){ var r = cv.getBoundingClientRect(); return [t.clientX - r.left, t.clientY - r.top]; }
    cv.addEventListener('touchstart', function(e){
      if(e.touches.length !== 1) return;
      var p = tlocal(e.touches[0]), d = Math.hypot(p[0]-cx, p[1]-cy);
      if(d < inner-12 || d > outer+12) return;
      holdAt = p; clearTimeout(hold);
      hold = setTimeout(function(){
        hold = null; drag = sel = sliceAt(holdAt[0], holdAt[1]); pending = -1; lastTouch = performance.now();
        if(navigator.vibrate) navigator.vibrate(8);
        kick();
      }, 220);
    }, {passive: true});
    cv.addEventListener('touchmove', function(e){
      var p = tlocal(e.touches[0]);
      if(drag >= 0){ e.preventDefault(); goal[drag] = shown[drag] = temp(p[0], p[1]) * 100; lastTouch = performance.now(); kick(); return; }
      if(hold && Math.hypot(p[0]-holdAt[0], p[1]-holdAt[1]) > 10){ clearTimeout(hold); hold = null; }
    }, {passive: false});
    function tend(){
      if(hold){ clearTimeout(hold); hold = null; sel = sliceAt(holdAt[0], holdAt[1]); lastTouch = performance.now(); kick(); }
      up();
    }
    cv.addEventListener('touchend', tend);
    cv.addEventListener('touchcancel', tend);

    size();
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){ visible = es[0].isIntersecting; if(visible) kick(); }, {threshold: 0.15}).observe(cv);
    } else { visible = true; kick(); }
    document.addEventListener('visibilitychange', function(){ if(!document.hidden && visible) kick(); });
    window.addEventListener('resize', function(){ size(); kick(); });
  });
})();
