const menuIcon = document.getElementById("menuIcon");
const navs = document.querySelector(".main_header nav ul");


menuIcon.addEventListener("click", function() {

    if (navs.style.right === '0%' || navs.style.right === '') {
        navs.style.right = '-100%';
    } 
    else {
        navs.style.right = '0%';
    }
   
});



function dropImages(){
    const dropImage = document.getElementById("dropImage");
    const inputFile = document.getElementById("input_file");
    const imgView = document.getElementsByClassName("img_view");
    const dropImage2 = document.getElementById("dropImage2");
    const inputFile2 = document.getElementById("input_file2");
    const imgView2 = document.getElementsByClassName("img_view2");

    inputFile.addEventListener("change", uploadImage);

    function uploadImage() {
        let imgURL = URL.createObjectURL(inputFile.files[0]);
        dropImage.style.backgroundImage = `url(${imgURL})`;
        dropImage.textContent = "";
        dropImage.style.border = 0;

    };

    dropImage.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    dropImage.addEventListener("drop", (e) => {
        e.preventDefault();

        inputFile.files = e.dataTransfer.files
        uploadImage();
    });


    inputFile2.addEventListener("change", uploadImage2);

    function uploadImage2() {
        let imgURL = URL.createObjectURL(inputFile2.files[0]);
        dropImage2.style.backgroundImage = `url(${imgURL})`;
        dropImage2.textContent = "";
        dropImage2.style.border = 0;
    };

    dropImage2.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    dropImage2.addEventListener("drop", (e) => {
        e.preventDefault();

        inputFile2.files = e.dataTransfer.files
        uploadImage2();
    });
};

dropImages();