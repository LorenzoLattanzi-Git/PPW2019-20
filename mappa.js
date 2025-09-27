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
















//al click visualizza l'immagine relativa
function gestoreClick () {
	try{
		var nodoImgcomp = document.createElement("img");
		nodoImgcomp.src = immag[this.id];	
		nodoElementi.replaceChild(nodoImgcomp, nodoElementi.firstChild);
		/*window.scrollTo(0,5000);*/
	} catch (e) {
		alert("gestoreClick" + e);
}}

var immag={};
var nodoA;
var nodoB;
var nodoC;
var nodoD;
var nodoE;
var nodoF;
var nodoG;
 
function gestoreload() {
	try{
		
		
		
		nodoMenu = document.getElementById("menu");
		NodoApriMenu = document.getElementById("apriMenu");
		NodoApriMenu.onclick = gestoreMenu;
		NodoChiudiMenu = document.getElementById("chiudiMenu");
		NodoChiudiMenu.onclick = gestoreMenu;
		
		
		immag={
			A : "img/mappa/valentine.jpg",
			B : "img/mappa/Annesburg.jpg",
			C : "img/mappa/Lagras.jpg",
			D : "img/mappa/Mount_Hagen.png",
			E : "img/mappa/Rhodes.jpg",
			F : "img/mappa/Saint_Denis.jpg",
			G : "img/mappa/Strawberry.png",
			}
		
		nodoA=document.getElementById("A");
		nodoB=document.getElementById("B");
		nodoC=document.getElementById("C");
		nodoD=document.getElementById("D");
		nodoE=document.getElementById("E");
	    nodoF=document.getElementById("F");
		nodoG=document.getElementById("G");
		
		nodoElementi=document.getElementById("showimg");
		
		nodoA.onclick=gestoreClick;
		nodoB.onclick=gestoreClick;
		nodoC.onclick=gestoreClick;
		nodoD.onclick=gestoreClick;
		nodoE.onclick=gestoreClick;
		nodoF.onclick=gestoreClick;
		nodoG.onclick=gestoreClick;
		
	} catch (e) {
		alert("gestoreload" + e);
	}
}
window.onload=gestoreload;