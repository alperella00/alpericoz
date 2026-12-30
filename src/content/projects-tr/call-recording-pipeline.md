---
date: Kasım 2026
context: Tek başıma yaptığım proje
summary: Türkçe çağrı merkezi kayıtlarını randevuya ve şikâyet kaydına çevirir. Aynı anda birden fazla şirkete hizmet verir, bir servis çöktüğünde çağrı kaybetmez.
metric: çağrı, çalışma ortasında bütün worker'lar kapatılıp yeniden başlatıldıktan sonra tamamlandı; çift randevu oluşmadı
problem: Sistem sesi yazıya çeviren servise, bir dil modeline ve müşterinin CRM'ine bağlı; üçü de ara sıra hata veriyor. Böyle bir anda çağrı kaybolmamalı, bir cevap yolda kayboldu diye müşteriye iki randevu da açılmamalı.
flow:
  - { step: "Çağrıyı sıraya al", detail: "Aynı kayıt tekrar yüklenirse ilkine bağlanır" }
  - { step: "Yazıya dök", detail: "Temsilci ve arayan ayrı kanallarda" }
  - { step: "Kişisel veriyi maskele", detail: "İsim, telefon, kart ve kimlik numaraları" }
  - { step: "Talebi çıkar", detail: "Görüşme, şikâyet, ikisi birden ya da hiçbiri" }
  - { step: "CRM'e yaz", detail: "Her çağrıya tek randevu" }
---

## Bilerek bozmak

Bir betik bütün sistemi, zaman aşımına uğrayan, hata dönen ve cevap kaybeden bir CRM'e karşı başlatıyor. Sonra her seferinde bir şeyi daha bozuyor ve ardından bütün çağrıları kontrol ediyor.

| Ne bozuldu | Ne oldu |
|---|---|
| Üç worker'dan ikisi kapatıldı, biri CRM'e yazarken | 21/21 tamamlandı, tekrar yok |
| 12 çağrı bitmemişken bütün worker'lar kapatıldı | Yeniden başlatınca 21/21, tekrar yok |
| CRM yarı yolda durduruldu | 13 çağrı, nedeni kaydedilerek durdu; devam ettirince 21/21 |
| Ses tanıma anahtarı 5 çağrıdan sonra çalışmadı | 15 çağrı durdu; devam ettirince tam o 15 çağrı işlendi |
| Bizim veritabanı silindi, CRM kaldı | Hiçbir randevu iki kez açılmadı |

## Çift randevuyu nasıl önlüyor

Her CRM isteği, gönderilmeden önce bir idempotency anahtarıyla birlikte veritabanına kaydediliyor. Worker kapanırsa ya da cevap kaybolursa bir sonraki deneme aynı içeriği aynı anahtarla gönderiyor, CRM de bunun aynı istek olduğunu anlıyor.

## Şirketleri birbirinden ayırmak

Ayrım yalnızca uygulama kodunda değil, PostgreSQL'de satır düzeyinde güvenlikle sağlanıyor. Şirket belirtilmemişse sorgu hiçbir şey döndürmüyor. API'nin kendi veritabanı rolü ham konuşma metinlerini okuyamıyor.

## Sınırları

- Metinde yazıyla geçen telefon numaraları henüz maskelenmiyor.
- Dil modeli olmadan çalışan kural tabanlı yedek, alışılmadık biçimde söylenen talepleri kaçırıyor.

Kayıtlar özel bir şirkete ait olduğu için repoda yok. Projede 187 test var.
