---
date: Mart – Aralık 2026
context: Kişisel proje
summary: Ay bütçe aşımına gidiyorsa ve para ne zaman bitecekse kullanıcıya haber verir. Kararı, kişinin önceki aylarına bakan kod verir. Model yalnızca mesajı yazar.
metric: "bütçesini aşmayan aylarda yanlış alarm oranı, gerçek banka hesaplarında test etmeden önce ve ettikten sonra. Şimdi aşımların üçte birini zamanında yakalıyor."
problem: Çok sık uyaran bütçe uygulaması sessize alınır, geç uyaran da işe yaramaz. İlk sürümüm son iki günde paranın ne hızla çıktığına bakıyordu ve kendi altı test senaryosundan geçti. Sonra onu gerçek banka hesaplarında çalıştırdım, neredeyse her ay alarm verdi.
flow:
  - { step: "Geçmiş aylara bak", detail: "Bugünkü tarihten sonra genelde ne harcanmış?" }
  - { step: "Riski puanla", detail: "Yedi girdili lojistik regresyon" }
  - { step: "Karar ver", detail: "Mesaj yok, uyarı ya da kritik" }
  - { step: "Mesajı yaz", detail: "Dil modeli yalnızca cümleleri kurar" }
  - { step: "Sayıları denetle", detail: "Bir kez düzelttirir, olmazsa hazır metni kullanır" }
  - { step: "Bir kez gönder", detail: "Yalnızca kritik olursa tekrar" }
chart:
  title: Bütçesini aşmayan aylarda yanlış alarm (düşük olması iyi)
  note: "Daha az alarm, daha az aşım yakalamak da demek. İlk sürüm neredeyse her ay uyardığı için aşımların %84,5'ini zamanında yakalıyordu. %80 kuralı %30,4'ünü, şimdiki sürüm %34,2'sini yakaladı; ortanca olarak yedi gün önceden."
  bars:
    - "İlk sürüm: son iki günün hızı"
    - "Basit kural: bütçenin %80'i harcandı"
    - Şimdiki sürüm
---

## Başta ne yanlıştı

İki günlük harcama, ayın nasıl biteceği hakkında az şey söylüyor. Ayın 1'inde kira ödeyen birine 2'sinde, 3.000'lik bütçeye karşı ayın 20.305'e gittiği söylendi. Her ay sessizce bütçesini aşan birine ise her şey yolunda dendi.

Artık son altı ayın her biri olası bir ay sonu veriyor: şimdiye kadar harcanan, artı o ayda bugünkü tarihten sonra harcanan. Ödenmiş kira iki kez sayılmıyor, ayın 25'indeki fatura da unutulmuyor. Kullanıcı ayrıca kontrol edebileceği bir gerekçe görüyor: "Son 6 ayın 6'sında, bu tarihten sonra harcadığın kadar harcarsan bütçeni aşıyorsun."

## Nasıl test ettim

Berka veri setini kullandım: 1990'lardan, bir Çek bankasına ait yaklaşık bir milyon anonim hareket. Bunları gün gün yeniden oynattım. Model, hesapların %30'uyla eğitildi. Sonuçlar kalan %70'ten, yani 3.138 hesaptan geliyor.

Şimdiki sürüm uyardığında %65 oranında haklı çıkıyor. İlk sürüm %33 oranında haklıydı, ki insanlar zaten yaklaşık bu sıklıkta bütçesini aşıyordu.

## Ne işe yaramadı

- **Faturaları ayrı ele almak.** Düzenli ödemeleri bulup ayrıca hesapladım. Ayar hesaplarında fark yaratmadı (%54,7'ye karşı %54,8 yakalama), ben de çıkardım.
- **Daha güçlü bir model.** Aynı girdiler ve aynı yanlış alarm oranıyla gradient boosting aşımların %37,5'ini, küçük model %34,2'sini yakaladı (ayar hesaplarında çapraz doğrulama). Gerekçesi kullanıcıya gösterilebildiği için küçük modelde kaldım.

## Sınırları

- Üç aşımdan ikisini kaçırıyor.
- Hesaplar 1990'lardan ve ayda yaklaşık üç ödeme içeriyor. Günlük kart harcamaları farklı davranabilir.
- Veri setinde bütçe yok. Her bütçeyi önceki üç ayın ortalamasının %110'u olarak ben belirledim.
- Test hesaplarındaki ilk çalıştırmadan sonra modele bir girdi ekledim, çünkü bir senaryo testi, altı ayın altısı da bütçe aşımını gösterirken modelin sustuğunu ortaya çıkardı. Buradaki sayılar ikinci sürümün. İlki, aynı yanlış alarm oranıyla %35,6 yakalamıştı.
- Dil modelinin yazdığı metin en son önceki sürümde değerlendirildi.
