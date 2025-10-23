function ini_alert (){
    alert("Hajimemaste")
}

function ini_cona (){
    var name=confirm("YOU BE MY GIRLFRIEND")
    if (name==true) {
        document.write("HOREEEEEEE")
    } else {
        document.write("NT GUYS")
    }
}

function ini_prompt(){
    var name=prompt("Masukan Nama Lengkap Anda")
    if (name!=null && name !="") {
        document.write("Selamat Datang "+ name)
    } else {
        
    }
}

var buah = ["Durian", "Rambutan", "Thelima"];
// buah.push("Lengkeng"); //nambah element di akhir
// buah.pop(); //menghapus elemen di akhir
// buah.unshift("Apel"); //nambah element di awal
// buah.shift(); //menghapus element awal
// buah.reverse();
document.write(buah.indexOf("Durian"));

var person = new Object();
person.nama = " |K-kaii ";
person.kelas = "| IF B 2024 |";
person.umur = " 19 |";

document.write(person.nama);
document.write(person.kelas);
document.write(person.umur);


let lampuNyala = false;

function inilampu(){
    const lampu = document.getElementById("lampu");
    const tombol = document.getElementById("tombol");

}

if (!lampuNyala) {
    lampu.src="lampunyala.png" 
    tombol.innerText = "matikan lampu"
    tombol.classlist.remove ("on")
    lampuNyala=true;
    
}

