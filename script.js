const images = [
"https://picsum.photos/id/1018/600/400",
"https://picsum.photos/id/1011/600/400",
"https://picsum.photos/id/1025/600/400",
"https://picsum.photos/id/1043/600/400",
"https://picsum.photos/id/1031/600/400",
"https://picsum.photos/id/237/600/400"
];

let currentIndex = 0;

function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display="flex";
    document.getElementById("lightbox-img").src=images[index];
}

function closeLightbox(){
    document.getElementById("lightbox").style.display="none";
}

function changeImage(step){
    currentIndex += step;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src = images[currentIndex];
}

function filterImages(category){
    let items = document.querySelectorAll(".gallery-item");

    items.forEach(item => {
        if(category === "all"){
            item.style.display="block";
        }
        else if(item.classList.contains(category)){
            item.style.display="block";
        }
        else{
            item.style.display="none";
        }
    });
}

