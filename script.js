
function submit(){
    let ssc = Number(document.getElementById("ssc").value);
    let gc = Number(document.getElementById("gc").value);
    let qaa = Number(document.getElementById("qaa").value);
    let total = ssc + gc + qaa;
   
   
    let ssc2 = Number(document.getElementById("ssc2").value);
    let gc2 = Number(document.getElementById("gc2").value);
    let qaa2 = Number(document.getElementById("qaa2").value);
    let total2 = ssc2 + gc2 + qaa2;
   

    let ssc3 = Number(document.getElementById("ssc3").value);
    let gc3 = Number(document.getElementById("gc3").value);
    let qaa3 = Number(document.getElementById("qaa3").value);
    let total3 = ssc3 + gc3 + qaa3;


    let ranking_of_ctnt1 = 3;
    let ranking_of_ctnt2 = 3;
    let ranking_of_ctnt3 = 3;

    if (total == total2) {
        ranking_of_ctnt1 -= 0
    }
    else if (total > total2) {
        ranking_of_ctnt1 -= 1
    }

    if (total == total3) {
        ranking_of_ctnt1 -= 0
    }
    else if (total > total3) {
        ranking_of_ctnt1 -= 1
    }

    if (total2 == total) {
        ranking_of_ctnt2 -= 0
    }
    else if (total2 > total) {
        ranking_of_ctnt2 -= 1
    }

    if (total2 == total3) {
        ranking_of_ctnt2 -= 0
    }
    else if (total2 > total3) {
        ranking_of_ctnt2 -= 1
    }

    if (total3 == total2) {
        ranking_of_ctnt3 -= 0
    }
    else if (total3 > total2) {
        ranking_of_ctnt3 -= 1
    }
    if (total3 == total) {
        ranking_of_ctnt3 -= 0
    }
    else if (total3 > total) {
        ranking_of_ctnt3 -= 1
    }


    console.log("total score for contestant number 1:",total,"Rank No",ranking_of_ctnt1);
    console.log("total score for contestant number 2:",total2,"Rank No",ranking_of_ctnt2);
    console.log("total score for contestant number 3:",total3,"Rank No",ranking_of_ctnt3);
         
} 