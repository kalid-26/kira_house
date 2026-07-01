// function menuNavigations(){
//     const navs = document.querySelector("#navigations");
//     let navIcon = document.querySelector("#menuIcon");

//     navIcon.addEventListener("click", function(){
//         navIcon.classList.toggle('active');
//         navs.classList.toggle('active');
//     });
    
//     document.querySelectorAll("#navigations a").forEach(link => {
//         link.addEventListener("click", function() {
//             navIcon.classList.remove('active');
//             navs.classList.remove('active');
//         });
//     });
// };



const menuIcon = document.getElementById("menuIcon");
const navs = document.getElementById("navigations");


menuIcon.addEventListener("click", function() {

    if (navs.style.right === '0%' || navs.style.right === '') {
        navs.style.right = '-100%';
    } 
    else {
        navs.style.right = '0%';
    }
   
});


// menuNavigations();


