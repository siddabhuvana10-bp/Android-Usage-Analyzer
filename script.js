// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 1500);
});

// ==========================
// DARK MODE
// ==========================

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    darkBtn.innerHTML =
        document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";
});

// ==========================
// ANDROID FACTS
// ==========================

const facts = [
"Android powers billions of devices worldwide.",
"Android is the world's most popular mobile OS.",
"Millions of apps are available on Android.",
"Android is used in education, business and healthcare.",
"Android helps people communicate instantly."
];

const factText = document.getElementById("factText");

document.getElementById("factBtn").onclick = () => {
    const random = Math.floor(Math.random()*facts.length);
    factText.innerText = facts[random];
};

// ==========================
// OTP VALIDATOR
// ==========================

const otpInput = document.getElementById("otpInput");
const otpResult = document.getElementById("otpResult");

otpInput.addEventListener("input", () => {
    otpResult.innerHTML = "";
});

document.getElementById("otpBtn").onclick = () => {

    const otp = otpInput.value.trim();

    const validOtp = /^[0-9]{6}$/;

    if(validOtp.test(otp)){

        otpResult.innerHTML =
        "<span style='color:green'>✅ Valid OTP Format</span>";

    }else{

        otpResult.innerHTML =
        "<span style='color:red'>❌ Invalid OTP Format</span>";

    }

    setTimeout(() => {

        otpInput.value = "";
        otpResult.innerHTML = "";

    }, 1000);

};

// ==========================
// APP LINK CHECKER
// ==========================

document.getElementById("linkBtn").onclick = () => {

    const link =
    document.getElementById("linkInput").value.trim();

    const result =
    document.getElementById("linkResult");

    const validLink =
    /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/.*)?$/;

    if(validLink.test(link)){

        result.innerHTML =
        "<span style='color:green'>✅ Valid Link</span>";

    }else{

        result.innerHTML =
        "<span style='color:red'>❌ Invalid Link</span>";

    }

    setTimeout(() => {

        document.getElementById("linkInput").value = "";
        result.innerHTML = "";

    }, 1000);

};

// ==========================
// BACK TO TOP
// ==========================

const topBtn = document.getElementById("topBtn");

window.onscroll = () => {

    if(document.documentElement.scrollTop > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

};

topBtn.onclick = () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};

// ==========================
// CATEGORY DATA
// ==========================

const categories = [

{
name:"Student",
image:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900",
description:"Students use Android mobiles for online classes, notes, AI tools, research and communication.",
advantages:"Easy learning, quick access to information and educational apps.",
disadvantages:"Distractions, gaming addiction and screen time.",
apps:["ChatGPT","Google Classroom","Google Drive","YouTube"],
links:[
"https://edu.google.com",
"https://classroom.google.com"
]
},

{
name:"Parent",
image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900",
description:"Parents use Android phones for communication, banking and family management.",
advantages:"Convenience and connectivity.",
disadvantages:"Online scams and misinformation.",
apps:["WhatsApp","Google Pay","YouTube"],
links:[
"https://pay.google.com",
"https://www.whatsapp.com"
]
},

{
name:"Farmer",
image:"https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900",
description:"Farmers use Android phones for weather updates and crop information.",
advantages:"Better planning and productivity.",
disadvantages:"Dependence on internet.",
apps:["Google Maps","Weather Apps"],
links:[
"https://farmer.gov.in",
"https://agriwelfare.gov.in"
]
},

{
name:"Teacher",
image:"https://images.unsplash.com/photo-1544717305-2782549b5136?w=900",
description:"Teachers use Android mobiles for online classes, attendance, sharing notes and communicating with students.",
advantages:"Easy teaching, digital classrooms, instant communication.",
disadvantages:"Internet dependency, screen fatigue.",
apps:["Google Classroom","Google Meet","Zoom","YouTube"],
links:[
"https://edu.google.com",
"https://classroom.google.com"
]
},

{
name:"Doctor",
image:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900",
description:"Doctors use Android phones for telemedicine, appointments and patient records.",
advantages:"Quick communication and better healthcare management.",
disadvantages:"Privacy concerns and device dependency.",
apps:["Google Meet","Zoom","Practo"],
links:[
"https://www.who.int",
"https://www.practo.com"
]
},

{
name:"Business Owner",
image:"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900",
description:"Business owners manage payments, sales, inventory and customer communication.",
advantages:"Improved productivity and digital transactions.",
disadvantages:"Cybersecurity risks.",
apps:["Google Pay","PhonePe","WhatsApp Business"],
links:[
"https://business.google.com",
"https://razorpay.com"
]
},

{
name:"Content Creator",
image:"https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900",
description:"Content creators use Android devices for video editing, content publishing and analytics.",
advantages:"Creative freedom and income opportunities.",
disadvantages:"Time pressure and competition.",
apps:["YouTube Studio","Canva","CapCut"],
links:[
"https://studio.youtube.com",
"https://www.canva.com"
]
},

{
name:"Senior Citizen",
image:"https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=900",
description:"Senior citizens use Android mobiles for communication, health apps and video calls.",
advantages:"Easy connectivity and healthcare access.",
disadvantages:"Learning difficulties.",
apps:["WhatsApp","YouTube","Google Maps"],
links:[
"https://www.whatsapp.com",
"https://www.google.com/maps"
]
},

{
name:"Engineer",
image:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
description:"Engineers use Android phones for project management and technical communication.",
advantages:"Mobility and productivity.",
disadvantages:"Information overload.",
apps:["Gmail","Google Drive","Microsoft Teams"],
links:[
"https://drive.google.com",
"https://teams.microsoft.com"
]
},

{
name:"Shop Owner",
image:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=900",
description:"Shop owners use Android devices for inventory management and digital payments.",
advantages:"Easy business management.",
disadvantages:"Dependence on technology.",
apps:["PhonePe","Google Pay","WhatsApp Business"],
links:[
"https://phonepe.com",
"https://pay.google.com"
]
},

{
name:"Police Officer",
image:"https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900",
description:"Police officers use Android phones for emergency communication and coordination.",
advantages:"Fast information sharing.",
disadvantages:"Security concerns.",
apps:["WhatsApp","Maps","Email"],
links:[
"https://www.interpol.int",
"https://www.google.com/maps"
]
},

{
name:"Driver",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
description:"Drivers use Android phones for navigation and route planning.",
advantages:"Time saving and better navigation.",
disadvantages:"Driving distractions.",
apps:["Google Maps","Uber Driver","Rapido"],
links:[
"https://maps.google.com",
"https://www.uber.com"
]
},

{
name:"Delivery Partner",
image:"https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900",
description:"Delivery partners use Android mobiles for tracking orders and navigation.",
advantages:"Efficient deliveries.",
disadvantages:"Battery dependency.",
apps:["Google Maps","Delivery Apps"],
links:[
"https://maps.google.com",
"https://www.swiggy.com"
]
},

{
name:"Software Developer",
image:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900",
description:"Developers use Android devices for testing apps and communication.",
advantages:"Remote productivity.",
disadvantages:"Constant notifications.",
apps:["GitHub","Slack","Gmail"],
links:[
"https://github.com",
"https://slack.com"
]
},

{
name:"Photographer",
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900",
description:"Photographers use Android mobiles for photography and editing.",
advantages:"Portable creative tools.",
disadvantages:"Storage limitations.",
apps:["Snapseed","Lightroom","Google Photos"],
links:[
"https://www.adobe.com",
"https://photos.google.com"
]
},

{
name:"Nurse",
image:"https://images.unsplash.com/photo-1584515933487-779824d29309?w=900",
description:"Nurses use Android devices for patient care coordination and communication.",
advantages:"Better healthcare support.",
disadvantages:"Device dependence.",
apps:["Google Meet","WhatsApp"],
links:[
"https://www.who.int",
"https://www.healthcareitnews.com"
]
},

{
name:"Lawyer",
image:"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900",
description:"Lawyers use Android phones for legal research and client communication.",
advantages:"Easy access to information.",
disadvantages:"Data security concerns.",
apps:["Gmail","Google Drive","Zoom"],
links:[
"https://www.legalserviceindia.com",
"https://drive.google.com"
]
},

{
name:"Government Employee",
image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900",
description:"Government employees use Android devices for administration and public services.",
advantages:"Improved efficiency.",
disadvantages:"Security risks.",
apps:["Email","Google Drive","Meet"],
links:[
"https://www.india.gov.in",
"https://www.digitalindia.gov.in"
]
},

{
name:"Homemaker",
image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
description:"Homemakers use Android mobiles for shopping, recipes and family communication.",
advantages:"Convenience and organization.",
disadvantages:"Excessive screen time.",
apps:["Amazon","Flipkart","YouTube"],
links:[
"https://www.amazon.in",
"https://www.flipkart.com"
]
},

{
name:"Journalist",
image:"https://images.unsplash.com/photo-1495020689067-958852a7765e?w=900",
description:"Journalists use Android phones for reporting, recording and publishing news.",
advantages:"Fast news gathering.",
disadvantages:"Information overload.",
apps:["X","YouTube","Google Docs"],
links:[
"https://news.google.com",
"https://docs.google.com"
]
}

];

// ==========================
// CATEGORY RENDER
// ==========================

const container =
document.getElementById("categoryContainer");

function renderCards(data){

container.innerHTML = "";

data.forEach(item => {

container.innerHTML += `

<div class="category-card">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>${item.description}</p>

</div>

`;

});

attachEvents(data);

}

renderCards(categories);

// ==========================
// SEARCH
// ==========================

document.getElementById("searchInput")
.addEventListener("keyup",(e)=>{

const value =
e.target.value.toLowerCase();

const filtered =
categories.filter(cat =>
cat.name.toLowerCase().includes(value)
);

renderCards(filtered);

});

// ==========================
// MODAL
// ==========================

function attachEvents(data){

const cards =
document.querySelectorAll(".category-card");

cards.forEach((card,index)=>{

card.addEventListener("click",()=>{

const item = data[index];

document.getElementById("modal").style.display="flex";

document.getElementById("modalImage").src =
item.image;

document.getElementById("modalTitle").innerText =
item.name;

document.getElementById("modalDescription").innerHTML =
"<h3>Description</h3><p>"+item.description+"</p>";

document.getElementById("modalAdvantages").innerHTML =
"<h3>Advantages</h3><p>"+item.advantages+"</p>";

document.getElementById("modalDisadvantages").innerHTML =
"<h3>Disadvantages</h3><p>"+item.disadvantages+"</p>";

document.getElementById("modalApps").innerHTML =
"<h3>Popular Apps</h3><p>"+item.apps.join(", ")+"</p>";

let linksHtml = "<h3>Useful Links</h3>";

item.links.forEach(link => {

linksHtml +=
`<a href="${link}" target="_blank">${link}</a><br>`;

});

document.getElementById("modalLinks").innerHTML =
linksHtml;

});

});

}

// ==========================
// CLOSE MODAL
// ==========================

document.getElementById("closeModal")
.onclick = () => {

document.getElementById("modal").style.display="none";

};
