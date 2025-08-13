var sidenav = document.getElementById("sidenav")
var icons = document.getElementById("icons")
var closenav = document.getElementById("closenav")

icons.addEventListener("click", function () {
    sidenav.style.left = 0
})

closenav.addEventListener("click", function () {
    sidenav.style.left = "-50%"
})



var count = 0

var maxcount = 4

var prev = document.getElementById("prev");
var next = document.getElementById("next");

prev.addEventListener("click", () => {
    count--;
    if(count ==-1){
        count = maxcount-1
    }
    document.getElementById("img").src = "Images/img_"+ count +".jpg";
});

next.addEventListener("click", () => {
    count++;
    if(count == maxcount){
        count=0;
    }
    document.getElementById("img").src = "Images/img_"+ count +".jpg";
});

