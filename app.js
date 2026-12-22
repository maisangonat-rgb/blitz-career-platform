const $ = id => document.getElementById(id);
const grid=$("jobGrid"), searchInput=$("searchInput"), locationFilter=$("locationFilter"), sortSelect=$("sortSelect"),
      emptyState=$("emptyState"), resultCount=$("resultCount"), savedToggle=$("savedToggle"), dlg=$("jobDialog");
let activeCategory="All", savedOnly=false, saved=new Set();
try{ saved=new Set(JSON.parse(localStorage.getItem("blitz-saved")||"[]")); }catch(e){}
const persist=()=>{ try{ localStorage.setItem("blitz-saved",JSON.stringify([...saved])); }catch(e){} };
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderJobs(){
  const q=searchInput.value.trim().toLowerCase(), loc=locationFilter.value;
  let list=jobs.filter(j=>
    (activeCategory==="All"||j.category===activeCategory) &&
    (loc==="all"||j.mode===loc) &&
    (!savedOnly||saved.has(j.id)) &&
    [j.title,j.category,j.tag,j.summary].join(" ").toLowerCase().includes(q));
  if(sortSelect.value==="az") list=[...list].sort((a,b)=>a.title.localeCompare(b.title));
  grid.innerHTML=list.map(j=>`
    <article class="job-card">
      <div class="card-top"><span class="job-type">${esc(j.tag)}</span>
        <button type="button" class="save ${saved.has(j.id)?"on":""}" data-save="${j.id}" aria-pressed="${saved.has(j.id)}" aria-label="${saved.has(j.id)?"Remove":"Save"} ${esc(j.title)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></div>
      <h3>${esc(j.title)}</h3>
      <p class="job-meta"><span class="mode mode-${j.mode.toLowerCase().replace("-","")}">${esc(j.mode)}</span> ${esc(j.region)}</p>
      <p class="job-sum">${esc(j.summary)}</p>
      <button type="button" class="view" data-view="${j.id}">View listing</button>
    </article>`).join("");
  emptyState.hidden=list.length!==0;
  resultCount.textContent=list.length+(list.length===1?" listing":" listings");
  $("savedCount").textContent=saved.size;
}
function setCategory(cat){
  activeCategory=cat;
  document.querySelectorAll("#categoryFilters [data-category]").forEach(b=>{
    const on=b.dataset.category===cat; b.classList.toggle("active",on); b.setAttribute("aria-pressed",on);
  });
}
$("categoryFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]"); if(!btn) return;
  setCategory(btn.dataset.category); renderJobs();
});
savedToggle.addEventListener("click",()=>{
  savedOnly=!savedOnly; savedToggle.classList.toggle("active",savedOnly); savedToggle.setAttribute("aria-pressed",savedOnly); renderJobs();
});
grid.addEventListener("click",e=>{
  const s=e.target.closest("[data-save]"), v=e.target.closest("[data-view]");
  if(s){ const id=+s.dataset.save; saved.has(id)?saved.delete(id):saved.add(id); persist(); renderJobs(); }
  if(v){
    const j=jobs.find(x=>x.id===+v.dataset.view);
    $("dlgTag").textContent=j.tag; $("dlgTitle").textContent=j.title;
    $("dlgMeta").textContent=j.mode+" \u00b7 "+j.region; $("dlgSummary").textContent=j.summary;
    const box=$("dlgNote");
    if(j.demo){ box.innerHTML="<b>Sample listing.</b> Live listings show the employer, source, date checked and an official apply link here."; }
    else{
      const safe=/^https?:\/\//i.test(j.applyUrl)?j.applyUrl:"#";
      box.innerHTML="<b>"+esc(j.employer)+"</b><br>Source: "+esc(j.source)+" \u00b7 Checked: "+esc(j.checked)+"<br><a class=\"apply\" href=\""+esc(safe)+"\" target=\"_blank\" rel=\"noopener noreferrer\">Apply on the official page</a>";
    }
    dlg.showModal();
  }
});
dlg.addEventListener("click",e=>{ if(e.target===dlg) dlg.close(); });
searchInput.addEventListener("input",renderJobs);
locationFilter.addEventListener("change",renderJobs);
sortSelect.addEventListener("change",renderJobs);
$("resetBtn").addEventListener("click",()=>{
  searchInput.value=""; locationFilter.value="all"; sortSelect.value="default"; savedOnly=false;
  savedToggle.classList.remove("active"); savedToggle.setAttribute("aria-pressed","false"); setCategory("All"); renderJobs();
});
$("heroSearch").addEventListener("submit",e=>{
  e.preventDefault(); searchInput.value=$("heroInput").value; renderJobs();
  $("opportunities").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll("[data-quick]").forEach(a=>a.addEventListener("click",()=>{ setCategory(a.dataset.quick); renderJobs(); }));

const menuToggle=$("menuToggle"), nav=$("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded",open); menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu");
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{ nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); }));
const header=document.querySelector(".site-header");
addEventListener("scroll",()=>header.classList.toggle("scrolled",scrollY>8),{passive:true});
$("year").textContent=new Date().getFullYear();
renderJobs();

// Contact form: opens the visitor's email app with the message filled in (no server needed).
// To send straight to a form service instead, set FORM_ENDPOINT to your Formspree/Getform URL.
const CONTACT_EMAIL="hello@YOURDOMAIN.com", FORM_ENDPOINT="";
const form=$("employerForm");
if(form) form.addEventListener("submit",async e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form)), status=$("formStatus");
  if(d.website) return; // honeypot
  if(FORM_ENDPOINT){
    try{
      const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});
      if(!r.ok) throw 0; form.reset(); status.textContent="Thanks. We have your message and will reply by email."; return;
    }catch(err){ status.textContent="Sorry, that did not send. Please email us directly at "+CONTACT_EMAIL+"."; return; }
  }
  const body="Name: "+d.name+"\nOrganisation: "+d.org+"\nEmail: "+d.email+"\n\n"+d.message;
  location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("BLITZ employer enquiry: "+d.org)+"&body="+encodeURIComponent(body);
  status.textContent="Your email app should open with the message ready to send. If it does not, write to "+CONTACT_EMAIL+".";
});
