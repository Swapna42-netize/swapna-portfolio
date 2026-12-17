const SK=[["Web development",["PHP","JavaScript","TypeScript","Python","HTML5","CSS3","React.js","Bootstrap","Responsive design"]],
["Backend & databases",["MySQL","PostgreSQL","MongoDB","SQL","REST APIs","Apache"]],
["Cloud & DevOps",["AWS EC2","Docker","Docker Compose","Jenkins","Kubernetes","kubectl","Linux / Ubuntu","SSH"]],
["Learning & practice",["Terraform","Ansible","Prometheus","Grafana"],1],
["Data analytics",["Power BI","Pandas","NumPy","Matplotlib","Data cleaning","EDA"]],
["Tools",["Git","GitHub","VS Code","Postman","curl"]]];
const PJ=[
{t:"ROSBOTZ Learning Management System",tags:["PHP","MySQL","HTML","CSS","JavaScript"],img:["lms1","lms"],
b:["Role-based platform with Student, Tutor, Admin and School management portals.","Course management, enrollment, live sessions, study materials, examinations and progress tracking.","Email notifications and a dashboard that shows enrolled courses, completion rate and certificates."],
l:[["Live site","https://lms.rosbotz.com"]]},
{t:"ROSBOTZ website",tags:["PHP","Responsive design","SEO"],img:["rosbotz","rosbotz1"],
b:["Marketing website for ROSBOTZ, a robotics, coding and AI education initiative.","Responsive layout for programs, courses, schools, gallery, blog and contact pages.","Built with a focus on user experience and search visibility."],
l:[["Live site","https://www.rosbotz.com"]]},
{t:"RAAK Sapphire website",tags:["PHP","API integration","SEO","Hostinger"],img:["raak"],
b:["Company website for STEM, AI, robotics and drone training programs.","Responsive design, booking calls to action, chatbot and WhatsApp contact.","Handled hosting, DNS configuration and production deployment."],
l:[["Live site","https://www.raaksapphire.com"]]},
{t:"WasteWise",tags:["PHP","MySQL","Docker","AWS EC2","Jenkins","Kubernetes"],img:["waste"],
b:["MCA project connecting providers of reusable items with people who need them, with item listings, location details and request approval or rejection.","Containerised the PHP app and MySQL database with Docker Compose and deployed it on AWS EC2.","Practised CI/CD with Jenkins and orchestration with Kubernetes Pods, Deployments, ConfigMaps and Secrets."],
l:[["View project","https://swapna42-netize.github.io/sweety/"]]},
{t:"E-commerce sales & customer analytics",tags:["Python","Pandas","SQL","MySQL","Power BI"],img:["ecom"],
b:["Analysed about 55,000 transaction records with Python and SQL to find sales trends and customer behaviour.","Built an interactive Power BI dashboard for revenue, categories, regions and top products."],l:[]}];
const IM={lms:"images/lms-login.jpg",lms1:"images/lms-dashboard.jpg",rosbotz:"images/rosbotz-home.jpg",rosbotz1:"images/rosbotz-footer.jpg",raak:"images/raak-sapphire.jpg",waste:"images/wastewise.jpg",ecom:"images/ecommerce-analytics.jpg"};
const el=(h)=>{const d=document.createElement("div");d.innerHTML=h;return d.firstElementChild};
document.getElementById("skillgrid").append(...SK.map(([n,a,l])=>el(`<div class="card"><h3>${n}</h3><div class="chips">${a.map(x=>`<span class="chip${l?" l":""}">${x}</span>`).join("")}</div></div>`)));
const pl=document.getElementById("projlist");
PJ.forEach(p=>{
const n=el(`<article class="proj"><div class="shot"><div class="bar3"><i></i><i></i><i></i><span>${p.l.length?new URL(p.l[0][1]).host:"Power BI dashboard"}</span></div><img class="main" alt="Screenshot of ${p.t}" src="${IM[p.img[0]]}">${p.img.length>1?`<div class="thumbs">${p.img.map((k,i)=>`<button type="button" aria-label="Show screenshot ${i+1}" ${i?"":'aria-current="true"'}><img alt="" src="${IM[k]}"></button>`).join("")}</div>`:""}</div>
<div><div class="tags">${p.tags.map(t=>`<span class="pill">${t}</span>`).join("")}</div><h3>${p.t}</h3><ul>${p.b.map(x=>`<li>${x}</li>`).join("")}</ul><div class="links">${p.l.map(([a,h])=>`<a class="btn sm" href="${h}" target="_blank" rel="noopener">${a}</a>`).join("")}</div></div></article>`);
const m=n.querySelector(".main");
n.querySelectorAll(".thumbs button").forEach((b,i)=>b.onclick=()=>{m.src=IM[p.img[i]];n.querySelectorAll(".thumbs button").forEach(x=>x.removeAttribute("aria-current"));b.setAttribute("aria-current","true")});
pl.append(n)});
const nv=document.querySelector("header nav"),bg=document.getElementById("burger");
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
nv.querySelectorAll("a").forEach(a=>a.onclick=()=>{nv.classList.remove("open");bg.textContent="☰"});
const ids=["home","about","skills","experience","projects","education","contact"];
try{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nv.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
ids.forEach(i=>io.observe(document.getElementById(i)))}catch(e){}
const dl=(ev)=>{ev.preventDefault();nv.classList.remove("open");bg.textContent="☰";
const a=document.createElement("a");a.href="assets/Swapna_V_Resume.pdf";a.download="Swapna_V_Resume.pdf";document.body.appendChild(a);a.click();a.remove()};
document.getElementById("cv").onclick=dl;document.getElementById("cv2").onclick=dl;
