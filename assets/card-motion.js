(()=>{
 const selector='.premium-sidebar,.premium-topbar,.message-column,.reader,.aliases-content .alias-card,.settings-content .card,.backup-panel,.auth-card,.alias-modal,.alias-delete-dialog,.setup-card';
 const active=new Set(),seen=new WeakSet();
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const el=entry.target;
   if(!el.isConnected){observer.unobserve(el);active.delete(el);continue;}
   el.classList.toggle('pm-card-visible',entry.isIntersecting);
   if(entry.isIntersecting)active.add(el);else active.delete(el);
  }
 },{root:null,rootMargin:'80px 0px',threshold:0});
 function scan(root){
  const candidates=[...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];
  for(const el of candidates)if(!seen.has(el)){seen.add(el);observer.observe(el);}
 }
 function init(){document.documentElement.classList.add('pm-motion-ready');scan(document.body);
  new MutationObserver(records=>{for(const record of records){for(const node of record.addedNodes)if(node.nodeType===1)scan(node);for(const node of record.removedNodes)if(node.nodeType===1){if(seen.has(node)){observer.unobserve(node);active.delete(node)}node.querySelectorAll?.(selector).forEach(el=>{observer.unobserve(el);active.delete(el)})}}}).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('pm-page-hidden',document.hidden));
  document.documentElement.classList.toggle('pm-page-hidden',document.hidden);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
