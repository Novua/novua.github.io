const el = id => document.getElementById(id);
const rows = Array.from(document.querySelectorAll('tbody tr'), tr =>
  Array.from(tr.cells, cell => cell.textContent));
const plot = el('plot'), tip = el('tip');
let selected = rows.length - 1;
const labels = ['Shaders off', 'Firelight on'];
const modes = ['off','on'];
const buttons = rows.map(([n,off,on],i) => {
  const btn = document.createElement('button');
  btn.innerHTML = '<span>'+n+'</span>';
  btn.setAttribute('aria-label', n+' players, shaders off '+off+' FPS, Firelight on '+on+' FPS');
  btn.setAttribute('aria-controls','comparison');
  btn.onpointerenter = btn.onfocus = () => reveal(i);
  btn.onclick = () => { select(i); reveal(i); };
  btn.onkeydown = e => {
    const target = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:rows.length-1}[e.key];
    if (target !== undefined) {
      e.preventDefault();
      buttons[target]?.focus();
    }
    if (e.key === 'Escape') hide();
  };
  el('points').append(btn);
  return btn;
});
function select(i) {
  selected = i;
  const row = rows[i];
  buttons.forEach((btn,j) => btn.setAttribute('aria-pressed', j===i));
  el('comparison-title').textContent = row[0]+' players';
  el('prev').disabled = i===0;
  el('next').disabled = i===rows.length-1;
  el('shots').replaceChildren(...modes.map((mode,j) => {
    const link = document.createElement('a');
    link.className = mode;
    link.href = 'shots/'+mode+'-'+row[0].padStart(3,'0')+'.png';
    link.target = '_blank';
    link.rel = 'noopener';
    const img = new Image();
    img.alt = row[0]+' players, '+labels[j]+'. Open full screenshot in a new tab.';
    img.src = link.href;
    img.style.aspectRatio = '1872 / 1176';
    link.innerHTML = '<span>'+labels[j]+'<b>'+row[j+1]+' FPS ↗</b></span>';
    link.append(img);
    return link;
  }));
}
el('prev').onclick = () => select(selected-1);
el('next').onclick = () => select(selected+1);
function hide() {
  tip.hidden = true;
  plot.querySelectorAll('[data-point]').forEach(dot => dot.setAttribute('stroke-width',2));
}
function reveal(i) {
  hide();
  const [n,off,on] = rows[i];
  const x = plot.clientWidth * (i+.5) / rows.length;
  plot.querySelectorAll('[data-point="'+i+'"]').forEach(dot => dot.setAttribute('stroke-width',5));
  tip.innerHTML = '<strong>'+n+' players</strong><div class="off">Shaders off <b>'+off+' FPS</b></div><div class="on">Firelight on <b>'+on+' FPS</b></div>';
  tip.hidden = false;
  const left = x < plot.clientWidth/2 ? x+18 : x-tip.offsetWidth-18;
  tip.style.left = Math.max(-16,Math.min(left,plot.clientWidth-tip.offsetWidth))+'px';
  tip.style.top = (+on>56 ? plot.clientHeight-tip.offsetHeight-40 : 0)+'px';
}
plot.onpointerleave = e => { if (e.pointerType !== 'touch') hide(); };
plot.onfocusout = hide;
document.addEventListener('pointerdown',e => { if (!plot.contains(e.target)) hide(); });
function draw() {
  hide();
  const w = plot.clientWidth, h = plot.clientHeight-36;
  const x = i => (i+.5)*w/rows.length;
  const y = value => h-(h-16)*value/120;
  let svg = '';
  for(let v=0;v<=120;v+=20) {
    svg += '<path d="M0 '+y(v)+'H'+w+'" stroke="#38383e"/><text text-anchor="end" x="-7" y="'+(y(v)+5)+'">'+v+'</text>';
  }
  modes.forEach((mode,k) => {
    const points = rows.map((row,i) => [x(i),y(row[k+1])]);
    svg += '<g class="'+mode+'" stroke="currentColor"><polyline stroke-width="3" stroke-linejoin="round" fill="none" points="'+points.join(' ')+'"/>';
    points.forEach(([cx,cy],i) => {
      svg += '<g transform="translate('+cx+' '+cy+')" fill="#18181c" data-point="'+i+'" stroke-width="2">'+
        (k ? '<path d="M0 -6 L6 0 0 6 -6 0 Z"/>' : '<circle r="5"/>')+'</g>';
    });
    svg += '</g>';
  });
  plot.querySelector('svg').innerHTML = svg;
}
new ResizeObserver(draw).observe(plot);
select(selected);
