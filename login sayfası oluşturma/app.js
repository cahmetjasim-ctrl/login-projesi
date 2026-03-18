let kullanici = "ahmet";
let sifre = "6884";

let girilenAd = prompt("kullanıcı adını girermisin");
let girilenSifre = prompt("Şifreyi gir");

if(girilenAd === kullaniciAdi && girilenSifre){
    console.log("giriş başarılı");
} else {
    console.log("hatalı sifre");
}