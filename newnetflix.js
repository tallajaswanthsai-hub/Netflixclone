const scrollcontainer=document.querySelector(".scroll");






 function right(){
scrollcontainer.scrollBy({left:300,behavior:"smooth"});
 }

 function left(){
scrollcontainer.scrollBy({left:-300,behavior:"smooth"});
 }