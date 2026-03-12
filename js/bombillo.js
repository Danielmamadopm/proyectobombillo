const $cambiarInterruptor = document.getElementById("")
const $cambiarFoco =document.getElementById("cambiarFoco")
const $switch = document.querySelector(".switch")

function cambiarImagenes(){
    if($cambiarFoco.src.match("assets/encendido-1png")&& $cambiarInterruptor.src.match("assests/on-origin.png")){
       $cambiarFoco.src = "assest/apagado-1.png";
        }else{  
         $cambiarFoco.src = "assets/encendido-1.png";
         $cambiarInterruptor.src="assest/on-or.png";

    }
}

$switch.addEventListener("click",cambiarImagenes);





