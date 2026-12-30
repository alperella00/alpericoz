---
title: Su Borusu Arıza Riski
date: Kasım 2026
context: Wilo ve imece Water AI Hackathon, üç kişilik ekip
summary: Bir şehirdeki bütün su borularını ertesi yıl arızalanma ihtimaline göre sıralar. Böylece ekipler önce hangi boruya bakacağını bilir.
repoNote: Kod, ekibin gizli reposunda.
metric: ertesi yılki arızaların, modelin en riskli dediği %10'luk boru diliminde çıkan payı (2016–2025 ortalaması)
problem: Bir şehir, borunun zayıf olduğunu genelde boru patlayınca öğrenir. Kanada'nın Kitchener şehri boru envanterini ve arıza geçmişini yayımlıyor. Böylece 16.214 borudan hangilerinin gelecek yıl arızalanacağı sorulabiliyor. Tipik bir yılda yalnızca 66 kadarı arızalanıyor, bu yüzden işe yarayan çıktı evet ya da hayır değil, bir sıralama.
flow:
  - { step: "Geçmişi kur", detail: "Her boru ve yıl için bir satır: 348.487 satır, %0,55'inde arıza var" }
  - { step: "Geleceği gizle", detail: "Her test yılı yalnızca kendinden önceki yılları görür" }
  - { step: "Boruları puanla", detail: "LightGBM her boruya bir arıza olasılığı verir" }
  - { step: "İki liste çıkar", detail: "Muayene için boru sayısına, yenileme için uzunluğa göre" }
  - { step: "Muayene et ya da yenile", detail: "Ekiplerin nereye gideceğine şehir karar verir" }
chart:
  title: Ertesi yılki arızaların en riskli %10'luk dilimde yakalanan payı
  note: Yıl yıl ilerleyen testin ortalaması, 2016–2025. LightGBM modelinin ROC-AUC değeri 0,925.
  bars:
    - Rastgele seçim
    - "Kural: daha önce arızalandıysa yine arızalanır"
    - "Hazır tablo: malzeme, dönem, eski arıza"
    - LightGBM
---

## Model nerede fark yaratıyor

Basit bir tablo, genel sayıda modele çok yaklaşıyor. Fark, daha önce hiç arızalanmamış borularda ortaya çıkıyor; arızaların %39'u bunlardan geliyor. Bu boruların en riskli %5'inde model arızaların %47'sini, tablo %43'ünü, "daha önce arızalandı" kuralı ise %6,5'ini buluyor.

## Hiç görmediği veride test

2025'e kadarki her şeyle eğitilen model, boruları 2026 için sıraladı. O yılın ilk on ayında 68 arıza oldu ve 51'i (%75) modelin en riskli dediği %10'luk dilimdeydi.

## Dışarıda bıraktığımız sızıntı

Envanterde her borunun bir durum puanı var. Bunu eklemek bir ölçütte sonucu neredeyse ikiye katladı: %32,6'dan %63,7'ye. Fazla iyiydi, o yüzden 2016 başında sicili temiz olan borulara baktık. Sonradan arızalanacak olanların puanı şimdiden daha düşüktü (ortalama 6,5; diğerlerinde 8,9). Yani puan, arızalardan sonra güncellenmişti ve onu kullanmak modele geleceği göstermek olurdu.

## Ne işe yaramadı

Çıtayı sonuçlara bakmadan önce koyduk: bir değişikliğin, doğrulama yıllarında mevcut modeli iki standart hatadan fazla geçmesi gerekiyordu.

- **Toprak ve yükseklik verisi** çıtayı geçemedi. Killi toprak boruları gerçekten daha sık bozuyor ama model bunu yakındaki arızalardan ve borunun döşendiği yıldan zaten anlıyor.
- **LSTM** her borunun arıza geçmişini okudu ve bütün ölçütlerde daha kötü çıktı. Varsayılan ayarlarla hızlı bir denemeydi, yani karşılaştırma LightGBM'in lehine.

## Sınırları

Model toplam arıza sayısını %16 fazla tahmin ediyor. En zayıf olduğu yer sfero döküm borular: orada basınç ve korozyon önemli, veride ise ikisi de yok. Boruları iyi sıralıyor ama işaretlediği boruların çoğu o yıl arızalanmayacak.

## Veri

[Open Government Licence – The Corporation of the City of Kitchener](https://www.kitchener.ca/en/council-and-city-administration/open-data-licence.aspx) kapsamında lisanslanan bilgiler içerir.

## Benim payım

Arıza riski modelini, doğrulamasını ve yukarıdaki denemeleri ben yaptım. Takım arkadaşlarım pompa planlaması, kaçak tespiti ve uydu görüntüleri üzerinde çalıştı.
