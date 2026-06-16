const languageFiles = {
en:"languages/en.json",
ta:"languages/ta.json",
ms:"languages/ms.json"
};

async function loadLanguage(lang){

const response =
await fetch(languageFiles[lang]);

const data =
await response.json();

document
.querySelectorAll("[data-key]")
.forEach(el=>{

const key =
el.getAttribute("data-key");

if(data[key]){

el.innerHTML =
data[key];

}

});

localStorage.setItem(
"language",
lang
);

document.getElementById(
"languageModal"
).style.display="none";
}

const savedLanguage =
localStorage.getItem(
"language"
)||"en";

loadLanguage(savedLanguage);