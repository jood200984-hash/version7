// فتح القائمة في الهاتف

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}


// تكبير النص

function zoomText(){

document.body.style.fontSize="20px";

}





// زر التواصل

function contactAlert(){

alert("يرجى التواصل معنا للحصول على المزيد من المعلومات");

}

function zoomIn() {
    document.body.style.transform = "scale(1.1)";
}

function zoomOut() {
    document.body.style.transform = "scale(1)";
}

function zoomOutText(){

document.body.style.fontSize="14px";

}




//زر تغيير صورة
function colorBlindMode(){

document.body.style.backgroundColor = "#ffffff";
document.body.style.color = "#000000";

let cards = document.querySelectorAll(".card");

cards.forEach(function(card){
card.style.backgroundColor = "#f0f0f0";
card.style.border = "2px solid black";
});

let buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){
btn.style.backgroundColor = "#003366";
btn.style.color = "white";
});

}
function changeColor(button){

let img = button.parentElement.querySelector("img");

if(img.classList.contains("color-mode")){
    
    img.classList.remove("color-mode");

}else{

    img.classList.add("color-mode");

}

}







let currentLang = "ar";

function setLanguage(lang){

currentLang = lang;

let elements = document.querySelectorAll("[data-ar]");

elements.forEach(el => {

if(lang === "ar"){

el.textContent = el.getAttribute("data-ar");

document.documentElement.lang = "ar";
document.body.dir = "rtl";

}else{

el.textContent = el.getAttribute("data-en");

document.documentElement.lang = "en";
document.body.dir = "ltr";

}

});

localStorage.setItem("lang", lang);

}

/* حفظ اللغة عند فتح الموقع */

window.onload = function(){

let savedLang = localStorage.getItem("lang");

if(savedLang){
setLanguage(savedLang);
}

}




function setLanguage(lang){
  const elements = document.querySelectorAll('[data-ar], [data-en]');
  elements.forEach(el => {
    if(el.tagName !== "INPUT" && el.tagName !== "TEXTAREA") {
      const text = el.getAttribute(`data-${lang}`);
      if(text) el.textContent = text; // يتأكد من وجود النص
    }
  });

  const inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    const placeholder = input.getAttribute(`data-${lang}-placeholder`);
    if(placeholder) input.placeholder = placeholder;
  });

  // تغيير اللغة والاتجاه
  if(lang === 'ar'){
    document.documentElement.lang = "ar";
    document.body.dir = "rtl";
  } else {
    document.documentElement.lang = "en";
    document.body.dir = "ltr";
  }

  localStorage.setItem("lang", lang);

  // عنوان الصفحة
  const title = document.querySelector('title');
  if(title){
    const titleText = title.getAttribute(`data-${lang}`) || title.textContent;
    title.textContent = titleText;
  }
}





function showHelp() {

let lang = document.querySelector(".help-btn").textContent.trim();

if(lang === "Help"){
alert("🐶 Welcome to Loving Homes!\n\nIf you need help or advice about dog care services or booking, we are happy to assist you.");
}

else{
alert("🐶 مرحبًا بك في Loving Homes!\n\nإذا كنت بحاجة إلى مساعدة أو استشارة حول خدمات رعاية الكلاب أو الحجز يسعدنا مساعدتك.");
}

}


if(someVariable){
  document.title = someVariable;
}else{
  document.title = "معرض الصور - Loving Homes";
}