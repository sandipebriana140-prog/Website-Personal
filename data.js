const nama ="sandi pebriana";
let usia = 30;


function generateBiodata() {
    if(usia > 10 && usia < 17){ //false
        // INI ADALAH KONDISI PERTAMA
    console.log('anda remaja')
    } else { 
        // INI ADALAH JIKA KONDISI TIDAK TERPENUHI
    console.log ('anda dewasa')
    }
}

console.log(nama);
console.log(usia);

generateBiodata();