---
title: RM Karar Destek
date: Ekim 2026
context: ING Hubs Agentic AI Hackathon, iki kişilik ekip
summary: Özel bankacılık danışmanını müşteri görüşmesine hazırlar. 1.077 fonu müşteriye uyan kısa bir listeye indirir ve her iddianın kaynağını gösteren bir brifing taslağı yazar.
metric: "kural ihlali: solda modelin ilk taslaklarında, sağda danışmanın gördüğü brifinglerde (15 fon brifingi, 5 örnek müşteri)"
problem: Görüşmeden önce müşteri ilişkileri yöneticisi (RM) yüzlerce fonu müşterinin risk profiline, nakit ihtiyacına ve döviz tercihine göre elemek, sonra fon belgelerini okuyup konuşma notu hazırlamak zorunda. Dil modeli hızlı okuyup yazar ama sayı uydurabilir, kısıtları da yanlış anlayabilir. Konu birinin parası olunca bu kabul edilemez.
flow:
  - { step: "Müşteriyi oku", detail: "Serbest notları kapalı bir listedeki ayarlara çevirir, her birine alıntı ekler" }
  - { step: "Okumayı denetle", detail: "Uydurma alıntıları ve çelişkileri reddeder" }
  - { step: "Ele ve puanla", detail: "1.077 fon, her biri kendi risk sınıfında sıralanır" }
  - { step: "Sonucu sorgula", detail: "Zayıf noktaları arar ve soru olarak yazar" }
  - { step: "Fonları seç", detail: "Danışman kısa listeden seçer" }
  - { step: "Brifingi yaz", detail: "Eksik bilgiyi fon belgelerinde arar" }
  - { step: "Her cümleyi denetle", detail: "En fazla iki kez düzelttirir, sonra işaretler" }
  - { step: "Onayla", detail: "Bundan önce müşteriye hiçbir şey gitmez" }
shot:
  alt: Danışman ekranı. Önerilen fonlarla ilgili soruların listelendiği bir panel; ilk soru, müşterinin bir fondaki %47,6'lık düşüşü kabul edip etmeyeceği.
  caption: Danışman ekranındaki sorgulama adımı. İlk soru, müşterinin son bir yılda zirvesinden %47,6 düşmüş bir fonu kabul edip etmeyeceği.
---

## Nasıl test edildi

Kural kontrolü, eleme kodunu kullanmıyor; doğrudan ham piyasa verisine bakıyor. Beş örnek müşteride önerilen ve kısa listeye giren fonların hiçbiri müşterinin kurallarını ihlal etmedi. Beş kez çalıştırdığımızda da her seferinde aynı sonucu verdi. Projede 202 otomatik test var. Birçoğu, kontrollere bilerek yanlış model cevapları verip yakalanıyor mu diye bakıyor.

## Yolda ne ters gitti

- **Model bir cümleyi tersinden anladı.** "Kısa vadeli nakit ihtiyacı varsayılmamalı" ifadesi, satması zor fonları dışlayan bir kısıta dönüştü ve aday sayısı 644'ten 191'e düştü. Talimata kural eklemek çözmedi. Koda eklenen çelişki kontrolü çözdü.
- **Agresif müşterilere para piyasası fonu önerildi.** Faizler yüksekken bu fonlar sırf puanla öne geçiyordu. Artık fonlar yalnızca kendi risk sınıfında yarışıyor, hangi sınıfların listeye gireceğine müşterinin profili karar veriyor.
- **Eksik veri ödüllendirildi.** Bir aylık getirisi olan yeni bir fon birinci çıktı, çünkü eksik ölçütlerin ağırlığı elindekilere kaymıştı. Verisi eksik fonlar artık "değerlendirilemedi" diye ayrıca listeleniyor.

## Sınırları

Puanlama ağırlıkları uzman görüşüne dayanıyor. Bunları doğrulayacak geçmiş öneri ve sonuç verisi yoktu. Modelin serbest metni okuması da biraz değişebiliyor: üç tekrarda, beş müşterinin dördünde önerilen sepet aynı kaldı.

## Benim payım

Ağırlıklı olarak karar motorunu yaptım: eleme, puanlama, model portföy, fon dışı ürünler, müşteri notlarını okuyan adım ve sonucu sorgulayan adım. Takım arkadaşım belge aramasını, web arayüzünü ve brifing ajanının çoğunu yaptı.
