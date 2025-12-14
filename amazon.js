const imgs=document.querySelectorAll(".header-slider ul img");
const prev_btn=document.querySelector(".control-prev");
const next_btn=document.querySelector(".control-next");


let n=0;
 function  changeslide(){
    for(let i=0;i<imgs.length;i++){
    imgs[i].style.display='none';
} 
imgs[n].style.display='block';
}



prev_btn.addEventListener('click',(e)=>{
    if(n>0){
        n--;
    }else{
        n=imgs.length-1;
    }
    changeslide();
});

next_btn.addEventListener('click',(e)=>{
    if(n<imgs.length-1){
        n++;
    }else{
        n=0;
    }
    changeslide();
});




let buttons = document.querySelectorAll('button')
let sideNavbar = document.getElementById('sideBar')
buttons[0].addEventListener('click', ()=>{
    buttons[1].style.display = 'flex'
    buttons[0].style.display = 'none'
    sideNavbar.style.display = 'flex'
})

buttons[1].addEventListener('click', ()=>{
    buttons[1].style.display = 'none'
    buttons[0].style.display = 'flex'
    sideNavbar.style.display = 'none'
})


// function getData(getId,callback){
//     setTimeout(()=>{
//         console.log(getId);
//         if(callback){
//             callback();
//         }
//     },3000)
// }

// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     })
// })

    const images = document.querySelectorAll(".header-img");
    let currentIndex = 0;

    function showSlide(index) {
        images.forEach((img, i) => {
            img.style.display = i === index ? "block" : "none";
        });
    }

    // Initial display
    showSlide(currentIndex);

    // Callback hell version
    function startSlider() {

        setTimeout(function() {
            currentIndex = (currentIndex + 1) % images.length;
            showSlide(currentIndex);

            setTimeout(function() {
                currentIndex = (currentIndex + 1) % images.length;
                showSlide(currentIndex);

                setTimeout(function() {
                    currentIndex = (currentIndex + 1) % images.length;
                    showSlide(currentIndex);

                    setTimeout(function() {
                        currentIndex = (currentIndex + 1) % images.length;
                        showSlide(currentIndex);

                        setTimeout(function() {
                            currentIndex = (currentIndex + 1) % images.length;
                            showSlide(currentIndex);

                            setTimeout(function() {
                                currentIndex = (currentIndex + 1) % images.length;
                                showSlide(currentIndex);

                                // Repeat the loop (recurse)
                                startSlider();

                            }, 3000);
                        }, 3000);
                    }, 3000);
                }, 3000);
            }, 3000);
        }, 3000);
    }

    startSlider();

