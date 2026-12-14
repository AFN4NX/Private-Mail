(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const patterns={
 'open-inbox':[[3,'lens'],[4,'draw']],inbox:[[0,'lift']],
 at:[[0,'subtle']], 'plain-close':[[0,'draw'],[1,'draw']],address:[[3,'pulse'],[4,'lift']],
 'all-addresses':[[2,'lift'],[0,'fade']],'all-inboxes':[[1,'lift'],[2,'fade']],
 'empty-address':[[1,'lift']],
 moon:[[0,'moon']],sun:[[0,'pulse']],lock:[[1,'lift']],
 settings:[[2,'right'],[3,'left']],copy:[[0,'copy']],trash:[[3,'leaf']],
 'mail-check':[[2,'draw']],'badge-x':[[1,'draw'],[2,'draw']],
 'close-circle':[[1,'draw'],[2,'draw']],mailplus:[[2,'draw'],[3,'draw']],
 search:[[0,'draw'],[1,'lens']],arrow:[[0,'draw']],plus:[[0,'draw']],
 check:[[0,'draw']],shuffle:[[2,'draw']],source:[[0,'draw']]
};
const motions={
 subtle:[{opacity:.8},{opacity:1,offset:.5},{opacity:.8}],
 draw:[{opacity:.05,strokeDasharray:'0 36',strokeDashoffset:20},{opacity:1,strokeDasharray:'36 0',strokeDashoffset:0,offset:.42},{opacity:1,strokeDasharray:'36 0',strokeDashoffset:0,offset:.74},{opacity:.05,strokeDasharray:'0 36',strokeDashoffset:-20}],
 lens:[{transform:'scale(.65)',opacity:.15},{transform:'scale(1.22)',opacity:1,offset:.45},{transform:'scale(1.22)',opacity:1,offset:.7},{transform:'scale(.65)',opacity:.15}],
 pulse:[{transform:'scale(.75)',opacity:.2},{transform:'scale(1.2)',opacity:1,offset:.45},{transform:'scale(1.2)',opacity:1,offset:.7},{transform:'scale(.75)',opacity:.2}],
 lift:[{transform:'translateY(0)',opacity:.4},{transform:'translateY(-3px)',opacity:1,offset:.42},{transform:'translateY(-3px)',opacity:1,offset:.7},{transform:'translateY(0)',opacity:.4}],
 fade:[{opacity:.15},{opacity:1,offset:.5},{opacity:.15}],
 right:[{transform:'translateX(-2px)'},{transform:'translateX(3px)',offset:.5},{transform:'translateX(-2px)'}],
 left:[{transform:'translateX(2px)'},{transform:'translateX(-3px)',offset:.5},{transform:'translateX(2px)'}],
 copy:[{transform:'translate(-2px,-2px)',opacity:.4},{transform:'translate(2px,2px)',opacity:1,offset:.5},{transform:'translate(-2px,-2px)',opacity:.4}],
 leaf:[{transform:'rotate(-20deg)',opacity:.5},{transform:'rotate(15deg)',opacity:1,offset:.5},{transform:'rotate(-20deg)',opacity:.5}],
 moon:[{transform:'rotate(-18deg)',opacity:.5},{transform:'rotate(15deg)',opacity:1,offset:.5},{transform:'rotate(-18deg)',opacity:.5}]
};
const wired=new WeakSet(),running=new Map();
function start(svg){
 if(reduce.matches||document.body.dataset.iconAnimation==='off'||!svg.isConnected||running.has(svg))return;
 const name=[...svg.classList].find(c=>c.startsWith('pm-icon-'))?.slice(8);
 if(name==='refresh'||!patterns[name])return;
 const children=[...svg.children].filter(el=>!['animate','animateTransform'].includes(el.localName));
 const animations=[];
 patterns[name].forEach(([i,kind],index)=>{const part=children[i];if(!part)return;
  part.style.transformBox='fill-box';part.style.transformOrigin='center';
  animations.push(part.animate(motions[kind],{duration:kind==='subtle'?5200:3000+index*300,iterations:Infinity,easing:'ease-in-out',delay:index*130}));
 });
 running.set(svg,animations);
}
const observed=new Set();
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){const svg=entry.target;
  if(!svg.isConnected){observer.unobserve(svg);observed.delete(svg);running.get(svg)?.forEach(a=>a.cancel());running.delete(svg);continue;}
  if(entry.isIntersecting&&!document.hidden)start(svg);
  else{running.get(svg)?.forEach(a=>a.cancel());running.delete(svg)}
 }
},{root:null,rootMargin:'45px 0px',threshold:0});
function wire(root){
 const icons=[...(root.matches?.('svg.pm-icon')?[root]:[]),...root.querySelectorAll('svg.pm-icon')];
 for(const svg of icons)if(!wired.has(svg)){wired.add(svg);observed.add(svg);observer.observe(svg)}
}
function init(){wire(document.body);
 new MutationObserver(records=>{for(const record of records){for(const node of record.addedNodes)if(node.nodeType===1)wire(node);
  for(const node of record.removedNodes)if(node.nodeType===1){const icons=[...(node.matches?.('svg.pm-icon')?[node]:[]),...node.querySelectorAll('svg.pm-icon')];for(const svg of icons){observer.unobserve(svg);observed.delete(svg);running.get(svg)?.forEach(a=>a.cancel());running.delete(svg)}}
 }}).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const animations of running.values())animations.forEach(a=>a.pause())}else{for(const animations of running.values())animations.forEach(a=>a.play())}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
