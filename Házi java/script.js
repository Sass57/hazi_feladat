function letrehoz() {
    //Lépések, amit követhet:
    //Az üres DIV megkeresése. Ebbe tesszük majd a listát
    //Az <ol> elem (node) létrehozása
    //Behelyezés a DIV-be
    let kontener = document.getElementById("DIV_generalt_lista");
    let lista = document.createElement("ol");
    let darabszam = document.getElementById("elemek_szam").value;
    //Jöhetnek az <li> elemek
    //Hány elem van? Olvassuk ki!
    for (let i = 1; i <= darabszam; i++) {
        let li = document.createElement("li");
        li.textContent = "";
        lista.append(li);
    }
    //Egy listaelem létrehozása, utána az <ol> gyermekeként felvétel
    kontener.innerHTML = "";
    kontener.append(lista);
}



function szinez() {
    //nth-child() - hoz szükséges értékek beszerzése
    let nth_n = parseInt(document.getElementById("nth_n").value);
    let nth_elso = parseInt(document.getElementById("nth_first").value);
    let kivalasztottszin = document.getElementById("szinek_listaja").value;
    //Lekérjük azokn az <li> elemeknek a kollekcióját, amelyekre igaz a szelektor
    //Végigmegyünk minden elemen és a listában megadott színűre állítjuk a backgroundColor-t
    let osszesLi = document.getElementsByTagName("li");

    // Végigmegyünk az összes elemen
    for (let i = 0; i < osszesLi.length; i++) {

        let sorszam = i + 1;

        if (sorszam >= nth_elso && (sorszam - nth_elso) % nth_n === 0) {
            osszesLi[i].style.backgroundColor = kivalasztottszin;
        }
    }

}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}
