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
var nodoA2;
var nodoB2;
var nodoC2;
var nodoD2;
var nodoE2;
var nodoF2;
var nodoG2;
var nodoH2;
var nodoI2;
var nodoL2;
var nodoM2;
var nodoN2;
var nodoO2;
var nodoP2;
var nodoQ2;
var nodoR2;
var nodoS2;
var nodoT2;
var nodoU2;
var nodoV2;
var nodoW2;
var nodoX2;
var nodoY2;























 
function gestoreload() {
	try{
		
		
		
		nodoMenu = document.getElementById("menu");
		NodoApriMenu = document.getElementById("apriMenu");
		NodoApriMenu.onclick = gestoreMenu;
		NodoChiudiMenu = document.getElementById("chiudiMenu");
		NodoChiudiMenu.onclick = gestoreMenu;
		
		
		immag={
			A2 : "img/galleria/abigail.png",
			B2 : "img/galleria/arthur.jpg",
			C2 : "img/galleria/bill.png",
			D2 : "img/galleria/charles.png",
			E2 : "img/galleria/dutch.png",
			F2 : "img/galleria/hosea.png",
			G2 : "img/galleria/jack.png",
		    H2 : "img/galleria/javier.png",
			I2 : "img/galleria/john.png",
			L2 : "img/galleria/josiah.png",
			M2 : "img/galleria/karen.png",
			N2 : "img/galleria/lenny.png",
			O2 : "img/galleria/strauss.png",
			P2 : "img/galleria/mary-beth.png",
			Q2 : "img/galleria/micah.png",
			R2 : "img/galleria/molly.png",
			S2 : "img/galleria/pearson.png",
		    T2 : "img/galleria/swanson.png",
			U2 : "img/galleria/sadie.png",
			V2 : "img/galleria/sean.png",
			W2 : "img/galleria/susan.png",
			X2 : "img/galleria/tilly.png",
			Y2 : "img/galleria/uncle.png",
			
			}
		
		nodoA2=document.getElementById("A2");
		nodoB2=document.getElementById("B2");
		nodoC2=document.getElementById("C2");
		nodoD2=document.getElementById("D2");
		nodoE2=document.getElementById("E2");
	    nodoF2=document.getElementById("F2");
		nodoG2=document.getElementById("G2");
		nodoH2=document.getElementById("H2");
		nodoI2=document.getElementById("I2");
		nodoL2=document.getElementById("L2");
		nodoM2=document.getElementById("M2");
		nodoN2=document.getElementById("N2");
		nodoO2=document.getElementById("O2");
		nodoP2=document.getElementById("P2");
		nodoQ2=document.getElementById("Q2");
		nodoR2=document.getElementById("R2");
		nodoS2=document.getElementById("S2");
		nodoT2=document.getElementById("T2");
		nodoU2=document.getElementById("U2");
		nodoV2=document.getElementById("V2");
		nodoW2=document.getElementById("W2");
		nodoX2=document.getElementById("X2");
		nodoY2=document.getElementById("Y2");
		
		
		
		nodoElementi=document.getElementById("spazioimggang");
		
		nodoA2.onclick=gestoreClick;
		nodoB2.onclick=gestoreClick;
		nodoC2.onclick=gestoreClick;
		nodoD2.onclick=gestoreClick;
		nodoE2.onclick=gestoreClick;
		nodoF2.onclick=gestoreClick;
		nodoG2.onclick=gestoreClick;
		nodoH2.onclick=gestoreClick;
		nodoI2.onclick=gestoreClick;
		nodoL2.onclick=gestoreClick;
		nodoM2.onclick=gestoreClick;
		nodoN2.onclick=gestoreClick;
		nodoO2.onclick=gestoreClick;
		nodoP2.onclick=gestoreClick;
		nodoQ2.onclick=gestoreClick;
		nodoR2.onclick=gestoreClick;
		nodoS2.onclick=gestoreClick;
		nodoT2.onclick=gestoreClick;
		nodoU2.onclick=gestoreClick;
		nodoV2.onclick=gestoreClick;
		nodoW2.onclick=gestoreClick;
		nodoX2.onclick=gestoreClick;
		nodoY2.onclick=gestoreClick;
		

		
	} catch (e) {
		alert("gestoreload" + e);
	}
}
window.onload=gestoreload;