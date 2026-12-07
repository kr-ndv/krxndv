(() => {
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".primary-nav");
 if(menu&&nav){
  const close=()=>{menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");nav.classList.remove("is-open")};
  menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");nav.classList.toggle("is-open",open)});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  window.addEventListener("resize",()=>{if(innerWidth>640)close()},{passive:true});
 }
 const filters=[...document.querySelectorAll(".filter-button")],entries=[...document.querySelectorAll(".journal-entry")];
 filters.forEach(button=>button.addEventListener("click",()=>{
  const filter=button.dataset.filter;
  filters.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
  entries.forEach(entry=>{entry.hidden=filter!=="all"&&entry.dataset.category!==filter});
 }));
 const prompts=["What would you make if you weren't worried about getting it right?","Which small detail from today deserves to be remembered?","What have you changed your mind about recently?","If you followed your curiosity for an hour, where would it take you?","What is something ordinary that you find quietly beautiful?","What would your future self thank you for starting today?"];
 const prompt=document.getElementById("thought-prompt"),next=document.getElementById("new-prompt");let previous=-1;
 if(prompt&&next)next.addEventListener("click",()=>{let i=Math.floor(Math.random()*prompts.length);if(i===previous)i=(i+1)%prompts.length;previous=i;prompt.textContent=prompts[i]});
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const links=[...document.querySelectorAll(".nav-link")],sections=[...document.querySelectorAll("main section[id]")];
 if("IntersectionObserver"in window&&links.length){const observer=new IntersectionObserver(items=>items.forEach(item=>{if(!item.isIntersecting)return;links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+item.target.id))}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section))}
 if(!reduced&&"IntersectionObserver"in window){
  const items=document.querySelectorAll(".hero-copy,.hero-art,.journal-entry,.garden-note,.about-copy,.contact-section");
  const reveal=new IntersectionObserver(records=>records.forEach(record=>{if(record.isIntersecting){record.target.classList.add("is-visible");reveal.unobserve(record.target)}}),{threshold:.12});
  items.forEach(item=>{item.classList.add("will-reveal");reveal.observe(item)});
 }
})();