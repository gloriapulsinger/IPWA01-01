//Überprüft ob die Postleitzahl an den ersten beiden stellen mit der des Vereins übereinstimmt
const postalin = document.getElementById("postalcode");
const postaltext = document.getElementById("postalcor");
let postalcor = false;
postalin.addEventListener("input", function(){
    let postal = parseInt(postalin.value, 10);
    postal -= (postal % 1000); //
if (postal !== 12000){
    show(postaltext);
    postalcor = false;
}
else{
    hide(postaltext);
    postalcor = true;
}
});

//Datum auf ab morgen und max 60 tage beschränken
const minDate = new Date();
minDate.setDate(minDate.getDate() + 1);
const minString = minDate.toISOString().split('T')[0];

const maxDate = new Date();
maxDate.setDate(maxDate.getDate() + 61);
const maxString = maxDate.toISOString().split('T')[0];

const ddate = document.getElementById("ddate");
ddate.setAttribute("min", minString);
ddate.setAttribute("max", maxString);


//versteckt ein Element, falls d true ist handelt es sich um eien Flexbox und muss anders gezeigt werden
function hide (o, d=false){
    if(o) {
        if(d){
            o.classList.add("d-none");
        }
        o.style.display="none";
    }    
}

//zeigt Element
function show(o, d=false){
    if(o) {
        if(d){
             o.classList.remove("d-none");
        }
        o.style.display="block";
    } 
}

//Funktion die dafür sorgst, dass das übergebene Elment nicht merh requiered ist
function unreq(o){
    o.required=false;
}

function hasAllInput(name){
    for(const o of  name){
        if(!o.checkValidity()){
            return false;
        }
    }
    return true;
}

function hasInput(name){
    for(const o of  name){
        if(o.checkValidity()){
            return true;
        }
    }
    return false;
}
//Definiton aller benögter Elemente aus dem HTML-Code
const abholung = document.getElementById("abholung");
const stelle = document.getElementById("stelle");
const art = document.getElementById("art");
const krise = document.getElementById("krise");
const adresse = document.getElementById("adresse");
const datum = document.getElementById("datum");
const form = document.getElementById("formular");
const kleider = document.getElementsByClassName("kleider");
const index = document.getElementById("index");
const kleidernamen1 = ["ein Oberteil (Warmwetter)","ein Oberteil (Kaltwetter)","ein Unterteil (Warmwetter)", "ein Unterteil (Kaltwetter)","ein Paar Schuhe (Warmwetter)","ein Paar Schuhe (Kaltwetter)","eine Mütze","ein Schal","ein Hut", "ein Paar Handschuhe"];
const kleidernamen2 = ["Oberteile (Warmwetter)","Oberteile (Kaltwetter)","Unterteile (Warmwetter)","Unterteile (Kaltwetter)", "Paar Schuhe (Warmwetter)","Paar Schuhe (Kaltwetter)"," Mützen"," Schals", "Hüte","Paar Handschuhe"];
const dateweiter = [ddate,document.getElementsByName("time")[0], document.getElementsByName("time")[1], document.getElementsByName("time")[2]];
let abschluss =document.getElementById("abschluss");
let instelle = false;

const adresseinput = document.querySelectorAll("#adresse input");
const timeinput = document.getElementsByName("time");
const kriseinput = document.getElementsByName("krise");

const kleiderempty = document.getElementById("kleiderempty");
const kriseempty = document.getElementById("kriseempty");
const adresseempty =document.getElementById("adresseempty");
const datumempty = document.getElementById("datumempty");

const w1 = document.getElementById("w1");
const z1 = document.getElementById("z1");

const w2 = document.getElementById("w2");
const z2 = document.getElementById("z2");

const w3 = document.getElementById("w3");
const z3 = document.getElementById("z3");

const zres = document.getElementById("z5");
const regisbuttons = [document.getElementById("regis1"),document.getElementById("regis2") ];


//Auswahl für die Geschäftstelle oder Abholung zu Hause
abholung.addEventListener("click", function(){
    show(art, true);
    hide(index, true);
    hide(kleiderempty);
});

stelle.addEventListener("click", function(){
    show(art, true);
    hide(index, true);
    hide(kleiderempty);
    for (e of adresseinput){
        unreq(e);
    }
    unreq(ddate);
    for (e of timeinput){
        unreq(e);
    }
    instelle = true;
});

//sorgt dafür, dass der Bitte ausfüllen text verschindet wenn alles ausgefüllt ist
for (e of kleider){
    e.addEventListener("input", function(){
        hide(kleiderempty);
    });
}

for (k of kriseinput){
    k.addEventListener("input", function(){
        hide(kriseempty);
    });
} 

for(a of adresseinput){
    a.addEventListener("input", function(){
    if(hasAllInput(adresseinput) && postalcor){
       hide(adresseempty); 
    }
    });
}


for(d of dateweiter){
    d.addEventListener("input", function(){
    if(ddate.checkValidity() && timeinput[0].checkValidity()){
       hide(datumempty);
    }
})
}

w1.addEventListener("click", function(){
    let weiter = false;
    for (k of kleider){
        if(parseInt(k.value, 10)>0){
            weiter = true;
            break;
        }
    }

    if(weiter){
        show(krise, true);
        hide(art, true);
        hide(kriseempty);
        if (instelle){
            hide(w2);
        }
        else{
            hide(regisbuttons[0]);
        }
    }else{
        show(kleiderempty);
    }
});

z2.addEventListener("click", function(){
    show(art, true);
    hide(kleiderempty);
    hide(krise, true);
});

w2.addEventListener("click", function(){
    let weiter = false;

    if(kriseinput[0].checkValidity()){
        show(adresse, true);
        hide(krise, true);
        hide(adresseempty);
    }else{
        show(kriseempty);
    }
});

z3.addEventListener("click", function(){
    show(krise, true);
    hide(regisbuttons[0], false);
    hide(adresse, true);
});

w3.addEventListener("click", function(){
    if(hasAllInput(adresseinput) && postalcor){
        show(datum, true);
        hide(adresse, true);
        hide(datumempty);
    }else{
        show(adresseempty);
    }
});

z4.addEventListener("click", function(){
    hide(datum, true);
    show(adresse, true);
});

/*eingaben könenn noch einmal bearbeitet werden*/
zres.addEventListener("click", function(){
    hide(document.getElementById("ab"));
    if(instelle){
        show(formular, true);
        show(krise, true);
        hide(w2);
    }else{
        show(formular, true);
        show(datum, true);
    }
});

/*Überprüft beim Drücken des Registrieren-Buttons ob die auf der entsprechenden 
Seite stehenden Felder ausgefüllt sind*/
regisbuttons[0].addEventListener("click", function(event){
    if(!hasInput(kriseinput)){
        event.preventDefault();
            show(kriseempty);
    }
});

regisbuttons[1].addEventListener("click", function(event){
    if(!(ddate.checkValidity() && timeinput[0].checkValidity() && hasInput(kriseinput))){
        event.preventDefault();
        if(instelle){
            show(kriseempty);
        }else{
            show(datumempty);
        }
    } 
});

//zum sicheren anhängen von Text an die letzte Seite
function append(container, text){
    let div = document.createElement("div");
    div.textContent = text;
    container.appendChild(div);
}

form.addEventListener("submit", function(event){
    event.preventDefault();
    hide(formular, true);
    show(document.getElementById("ab"));
    abschluss.innerHTML="";
    let kltext="Es wurde(n) " ;
    let i;
    for(i=0; i < kleider.length; i++){
        if(parseInt(kleider[i].value) === 1){
            kltext +=kleidernamen1[i] + ", ";
        }else if(kleider[i].value > 1){
            kltext += kleider[i].value + " " + kleidernamen2[i] + ", ";
        }
    }

    kltext = kltext.slice(0,-2) + " registiert.";
    append(abschluss, kltext);

    let kriseneingabe = document.querySelector('input[name="krise"]:checked').value;
    let krtext = "Deine Spende wird ins " + kriseneingabe + " versendet. ";
    append(abschluss, krtext);

    if(!instelle){
        let datumseingabe = document.querySelector('input[name="time"]:checked').value;

        let dtext = "Sie wird am " + ddate.value + " zwischen " + datumseingabe + " abgeholt. ";
        append(abschluss, dtext);

        let atext = "Die Abholadresse lautet " + adresseinput[2].value + adresseinput[3].value 
        atext += ", " + adresseinput[4].value + " " + adresseinput[5].value + ". ";
        append(abschluss, atext);

        let ttext = "Du wirst eine halbe Stunde bevor wir kommen unter " + adresseinput[6].value +" kontaktiert."
        append(abschluss, ttext);
    }
});
