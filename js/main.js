// chnage navbar styles on scroll
window.addEventListener('scroll' , ()=>{
    document.querySelector('nav').classList.toggle('window-scroll' , window.scrollY > 0)
})


// Show & Hide Faqs Answer
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
    faq.addEventListener('click' , ()=>{
        faq.classList.toggle('open');

// chanf=ge icon
        const icon = faq.querySelectorAll('.faq__icon i');
        if(icon.className === 'uil uil-plus'){
            icon.className ='uil uil-minus';
        }else{
            icon.className ='uil uil-plus';
        }

    })
});



// Start Swiper
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
        el: ".swiper-pagination",
        clickable: true,
        },
        // when window width is >= 600
        breakpoints:{
            600:{
                slidesPerView: 2 
            }
        }
    });
// End Swiper


// Start Media Queries 1024px  ==> show/hide nav menu 
    const menu = document.querySelector(".nav__menu");
    const openBtn = document.querySelector("#open-menu-btn");
    const closeBtn = document.querySelector("#close-menu-btn");

// Open
openBtn.addEventListener('click',()=>{
    menu.style.display= "flex";
    closeBtn.style.display="inline-block";
    openBtn.style.display="none";
})
// Close
closeBtn.addEventListener('click',()=>{
    menu.style.display= "none";
    closeBtn.style.display="none";
    openBtn.style.display="inline-block";
})
// End Media Queries 1024px


// 






// End Media Queries 1024px 
















