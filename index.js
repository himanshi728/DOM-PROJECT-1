var h5 = document.querySelector("h5")
var add = document.querySelector("#add")
var removeFriend = document.querySelector("#remove")

add.addEventListener("click", function(){
    h5.innerHTML ="Friends"
    h5.style.color = "green"
})

removeFriend.addEventListener("click", function(){
    h5.innerHTML = "Stranger"
    h5.style.color = "brown"
})