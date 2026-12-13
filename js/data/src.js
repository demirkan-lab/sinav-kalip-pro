(window.SINAV_DATA.questions = window.SINAV_DATA.questions || []).push(
  {
    id: "sr-01", cat: "src", topic: "Mevzuat", pattern: "SRC Belgesi", level: "Kolay",
    q: "SRC belgesi hangi sürücüler için zorunludur?",
    options: ["Tüm hususi araç sürücüleri", "Ticari amaçla yük ve yolcu taşıyan sürücüler", "Yalnızca motosiklet sürücüleri", "Yalnızca traktör sürücüleri"], answer: 1,
    explain: "SRC (Sürücü Mesleki Yeterlilik Belgesi), ticari amaçla yük ve/veya yolcu taşımacılığı yapan sürücüler için zorunludur.",
    tip: "Ticari taşımacılık = SRC belgesi."
  },
  {
    id: "sr-02", cat: "src", topic: "AETR", pattern: "Günlük Sürüş Süresi", level: "Orta",
    q: "AETR kapsamında günlük azami sürüş süresi normalde kaç saattir?",
    options: ["7", "8", "9", "11"], answer: 2,
    explain: "Günlük sürüş süresi normalde 9 saattir. Haftada en fazla iki kez 10 saate çıkarılabilir.",
    tip: "Günlük 9 saat • Haftada 2 kez 10 saat."
  },
  {
    id: "sr-03", cat: "src", topic: "AETR", pattern: "Mola Süresi", level: "Orta",
    q: "Kesintisiz 4,5 saatlik sürüşten sonra en az kaç dakika mola verilmelidir?",
    options: ["15", "30", "45", "60"], answer: 2,
    explain: "4,5 saatlik sürüş sonrasında en az 45 dakika mola verilir. Bu mola 15 + 30 dakika şeklinde ikiye bölünebilir.",
    tip: "4,5 saat sürüş → 45 dk mola (15 + 30 olabilir)."
  },
  {
    id: "sr-04", cat: "src", topic: "Araç Donanımı", pattern: "Takograf", level: "Kolay",
    q: "Takografın temel işlevi nedir?",
    options: ["Yakıt tüketimini azaltmak", "Hız ile sürüş ve dinlenme sürelerini kaydetmek", "Motor sıcaklığını ölçmek", "Lastik basıncını ayarlamak"], answer: 1,
    explain: "Takograf; aracın hızını, kat edilen mesafeyi ve sürücünün sürüş-dinlenme sürelerini kaydeder. Ticari yük ve yolcu taşımacılığında zorunludur.",
    tip: "Takograf = hız + süre kaydı."
  },
  {
    id: "sr-05", cat: "src", topic: "ADR", pattern: "Tehlikeli Madde", level: "Orta",
    q: "ADR nedir?",
    options: ["Uluslararası yolcu taşıma belgesi", "Tehlikeli maddelerin karayolunda güvenli taşınmasına ilişkin uluslararası anlaşma", "Araç muayene sistemi", "Hız denetim cihazı"], answer: 1,
    explain: "ADR, tehlikeli maddelerin karayoluyla uluslararası taşınmasına ilişkin Avrupa Anlaşması'dır. Taşıma koşullarını, ambalajı ve işaretlemeyi düzenler.",
    tip: "ADR = tehlikeli madde + karayolu."
  },
  {
    id: "sr-06", cat: "src", topic: "ADR", pattern: "Tehlikeli Madde İşaretleri", level: "Kolay",
    q: "Tehlikeli madde taşıyan araçlarda dikkat çekmek için hangi renk levha kullanılır?",
    options: ["Mavi", "Yeşil", "Turuncu", "Beyaz"], answer: 2,
    explain: "Tehlikeli madde taşıyan araçlarda turuncu renkli tehlike levhaları (plakalar) kullanılır. Bu levhalar taşınan maddenin tehlike sınıfını gösterir.",
    tip: "Tehlikeli madde = turuncu plaka."
  },
  {
    id: "sr-07", cat: "src", topic: "Mevzuat", pattern: "Yetki Belgesi", level: "Orta",
    q: "Karayolunda ticari yük veya yolcu taşımacılığı yapacak firmaların alması gereken belge nedir?",
    options: ["Yetki belgesi", "Sürücü belgesi", "Yeşil Kart", "Muayene belgesi"], answer: 0,
    explain: "Ticari yük ve yolcu taşımacılığı yapacak gerçek ve tüzel kişiler, faaliyet türüne uygun yetki belgesi almak zorundadır.",
    tip: "Taşımacılık yapacak firma = yetki belgesi."
  },
  {
    id: "sr-08", cat: "src", topic: "Sigorta", pattern: "Zorunlu Trafik Sigortası", level: "Orta",
    q: "Zorunlu mali sorumluluk sigortası (trafik sigortası) neyi güvence altına alır?",
    options: ["Sürücünün kendi sağlığını", "Aracın motor arızasını", "Üçüncü kişilere verilen zararları", "Aracın değer kaybını"], answer: 2,
    explain: "Zorunlu trafik sigortası, aracın karıştığı kazalarda üçüncü kişilere verilen bedeni ve maddi zararları belirli limitler içinde karşılar.",
    tip: "ZMSS = üçüncü şahıs zararları."
  },
  {
    id: "sr-09", cat: "src", topic: "Sigorta", pattern: "Yeşil Kart", level: "Orta",
    q: "Yurt dışına çıkan araçlar için geçerli olan uluslararası motorlu taşıt sigortası hangisidir?",
    options: ["Kasko", "Yeşil Kart", "Trafik sigortası", "Hayat sigortası"], answer: 1,
    explain: "Yeşil Kart sigortası, yurt dışında geçerli olan uluslararası motorlu taşıt sorumluluk sigortasıdır.",
    tip: "Yurt dışı sigorta = Yeşil Kart."
  },
  {
    id: "sr-10", cat: "src", topic: "Araç Bakımı", pattern: "Araç Muayenesi", level: "Orta",
    q: "Ticari araçlarda araç muayenesi hangi sıklıkla yapılır?",
    options: ["Her yıl", "İki yılda bir", "Üç yılda bir", "Beş yılda bir"], answer: 0,
    explain: "Ticari araçlar her yıl muayene edilir. Hususi otomobillerde ise ilk üç yıl muayene yapılmaz, sonrasında iki yılda bir muayene yapılır.",
    tip: "Ticari = yılda bir • Hususi otomobil = 3 yıl sonra 2 yılda bir."
  },
  {
    id: "sr-11", cat: "src", topic: "Yolcu Taşıma", pattern: "Kalkış Öncesi Kontrol", level: "Kolay",
    q: "Yolcu taşıyan araç sürücüsü kalkış öncesinde ne yapmalıdır?",
    options: ["Yolcuların emniyet kemerini taktığını ve kapıların kapalı olduğunu kontrol etmeli", "Hemen hareket etmeli", "Yolcuları ayakta bekletmeli", "Kapıları açık bırakmalı"], answer: 0,
    explain: "Sürücü, hareket etmeden önce kapıların kapalı olduğundan ve yolcuların emniyet kemerlerini taktığından emin olmalıdır.",
    tip: "Kalkış öncesi: kapılar kapalı + kemerler takılı."
  },
  {
    id: "sr-12", cat: "src", topic: "Yolcu Taşıma", pattern: "İndirme-Bindirme", level: "Kolay",
    q: "Otobüslerde yolcu indirme ve bindirme nerede yapılmalıdır?",
    options: ["Yol kenarında her yerde", "Belirlenen durak ve terminallerde", "Kavşak içinde", "Otoyol banketinde"], answer: 1,
    explain: "Yolcu indirme-bindirme işlemleri, trafik güvenliği açısından belirlenen durak ve terminallerde yapılmalıdır.",
    tip: "Yolcu = durak/terminal, keyfî yer değil."
  },
  {
    id: "sr-13", cat: "src", topic: "İlk Yardım", pattern: "Araç Yangını", level: "Orta",
    q: "Araçta yangın çıktığında öncelikle ne yapılmalıdır?",
    options: ["Aracı durdurup motoru kapatmak ve yolcuları tahliye etmek", "Hızlanıp yangını söndürmeye çalışmak", "Kapıları kilitlemek", "Bagajı açmak"], answer: 0,
    explain: "Araç güvenli bir yerde durdurulur, motor kapatılır ve yolcular hızla tahliye edilir. Ardından 112/110 aranır ve güvenliyse yangın söndürücüyle müdahale edilir.",
    tip: "Yangın = dur, motoru kapat, tahliye et, 112'yi ara."
  },
  {
    id: "sr-14", cat: "src", topic: "Güvenli Sürüş", pattern: "Yorgunluk", level: "Kolay",
    q: "Uzun yol sürüşlerinde yorgunluk belirtisi görüldüğünde ne yapılmalıdır?",
    options: ["Kahve içip yola devam etmek", "Güvenli bir yerde durup dinlenmek", "Hızı artırmak", "Müzik sesini açmak"], answer: 1,
    explain: "Yorgunluk belirtileri başladığında güvenli bir yerde durup dinlenmek gerekir. Yorgun sürüş, refleksleri zayıflatarak kaza riskini artırır.",
    tip: "Yorgunsan dur ve dinlen; kahve çözüm değil."
  },
  {
    id: "sr-15", cat: "src", topic: "Mevzuat", pattern: "Alkol Sınırı", level: "Kolay",
    q: "Ticari araç sürücüleri için kandaki alkol sınırı kaç promildir?",
    options: ["0,00", "0,20", "0,50", "1,00"], answer: 0,
    explain: "Ticari araç sürücülerinde alkol sınırı 0,00 promildir. Ticari araç kullanan sürücüler hiç alkol almamalıdır.",
    tip: "Ticari = sıfır tolerans."
  },
  {
    id: "sr-16", cat: "src", topic: "Araç Donanımı", pattern: "Zorunlu Ekipman", level: "Orta",
    q: "Aşağıdakilerden hangisi araçta bulundurulması zorunlu ekipmanlardan biri değildir?",
    options: ["Yangın söndürücü", "Reflektör", "İlk yardım çantası", "Yangın battaniyesi"], answer: 3,
    explain: "Araçlarda yangın söndürücü, reflektör, ilk yardım çantası ve çekme halatı gibi ekipmanlar bulundurulur. Yangın battaniyesi zorunlu ekipmanlar arasında yer almaz.",
    tip: "Zorunlu: söndürücü, reflektör, ilk yardım çantası, çekme halatı."
  },
  {
    id: "sr-17", cat: "src", topic: "ADR", pattern: "ADR Sürücü Eğitimi", level: "Orta",
    q: "Tehlikeli madde taşıyan araç sürücüsü hangi eğitimi almak zorundadır?",
    options: ["ADR sürücü eğitimi", "İş güvenliği uzmanlığı", "Aşçılık sertifikası", "Yabancı dil sertifikası"], answer: 0,
    explain: "Tehlikeli madde taşıyacak sürücüler, ADR kapsamında özel eğitim alarak ADR sürücü sertifikası edinmek zorundadır.",
    tip: "Tehlikeli madde sürücüsü = ADR sertifikası."
  },
  {
    id: "sr-18", cat: "src", topic: "AETR", pattern: "Haftalık Sürüş Süresi", level: "Zor",
    q: "AETR kapsamında haftalık azami sürüş süresi kaç saattir?",
    options: ["45", "50", "56", "60"], answer: 2,
    explain: "Haftalık sürüş süresi en fazla 56 saattir. İki ardışık haftada toplam sürüş süresi ise 90 saati geçemez.",
    tip: "Haftalık 56 saat • İki hafta toplam 90 saat."
  }
);
