---
date: Haziran – Aralık 2026
context: Kişisel proje
summary: Portföyünle ilgili soruları canlı fiyat, haber ve göstergelerle cevaplayan Türkçe bir Telegram botu. Yazdığı her fiyat ve yüzde, çektiği veriyle karşılaştırılır.
metric: "haber eşleşmelerinin doğru şirket ya da varlıkla ilgili olma oranı, eşleştirmeyi yeniden yazmadan önce ve yazdıktan sonra (tek günden 165 başlık)"
problem: Dil modeline hisse fiyatı sorarsan ezberden cevap verebilir. Talimatta bunu yasaklamak bir ricadır, garanti değildir. Bot ayrıca portföyle eşleştirdiği her haber için model çağrısı ödüyor ve bu eşleşmelerin yarıdan fazlası yanlıştı.
flow:
  - { step: "Soru sor", detail: "Telegram'da düz Türkçe" }
  - { step: "Araçları seç", detail: "Dokuz araç: fiyat, haber, gösterge, portföy" }
  - { step: "Veriyi çek", detail: "Hisse, kripto, döviz, altın, haber akışları" }
  - { step: "Cevabı yaz", detail: "İyi ve kötü senaryo, asla al ya da sat demez" }
  - { step: "Her sayıyı denetle", detail: "Bir kez düzelttirir, sonra uyarı ekler" }
chart:
  title: Doğru çıkan haber eşleşmeleri
  note: "165 başlık, 63 hisse ve başka varlık, bulunması gereken 34 doğru eşleşme. İlk sürüm bu 34 eşleşmenin %68'ini, şimdiki %91'ini buldu."
  bars:
    - İlk sürüm
    - Şimdiki sürüm
---

## Sayıları denetlemek

Kod, modele gösterilen bütün sayıları topluyor: araç sonuçları, portföy ve kullanıcının sorusu. Sonra cevaptaki her fiyat, yüzde, tutar ve RSI değerini bu kümede arıyor; yuvarlamayı ve Türkçe ya da İngilizce sayı yazımını hesaba katıyor. Karşılığı olmayan bir sayı varsa cevap bir kez, eksik sayılar belirtilerek modele geri gidiyor. Model yine dayanak gösteremezse kullanıcı hangi sayıların doğrulanamadığını görüyor.

Doğru sayının yanlış şeye yazılmasını yakalayamıyor. Örneğin bugünkü fiyat, 200 günlük ortalama diye yazılabilir. Testlerden biri bu sınırı kayda geçiriyor.

## Haberi portföyle eşleştirmek

İlk sürüm metni kelimelerin içinde bile arıyordu. Türkçede bu hemen ters gidiyor: ADA (Cardano) "kadar" kelimesinde, ETH "something" içinde, dolar ise "milyon dolarlık" anlaşma geçen her haberde bulunuyordu. Yeni kurallar tam kelimeyi eşliyor, Türkçe eklere izin veriyor ve dolar cinsinden bir tutarı, dolarla ilgili haberden ayırıyor.

## Bulduğum diğer hatalar

- "7/10" haber puanı 10 olarak okunuyordu.
- Portföy toplamı lirayla doları topluyordu.
- Puanlama çağrısı başarısız olursa haber görülmüş sayılıyor ve bir daha gelmiyordu.
- Yeni kurulum hiç cevap veremiyordu, çünkü Claude SDK'nın son sürümü botun gönderdiği bir ayarı artık kabul etmiyor.

Önceden hiç test yoktu. Şimdi 69 test var ve ağ bağlantısı ya da API anahtarı istemiyorlar.

## Sınırları

- Başlık testi küçük ve tek bir günü kapsıyor. Etiketleri Claude yazdı, benim daha kontrol etmem gerekiyor. Başlıkların yaklaşık yarısı kurallar yazılmadan önce görülmüştü.
- Sayı denetimi hazır cevaplarla test edildi. Gerçek modelde ne sıklıkta devreye girdiğini ölçmedim.
- Fiyatlar yaklaşık 15 dakika gecikebilir. Bot yatırım tavsiyesi vermez.
