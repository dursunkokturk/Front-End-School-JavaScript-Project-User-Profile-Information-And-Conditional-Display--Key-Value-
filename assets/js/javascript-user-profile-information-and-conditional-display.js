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

// let userName = prompt("Adınızı Giriniz");
// let userAge = Number(prompt("Yaşınızı Giriniz"));
// let userAuthorityLevel = prompt("Yetki Seviyenizi Giriniz");

let userInformations = {
  name: userName,
  age: userAge,
  authorityLevel: userAuthorityLevel
}

let userAgeStatus;
let userAuthorityLevelStatus;

if (userInformations.age < 18) {
  userAgeStatus = "Reşit Değil";
} else if (userInformations.age >= 18 && userInformations.authorityLevel === "admin") {
  userAuthorityLevelStatus = "Yönetici Erişimi";
} else if (userInformations.age >= 18 && userInformations.authorityLevel === "editör") {
  userAuthorityLevelStatus = "Standart Erişim";
} else if (userInformations.age >= 18 && userInformations.authorityLevel === "user") {
  userAuthorityLevelStatus = "Standart Erişim";
} else {
  console.log("Geçersiz Yetki");
}

console.log(`Kullanıcı Adı : ${userName} Kullanıcı Yaşı: ${userAgeStatus} Kullanıcı Yetki Seviyesi : ${userAuthorityLevelStatus}`);