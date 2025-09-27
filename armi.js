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






//va alla pagina seguente
function gestoreClickAvanti () {
 try {
	if (indicePagine == 6) {
		return;
	} else {
		cambiaPagina(+1);
	}
 } catch ( e ) {
 alert ("gestoreClickAvanti" + e);
 }
}

//va alla pagina precedente
function gestoreClickIndietro () {
 try {
	if (indicePagine == 0) {
		return;
	}
	cambiaPagina(-1);
 } catch ( e ) {
 alert ("gestoreClickIndietro" + e);
 }
}

//cerca la pagina con l'indice esatto
function cambiaPagina (x) {
 try {
	indicePagine += x;
	if (indicePagine == Num_foto) {
		indicePagine = 0;
	}
	nodoPagine.setAttribute("src", armi[indicePagine]);
 } catch ( e ) {
 alert ("cambiaPagina" + e);
 }
}

const Num_foto = 7;
var armi = [];
var nodoPagine;
var nodoAvanti;
var nodoIndietro;





function gestoreLoad(){
	try{
		nodoMenu = document.getElementById("menu");
		NodoApriMenu = document.getElementById("apriMenu");
		NodoApriMenu.onclick = gestoreMenu;
		NodoChiudiMenu = document.getElementById("chiudiMenu");
		NodoChiudiMenu.onclick = gestoreMenu;
		
 
 nodoAvanti = document.getElementById("avanti");
 nodoIndietro = document.getElementById("indietro");
 nodoPagine = document.getElementById("pagine");
 
 nodoAvanti.onclick = gestoreClickAvanti;
 nodoIndietro.onclick = gestoreClickIndietro;
 
	for (var i = 0; i < Num_foto; i++) {
			var nomePagina ="img/armi/armiprova" + i + ".jpg";
			armi.push(nomePagina);
	 }
	indicePagine = 0;
	cambiaPagina(0);
	 

	}catch(e){
		alert("gestoreLoad" + e);
	}
}

window.onload = gestoreLoad;


