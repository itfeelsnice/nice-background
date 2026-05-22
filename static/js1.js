
let div1 = document.querySelector("#div1");
let div2 = document.querySelector("#div2");
let divX = 0;
let divY = 0;
let grab = false;

function load1(){
    let get1 = localStorage.getItem("divXX") || [];
    let get2 = localStorage.getItem("divYY") || [];
    div1.style.left = get1;
    div1.style.top = get2;
}

load1();

document.addEventListener("mousemove", (e) =>{
    div2.style.left = e.clientX + "px";
    div2.style.top = e.clientY + "px";
});

div1.addEventListener("mousedown", (e) =>{
    grab = true;
    div1.classList.add("grab1");
    divX = e.clientX - div1.offsetLeft;
    divY = e.clientY - div1.offsetTop;
});

document.addEventListener("mousemove", (e) =>{
    if (grab === false){
        return;
    }
    let a = (e.clientX - divX) + "px";
    let b = (e.clientY - divY) + "px";
    console.log(a);
    div1.style.left = a;
    div1.style.top = b;
    localStorage.setItem("divXX", a);
    localStorage.setItem("divYY", b);
});

document.addEventListener("mouseup", (e) =>{
    grab = false;
    div1.classList.remove("grab1");
});




