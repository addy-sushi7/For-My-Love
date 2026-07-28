// ❤️ Button Surprise

const loveBtn = document.getElementById("loveBtn");

loveBtn.addEventListener("click", () => {

    alert(`❤️ Hi Sushi ❤️

I made this little website just for you.

Every smile of yours brightens my day.

Thank you for being in my life.

Forever Yours,
Addy ❤️`);

});


// ❤️ Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (Math.random() * 20 + 15) + "px";

    heart.style.animationDuration = (Math.random() * 4 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 300);


// ❤️ Days Together Counter

const startDate = new Date("2025-08-22");

const today = new Date();

const diff = today - startDate;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

document.getElementById("daysTogether").innerHTML =
`${days} Days ❤️`;


// ❤️ Fade In Animation

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

sections.forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(60px)";

    section.style.transition="1s";

    observer.observe(section);

});


// ❤️ Gallery Zoom

const images = document.querySelectorAll(".gallery img");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        img.classList.toggle("active");

    });

});


// ❤️ Console Easter Egg

console.log("❤️ Forever Addy + Sushi ❤️");