const hiddenSeries=new Set();
const el = id => document.getElementById(id);
const rows = Array.from(document.querySelectorAll('tbody tr'), tr =>
  Array.from(tr.cells, cell => cell.textContent));
const plot = el('plot'), tip = el('tip');
let selected = rows.length - 1;
const labels = ['Itemation · Off', 'Itemation · Firelight', 'Diamond · Off', 'Diamond · Firelight'];
const modes = ['off', 'on', 'diamond-off', 'diamond-on'];
const buttons = rows.map(([n,off,on],i) => {
  const btn = document.createElement('button');
  btn.innerHTML = '<span>'+n+'</span>';
  btn.setAttribute('aria-label', n+' players, '+labels.map((l,k)=>l+' '+rows[i][k+1]+' FPS').join(', '));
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
  tip.innerHTML = '<strong>'+n+' players</strong>'+modes.map((m,k)=>'<div class="'+m+'">'+labels[k]+' <b>'+rows[i][k+1]+' FPS</b></div>').join('');
  tip.hidden = false;
  const left = x < plot.clientWidth/2 ? x+18 : x-tip.offsetWidth-18;
  tip.style.left = Math.max(-22,Math.min(left,plot.clientWidth-tip.offsetWidth))+'px';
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
    if(hiddenSeries.has(k)) return;
    const points = rows.map((row,i) => [x(i),y(row[k+1])]);
    svg += '<g class="'+mode+'" stroke="currentColor"><polyline stroke-dasharray="'+(k>1?'7 5':'none')+'" stroke-width="3"  stroke-linejoin="round" fill="none" points="'+points.join(' ')+'"/>';
    points.forEach(([cx,cy],i) => {
      svg += '<g transform="translate('+cx+' '+cy+')" fill="#18181c" data-point="'+i+'" stroke-width="2">'+
        (k%2 ? '<path d="M0 -6 L6 0 0 6 -6 0 Z"/>' : '<circle r="5"/>')+'</g>';
    });
    svg += '</g>';
  });
  plot.querySelector('svg').innerHTML = svg;
}
new ResizeObserver(draw).observe(plot);
select(selected);


document.querySelectorAll('.legend span').forEach((label,i)=>{
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className=label.className;
  toggle.setAttribute('aria-pressed','true');
  toggle.setAttribute('aria-controls','plot');
  toggle.textContent=label.textContent;
  label.replaceWith(toggle);
  toggle.onclick=()=>{
    if(hiddenSeries.has(i)) hiddenSeries.delete(i);
    else if(hiddenSeries.size < modes.length-1) hiddenSeries.add(i);
    else hiddenSeries.clear();
    document.querySelectorAll('.legend button').forEach((btn,k)=>btn.setAttribute('aria-pressed',String(!hiddenSeries.has(k))));
    draw();
  };
});
