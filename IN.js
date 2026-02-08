// ظهور الأقسام
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
    sections.forEach(s => {
        if (s.getBoundingClientRect().top < window.innerHeight - 100) {
            s.classList.add('show');
        }
    });
});

// الرسالة السرية
function showMessage(){
    document.getElementById("secretMessage").classList.add("show");
}

// النجوم
const starsContainer = document.getElementById("starsContainer");
for(let i=0;i<120;i++){
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random()*100+"%";
    star.style.left = Math.random()*100+"%";
    star.style.backgroundColor = Math.random()<0.5?"yellow":"white";
    star.style.animationDelay = Math.random()*2+"s";
    starsContainer.appendChild(star);
}

// كتابة تدريجية + صوت
const loveText = document.getElementById("loveText");
const text = "أحبك زوجتي الحبيبة الغالية ❤️";
let i = 0;


window.addEventListener("scroll", ()=>{
    if(loveText.innerHTML==="" &&
       loveText.getBoundingClientRect().top < window.innerHeight - 100){

        // كتابة
        const type = setInterval(()=>{
            loveText.innerHTML += text[i];
            i++;
            if(i>=text.length) clearInterval(type);
        },120);

    }
});
