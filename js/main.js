let menu = document.querySelector('.fa-bars');
let navList = document.querySelector('.navlist');

menu.onclick = () => {
    navList.classList.toggle("open");
    menu.classList.toggle("fa-xmark");
}

const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    header.classList.toggle("sticky", window.scrollY > 60 );
})



const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
    faq.addEventListener("click", () => {
        if(faq.classList.contains("active")){
            faq.classList.remove("active");
        } else{
            faq.classList.add("active");
        }
    })
});