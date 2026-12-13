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
  },
  {
    id: "sr-19", cat: "src", topic: "Belgeler", pattern: "SRC Türleri", level: "Orta",
    q: "Karayolunda ticari amaçla yolcu taşımacılığı yapacak sürücü hangi SRC belgesine sahip olmalıdır?",
    options: ["SRC-1", "SRC-2", "SRC-3", "SRC-4"], answer: 2,
    explain: "Ticari yolcu taşımacılığı için SRC-3 belgesi gerekir. SRC-1 uluslararası eşya, SRC-2 yurt içi eşya, SRC-4 ise tehlikeli madde taşımacılığı ile ilgilidir.",
    tip: "Yolcu = SRC-3; tehlikeli madde = SRC-4."
  },
  {
    id: "sr-20", cat: "src", topic: "Çalışma Süreleri", pattern: "Günlük Dinlenme", level: "Orta",
    q: "AETR kapsamında günlük dinlenme süresi normalde kaç saattir?",
    options: ["11", "9", "10", "12"], answer: 0,
    explain: "AETR'ye göre günlük dinlenme süresi normalde 11 saattir. Belirli koşullarda haftada üç kez 9 saate düşürülebilir.",
    tip: "Günlük dinlenme: 11 saat (indirimli 9)."
  },
  {
    id: "sr-21", cat: "src", topic: "Çalışma Süreleri", pattern: "10 Saatlik Sürüş", level: "Zor",
    q: "AETR'ye göre günlük sürüş süresi haftada en fazla kaç kez 10 saate çıkarılabilir?",
    options: ["1", "4", "3", "2"], answer: 3,
    explain: "Günlük sürüş süresi normalde 9 saattir; haftada en fazla iki kez 10 saate çıkarılabilir. İki haftalık toplam sürüş ise 90 saati geçemez.",
    tip: "9 saat normal, 10 saat haftada 2 kez."
  },
  {
    id: "sr-22", cat: "src", topic: "Takograf", pattern: "Sürücü Kartı", level: "Orta",
    q: "Dijital takograf kullanan sürücü, sürücü kartını ne zaman takmalıdır?",
    options: ["Yalnızca denetimlerde", "Sürüşe başlamadan önce", "Gün sonunda", "Yalnızca uzun yolda"], answer: 1,
    explain: "Dijital takografta sürücü kartı, sürüşe başlamadan önce takılır ve kayıtların doğru tutulması sağlanır. Kart takılmadan yapılan sürüşler kayıt dışı kalır.",
    tip: "Kart, kontak açılmadan önce takılır."
  },
  {
    id: "sr-23", cat: "src", topic: "Takograf", pattern: "Denetim", level: "Kolay",
    q: "Takograf kayıtları denetim sırasında istenirse sürücü ne yapmalıdır?",
    options: ["Kayıtları gizlemeli", "Aracı terk etmeli", "Kayıtları ibraz etmeli", "Yeni kayıt oluşturmalı"], answer: 2,
    explain: "Yetkili denetim elemanları istediğinde takograf kayıtları ve sürücü kartı ibraz edilmelidir. Kayıtları gizlemek veya değiştirmek yaptırıma yol açar.",
    tip: "Denetimde kayıtlar eksiksiz gösterilir."
  },
  {
    id: "sr-24", cat: "src", topic: "Yolcu Taşıma", pattern: "Ayakta Yolcu", level: "Kolay",
    q: "Şehirler arası yolcu taşımacılığında ayakta yolcu taşınmasıyla ilgili hangisi doğrudur?",
    options: ["Serbesttir", "Yasaktır", "Yalnızca gündüz serbesttir", "Yolcu isterse serbesttir"], answer: 1,
    explain: "Şehirler arası yolcu taşımacılığında ayakta yolcu taşınması yasaktır. Her yolcu için oturma yeri bulunmalı ve kapasite aşılmamalıdır.",
    tip: "Şehirler arası: ayakta yolcu yok."
  },
  {
    id: "sr-25", cat: "src", topic: "Yolcu Güvenliği", pattern: "Emniyet Kemeri", level: "Kolay",
    q: "Otobüs sürücüsü, yolcuların emniyet kemeri takması konusunda ne yapmalıdır?",
    options: ["Karışmamalı", "Yalnızca ön koltuktakileri uyarmalı", "Kemer takmayı yasaklamalı", "Yolcuları kemer takmaları için uyarmalı"], answer: 3,
    explain: "Sürücü, yolcuların emniyet kemeri takmasını sağlamak ve gerekli uyarıları yapmakla yükümlüdür. Kemer, kaza anında yaralanma riskini azaltır.",
    tip: "Kemer uyarısı sürücünün görevidir."
  },
  {
    id: "sr-26", cat: "src", topic: "Yolcu Taşıma", pattern: "Kapasite", level: "Kolay",
    q: "Yolcu otobüsüne ruhsatta belirtilen kapasitenin üzerinde yolcu alınması durumunda ne olur?",
    options: ["Araç daha verimli çalışır", "Yalnızca konfor azalır", "Güvenlik riski oluşur ve kural ihlali sayılır", "Sorun olmaz"], answer: 2,
    explain: "Kapasite üstü yolcu almak, fren ve denge güvenliğini olumsuz etkiler; kural ihlalidir ve kaza riskini artırır.",
    tip: "Kapasite = güvenlik sınırı."
  },
  {
    id: "sr-27", cat: "src", topic: "Yük Taşıma", pattern: "Gabari", level: "Orta",
    q: "Araç gabarisi ile ilgili hangisi doğrudur?",
    options: ["Yük, aracın genişlik ve yükseklik sınırlarını aşmamalıdır", "Yük her zaman gabariyi aşabilir", "Gabari yalnızca otobüsler için geçerlidir", "Gabari hız sınırıdır"], answer: 0,
    explain: "Gabari, aracın genişlik ve yükseklik sınırlarını ifade eder. Taşınan yük bu sınırları aşmamalı; aşması hâlinde özel işaretleme ve izin gerekir.",
    tip: "Gabari = genişlik + yükseklik sınırı."
  },
  {
    id: "sr-28", cat: "src", topic: "Yük Taşıma", pattern: "Yük Bağlama", level: "Kolay",
    q: "Kamyonda taşınan yükün kaymaması için ne yapılmalıdır?",
    options: ["Yük serbest bırakılmalı", "Yük uygun şekilde bağlanmalı ve dengeli yüklenmeli", "Yalnızca ön tarafa yüklenmeli", "Yük ıslatılmalı"], answer: 1,
    explain: "Yük, kaymayacak ve devrilmeyecek biçimde bağlanmalı; ağırlık dengeli dağıtılmalıdır. Bağlanmamış yük, fren ve virajlarda tehlike oluşturur.",
    tip: "Yük = bağla + dengele."
  },
  {
    id: "sr-29", cat: "src", topic: "Araç Tekniği", pattern: "Hava Freni", level: "Orta",
    q: "Hava frenli bir araçta fren hava basıncı yetersizse sürücü ne yapmalıdır?",
    options: ["Yola devam etmeli", "Fren pedalına basmadan gitmeli", "El freniyle seyretmeli", "Aracı çalıştırmadan önce basıncın yeterli olmasını beklemeli"], answer: 3,
    explain: "Hava basıncı yeterli değilse frenler tam olarak devreye girmez. Sürücü, basınç göstergesi uygun seviyeye gelmeden aracı hareket ettirmemelidir.",
    tip: "Hava freni: basınç yeterli olmadan kalkış yok."
  },
  {
    id: "sr-30", cat: "src", topic: "Güvenli Sürüş", pattern: "Uzun İniş", level: "Orta",
    q: "Uzun ve dik bir inişte frenlerin ısınmasını önlemek için hangisi yapılmalıdır?",
    options: ["Sürekli fren pedalına basılmalı", "Vites boşa alınmalı", "Motor freni veya retarder kullanılmalı", "Hız artırılmalı"], answer: 2,
    explain: "Uzun inişlerde motor freni veya retarder kullanmak, balataların aşırı ısınmasını ve fren kaybını önler. Vites boşa almak kontrolü zayıflatır.",
    tip: "İnişte motor freni/retarder; frene yüklenme."
  },
  {
    id: "sr-31", cat: "src", topic: "Acil Durum", pattern: "Otobüs Yangını", level: "Kolay",
    q: "Otobüste yangın çıktığında sürücünün öncelikli davranışı ne olmalıdır?",
    options: ["Yolcuları güvenli biçimde tahliye etmeli", "Önce bagajı kontrol etmeli", "Hızlanarak servise gitmeli", "Yangını görmezden gelmeli"], answer: 0,
    explain: "Yangında öncelik insan hayatıdır. Araç durdurulur, yolcular acil çıkışlardan hızla ve düzenli biçimde tahliye edilir; ardından itfaiyeye haber verilir.",
    tip: "Yangında önce yolcu tahliyesi."
  },
  {
    id: "sr-32", cat: "src", topic: "Acil Durum", pattern: "Acil Çıkışlar", level: "Kolay",
    q: "Otobüslerde acil çıkış kapılarıyla ilgili hangisi doğrudur?",
    options: ["Kilitli tutulmalı", "Yalnızca şoför tarafından açılmalı", "Kapatılıp koli konulmalı", "Her zaman açılabilir ve engelsiz durumda olmalı"], answer: 3,
    explain: "Acil çıkışlar her an kullanılabilir olmalı; önüne eşya konulmamalı ve kilitlenmemelidir. Acil durumda yolcuların hızla tahliyesi buna bağlıdır.",
    tip: "Acil çıkış: açık, engelsiz, kullanılabilir."
  },
  {
    id: "sr-33", cat: "src", topic: "Kaza", pattern: "Kaza Yeri", level: "Orta",
    q: "Yolcu otobüsünün karıştığı bir kazada sürücü öncelikle ne yapmalıdır?",
    options: ["Aracı hemen terk etmeli", "Kaza yerinin güvenliğini sağlayıp 112'yi aramalı", "Yolculara para iadesi yapmalı", "Fotoğraf çekip beklemeli"], answer: 1,
    explain: "Önce ikinci kaza riskini önlemek için kaza yeri güvenliği sağlanır (reflektör, dörtlü flaşör), ardından 112 aranır ve yaralılara ilk yardım yapılır.",
    tip: "Kaza: güvenlik → 112 → ilk yardım."
  },
  {
    id: "sr-34", cat: "src", topic: "Tehlikeli Madde", pattern: "ADR Güvenliği", level: "Kolay",
    q: "Tehlikeli madde taşıyan araçta aşağıdakilerden hangisi yasaktır?",
    options: ["Uygun ambalaj kullanmak", "Güvenlik ekipmanı bulundurmak", "Araçta sigara içmek ve açık ateşle yaklaşmak", "ADR kurallarına uymak"], answer: 2,
    explain: "Tehlikeli maddelerin bulunduğu araçta sigara içmek, açık ateş ve kıvılcım oluşturabilecek davranışlar yasaktır. Bu davranışlar patlama ve yangın riskini artırır.",
    tip: "ADR aracında ateş ve sigara yok."
  },
  {
    id: "sr-35", cat: "src", topic: "Tehlikeli Madde", pattern: "Ambalaj", level: "Orta",
    q: "Tehlikeli madde ambalajı hasar görmüşse sürücü ne yapmalıdır?",
    options: ["Yükü yine de taşımalı", "Yükü taşımamalı ve durumu yetkililere bildirmeli", "Ambalajı bantla kapatıp devam etmeli", "Yükü başka araca aktarmalı"], answer: 1,
    explain: "Hasarlı ambalaj, maddenin çevreye ve insanlara zarar verme riskini artırır. Yük taşınmaz; durum yetkililere bildirilir ve güvenli müdahale sağlanır.",
    tip: "Hasarlı ambalaj = taşıma yok."
  },
  {
    id: "sr-36", cat: "src", topic: "Yolcu Taşıma", pattern: "Bagaj Güvenliği", level: "Kolay",
    q: "Yolcu otobüsünün bagajında eşyalar nasıl yerleştirilmelidir?",
    options: ["Kaymayacak ve kapakların kapanmasını engellemeyecek şekilde yerleştirilmeli", "Gelişigüzel bırakılmalı", "Kapı önüne konulmalı", "Yalnızca koridora konulmalı"], answer: 0,
    explain: "Bagajdaki eşyalar dengeli ve kaymayacak biçimde yerleştirilmeli; bagaj kapağının kapanmasını engellememelidir. Aksi hâlde seyir sırasında tehlike oluşur.",
    tip: "Bagaj: dengeli, kaymayan, kapak kapanır."
  }
);
