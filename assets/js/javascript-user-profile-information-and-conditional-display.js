/*

Kullanıcı Profil Bilgisi ve Koşullu Gösterim (Object Key–Value)

Kullanıcıdan aşağıdaki bilgileri prompt ile alınız:

    Ad
    Yaş
    Rol (admin, editor, user)

Bu bilgileri bir object içinde saklayınız.

Kurallar:

Eğer kullanıcının yaşı 18’den küçükse

    → "Reşit değil"

Eğer yaşı 18 veya büyükse:

    Rolü admin ise → "Yönetici erişimi"
    Diğer roller için → "Standart erişim"

Sonucu console'da yazdırınız.

*/

let userName = prompt("Adınızı Giriniz");
let userAge = Number(prompt("Yaşınızı Giriniz"));
let userAuthorityLevel = prompt("Yetki Seviyenizi Giriniz (admin / editör / user)");

let userInformations = {
  name: userName,
  age: userAge,
  authorityLevel: userAuthorityLevel
}

let userAuthorityLevelStatus;

if (userInformations.age < 18) {
  userAuthorityLevelStatus = "Reşit Değil";
} else if (userInformations.authorityLevel === "admin") {
  userAuthorityLevelStatus = "Yönetici Erişimi";
} else {
  userAuthorityLevelStatus = "Standart Erişim";
}

console.log(`Kullanıcı Adı : ${userInformations.name} Kullanıcı Yaşı: ${userInformations.age} Kullanıcı Yetki Seviyesi : ${userAuthorityLevelStatus}`);