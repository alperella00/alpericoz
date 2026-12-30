---
date: Kasım 2026
context: Kişisel proje
summary: Birlikte İngilizce pratik yapan küçük gruplar için sesli koç. Ortak ses akışını dinler, kimin nasıl konuştuğunu anlar ve kendisine seslenildiğinde kişiye ismiyle cevap verir.
metric: gerçek toplantı kayıtlarındaki temiz konuşmaların, üç kişi arasından doğru kişiyle eşleşme oranı
problem: Sesli asistanlar tek kişiyle konuşmak için yapılıyor. Grup içinde ise koçun az önce kimin konuştuğunu, o cümlenin kendisine söylenip söylenmediğini ve ne zaman susacağını bilmesi gerekiyor. Pulsar bunların hepsine, konuşma modeli devreye girmeden önce, dizüstü bilgisayarda karar veriyor.
flow:
  - { step: "Konuşmayı bul", detail: "Ses etkinliği algılama, kaydı konuşma sıralarına böler" }
  - { step: "Konuşanı tanı", detail: "Ses parmak izi kullanır, emin değilse \"bilinmiyor\" der" }
  - { step: "Yazıya dök", detail: "Dizüstünde çalışır, canlıda konuşma başına yaklaşık 1 sn" }
  - { step: "Bana mı söylendi?", detail: "İsim, devam cümlesi ve soru kuralları" }
  - { step: "Koç notu yaz", detail: "Kim konuşuyor, sesi nasıl, ne söyledi" }
  - { step: "Sesli cevap ver", detail: "Gemini Live ismiyle cevap verir" }
chart:
  title: "Doğru kişiyle eşleşen konuşmalar, en kolay testten en zora"
  note: AMI toplantı kayıtları, sesi tanıtılmış üç kişi. İlk iki satır en yakın eşleşmeyi sayıyor. Son satırda sistem "bilinmiyor" da diyebiliyor ve konuşmaların %27'sinde öyle dedi; %8,4'üne ise yanlış isim verdi.
  bars:
    - "2 sn ve üzeri, tek kişilik, sistemin bulduğu konuşmalar"
    - Referanstan kesilen temiz konuşmalar
    - "Sistemin bulduğu bütün konuşmalar, uçtan uca"
---

## Gerçek seslerle ölçüldü

Her aşama gerçek insan kayıtlarıyla test edildi: AMI toplantıları, LibriSpeech ve benim sesim. Hızlı denemelerde bile yapay ses kullanmadım. Yukarıdaki grafikteki fark böyle ortaya çıktı. Temiz seste ölçülen bir sayı, insanların birbirinin sözünü kestiği gerçek bir sohbet hakkında pek bir şey söylemiyor.

## Ne işe yaramadı

- **Hız.** Cevap, kişi sustuktan 2,0 ile 2,8 saniye sonra başlıyor. Hedefim 1,5 saniyeydi.
- **Üst üste konuşma.** Birden fazla kişinin konuştuğu sıralarda, 48 yanlış ismin 45'i iki kişi aynı anda konuşurken verildi.
- **Modelden yavaşlamasını istemek.** Koç notu, zorlanan biri için yaklaşık %25 daha yavaş konuşma istiyor. Cevap ancak %7 kadar yavaşladı.
- **Yabancılar.** Sesini hiç tanıtmamış biri, yaklaşık %10 ihtimalle gruptan biri sanılıyor.

## Gizlilik

Ses parmak izi biyometrik veridir, bu yüzden bellekte kalır ve diske hiç yazılmaz. Günlükte konuşma metni değil, olaylar ve sayılar tutulur. Bilgisayardan yalnızca Pulsar'a söylenen konuşmalar çıkar.

## Şu anki durum

Pulsar, gerçek zamanlı oynatılan kayıtlarla çalışıyor. Sırada canlı mikrofon ve düzgün bir ses tanıtma adımı var.
