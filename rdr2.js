//Menu

function gestoreMenu (event) {
	try {
		if (this.id == "apriMenu") {
			nodoMenu.style.width = "250px";
		} else {
			nodoMenu.style.width = "0";
		}
	} catch ( e ) {
		alert("gestoreMenu " + e);
	}
}



var nodoMenu;
var NodoApriMenu;
var NodoChiudiMenu;








function gestoreLoad(){
	try{
		nodoMenu = document.getElementById("menu");
		NodoApriMenu = document.getElementById("apriMenu");
		NodoApriMenu.onclick = gestoreMenu;
		NodoChiudiMenu = document.getElementById("chiudiMenu");
		NodoChiudiMenu.onclick = gestoreMenu;
		
 
	 

	}catch(e){
		alert("gestoreLoad" + e);
	}
}

window.onload = gestoreLoad;


