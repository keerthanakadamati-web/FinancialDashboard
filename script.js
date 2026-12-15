const groups = [
 {title:"Raw Material & Inventory",icon:"01",items:["Confirm all required raw materials are available before production starts.","Monitor minimum stock levels for critical materials.","Follow up with suppliers and flag delayed deliveries early."]},
 {title:"Machine & Equipment Readiness",icon:"02",items:["Complete pre-shift machine and equipment inspections.","Follow the preventive maintenance schedule.","Log machine breakdowns and track every pending repair."]},
 {title:"Workforce & Production Planning",icon:"03",items:["Assign workers to machines and production tasks before the shift.","Communicate the day's production targets clearly to the team.","Confirm machine capacity and labour availability match the plan."]},
 {title:"Production Monitoring",icon:"04",items:["Compare actual production output with planned output during the shift.","Flag production delays as soon as they appear.","Identify quality issues early to avoid rework and wasted time."]},
 {title:"Management & Communication",icon:"05",items:["Share a daily production update with the responsible team.","Track pending orders, dispatch dates and customer deadlines.","Record delay reasons, responsible teams and corrective actions."]}
];
const storageKey="plantready-checklist-v1";
let checked = JSON.parse(localStorage.getItem(storageKey)||"[]");
const root=document.getElementById("checklist-groups");
function render(){
 root.innerHTML="";
 let index=0;
 groups.forEach(group=>{
  const section=document.createElement("section");
  const heading=document.createElement("div");heading.className="group-title";
  heading.innerHTML='<span class="group-number">'+group.icon+'</span><span>'+group.title+'</span>';
  section.appendChild(heading);
  group.items.forEach(item=>{
   const id=index++;
   const label=document.createElement("label");label.className="check-item";
   const input=document.createElement("input");input.type="checkbox";input.checked=checked.includes(id);input.setAttribute("aria-label",item);
   input.addEventListener("change",()=>{checked=input.checked?[...checked,id]:checked.filter(n=>n!==id);localStorage.setItem(storageKey,JSON.stringify(checked));updateScore();});
   const text=document.createElement("span");text.textContent=item;
   label.append(input,text);section.appendChild(label);
  });
  root.appendChild(section);
 });
 updateScore();
}
function updateScore(){
 const count=checked.length,percent=Math.round(count/15*100);
 document.getElementById("score").textContent=percent+"%";
 document.getElementById("score-label").textContent=count+" of 15 complete";
 document.getElementById("progress-fill").style.width=percent+"%";
}
document.getElementById("reset-checks").addEventListener("click",()=>{checked=[];localStorage.removeItem(storageKey);render();});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("lead-form").addEventListener("submit",event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const subject=encodeURIComponent("Free production automation assessment request");
 const body=encodeURIComponent("Name: "+data.get("name")+"\nCompany: "+data.get("company")+"\nWork email: "+data.get("email")+"\nBiggest challenge: "+data.get("challenge")+"\n\nPlease contact me to discuss a free AI automation assessment.");
 document.getElementById("form-message").textContent="Your email app will open with your request ready to send. Please send the email to complete your request.";
 window.location.href="mailto:keerthanakadamati@gmail.com?subject="+subject+"&body="+body;
});
render();