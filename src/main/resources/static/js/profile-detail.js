
(function(){
const id=Number(new URLSearchParams(location.search).get("id")||12);
const s=(window.STUDENTS||[]).find(x=>x.id===id)||window.STUDENTS[0];
if(!s)return;
const set=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value};
const img=document.querySelector("#studentAvatar");if(img){img.src=s.avatar;img.alt=s.fullName+" profile photo"}
set("#studentName",s.fullName);set("#studentCourse",s.course);set("#studentCollege",s.college+" · "+s.city);set("#studentBio",s.bio);
set("#studentCollegeFact",s.college);set("#studentYear",s.year);set("#studentCity",s.city);set("#studentLanguages",s.languages.join(", "));
set("#studentLookingFor",s.lookingFor);set("#studentBudget",s.budget);set("#studentMoveIn",s.moveIn);set("#studentRoommateStatus",s.roommateStatus);
const chips=(selector,items)=>{const el=document.querySelector(selector);if(el)el.innerHTML=items.map(x=>`<span>${x}</span>`).join("")};
chips("#studentHabits",s.habits);chips("#studentInterests",s.interests);
const room=(window.ROOMS||[]).find(r=>r.id===s.roomId);
if(room){const link=document.querySelector("#studentRoomLink");link.href="room-details.html?id="+room.id;document.querySelector("#studentRoomImage").src=room.image;set("#studentRoomTitle",room.title);set("#studentRoomRent","₹"+room.rent.toLocaleString("en-IN")+" / person / month")}
document.querySelector("#sendStudentRequest")?.addEventListener("click",()=>window.roomeToast?.("Roommate request will connect to your Spring Boot API.")||alert("Roommate request will connect to your Spring Boot API."));
document.querySelector("#messageStudent")?.addEventListener("click",()=>window.roomeToast?.("Messaging will be available after backend integration.")||alert("Messaging will be available after backend integration."));
const items=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});items.forEach(el=>observer.observe(el))}else items.forEach(el=>el.classList.add("visible"));
})();
