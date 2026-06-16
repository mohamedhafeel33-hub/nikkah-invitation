// =========================================
// ELEMENTS
// =========================================

const openInvitation =
document.getElementById(
"openInvitation"
);

const nasheed =
document.getElementById(
"nasheed"
);

const bismillahReveal =
document.getElementById(
"bismillahReveal"
);

const hero =
document.getElementById(
"hero"
);

// =========================================
// ARCH REVEAL
// =========================================

const leftArch =
document.querySelector(
".leftArch"
);

const rightArch =
document.querySelector(
".rightArch"
);

// =========================================
// OPEN INVITATION
// =========================================

if(openInvitation){

openInvitation.addEventListener(
"click",
()=>{

// Start Nasheed

nasheed.play()
.catch(()=>{});

// Open Arch

leftArch.style.transform =
"translateX(-100%)";

rightArch.style.transform =
"translateX(100%)";

// Disable Button

openInvitation.disabled = true;

// Show Bismillah

setTimeout(()=>{

hero.style.display = "none";

bismillahReveal.style.display =
"flex";

},1200);

// Scroll To Quran

setTimeout(()=>{

bismillahReveal.style.display =
"none";

document
.getElementById("quran")
.scrollIntoView({

behavior:"smooth"

});

},4200);

});

}

// =========================================
// COUNTDOWN
// =========================================

const weddingDate =
new Date(
"August 15, 2026 12:00:00"
).getTime();

function updateCountdown(){

const now =
new Date().getTime();

const distance =
weddingDate - now;

if(distance < 0){

document.getElementById(
"days"
).innerHTML = "0";

document.getElementById(
"hours"
).innerHTML = "0";

document.getElementById(
"minutes"
).innerHTML = "0";

document.getElementById(
"seconds"
).innerHTML = "0";

return;

}

const days =
Math.floor(
distance /
(1000*60*60*24)
);

const hours =
Math.floor(
(distance %
(1000*60*60*24))
/
(1000*60*60)
);

const minutes =
Math.floor(
(distance %
(1000*60*60))
/
(1000*60)
);

const seconds =
Math.floor(
(distance %
(1000*60))
/
1000
);

document.getElementById(
"days"
).innerHTML = days;

document.getElementById(
"hours"
).innerHTML = hours;

document.getElementById(
"minutes"
).innerHTML = minutes;

document.getElementById(
"seconds"
).innerHTML = seconds;

}

setInterval(
updateCountdown,
1000
);

updateCountdown();

// =========================================
// SCROLL REVEAL
// =========================================

const sections =
document.querySelectorAll(
"section"
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(

(entry)=>{

if(
entry.isIntersecting
){

entry.target.classList.add(
"show"
);

}

}

);

},

{
threshold:0.15
}

);

sections.forEach(

(section)=>{

observer.observe(
section
);

}

);

// =========================================
// AUTO SHIMMER
// =========================================

document
.querySelectorAll(
".couple-highlight,h1"
)
.forEach(

(el)=>{

el.classList.add(
"shimmer"
);

}

);

// =========================================
// WELCOME MESSAGE
// =========================================

console.log(
"✨ Mohamed Hafeel & Siti Aminah Invitation Loaded"
);

// =========================================
// FLOATING MENU
// =========================================

const floatingMenu =
document.querySelector(
".floating-menu"
);

const menuToggle =
document.getElementById(
"menuToggle"
);

if(menuToggle){

menuToggle.addEventListener(
"click",
()=>{

floatingMenu.classList.toggle(
"active"
);

}
);

}

// =========================================
// DARK MODE
// =========================================

const themeToggle =
document.getElementById(
"themeToggle"
);

if(
localStorage.getItem(
"theme"
)==="dark"
){

document.body.classList.add(
"dark"
);

}

if(themeToggle){

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark"
);

if(
document.body.classList.contains(
"dark"
)
){

localStorage.setItem(
"theme",
"dark"
);

}else{

localStorage.setItem(
"theme",
"light"
);

}

}
);

}

// =========================================
// MUSIC TOGGLE
// =========================================

const musicToggle =
document.getElementById(
"musicToggle"
);

let musicPlaying = true;

if(musicToggle){

musicToggle.addEventListener(
"click",
()=>{

if(musicPlaying){

nasheed.pause();

musicToggle.innerHTML = "🔇";

}else{

nasheed.play();

musicToggle.innerHTML = "🎵";

}

musicPlaying =
!musicPlaying;

}
);

}

// =========================================
// LANGUAGE MODAL
// =========================================

const languageBtn =
document.getElementById(
"languageBtn"
);

const languageFloating =
document.getElementById(
"languageFloating"
);

const languageModal =
document.getElementById(
"languageModal"
);

const closeLanguage =
document.getElementById(
"closeLanguage"
);

function openLanguageModal(){

languageModal.style.display =
"flex";

}

function closeLanguageModal(){

languageModal.style.display =
"none";

}

if(languageBtn){

languageBtn.addEventListener(
"click",
(e)=>{

e.preventDefault();

openLanguageModal();

}
);

}

if(languageFloating){

languageFloating.addEventListener(
"click",
(e)=>{

e.preventDefault();

openLanguageModal();

}
);

}

if(closeLanguage){

closeLanguage.addEventListener(
"click",
closeLanguageModal
);

}

window.addEventListener(
"click",
(e)=>{

if(
e.target===languageModal
){

closeLanguageModal();

}

}
);

// =========================================
// GOOGLE CALENDAR
// =========================================

const googleCalendar =
document.getElementById(
"googleCalendar"
);

if(googleCalendar){

googleCalendar.addEventListener(
"click",
()=>{

const url =
"https://calendar.google.com/calendar/render?action=TEMPLATE"
+
"&text=Mohamed+Hafeel+%26+Siti+Aminah+Nikkah+%26+Valima"
+
"&dates=20260815T120000/20260815T150000"
+
"&location=Quaid-E-Millath+Marriage+Hall";

window.open(
url,
"_blank"
);

}
);

}

// =========================================
// OUTLOOK CALENDAR
// =========================================

const outlookCalendar =
document.getElementById(
"outlookCalendar"
);

if(outlookCalendar){

outlookCalendar.addEventListener(
"click",
()=>{

const url =
"https://outlook.live.com/calendar/0/deeplink/compose"
+
"?subject=Mohamed%20Hafeel%20%26%20Siti%20Aminah"
+
"&location=Quaid-E-Millath%20Marriage%20Hall";

window.open(
url,
"_blank"
);

}
);

}

// =========================================
// GUEST WISHES
// =========================================

const guestName =
document.getElementById(
"guestName"
);

const guestMessage =
document.getElementById(
"guestMessage"
);

const sendWish =
document.getElementById(
"sendWish"
);

const wishList =
document.getElementById(
"wishList"
);

function renderWishes(){

const wishes =
JSON.parse(

localStorage.getItem(
"guestWishes"
)

|| "[]"

);

wishList.innerHTML = "";

wishes.forEach(
(wish)=>{

const div =
document.createElement(
"div"
);

div.className =
"wish-item";

div.innerHTML =

"<strong>"
+
wish.name
+
"</strong><br><br>"
+
wish.message;

wishList.appendChild(
div
);

}
);

}

renderWishes();

if(sendWish){

sendWish.addEventListener(
"click",
()=>{

const name =
guestName.value.trim();

const message =
guestMessage.value.trim();

if(
!name ||
!message
){

alert(
"Please enter your name and wishes."
);

return;

}

const wishes =
JSON.parse(

localStorage.getItem(
"guestWishes"
)

|| "[]"

);

wishes.unshift({

name:name,

message:message

});

localStorage.setItem(

"guestWishes",

JSON.stringify(
wishes
)

);

guestName.value = "";

guestMessage.value = "";

renderWishes();

alert(
"✨ Thank you for your blessings!"
);

}
);

}

// =========================================
// PAGE READY
// =========================================

window.addEventListener(
"load",
()=>{

console.log(
"Website Ready"
);

}
);

