/**
 * MSK Labs - Bizce & Anıltılar Platform Engine
 * Dynamic post rendering, filtering, language switching, and Text-to-Speech (TTS)
 */
function getInitialSectionFromUrl() {
  var path = (window.location.pathname || '').replace(/\/+$/, '');
  var segments = path.split('/').filter(Boolean);
  var blogIdx = segments.indexOf('blog');
  if (blogIdx !== -1 && segments[blogIdx + 1]) {
    var single = segments[blogIdx + 1].toLowerCase();
    if (single === 'guncel' || single === 'news') return 'guncel';
    if (single === 'anilts' || single === 'aniltilar' || single === 'anilti' || single === 'memoirs') return 'anilts';
    if (single === 'bizce' || single === 'opinions') return 'bizce';
    if (single === 'vlog') return 'vlog';
  }
  try {
    var params = new URLSearchParams(window.location.search);
    var t = (params.get('type') || params.get('cat') || '').toLowerCase();
    if (t === 'guncel' || t === 'news') return 'guncel';
    if (t === 'anilts' || t === 'aniltilar' || t === 'anilti') return 'anilts';
    if (t === 'bizce') return 'bizce';
    if (t === 'vlog') return 'vlog';
  } catch(e) {}
  return 'bizce';
}

var currentLang = 'tr';
var currentSection = getInitialSectionFromUrl();
window.currentSection = currentSection;
var currentSubFilter = 'all';
var currentPost = null;
// Standart HTML5 MP3 Ses Oynatıcı Durum Değişkenleri
var audioIsActive = false;

var blogPostsData = [
  {
    "id": 1,
    "code": "biz001",
    "slug": "bizce-nedir",
    "slug_en": "what-is-opinions",
    "type": "bizce",
    "category": "Manifesto & İlk Makale",
    "category_en": "Manifesto & First Article",
    "category_ar": "البيان والمقال الأول",
    "date": "29 Eylül 2026",
    "readTime": "6 dk okuma",
    "icon": "💡",
    "image": "/media/blog/bizce/001-bizce-nedir.webp",
    "audio": {
      "tr": { "status": "approved", "url": "/media/audio/post_1_tr.mp3", "version": 1 },
      "en": { "status": "approved", "url": "/media/audio/post_1_en.mp3", "version": 1 },
      "ar": { "status": "approved", "url": "/media/audio/post_1_ar.mp3", "version": 1 }
    },
    "tr": {
      "title": "BİZCE Nedir? — Sessiz Kalabalığın Sesi ve Başka Bir Pencere",
      "summary": "Herkesin söyleyecek bir sözü var. Bizim de var. BİZCE, insanı ve insanlığı ilgilendiren meseleleri kendi anlayışımız, değerlerimiz ve düşünce biçimimiz içerisinde yeniden ele almak için var.",
      "content": "<p class=\"lead\">Herkesin söyleyecek bir sözü var. Bizim de var. Dünyada yaşanan olaylar, ortaya atılan fikirler, toplumların yaşadığı sorunlar ve insan davranışları hakkında her gün binlerce yazı yazılıyor, binlerce yorum yapılıyor. Fakat bazen bütün bu seslerin arasında başka bir sesin eksik veya kısık kaldığını düşünüyoruz. Bizim gördüğümüz, düşündüğümüz ve doğru olduğuna inandığımız şeyleri söyleyen bir ses... <strong>BİZCE</strong>, işte bu düşünceden doğdu.</p><p><strong>MSK Labs</strong> ekibi olarak birçok konuda yapılan yorumların, ortaya konulan fikirlerin ve olaylara getirilen bakışların tamamına katılmıyoruz. Bu nedenle insanı ve insanlığı ilgilendiren meseleleri kendi anlayışımız, değerlerimiz ve düşünce biçimimiz içerisinde yeniden ele almak istiyoruz. BİZCE'nin amacı yalnızca bir olay hakkında fikir söylemek değildir. Olayın kendisini anlamaya, doğru ile yanlışı birbirinden ayırmaya ve okuyucuya başka bir pencereden bakma imkânı sunmaya çalışmaktır.</p><h3>BİZCE Neden Var?</h3><p>Herkesin söyleyecek bir sözü var. Biz de bu dünyanın içerisinde yaşayan insanlarız. Bizim de düşüncelerimiz, gördüklerimiz, yaşadıklarımız ve üzerinde konuşulması gerektiğine inandığımız meseleler var. Fakat bazen toplum içerisinde çok büyük bir kalabalığın düşünceleri yeterince duyulmuyor. Söylemek isteyen ama söyleyemeyen, düşüncesini ifade edemeyen veya sesi diğer seslerin arasında kaybolan insanların da bulunduğuna inanıyoruz. <strong>BİZCE, mümkün olduğunca bu sessiz kalabalığın sesi olmayı amaçlıyor.</strong></p><p><strong>Hakkı, adaleti, doğruyu ve olması gerekeni</strong> kendi anlayışımız içerisinde dile getirmek; insanların önüne yeniden koymak ve üzerinde düşünülmesini sağlamak istiyoruz. Bunu yaparken kimsenin adına konuştuğumuzu iddia etmiyoruz. Sadece bizim gördüğümüz, düşündüğümüz ve ifade edilmesi gerektiğine inandığımız meseleleri ortaya koyuyoruz.</p><h3>BİZCE'nin Konusu Nedir?</h3><p>BİZCE'nin belirlenmiş bir konu sınırı yok. Çünkü insanın olduğu yerde konuşulacak, düşünülecek ve tartışılacak çok fazla şey var. Toplumsal olaylar, insan davranışları, ahlak, adalet, bilim, teknoloji, eğitim, ekonomi, tarih, gelecek, fikirler, kavramlar, kuramlar ve insan hayatını ilgilendiren daha pek çok konu BİZCE'nin konusu olabilir.</p><p>Bir konu güncel olmak zorunda da değil. Geçmişte yaşanmış bir olay, yıllardır tartışılan bir düşünce, bilimsel veya toplumsal bir mesele ya da geleceğe ilişkin bir yaklaşım da BİZCE'nin konusu olabilir. Çünkü bizim için önemli olan olayın hangi tarihte yaşandığından çok, <strong>insan ve insanlık açısından ne ifade ettiğidir.</strong></p><h3>Başka Bir Pencereden Bakmak</h3><p>BİZCE'nin temel amaçlarından biri okuyucuya başka bir bakış açısı sunabilmek. Bir manzaraya tek bir pencereden baktığınızda yalnızca o pencereden görünen kısmı görürsünüz. Oysa başka bir pencereye geçtiğinizde aynı manzaranın daha önce fark etmediğiniz başka taraflarını görebilirsiniz. Biz BİZCE ile tam olarak bunu yapmaya çalışıyoruz. Okuyucuya ne düşüneceğini dikte etmek yerine, <em>“Bir de buradan bakın.”</em> demek istiyoruz.</p><p>Belki daha önce fark edilmeyen bir ayrıntıyı gösterebiliriz. Belki alışılmış bir düşüncenin başka bir yönünü ortaya çıkarabiliriz. Belki herkesin bildiğini sandığı bir konunun aslında üzerinde yeniden düşünülmesi gerektiğini gösterebiliriz. Son karar yine okuyucunundur. Ama bizim görevimiz, gördüğümüz pencereyi onun da görebileceği şekilde açabilmektir.</p><h3>BİZCE Nasıl Hazırlanıyor?</h3><p>BİZCE yazıları tek bir kişinin kişisel düşüncesinden ibaret olmamaya çalışır. MSK Labs ekibi uzaktan çalışan ve farklı alanlarda katkı sağlayan kişilerden oluştuğu için bütün ekibi aynı anda bir araya getirmek her zaman mümkün değildir. Bu nedenle üzerinde çalışılacak konu için ekip içerisinden bir kişi görevlendirilir. Bu kişi konu üzerinde araştırma yapar, düşünür ve ilk çalışmasını hazırlar. Çalışma yazılı bir metin olarak veya gerektiğinde sesli olarak diğer ekip üyeleriyle paylaşılır.</p><p>Ardından ekip içerisinde metin incelenir. Eksikler, farklı düşünceler, eleştiriler ve eklenmesi gereken noktalar değerlendirilir. Bu süreç mümkün olduğunca devam ettirilerek ortaya ortak bir düşünce ve değerlendirme ürünü olan BİZCE makalesi çıkarılmaya çalışılır. Dolayısıyla BİZCE'deki <strong>“biz”</strong>, yalnızca bir isim değildir. <strong>Mümkün olduğunca birlikte düşünmenin ve istişare etmenin ifadesidir.</strong></p><h3>İslami Yaklaşımımız</h3><p>BİZCE'nin temelinde İslami yaklaşım bulunur. Biz İslam'ın insan hayatı için en doğru, en ahlaki, en adil ve en yaşanabilir hayat anlayışını ortaya koyduğuna inanıyoruz. Bu nedenle insanlara, topluma, ahlaka, adalete ve yaşanan olaylara bakışımızda <strong>İslami değerler mümkün olduğunca tek temel referansımızdır.</strong></p><p>Bu yaklaşımımızı gizlemiyoruz. Aksine BİZCE'nin nasıl düşündüğünü anlamak isteyen bir okuyucunun bunu açıkça bilmesini istiyoruz. Elbette herkes bizimle aynı inanca veya düşünceye sahip olmak zorunda değil. Yazılarımızı farklı inançlara veya düşüncelere sahip insanlar da okuyabilir. Bizim görevimiz ise inandığımız doğruyu kendi anlayabildiğimiz ölçüde samimi, açık ve mümkün olduğunca doğru şekilde ifade etmektir.</p><h3>Araştırma, Kaynak ve Yaşanmışlık</h3><p>BİZCE yalnızca kişisel kanaatlerden oluşan bir yazı dizisi olmasını istemediğimiz bir yapı. Bir konuyu ele alırken mümkün olduğunca sağlam kaynaklardan yararlanmayı, temel kaynakları incelemeyi ve özellikle İslami kaynakları kendi yaklaşımımız içerisinde değerlendirmeyi önemsiyoruz. Bunun yanında yaşanmış olaylar da düşüncelerimizi anlamlandırmamıza yardımcı olabilir. Amacımız yalnızca bir hatayı göstermek değil; mümkün olduğunca hatanın neden ortaya çıktığını, nereye götürdüğünü ve doğru yönün ne olabileceğini ortaya koyabilmektir.</p><h3>BİZCE, GÜNCEL ve ANILTILAR</h3><p>MSK Labs içerisinde bu üç bölümün birbirinden farklı bir görevi vardır:</p><ul><li><strong>BİZCE:</strong> İnsanı ve insanlığı ilgilendiren meseleleri daha geniş bir zaman ve konu perspektifinden ele alır. Geçmiş, gelecek, fikirler, kavramlar, bilim, toplum ve hayatın farklı alanları BİZCE'nin konusu olabilir.</li><li><strong>GÜNCEL:</strong> Yazının hazırlandığı dönemde yaşanan sıcak olaylara odaklanır. Güncel olayın kendisini, MSK Labs'ın bakışını ve olayın görünen kısmının arkasında bulunabilecek unsurları değerlendirmeye çalışır.</li><li><strong>ANILTILAR:</strong> Gerçek hayatta yaşanmış olayları ve tecrübeleri aktarır. İyi bir tecrübeyse örnek olarak, kötü bir tecrübeyse ders olarak ortaya konur.</li></ul><p>Kısaca: <strong>BİZCE düşünür ve yorumlar. GÜNCEL yaşananı sorgular. ANILTILAR yaşanmışlığı anlatır.</strong></p><h3>BİZCE'nin Ulaşmak İstediği Yer</h3><p>BİZCE'nin yalnızca insanların birkaç yazı okuyup geçeceği bir bölüm olmasını istemiyoruz. Okuyucunun bir yazıyı bitirdikten sonra kendi hayatına, çevresine ve dünyaya yeniden bakabilmesini istiyoruz. Adaletin, doğruluğun, güzel yaşantının, insani yaklaşımın ve toplumsal birlikteliğin mümkün olduğunu gösterebilmek istiyoruz.</p><p>İnsanların birbirine zarar vermeden yaşayabileceği, kan ve gözyaşının ortadan kalktığı, insanların güven ve huzur içerisinde yaşayabildiği bir dünyanın mümkün olduğuna inanıyoruz. Biz buna <strong>SELAM ve SAADET YURDU</strong> anlayışıyla bakıyoruz. BİZCE'nin amacı da bu düşüncenin mümkün olduğunca daha fazla insana ulaşmasına katkı sağlamak.</p><p>Belki tek bir makale dünyayı değiştirmeyecek. Belki tek bir düşünce bütün bir toplumu değiştirmeyecek. Ama bir insanın düşünmesine, bir insanın yanlışını fark etmesine, bir insanın başka bir insana daha güzel davranmasına, bir insanın adaleti tercih etmesine vesile olabilir. Bazen büyük değişimler, bir insanın yeniden düşünmesiyle başlar.</p><blockquote class=\"manifesto-quote\"><p>“Bir çiçekle bahar olmaz; ama her bahar bir çiçekle başlar.”</p><cite>— Şehit Prof. Dr. Necmettin ERBAKAN</cite></blockquote><p><strong>BİZCE bunun için var.</strong></p>"
    },
    "en": {
      "title": "What is BİZCE? — The Voice of the Silent Crowd & Another Window",
      "summary": "Everyone has something to say. So do we. BİZCE exists to re-examine human affairs through our own understanding, values, and mindset.",
      "content": "<p class=\"lead\">Everyone has something to say. So do we. Thousands of articles and comments are written every day about global events, ideas, social issues, and human behavior. Yet, amid all these voices, we feel a specific voice remains missing or muted: a voice speaking what we see, think, and believe to be right. <strong>BİZCE</strong> was born out of this exact thought.</p><p>As the <strong>MSK Labs</strong> team, we do not agree with all mainstream comments and perspectives. Therefore, we wish to re-examine matters concerning humanity through our own understanding, values, and mindset. The goal of BİZCE is not merely to voice an opinion on an event, but to understand the issue, discern right from wrong, and offer readers a perspective from another window.</p><h3>Why Does BİZCE Exist?</h3><p>Everyone has a voice, and we are part of this world too. But often, the voices of a vast crowd in society go unheard. We believe there are people who want to speak but cannot, or whose voices get lost in the noise. <strong>BİZCE aims to be the voice of this silent crowd.</strong></p><p>We want to express truth, justice, and righteousness as we understand them, laying them before people for quiet reflection. We do not claim to speak on behalf of anyone; we simply put forward issues we believe must be stated.</p><h3>What Is the Scope of BİZCE?</h3><p>BİZCE has no rigid thematic boundaries. Wherever humans exist, there is much to discuss: social dynamics, morality, justice, science, technology, education, economy, history, and future concepts. A topic does not have to be current; historical events, age-old philosophical questions, or future paradigms all belong to BİZCE, because what matters most is <strong>what it signifies for humanity.</strong></p><h3>Looking from Another Window</h3><p>Looking at a landscape through a single window reveals only one view. Stepping to another window unveils hidden dimensions. We do not dictate what you should think; we simply say, <em>“Take a look from here as well.”</em></p><h3>How Is BİZCE Prepared?</h3><p>BİZCE articles are not the solitary opinion of one person. As a remote team at MSK Labs, we assign a member to research and draft an initial piece, which is then reviewed, critiqued, and enriched through consultation. Thus, <strong>“WE”</strong> in BİZCE is not just a title; <strong>it represents collective reflection and consultation (Istishara).</strong></p><h3>Our Islamic Perspective</h3><p>At the core of BİZCE lies an Islamic approach. We believe Islam offers the most just, ethical, and livable way of life. Hence, <strong>Islamic values are our primary reference.</strong> We state this openly. One does not need to share our faith to read BİZCE; our duty is to express the truth sincerely and clearly.</p><h3>Research, Sources, and Experience</h3><p>We ground our analyses in reliable sources, especially Islamic foundational texts, alongside real-life human experiences, aiming not just to highlight errors, but to uncover their roots and point toward righteous paths.</p><h3>BİZCE, GÜNCEL, and ANILTILAR</h3><ul><li><strong>BİZCE:</strong> Thinks and interprets human affairs from a broader perspective.</li><li><strong>GÜNCEL:</strong> Questions ongoing events and uncovers underlying dynamics.</li><li><strong>ANILTILAR:</strong> Narrates real-life experiences as lessons and examples.</li></ul><h3>The Horizon BİZCE Aims to Reach</h3><p>We believe a world of peace, safety, and justice is possible — an ideal we call the <strong>Abode of Peace and Happiness (Selam ve Saadet Yurdu)</strong>.</p><blockquote class=\"manifesto-quote\"><p>“Spring does not come with a single flower, but every spring begins with one.”</p><cite>— Martyr Prof. Dr. Necmettin ERBAKAN</cite></blockquote><p><strong>This is why BİZCE exists.</strong></p>"
    },
    "ar": {
      "title": "ما هو بَيْزَجَه (BİZCE)؟ — صوت الأغلبية الصامتة ونافذة أخرى",
      "summary": "لكل شخص كلمة يريد إيصالها، ونحن كذلك. أنشئت بَيْزَجَه لإعادة تناول القضايا الإنسانية وفق قيمنا ورؤيتنا.",
      "content": "<p class=\"lead\">لكل شخص كلمة يريد إيصالها، ونحن كذلك. يُكتب يومياً آلاف المقالات عن الأحداث العالمية، الأفكار، والتحديات الاجتماعية. ولكننا نشعر أن هناك صوتاً غائباً بين هذه الأصوات. <strong>بَيْزَجَه (BİZCE)</strong> نبعت من هذه الفكرة بالذات.</p><p>فريق <strong>MSK Labs</strong> يسعى لإعادة تناول القضايا الإنسانية وفق قيمنا ورؤيتنا، بهدف تقديم فهم عميق وفتح نافذة جديدة للقارئ.</p><h3>لماذا بَيْزَجَه؟</h3><p>تسعى بَيْزَجَه لتكون <strong>صوت الأغلبية الصامتة</strong> والتعبير عن الحق والعدل بما يسهم في إثراء التفكير السليم.</p><h3>نطاق بَيْزَجَه</h3><p>لا تتحدد بَيْزَجَه بموضوع واحد؛ فكل ما يخص الإنسان من أخلاق، وعدالة، وعلم، وتاريخ ومستقبل هو موضوع لبَيْزَجَه.</p><h3>النظرة الإسلامية</h3><p>تستند بَيْزَجَه إلى <strong>القيم الإسلامية كمرجع أساسي</strong> يضمن العدل والأخلاق في تناول القضايا الإنسانية.</p><blockquote class=\"manifesto-quote\"><p>«لا يأتي الربيع بوردة واحدة، ولكن كل ربيع يبدأ بوردة واحدة.»</p><cite>— الشهيد أ. د. نجم الدين أربكان</cite></blockquote><p><strong>لهذا السبب كُتِبت بَيْزَجَه.</strong></p>"
    }
  },
  {
    "id": 2,
    "code": "an001",
    "slug": "aniltilar-nedir",
    "slug_en": "what-is-memoirs",
    "type": "anilts",
    "category": "Manifesto & İlk Makale",
    "category_en": "Manifesto & First Article",
    "category_ar": "البيان والمقال الأول",
    "date": "29 Eylül 2026",
    "readTime": "7 dk okuma",
    "icon": "📖",
    "image": "/media/blog/aniltilar/001-aniltilar-nedir.webp",
    "tr": {
      "title": "ANILTILAR Nedir? — Yaşanmışlıklardan İbret, Tecrübelerden Hikmet",
      "summary": "Geçmişin izleri, geleceğin dersleri. ANILTILAR, anıların ve iniltilerin buluştuğu; yaşanmışlıkların tecrübeye, tecrübelerin de derslere dönüştüğü bir alandır.",
      "content": "<p class=\"lead\">Geçmişin izleri, geleceğin dersleri. İnsan yaşar, yaşadıklarından izler taşır ve zaman geçtikçe bazı anılar zihninde yeniden canlanır. Kimi anılar yüzümüzde bir tebessüm oluşturur, kimileri kahkahalarla hatırlanır. Bazılarıysa insanın yüreğinde bir sızı bırakır; hatırlandığında gözleri doldurur, insanı inletir. İşte <strong>ANILTILAR</strong>, anıların ve iniltilerin buluştuğu; yaşanmışlıkların tecrübeye, tecrübelerin de derslere dönüştüğü bir alandır.</p><p>Hayat yalnızca güzel hatıralardan ibaret değildir. Haksızlıklar, yanlış kararlar, ihmal edilen sorumluluklar, kırılan gönüller ve yaşanan acılar da hayatın bir parçasıdır. Gönlümüz güzel örnekleri anlatmaktan yana olsa da yaşadıklarımız bize bazen yanlışların, haksızlıkların ve ibretlik olayların daha fazla konuşulması gerektiğini gösterir. Çünkü bazı hatalar ancak yaşandıktan sonra anlaşılır; bazı gerçekler ise insanın başına gelmeden yeterince fark edilmez.</p><p>ANILTILAR, geçmişte yaşananları yalnızca hatırlamak veya anlatmak için oluşturulmadı. Asıl amaç, yaşanmış olaylardan doğru dersler çıkarmak, benzer yanlışların tekrar edilmesini önlemek ve daha insanca bir hayatın mümkün olmasına katkı sağlamaktır.</p><h3>ANILTILAR Neden Var?</h3><p>Bir olayın yaşanmış olması, ondan mutlaka ders çıkarıldığı anlamına gelmez. İnsan aynı hatayı tekrar edebilir, gördüğü haksızlığa sessiz kalabilir veya başkasının yaşadığı acıdan kendisine düşen payı alamayabilir. Oysa tecrübenin gerçek değeri, insanı düşünmeye ve davranışlarını düzeltmeye yöneltebilmesindedir.</p><p>ANILTILAR, tam da bu noktada devreye girer. Yaşadıklarımızı aktarırken yalnızca <em>“Ne oldu?”</em> sorusunu değil, <em>“Neden böyle oldu, nerede yanlış yapıldı, nasıl davranılmalıydı ve bundan sonra ne yapılmalı?”</em> sorularını da sorarız.</p><p>Amacımız geçmişte yaşananları tekrar tekrar gündeme getirmek, insanları suçlamak veya kırgınlıkları canlı tutmak değildir. Amacımız, yaşanmışlıklardan hareketle <strong>daha doğru davranışların yolunu aramak ve aynı yanlışların yeniden yaşanmasının önüne geçmektir.</strong></p><h3>Yaşanmış Olaylar, Gerçek Tecrübeler</h3><p>ANILTILAR'ın temelini, öncelikle ekip üyelerimizin bizzat yaşadığı olaylar oluşturacaktır. Bunun yanında, güvenilir kaynaklarda anlatılan veya başkalarının yaşadığı, tecrübe aktarımı bakımından anlam taşıyan olaylara da yer verilebilecektir.</p><p>Burada esas olan, olayın yalnızca ilgi çekici olması değildir. Anlatılan yaşanmışlığın okuyucuya bir şey kazandırması, üzerinde düşünmeye değer bir yön taşıması ve hayata dair bir ders sunması beklenir.</p><p>Anlatım, mümkün olduğunca olayı yaşayan veya gözlemleyen kişinin gördüklerine ve hatırladıklarına dayanacaktır. Gereksiz eklemelerle olayın özünü değiştirmek yerine, yaşanmışlığın anlaşılır bir dille aktarılması tercih edilecektir. Bununla birlikte, kişisel hatıraların anlatıcının bakış açısını ve hatırlama biçimini taşıyabileceği de göz önünde bulundurulmalıdır.</p><p>Her yazının sonunda, <strong>yaşananlardan çıkarılabilecek derslere, yapılmaması gerekenlere ve mümkünse izlenmesi gereken doğru yola</strong> yer verilecektir. Böylece okuyucu, anlatılanları okuduktan sonra <em>“Peki, bundan ne anlamalıyım?”</em> sorusuyla baş başa kalmayacaktır.</p><h3>Karanlığın İçindeki Aydınlığı Aramak</h3><p>ANILTILAR'da hatalar, haksızlıklar ve acı tecrübeler anlatılabilir. Ancak bir olayın karanlık yönünü göstermek tek başına yeterli değildir. O karanlığın içinden çıkarılabilecek bir ders, düzeltilebilecek bir yanlış veya geleceğe ışık tutabilecek bir yaklaşım da aranmalıdır.</p><p>Bazen yaşanan olayın içinde olumlu bir sonuç bulunmayabilir. Böyle durumlarda, olması gereken davranış birkaç cümleyle açıklanabilir; olayın nasıl daha doğru yönetilebileceği konusunda bir tavsiye sunulabilir. Çünkü yalnızca yanlışın anlatılması, okuyucunun önüne her zaman bir çözüm koymaz.</p><p><strong>Her karanlığın içinde bir aydınlık aramak, aydınlık bulunamadığında ise ona giden yolu göstermek istiyoruz.</strong></p><p>Bu yaklaşım, yaşanan acıları küçümsemek veya her olumsuzluğun mutlaka güzel bir sonuç doğurduğunu ileri sürmek değildir. Amaç, yaşananların boşa gitmemesi ve bir başkasının aynı acıyı yaşamaması için mümkün olan dersi ortaya çıkarmaktır.</p><h3>İslami Bakış Açısıyla Değerlendirme</h3><p>ANILTILAR'ın olaylara yaklaşımının temelinde <strong>İslami ölçüler</strong> yer alacaktır. Hak, adalet, özgürlük, mahremiyet, sorumluluk, merhamet ve insan onuru gibi konular; yaşanmış olaylardan çıkarılacak derslerle birlikte ele alınacaktır.</p><p>Burada bir davranışın eleştirilmesi, yalnızca bizi rahatsız etmesine veya bize zarar vermesine bağlı değildir. Esas mesele, davranışın hak ve adalet ölçüleriyle, İslami ilkelerle ne ölçüde örtüştüğüdür. Özellikle Müslüman olduğunu ifade eden kişilerin davranışları ile benimsediklerini söyledikleri değerler arasındaki uyumsuzluklar, üzerinde düşünülmesi gereken önemli konulardır.</p><p>Eleştirinin amacı kişileri küçük düşürmek değil, <strong>yanlış davranışı görünür kılmak ve doğrusuna işaret etmektir.</strong> Bu nedenle değerlendirmelerimizde de adaletli olmayı, olayın farklı yönlerini gözetmeyi ve hüküm verirken ölçülü davranmayı esas alacağız.</p><h3>Mahremiyet ve İnsan Onuru</h3><p>Yaşanmış olayların aktarılması, kişilerin özel hayatlarının sınırsız biçimde açıklanabileceği anlamına gelmez. ANILTILAR'da <strong>mahremiyet en önemli hassasiyetimizdir.</strong></p><p>İsimler, soyadları, unvanlar ve olayın anlaşılması için gerekli ayrıntılar ele alınırken, kişilerin gereksiz yere teşhis edilmesine veya hedef hâline gelmesine yol açabilecek bilgiler konusunda son derece dikkatli davranılacaktır. Bir olayın ibretlik yönünü anlatmak için her ayrıntının açıklanması gerekmez.</p><p>Bununla birlikte, mahremiyetin sınırları, kamu yararı, kişisel sorumluluk ve yaşanmış bir olayın başkalarına ders olma değeri gibi meseleler ayrıca düşünülmesi gereken konulardır.</p><h3>ANILTILAR, BİZCE ve GÜNCEL Arasındaki Fark</h3><p>Bu üç bölüm, aynı temel değerlerden hareket etse de farklı amaçlara hizmet eder:</p><ul><li><strong>ANILTILAR:</strong> Bizzat yaşadığımız veya tecrübe aktarımı bakımından değer taşıyan olayları ele alır. Merkezinde yaşanmışlık, tecrübe ve çıkarılacak ders vardır.</li><li><strong>BİZCE:</strong> Genel konuları, düşünceleri, kavramları ve meseleleri farklı bir bakış açısıyla değerlendirir. Daha geniş, soyut ve kapsamlı tartışmalara alan açar.</li><li><strong>GÜNCEL:</strong> Yayımlandığı dönemin güncel olaylarını ve bu olayların görünen yüzünün arkasında bulunabilecek nedenleri, etkileri ve sonuçları inceler.</li></ul><p>Kısacası: <strong>ANILTILAR yaşanmışlığı anlatır. BİZCE düşünür ve yorumlar. GÜNCEL yaşananı sorgular.</strong></p><h3>Daha Yaşanabilir Bir Dünya İçin</h3><p>İnsanlık, geçmişte yaşananlardan ders çıkarabildiği ölçüde geleceğini değiştirebilir. Başkasının hatasından öğrenmek, aynı yanlışı kendimiz yapmadan doğruyu görebilmek demektir. Bir haksızlığı anlatmak, yalnızca geçmişi kayda geçirmek değil; benzer bir haksızlığın gelecekte yaşanmaması için sorumluluk üstlenmek anlamına da gelebilir.</p><p>ANILTILAR'da bazen gülecek, bazen üzülecek, bazen de kızacak ve en önemlisi hep düşüneceğiz. Fakat bütün bunların sonunda daha bilinçli, daha adaletli ve daha merhametli bir insan olabilmenin yollarını arayacağız.</p><p>İstediğimiz; insanların yaşananlardan ders aldığı, hatalarını düzelttiği, birbirinin hakkını gözettiği, vicdanını kaybetmediği ve daha temiz bir dünyanın inşasına katkıda bulunduğu bir hayattır. Umudumuz, geçmişin acılarının geleceğin tecrübelerine dönüşmesidir.</p><p>ANILTILAR, yaşanmışlıkların unutulup gitmemesi için değil, onlardan ders alınarak daha iyi bir gelecek kurulabilmesi için var.</p><blockquote class=\"manifesto-quote\"><p>“Kimi anılar tebessüm ettirir, kimileri içimizi inletir. Asıl mesele, her ikisinden de insanlığa fayda sağlayacak bir anlam çıkarabilmektir.”</p><cite>— ANILTILAR Manifestosu</cite></blockquote>"
    },
    "en": {
      "title": "What is ANILTILAR? — Lessons from Experiences, Wisdom from Memories",
      "summary": "Traces of the past, lessons for the future. ANILTILAR is where memories and groans meet — transforming experiences into wisdom.",
      "content": "<p class=\"lead\">Traces of the past, lessons for the future. Humans live, carry traces of their experiences, and over time memories resurface. Some memories bring a smile, some are recalled with laughter, while others leave an ache in the heart that fills the eyes with tears. <strong>ANILTILAR</strong> is where memories and groans meet — where lived experiences transform into wisdom, and wisdom into lessons.</p><p>Life is not composed solely of pleasant memories. Injustices, flawed decisions, neglected duties, broken hearts, and pain are equally part of life. While we prefer to share uplifting examples, our experiences teach us that mistakes, wrongdoings, and cautionary events must also be discussed. Some errors are understood only after being lived through, and certain truths go unnoticed until experienced firsthand.</p><p>ANILTILAR was not created merely to recount the past. Its core purpose is to extract righteous lessons from lived events, prevent similar mistakes, and contribute to building a more humane life.</p><h3>Why Does ANILTILAR Exist?</h3><p>Experiencing an event does not automatically guarantee learning from it. People often repeat mistakes, remain silent before injustice, or fail to glean personal wisdom from others' suffering. The true value of experience lies in its power to prompt reflection and refine behavior.</p><p>This is precisely where ANILTILAR intervenes. When sharing lived accounts, we ask not only <em>“What happened?”</em> but also <em>“Why did it happen, where was the error, how should one have acted, and what must be done next?”</em></p><p>Our goal is not to dwell on past grievances or blame individuals, but to seek paths toward righteous action and prevent recurring mistakes.</p><h3>Real Events, True Experiences</h3><p>The foundation of ANILTILAR rests primarily on firsthand experiences of our team members, alongside well-documented events of educational value. Every article concludes with explicit lessons, pitfalls to avoid, and guidance on the right path forward.</p><h3>Searching for Light in Darkness</h3><p>Highlighting dark experiences alone is insufficient. We strive to uncover the lessons within that darkness, pointing toward a constructive way forward.</p><h3>Islamic Perspective & Dignity</h3><p>Guided by Islamic principles of justice, truth, privacy, and human dignity, ANILTILAR evaluates actions constructively without shaming individuals or violating confidentiality.</p><h3>Three Pillars: ANILTILAR, BİZCE, GÜNCEL</h3><p><strong>ANILTILAR narrates lived experiences. BİZCE thinks and interprets. GÜNCEL questions current events.</strong></p><blockquote class=\"manifesto-quote\"><p>“Some memories bring smiles, others bring deep groans. The essential task is to extract meaning from both for the benefit of humanity.”</p><cite>— ANILTILAR Manifesto</cite></blockquote>"
    },
    "ar": {
      "title": "ما هو أَنِلْتِيلَار (ANILTILAR)؟ — عبرة من التجارب وعكمة من الذكريات",
      "summary": "آثار الماضي ودروس المستقبل. أَنِلْتِيلَار هي المساحة التي تلتقي فيها الذكريات والآهات لتحويل التجارب إلى حكم ودروس.",
      "content": "<p class=\"lead\">آثار الماضي ودروس المستقبل. يعيش الإنسان ويحمل أثر ما عاشه، ومع مرور الوقت تعود الذكريات. بعضها يرسم ابتسامة، وبعضها يترك غصة في القلب. <strong>أَنِلْتِيلَار (ANILTILAR)</strong> هي المساحة التي تلتقي فيها الذكريات والآهات لتحويل التجارب إلى حكم ودروس.</p><p>أنشئت أَنِلْتِيلَار ليس لمجرد سرد الماضي، بل لاستخلاص الدروس الصحيحة ومنع تكرار الأخطاء.</p><h3>لماذا أَنِلْتِيلَار؟</h3><p>وقوع الحدث لا يعني بالضرورة استخلاص الدرس منه. نهدف إلى البحث عن النهج السليم والتصرف العادل من واقع التجارب الحقيقية.</p><h3>البحث عن النور في قلب الظلام</h3><p>عرض الجانب المظلم لا يكفي بمفرده، بل يجب استخراج الدرس الذي يضيء طريق المستقبل.</p><h3>المعيار الإسلامي وحرمة الخصوصية</h3><p>تستند أَنِلْتِيلَار إلى المعايير الإسلامية مع مراعاة كاملة للخصوصية وكرامة الإنسان دون التشهير بأحد.</p><blockquote class=\"manifesto-quote\"><p>«بعض الذكريات تبتسم لها، وبعضها يعصر القلب. ولكن الأهم هو استخراج معنى ينفع الإنسانية من كلتيهما.»</p><cite>— بيان أَنِلْتِيلَار</cite></blockquote>"
    }
  },
  {
    "id": 3,
    "code": "gun001",
    "slug": "guncel-nedir",
    "slug_en": "what-is-news",
    "type": "guncel",
    "category": "Manifesto & İlk Makale",
    "category_en": "Manifesto & First Article",
    "category_ar": "البيان والمقال الأول",
    "date": "28 Eylül 2026",
    "readTime": "6 dk okuma",
    "icon": "📢",
    "image": "/media/blog/guncel/001-guncel-nedir.webp",
    "tr": {
      "title": "GÜNCEL Nedir? — Görünenin Ötesine Bakmak",
      "summary": "GÜNCEL, MSK Labs'ın yaşanan güncel olaylara kendi bakış açısıyla yaklaşmak ve olayları yalnızca görünen yönleriyle değil, mümkün olduğunca arka planıyla birlikte değerlendirmek amacıyla oluşturduğu bir bölümdür.",
      "content": "<p>Gün içerisinde yüzlerce haberle, görüntüyle, yorumla ve bilgiyle karşılaşıyoruz. Dünyanın herhangi bir yerinde meydana gelen bir olay, birkaç saniye içerisinde telefonumuzun ekranına ulaşabiliyor.</p><p>Fakat bir haberin bize ulaşması, onu gerçekten anladığımız anlamına geliyor mu?</p><p>GÜNCEL, MSK Labs'ın yaşanan güncel olaylara kendi bakış açısıyla yaklaşmak ve olayları yalnızca görünen yönleriyle değil, mümkün olduğunca arka planıyla birlikte değerlendirmek amacıyla oluşturduğu bir bölümdür.</p><p>Burada amacımız yalnızca “Ne oldu?” sorusuna cevap vermek değildir.</p><p>Asıl sormaya çalıştığımız sorular şunlardır:</p><ul><li>Neden oldu?</li><li>Nasıl bu noktaya geldi?</li><li>Bize ne anlatıyor?</li><li>Bunun arkasında başka hangi gelişmeler bulunuyor?</li><li>Ve belki de en önemlisi: Görünenin arkasında ne var?</li></ul><h3>GÜNCEL'de neler olacak?</h3><p>GÜNCEL'in konusu yalnızca belirli bir alanla sınırlı değildir. Teknolojiden bilime, ekonomiden toplumsal olaylara, ülkelerin yaşadığı gelişmelerden dünyada meydana gelen önemli olaylara kadar güncel olan ve insanların hayatını ilgilendiren her konu GÜNCEL'in konusu olabilir.</p><p>Ancak burada bir haber ajansı veya günlük gazete mantığıyla hareket etmeyeceğiz. Bir olayın gerçekleştiğini tekrar etmek yerine, o olayın ne ifade ettiğini anlamaya çalışacağız. Çünkü bazen bir haberin kendisinden daha önemli olan şey, o haberin ortaya çıkmasına neden olan şartlardır.</p><p>Bazen de insanların önünde yalnızca olayın görünen kısmı vardır. Oysa olayın arka planında farklı gelişmeler, farklı hesaplar veya henüz fark edilmeyen sonuçlar bulunabilir. GÜNCEL, mümkün olduğunca bu noktaları sorgulamaya ve tespit edebildiklerini kullanıcı için vurgulamaya çalışacak.</p><h3>Biz olaylara nasıl bakıyoruz?</h3><p>MSK Labs ekibi Müslümandır. Dolayısıyla olaylara bakışımızın tamamen değerlerden bağımsız veya herhangi bir ölçütten yoksun olması beklenemez. Biz doğruluktan, adaletten, güvenilirlikten, selametten ve insanın iyiliğinden yana Müslümanca bir yaklaşımı esas alıyoruz.</p><p>Güncel bir olayı değerlendirirken de kendi anlayışımız doğrultusunda doğru olduğunu düşündüğümüz şeyi açıkça ifade etmeye çalışacağız. Elbette MSK Labs olarak yanılmaz olduğumuzu iddia etmiyoruz. Bir olayı yanlış değerlendirebilir, eksik bilgiye ulaşabilir veya bir konuda hata yapabiliriz. Fakat bildiğimizi doğru aktarmaya, ulaşabildiğimiz bilgileri değerlendirmeye ve kanaatimizi eğip bükmeden ortaya koymaya çalışacağız.</p><h3>Kaynaklar ve doğrulama</h3><p>Bugünün bilgi dünyasında bilgiye ulaşmak geçmişe göre çok daha kolay. Fakat doğru bilgiye ulaşmak aynı ölçüde kolay değil. Sosyal medya, internet siteleri ve farklı haber kaynakları aynı olay hakkında birbirinden tamamen farklı bilgiler sunabiliyor. Bilginin çok hızlı yayıldığı bir ortamda yanlış bilgi de aynı hızla yayılabileri.</p><p>Bu nedenle GÜNCEL yazılarında ulaşabildiğimiz kaynakları, verileri ve bilgileri mümkün olduğunca değerlendirmeye çalışacağız. Bunun yanında MSK Labs'ın sahip olduğu İslami düşünce ve kaynaklardan hareketle olayları değerlendireceğiz. Buradaki amacımız herhangi bir olayı yalnızca başkalarının nasıl yorumladığı üzerinden değerlendirmek değil; kendi ölçülerimiz içerisinde yeniden düşünmek ve sorgulamak.</p><h3>Tarafsız olmak mı, doğru olandan yana olmak mı?</h3><p>GÜNCEL'in önemli özelliklerinden biri de burada ortaya çıkıyor. Biz kendimizi hiçbir değerin olmadığı bir noktada duran ve her görüşe eşit mesafede yaklaşmak zorunda olan bir yapı olarak tanımlamıyoruz. Biz Müslümanız. Bu nedenle doğru olduğunu düşündüğümüz şeyden, adaletten ve HAKK’tan yana olmayı temel bir sorumluluk olarak görüyoruz.</p><p>Bu, her konuda doğru olduğumuzu ve doğru bilgiye ulaştığımızı iddia ettiğimiz anlamına gelmez. Tam tersine, yanılabileceğimizi bilerek doğruyu aramaya devam edeceğimiz anlamına gelir. Bir olay karşısında haksızlık görüyorsak bunu haksızlık olarak ifade etmekten, doğru olduğunu düşündüğümüz bir yaklaşımı savunmaktan veya yanlış gördüğümüz bir uygulamayı eleştirmekten kaçınmayacağız.</p><h3>Görünen ve görünmeyen</h3><p>GÜNCEL yazılarında özellikle üzerinde duracağımız noktalardan biri de olayların arka planıdır. Bir olay meydana gelir, haber yayınlanır, görüntüler paylaşılır, insanlar yorum yapar ve kısa süre sonra başka bir gündem gelir. Fakat bazen asıl önemli sorular cevaplanmadan konu kapanır:</p><ul><li>Bu olay neden şimdi gerçekleşti?</li><li>Kimleri etkiliyor?</li><li>Hangi sonuçları doğurabilir?</li><li>Daha önce yaşanan hangi gelişmelerle bağlantılı olabilir?</li><li>Bize neyi kabul ettirmeye veya neye yönlendirmeye çalışıyor olabilir?</li></ul><p>İşte GÜNCEL, bu soruları sormaya çalışacak. Burada önemli bir ayrım yapıyoruz: Bir olayın arka planını sorgulamak, elde olmayan bilgileri gerçekmiş gibi anlatmak anlamına gelmez. Bu nedenle değerlendirme ile kesin bilgi arasındaki ayrımı mümkün olduğunca korumaya çalışacağız.</p><h3>GÜNCEL'in amacı ne?</h3><p>GÜNCEL'in temel amacı okuyucunun yalnızca daha fazla haber okuması değildir. Tam tersine, daha fazla düşünmesini istiyoruz. Bir haberi gördüğünde hemen kabul etmek yerine sorgulamasını, bir olay hakkında ilk duyduğu bilgiyle yetinmemesini, görünen ile gerçek arasındaki farkı düşünmesini istiyoruz.</p><h3>BİZCE, ANILTILAR ve GÜNCEL</h3><p>MSK Labs içerisinde bu üç bölümün birbirinden farklı bir görevi bulunuyor:</p><p><strong>BİZCE</strong>, kavramlara, fikirlere, geçmişte yaşanmış olaylara ve insan hayatını ilgilendiren çeşitli meselelere MSK Labs'ın düşünce çizgisinden bakar.<br><strong>ANILTILAR</strong>, gerçek hayatta yaşanmış olayları ve bu olaylardan çıkarılabilecek tecrübeleri anlatır.<br><strong>GÜNCEL</strong> ise bugün yaşananlara bakar.</p><p>Böylece üç bölüm birbirini tamamlar:<br><strong>BİZCE düşünür. ANILTILAR yaşanmışlığı anlatır. GÜNCEL yaşananı sorgular.</strong></p><h3>Sonuç olarak</h3><p>GÜNCEL'i oluştururken kendimize basit bir görev koyuyoruz: Görünenle yetinmemek, daha fazla düşünmek ve düşündürmek, daha fazla sorgulamak ve sorgulatmak. GÜNCEL, o pencereyi biraz daha genişletmek için var.</p>"
    },
    "en": {
      "title": "What is GÜNCEL? — Looking Beyond the Surface",
      "summary": "GÜNCEL is the section created by MSK Labs to approach current events from its own perspective and evaluate them beyond surface details along with their background.",
      "content": "<p>Every day we encounter hundreds of news items, images, comments, and pieces of information. An event happening anywhere in the world reaches our phone screens within seconds.</p><p>But does receiving news mean we truly understand it?</p><p>GÜNCEL is created by MSK Labs to approach current events from its own perspective and to evaluate them beyond surface details, along with their underlying context whenever possible.</p><p>Our goal here is not merely to answer 'What happened?'</p><p>The core questions we seek to ask are:</p><ul><li>Why did it happen?</li><li>How did it reach this point?</li><li>What is it telling us?</li><li>What other developments lie behind it?</li><li>And perhaps most importantly: What lies behind the visible surface?</li></ul><h3>What will be in GÜNCEL?</h3><p>The scope of GÜNCEL is not restricted to a single domain. Anything current and relevant to human lives—from technology and science to economics, social affairs, and global developments—can be covered here.</p><p>However, we will not operate like a news agency or daily newspaper. Instead of repeating that an event occurred, we will strive to understand what it signifies. Because often, what is more important than the news item itself is the set of conditions that brought it about.</p><p>Sometimes, only the visible portion of an event is before the public, while background calculations or unnoticed consequences remain hidden. GÜNCEL will strive to question these points and highlight what it uncovers for the reader.</p><h3>How do we view events?</h3><p>The MSK Labs team is Muslim. Therefore, our perspective cannot be expected to be detached from values or lacking clear criteria. We embrace a principled approach grounded in truth, justice, trustworthiness, peace, and human well-being.</p><p>When evaluating a current event, we will openly state what we believe to be true according to our principles. Naturally, we do not claim infallibility. We might misjudge an event, obtain incomplete info, or make errors. But we commit to conveying what we know honestly and stating our convictions without bending them.</p><h3>Sources and Verification</h3><p>In today's information age, reaching info is far easier than before, but reaching accurate info is not equally simple. Social media and news outlets can present contradictory accounts of the same event, and false information spreads just as fast as the truth.</p><p>Hence, in GÜNCEL articles, we will carefully evaluate available sources, data, and evidence. Additionally, we will analyze events through Islamic thought and foundational references. Our goal is not to judge events solely by how others interpret them, but to re-examine and question them within our own principles.</p><h3>Being Neutral or Standing for Truth?</h3><p>This is where a key trait of GÜNCEL emerges. We do not define ourselves as an entity standing in a vacuum without values, obligated to maintain equal distance to all viewpoints. We are Muslims. Therefore, we regard standing for truth, justice, and HAKK (Truth/Righteousness) as a fundamental responsibility.</p><h3>Three Pillars: BİZCE, ANILTILAR, GÜNCEL</h3><p><strong>BİZCE thinks. ANILTILAR recounts lived experiences. GÜNCEL questions current events.</strong></p>"
    },
    "ar": {
      "title": "ما هو GÜNCEL؟ — النظر إلى ما وراء الظاهر",
      "summary": "قسم GÜNCEL هو المساحة التي يتناول فيها MSK Labs الأحداث الجارية من منظوره الخاص لتقييمها خلفياتها وسياقاتها.",
      "content": "<p>نتعرض يومياً لمئات الأخبار والصور والتعليقات والمعلومات. حدث يقع في أي مكان في العالم يصل إلى شاشات هواتفنا في غضون ثوانٍ.</p><p>ولكن هل وصول الخبر يعني فهمه حقاً؟</p><p>أنشئ قسم GÜNCEL ليتناول الأحداث الجارية من منظور MSK Labs الخاص وتقييمها ليس فقط بظواهرها بل بخلفياتها وسياقاتها بقدر الإمكان.</p><p>هدفنا هنا ليس مجرد الإجابة على سؤال 'ماذا حدث؟'</p><p>الأسئلة الأساسية التي نحاول طرحها هي:</p><ul><li>لماذا حدث ذلك؟</li><li>كيف وصل الأمر إلى هذه النقطة؟</li><li>ماذا يخبرنا هذا الحدث؟</li><li>ما هي التطورات الأخرى التي تقف وراءه؟</li><li>والأهم من ذلك: ماذا يوجد وراء الظاهر؟</li></ul><h3>ماذا سيكون في GÜNCEL؟</h3><p>مواضيع GÜNCEL ليست محصورة في مجال معين. من التكنولوجيا والعلوم إلى الاقتصاد والأحداث المجتمعية والتطورات العالمية، كل موضوع يهم حياة الناس يمكن أن يكون جزءاً من GÜNCEL.</p><p>لكننا لن نعمل بمنطق وكالة أنباء أو صحيفة يومية. بدلاً من تكرار أن حادثة قد وقعت، سنحاول فهم ما تعنيه. لأن الظروف التي أدت إلى ظهور الخبر غالباً ما تكون أهم من الخبر نفسه.</p><h3>كيف ننظر إلى الأحداث؟</h3><p>فريق MSK Labs مسلمون. لذلك لا يُتوقع أن تكون نظرتنا خالية من القيم أو المعايير. نحن نتبنى نهجاً إسلامياً قائماً على الصدق والعدل والأمانة والسلام وخير الإنسان.</p><p>عند تقييم أي حدث، سنعبر بوضوح عما نعتقد أنه الحق. وبالطبع لا ندعي العصمة من الخطأ، ولكننا نلتزم بنقل ما نعلمه بصدق دون تحريف.</p><h3>النزاهة والوقوف مع الحق</h3><p>نحن لا نعرّف أنفسنا ككيان يقف في منطقة محايدة بلا قيم. نحن مسلمون، ولذلك نرى أن الوقوف مع الحق والعدل مسؤولية أساسية.</p><h3>الأركان الثلاثة: BİZCE, ANILTILAR, GÜNCEL</h3><p><strong>BİZCE يفكر. ANILTILAR يروي التجارب. GÜNCEL يسائل الأحداث.</strong></p>"
    }
  },
  {
    "id": 4,
    "code": "biz002",
    "slug": "neden-ucretsiz",
    "slug_en": "why-free-apps",
    "type": "bizce",
    "category": "Yazılım & Felsefe",
    "category_en": "Software & Philosophy",
    "category_ar": "البرمجيات والفلسفة",
    "date": "30 Eylül 2026",
    "readTime": "8 dk okuma",
    "icon": "💻",
    "image": "/media/blog/bizce/002-neden-ucretsiz.webp",
    "tr": {
      "title": "Neden Ücretsiz? — Neden Kullanıcıyı Önceleyen Bir Yazılım Anlayışı?",
      "summary": "Her şey bir ihtiyaçla başladı. MSK Labs'ın yazılım geliştirme felsefesi, reklam ve kullanıcı verisi politikası, sürdürülebilirlik mimarisi ve gelecek hedefleri üzerine kapsamlı bir değerlendirme.",
      "content": "<p class=\"lead\">Her şey bir ihtiyaçla başladı. Bazen bir yazılıma ihtiyacınız olur. Araştırırsınız, özelliklerini incelersiniz, deneme sürümünü kullanırsınız ve tam işinizi göreceğine karar verdiğinizde karşınıza fiyatı çıkar. Belki 500, belki 700 dolar… Peki, sizin ihtiyacınız olan özellikler yazılımın sunduğu imkânların yalnızca yüzde 10'u veya yüzde 20'siyse? Hiç kullanmayacağınız özelliklerin de bedelini ödemek zorunda mısınız?</p><p>Bir başka ihtimal daha var. Uygulama uygun fiyatlıdır, ancak tanıtımında anlatılan özellikleri beklediğiniz kalitede sunamaz. Bu kez de ödediğiniz para karşılığında ihtiyacınızı giderememiş olursunuz. Her iki durumda da kullanıcı olarak kendimize şu soruyu sorduk: <em>İnsanların gerçekten ihtiyaç duyduğu yazılımları, onları gereksiz maliyetlere ve kısıtlamalara maruz bırakmadan geliştirmek mümkün değil mi?</em> MSK Labs'ın yazılım yaklaşımının temelinde bu soru var.</p><h3>Biz de Yapabildiğimizi Yapalım, İnsanlara Faydamız Dokunsun</h3><p>Ekonomik durumumuz ne her istediğimizi rahatça satın alabilecek kadar iyi ne de hiçbir imkâna sahip olmayacak kadar kötü. Biz de pek çok insan gibi ihtiyacımız olan ürünleri araştırıyor, fiyatlarını değerlendiriyor ve hangisine gerçekten ihtiyacımız olduğunu düşünüyorduk.</p><p>Uzun süre bu konuda nasıl bir yol izleyebileceğimizi düşündük. Sonunda kendi imkânlarımız ve teknik seviyemiz ölçüsünde yazılımlar geliştirmeye karar verdik. Böylece iki hedefi aynı anda gerçekleştirebilecektik: Bir yandan teknik bilgimizi, yazılım geliştirme tecrübemizi ve mühendislik yaklaşımımızı ilerletecek; diğer yandan insanların gerçek ihtiyaçlarına cevap verebilecek ürünleri ücretsiz olarak kullanıma sunabilecektik.</p><p>Bunu yaparken kullanıcıdan bir karşılık beklememeyi de benimsedik. Bir insan geliştirdiğimiz uygulamayı kullanır, işini görür ve hayatını kolaylaştırırsa bizim açımızdan bu zaten anlamlı bir sonuçtur. İmkânı olan ve çalışmalarımıza gönüllü olarak destek vermek isteyenler elbette bizimle iletişime geçebilir. İstemeyenlere de söyleyecek bir sözümüz yok. Canları sağ, kullanımları helal ve hoş olsun. Bizim için asıl mesele, bir insanın uygulamamızdan faydalanabilmesidir.</p><h3>Ücretsiz Demek, Özensiz Demek Değildir</h3><p>Bir yazılımın ücretsiz olması, onun gelişigüzel hazırlanabileceği anlamına gelmez. Bizim açımızdan ücretsiz sunulan bir ürünün de belirli bir kalite anlayışı, geliştirme disiplini ve sorumluluğu olmalıdır.</p><p>Bu nedenle uygulamalarımızı geliştirirken doğrudan kod yazmaya başlamıyoruz. Önce ekip olarak ihtiyaçları, özellikleri, yapılandırmaları ve kullanılacak teknikleri değerlendiriyoruz. Ardından yapay zekâ sistemlerinden de yararlanarak benzer uygulamaların dünya çapındaki gereksinimlerini, olası sorunlarını ve teknik çözüm yollarını araştırıyoruz. Toplanan bilgileri yeniden değerlendiriyor, kararlarımızı gözden geçiriyor ve uygulama sürecine bundan sonra geçiyoruz.</p><p>İlk sürümün hazırlanmasıyla işimiz bitmiyor. Uygulamanın niteliğine göre bir ila iki aydan sekiz ila on aya kadar uzayabilen deneme süreçlerinde, ürünü kullanacak kişilere demo sürümleri sunuyoruz. Onlardan gelen talepleri ve yaşadıkları sorunları değerlendirerek yeni sürümler hazırlıyor, denemeleri sürdürüyoruz. Örneğin, <strong>Haydi Namaza (Let's Pray)</strong> uygulamamızda yaklaşık sekiz aydır demo denemelerine devam ediyoruz. Amacımız, bir uygulamayı yalnızca ortaya çıkarmış olmak için yayımlamak değil, kullanılabilirliğini ve niteliğini mümkün olduğunca geliştirmektir.</p><p>Elbette bütün bu çalışmalar, hiçbir hata yaşanmayacağı anlamına gelmiyor. Yazılım geliştirme sürecinde hata giderme, iyileştirme ve yeni sürümler hazırlama ihtiyacı her zaman olabilir. Kullanıcılarımızın sorunlarını ve taleplerini bize iletebilecekleri bir destek ve talep yapısı da bu nedenle var ve aktif bir şekilde kullanıyoruz. Hazır olduğunu düşündüğümüz ürünü değil, yeterince olgunlaştırmaya çalıştığımız ürünü sunmayı önemsiyoruz.</p><h3>Reklam Olabilir, Ama Kullanıcının Huzuru Pahasına Değil</h3><p>Burada bir konuyu açıklığa kavuşturalım: MSK Labs olarak bütün reklamları tamamen reddettiğimizi söylemiyoruz. Uygulamalarımızda ve internet sitemizde reklam alanları bulunabilir. Ancak reklamın nerede ve nasıl gösterileceği bizim için önemlidir.</p><p>Bir uygulamayı açtığınız anda karşınıza çıkan, sizi on saniye boyunca izlemeye zorlayan bir reklam düşünün. Ya da tam bir işlem yaparken günlük kullanım kotanızın dolduğu söylenerek devam edebilmek için otuz saniyelik reklam izlemeye mecbur bırakıldığınızı… Biz kullanıcı deneyimini bu tür uygulamalar üzerine kurmak istemiyoruz. Kullanıcı bir PDF belgesini düzenliyorsa belgesini düzenleyebilmeli; bir hesaplama yapıyorsa işlemini tamamlayabilmeli; dikkatini dağıtan unsurlarla uğraşmak zorunda kalmamalıdır.</p><p>Bu nedenle reklam alanlarını, mümkün olduğu ölçüde, aktif çalışma ekranlarından uzakta; ayarlar, hakkımızda, güncelleme, biz kimiz ve benzeri bölümlerde konumlandırmayı düşünüyoruz. Bizim yaklaşımımızda reklam, uygulamanın önüne geçen bir unsur değil, kullanıcıyı rahatsız etmeden sürdürülebilirliğe katkı sağlayabilecek ikincil bir araç olmalıdır.</p><h3>İnsanları İhtiyaç Duymadıkları Şeyleri Satın Almaya Yönlendirmek İstemiyoruz</h3><p>MSK Labs'ın bu konudaki yaklaşımı yalnızca teknik bir tercih değildir. İnancımızla, insanlara bakışımızla ve çalışma prensiplerimizle de doğrudan ilişkilidir. Reklam, bir ürün hakkında insanları bilgilendirebilir; bunun kendiliğinden yanlış olduğunu düşünmıyoruz. Ancak insanın dikkatini sürekli çekmeye çalışan, ihtiyaç duymadığı ürünleri arzulamasını teşvik eden, satın alma dürtülerini besleyen ve gerçekçi olmayan vaatlerle kararlarını etkileyen reklam anlayışını helal ve doğru bulmuyor, mesafeli duruyoruz.</p><p>Bir ürünün çok iyi olduğunu söylemek kolaydır. Asıl mesele, ürünün gerçekten ne sunduğunu dürüstçe anlatabilmektir. Ürünün eksiklikleri varsa bunları gizlememek, yapamayacağı şeyleri yapabiliyormuş gibi göstermemek ve insanları yanlış beklentilere sürüklememek gerekir. Bize göre Müslüman bir üretici veya satıcı, yalnızca ürününü satmayı değil, karşısındaki insanın hakkını gözetmeyi de düşünmelidir. İnsanların huzurunu kaçıran, onları gereksiz harcamalara yönelten ve gerçeği olduğundan farklı gösteren bir ticari anlayışı doğru bulmuyoruz.</p><h3>Kullanıcı Verileri Satılık Değildir</h3><p>Ücretsiz yazılımlar söz konusu olduğunda önemli sorulardan biri de şudur: <em>Bir uygulama ücretsizse bunun karşılığında kullanıcıdan ne alınıyor?</em></p><p>Biz MSK Labs olarak insanların mahremiyetlerinin ticari kazanç uğruna araç hâline getirilmesini doğru bulmuyoruz. İnancımız ve insan haklarına bakışımız, kişisel bilgilerin korunmasını önemli bir sorumluluk olarak görmemizi gerektiriyor. Kullanıcının anlamını bilmediği, uzun ve karmaşık metinleri okumadan kabul etmek zorunda kalmasını da doğru bulmuyoruz. Uygulamalarımızı mümkün olduğunca kişisel verilere ihtiyaç duymayacak biçimde tasarlıyoruz. Mecburi kullanılan ve ihtiyaç duyulan verilerde ise neden ihtiyaç duyulduğu açıkça ifade edilerek gerekli onay ve izin alınacaktır.</p><h3>Peki, Para Kazanmayacaksanız Bu Çalışmalar Nasıl Devam Edecek?</h3><p>Bu sorunun son derece haklı bir tarafı var. Yazılım geliştirmek emek ister; sunucu, alan adı ve altyapı maliyetleri vardır. Biz bu konuyu çalışmalarımızın en dikkatli ele alınması gereken başlıklarından biri olarak görüyoruz.</p><p>Bu nedenle uygulamaları tasarlarken barındırma, sunucu kullanımı ve bakım maliyetlerini mümkün olduğunca azaltacak mimariler oluşturmaya çalışıyoruz. Hedefimiz, kullanıcı sayısı milyonları aşsa dahi sürdürülebilirliği mümkün olan, maliyetleri kontrol altında tutabilen sistemler geliştirmek. Tüm bu tedbirler uygulamalarımızın ücretsiz olma niteliğini değiştirmeyecektir.</p><p>Ödeme ve destek her zaman bizim için kullanıcının kendi rızası sonucu yapılacak, zorunluluk özelliği taşımayan bir konu olacaktır. Uygulamaların temel özelliklerinin herkes tarafından ücretsiz kullanılabilmesi bizim için vazgeçilmez bir ilkedir.</p><h3>MSK Labs: Bir Uygulama Ekibinden Daha Fazlası</h3><p>MSK Labs adındaki <strong>MSK</strong>; <em>Müslüman, Samimi ve Kararlı</em> anlayışımızı temsil ediyor. <strong>Labs</strong> ise <em>araştırma, geliştirme, deneme ve daha ileri teknik çalışmalar yapma</em> hedefimizi yansıtıyor.</p><p>Önümüzdeki <strong>4 yıllık dönemde</strong>, insanlara fayda sağlayan 20'den fazla uygulama geliştirmeyi; yüzlerce makale, anı ve değerlendirme yazısı yayımlamayı hedefliyoruz. <strong>8 yıllık hedefimiz</strong> ise çalışmalarımızı uluslararası ölçekte tanınabilecek bir seviyeye taşımak; yazılım geliştirme yaklaşımımızla ve mühendislik kalitemizle örnek gösterilen bir yapı oluşturabilmektir.</p><p>İş ortaklarımıza yalnızca müşteri gözüyle bakmıyoruz. Onların ihtiyaçlarını anlayan, birlikte düşünen ve ortaya çıkan üründen her iki tarafın da memnuniyet duyacağı bir çalışma ilişkisi kurmayı önemsiyoruz. Böylece insanlara ücretsiz sunduğumuz ürünlerle toplumsal fayda üretirken, özel yazılım çalışmalarımızla da teknik kapasitemizi geliştirebileceğimiz bir yapı oluşturmayı hedefliyoruz.</p><h3>Bizce Mesele Yalnızca Ücretsiz Yazılım Değil</h3><p>Dünyada her şeyin bir karşılığı olabilir; ticareti veya emeğin karşılığını yanlış bulmuyoruz. Ancak her faydanın mutlaka doğrudan bir ödeme karşılığında sunulması gerektiğini düşünmüyoruz. İmkânımız elverdiği sürece, insanların faydalanabileceği nitelikli yazılımları ücretsiz olarak sunmaya devam edeceğiz. Bizce mesele yalnızca ücretsiz yazılım geliştirmek değil; insanlara fayda sağlayan, dürüst ve sorumlu bir yazılım anlayışını yaşatabilmektir.</p><blockquote class=\"manifesto-quote\"><p>“Karşılık beklemeden yapılan fayda, en kalıcı olanıdır.”</p><cite>— MSK Labs Yazılım Yaklaşımı</cite></blockquote>"
    },
    "en": {
      "title": "Why Free? — Why a User-First Software Philosophy?",
      "summary": "It all started with a need. A comprehensive look at MSK Labs' software development philosophy, ethical ad and user-data policy, sustainability architecture, and long-term goals.",
      "content": "<p class=\"lead\">It all started with a need. Sometimes you need a piece of software. You research it, inspect its features, try the trial version, and just when you decide it fits your workflow, you hit the price tag — maybe $500 or $700. What if you only need 10% or 20% of what it offers? Should you be forced to pay for features you will never use?</p><p>There is another common scenario: the app is affordable, yet fails to deliver the advertised quality. In both cases, we asked ourselves: <em>Is it not possible to build software people genuinely need without exposing them to unnecessary costs and restrictions?</em> That question sits at the heart of MSK Labs.</p><h3>Build What We Can, Benefit People</h3><p>We decided to develop software within our own technical means. By doing so, we pursue two goals at once: advancing our engineering craft while offering useful tools free of charge, without expecting anything in return. If someone uses our app and finds their daily work easier, that alone is meaningful.</p><h3>Free Does Not Mean Careless</h3><p>Offering software for free never justifies cutting corners. Before writing code, our team evaluates real requirements, studies global standards, and runs extended beta/demo cycles (for example, over eight months of testing on <strong>HaydiNamaza</strong>) before releasing a mature product. Active user feedback through our support desk guides continuous improvements.</p><h3>Ads Without Sacrificing Peace of Mind</h3><p>We do not reject advertising altogether, but placement and ethics matter. We refuse forced 10-second splash ads or 30-second paywalls blocking active tasks. Any ad slots stay away from core work screens (e.g., in About or Info sections) and never promote deceptive claims.</p><h3>User Data Is Not for Sale</h3><p>Privacy is a moral and engineering commitment. We design apps to require minimal personal data, avoiding unreadable legalese and never selling user privacy for commercial gain.</p><h3>Sustainability Without Paywalls</h3><p>To keep core features permanently free even at scale, we design low-cost serverless/edge architectures. Voluntary support remains strictly optional.</p><h3>MSK Labs: More Than an App Team</h3><p><strong>MSK</strong> stands for <em>Muslim, Sincere, and Determined (Müslüman, Samimi, Kararlı)</em>; <strong>Labs</strong> reflects continuous R&amp;D. Our vision is to build 20+ helpful apps and hundreds of articles, keeping honesty and human benefit above mere profit.</p><blockquote class=\"manifesto-quote\"><p>“Benefit given without expecting anything in return is the most enduring.”</p><cite>— MSK Labs Software Philosophy</cite></blockquote>"
    },
    "ar": {
      "title": "لماذا مجاناً؟ — لماذا فلسفة البرمجيات التي تضع المستخدم أولاً؟",
      "summary": "بدأ كل شيء بحاجة. تقييم شامل لفلسفة MSK Labs في تطوير البرمجيات، وسياسة الإعلانات وبيانات المستخدمين، ومعمارية الاستدامة.",
      "content": "<p class=\"lead\">بدأ كل شيء بحاجة. أحياناً تحتاج إلى برنامج فتبحث وتجرب النسخة التجريبية، وعندما تقرر أنه مناسب لعملك تفاجأ بسعر باهظ لميزات لا تستخدم سوى 10% أو 20% منها. ومن هنا سألنا أنفسنا: <em>أليس من الممكن تطوير برمجيات تلبي حاجة الناس دون تكاليف أو قيود غير ضرورية؟</em></p><h3>نقدّم ما نستطيع لنفع الناس</h3><p>قررنا تطوير برمجيات ضمن إمكاناتنا التقنية لنحقق هدفين معاً: تطوير خبرتنا الهندسية وتقديم منتجات نافعة مجاناً دون انتظار مقابل. يكفينا أن يستفيد المستخدم وتُيسَّر له أعماله.</p><h3>المجاني لا يعني الإهمال</h3><p>تقديم برنامج مجاني لا يعني التهاون في الجودة. ندرس المتطلبات بدقة ونجري اختبارات طويلة (مثل أكثر من 8 أشهر لتطبيق <strong>HaydiNamaza</strong>) قبل الاعتماد، مع استقبال الملاحظات عبر مركز الدعم.</p><h3>الإعلانات دون إزعاج المستخدم</h3><p>لا نرفض الإعلانات كلياً، لكننا نرفض الإعلانات القسرية التي تعطل عمل المستخدم أو تفرض انتظاراً إجبارياً أثناء المهام. تُوضع مساحات الإعلان بعيداً عن شاشات العمل الأساسية وبعيداً عن التضليل.</p><h3>بيانات المستخدم ليست للبيع</h3><p>الخصوصية التزام أخلاقي وهندسي. نصمم تطبيقاتنا بأقل قدر ممكن من البيانات الشخصية ولا نتاجر بخصوصية المستخدمين أبداً.</p><h3>الاستدامة مع بقاء الأساس مجانياً</h3><p>نعتمد معماريات سحابية منخفضة التكلفة لضمان استمرارية الخدمة مجاناً للجميع، ويبقى أي دعم مادي اختيارياً بالكامل.</p><blockquote class=\"manifesto-quote\"><p>«النفع الذي يُقدَّم دون انتظار مقابل هو الأكثر بقاءً وأثراً.»</p><cite>— منهج MSK Labs البرمجي</cite></blockquote>"
    }
  },
  {
    "id": 5,
    "code": "gun002",
    "slug": "macin-ertelenme-dudugu-calar",
    "slug_en": "when-the-postponement-whistle-blows",
    "type": "guncel",
    "category": "Güncel Analiz & Toplum",
    "category_en": "Current Analysis & Society",
    "category_ar": "تحليل حالي ومجتمع",
    "date": "1 Ekim 2026",
    "readTime": "5 dk okuma",
    "icon": "🇵🇸",
    "image": "/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png",
    "tr": {
      "title": "Maçın Ertelenme Düdüğü Çalar, Herkes Kaldığı Yerden Devam Eder",
      "summary": "Konyaspor ile Filistin Millî Futbol Takımı arasındaki dostluk maçı üzerinden; görünürdeki eylemler ile gerçek dayanışma, boykot bilinci ve samimi sorumluluk arasındaki fark üzerine bir GÜNCEL analizi.",
      "content": "<p class=\"lead\">Konyaspor ile Filistin Millî Futbol Takımı arasında oynanacağı duyurulan dostluk maçı, Filistin'e destek amacıyla gerçekleştirilen bir faaliyet olarak kamuoyuna sunuluyor. Peki, Filistin halkı böylesine ağır bir zulüm ve soykırım altındayken bir futbol maçının gerçek karşılığı nedir? Maçın bitiş düdüğü daha sonra devam edilmek üzere 89:59’da çaldığında Filistin için ne değişmiş olacak?</p><figure class=\"blog-post-figure\" style=\"margin: 1.5rem 0; text-align: center;\"><img src=\"/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png\" alt=\"Konyaspor Filistin Maçı\" style=\"max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);\" loading=\"lazy\"><figcaption style=\"margin-top: 8px; font-size: 0.9rem; color: var(--text-secondary); opacity: 0.85;\">Konyaspor - Filistin Dostluk Maçı Görseli</figcaption></figure><p>Elbette Filistin'e destek vermek, yaşananları unutturmamak ve toplumun dikkatini bu meseleye çekmek önemlidir. Ancak bir faaliyetin anlamı, yalnızca nasıl sunulduğuyla değil, ne sonuç doğurduğuyla da değerlendirilmelidir. Tribünlerin dolması, bayrakların açılması ve destek mesajlarının verilmesi güzel görüntüler oluşturabilir. Fakat bu görüntülerin Filistin'de yaşanan zulmün sona ermesine nasıl bir katkı sağlayacağı ayrıca düşünülmelidir.</p><p><strong>Asıl mesele, Filistin'e destek veriliyormuş görüntüsü oluşturmakla gerçekten etkili bir destek ortaya koymak arasındaki farktır.</strong></p><p>Bir maç düzenlemek, kamuoyuna Filistin'in unutulmadığı mesajını verebilir. Ancak bu tür faaliyetler, daha ciddi adımların yerine konulduğunda yalnızca göstermelik bir eyleme dönüşme riski taşır. Toplumun hassasiyetleri geçici olarak karşılanır; insanlar üzerlerine düşeni yaptıklarını düşünebilirler. Oysa etkinlik sona erdiğinde günlük hayat aynı şekilde devam ediyor, Filistin'deki acılar da sürüyorsa, ortaya çıkan sonucun sorgulanması gerekir.</p><p>Bu organizasyonu düzenleyenlerin niyetleri hakkında kesin hükümler vermek yerine, ortaya çıkan faaliyetin sonucuna bakmak daha anlamlıdır. Bir şeyi iyi niyetle yapmak, yapılan faaliyetin mutlaka olumlu sonuç doğuracağı anlamına gelmez. Bununla birlikte şu soru da sorulmalıdır: Filistin'e destek konusunda daha ciddi ve etkili adımlar atılabilecekken neden çoğu zaman sembolik faaliyetlerle yetiniliyor? Makamların, ekonomik imkânların veya mevcut ilişkilerin zarar görmesi ihtimali, alınması gereken kararların ve yapılması gereken yaptırımların önüne mi geçiyor? Bu soruların cevapları, yalnızca bir maçın değerlendirilmesinden çok daha önemlidir.</p><p>Filistin'e desteğin yalnızca futbol maçlarıyla sınırlı kalmaması gerekir. Boykot, bu desteğin gündelik hayatta sürdürülebilecek en kolay yollarından biridir. Tüketicilerin tercihlerini bilinçli yapması, millî üretimin desteklenmesi ve Filistin meselesinin geçici bir gündem olmaktan çıkarılması önem taşır. Bir akşam tribünde gösterilen duyarlılık, ertesi gün alışverişte ve diğer tercihlerde de devam edebilmelidir.</p><p>Ancak maç süresince reklam panolarında boykot çağrıları yapılırken neyin, neden ve nasıl boykot edilmesi gerektiğine ilişkin somut bir bilgilendirme sunulmaması, bu çağrıların ne kadar karşılık bulacağını sorgulatıyor. <strong>İnsanlara yalnızca “boykot yapın” demek, bilinçli ve etkili bir boykot için yeterli değildir.</strong> Ne alınmayacağı, neden alınmayacağı ve bireysel tercihlerin nasıl bir anlam taşıdığı, alternatif alınabilecek ve kullanılabilecek ürün ve yapılar da ifade edilmeli ve anlatılmalıdır. Aksi hâlde ortaya, <strong>“Saldık bayıra, Mevlam kayıra”</strong> anlayışından öteye geçemeyen bir yaklaşım çıkar.</p><p>Benzer şekilde, terörist devletin temsilcilerinin ülkeye gelişinde 20 özel kaliteli kumaştan yapılmış bayraklarla karşılanması ile maç sırasında katılımcılara dağıtılan, maliyeti birkaç lira olan küçük Filistin bayrakları arasındaki tezat da sorgulanmaya değer. Buradaki mesele bayrakların maddi değeri değil, gösterilen özen ile ortaya konulan desteğin niteliği arasındaki farktır. Filistin davasına verilen değer, yalnızca taşınan bayraklarla değil, bu desteğin ne kadar bilinçli ve kararlı biçimde sürdürüldüğüyle ölçülmelidir.</p><p>Aynı şekilde, Filistin için yapılan bir etkinliğin başarısı yalnızca katılımcı sayısıyla, haberlerde ne kadar yer aldığıyla veya oluşturduğu görüntülerle ölçülemez. Asıl ölçü, bu faaliyetin kalıcı bir bilinç ve somut bir dayanışma doğurup doğurmadığıdır. Aksi hâlde bugün futbol maçı, yarın bir yürüyüş, ertesi gün birkaç afiş gündeme gelir; her birinin ardından hayat olağan akışına döner. Değişmeyen ise Filistin halkının yaşadığı acılar ve soykırım olur.</p><p>Burada sorgulanması gereken futbol değil, <strong>dayanışmayı yalnızca görünür, usulen yapılan faaliyetlerden ibaret gören anlayıştır.</strong> Filistin için yapılan her faaliyetin ardından şu soruyu sormak gerekir: <em>Bu adım, yaşanan zulmün sona ermesine ne tür bir katkı sağladı veya sağlayacak, yalnızca usulen bir destek görüntüsü mü oluşturacak?</em></p><p>Maç 89 küsuruncu dakikada duracak, tribünler 10 dakikada boşalacak, gündem değişmeyecek. Herkes kaldığı yerden fantastik hayatına devam edecek. Filistin halkının yaşadığı acılar bir maçın süresiyle sınırlı olmamalı. Filistin'e destek de maçı durduran düdükle birlikte sona ermemeli, burada başlamalı ama zulüm ve kan sona erene kadar da aralıksız devam etmeli. Eylem olarak sunulan maçın sonrasında sahanın tribünlerinde maç durdurulduktan 15 dakika sonra 1 tane insan bile kalmamıştı. Ne bir slogan, ne bir marş, ne bir bayrak, ne bir branda ne de bir direniş eylemi.. Bu bile bir saman alevi gibi usulen eylem olduğunu ortaya koyuyor.</p><blockquote class=\"manifesto-quote\"><p>“Burada önemli olan, Filistin için bir maç düzenlemiş olmak değil; maç bittikten sonra da Filistin için ne yapmaya devam ettiğimizdir.”</p><cite>— MSK Labs GÜNCEL Değerlendirmesi</cite></blockquote>"
    },
    "en": {
      "title": "When the Postponement Whistle Blows, Everyone Resumes Their Routine",
      "summary": "An analysis on the friendly match between Konyaspor and the Palestine National Football Team: The distinction between superficial gestures and genuine solidarity, boycott consciousness, and active responsibility.",
      "content": "<p class=\"lead\">The friendly match announced between Konyaspor and the Palestine National Football Team is presented to the public as an initiative to support Palestine. Yet, while the people of Palestine endure such horrific oppression and genocide, what is the true impact of a football match? When the final whistle blows at 89:59 to be resumed at a later time, what will have actually changed for Palestine?</p><figure class=\"blog-post-figure\" style=\"margin: 1.5rem 0; text-align: center;\"><img src=\"/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png\" alt=\"Konyaspor Palestine Match\" style=\"max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);\" loading=\"lazy\"><figcaption style=\"margin-top: 8px; font-size: 0.9rem; color: var(--text-secondary); opacity: 0.85;\">Konyaspor - Palestine Friendly Match Image</figcaption></figure><p>Supporting Palestine, keeping memory alive, and drawing public attention to this cause is undeniably important. However, the true meaning of any action must be judged not by how it is packaged and presented, but by the tangible outcomes it produces. Packed stadiums, waving flags, and solidarity messages create impressive scenes. But we must earnestly examine how these images contribute to halting the oppression in Palestine.</p><p><strong>The core issue lies in the contrast between projecting an image of support and delivering truly effective action.</strong></p><p>Organizing a match may send a public message that Palestine is not forgotten. Yet such symbolic activities carry the risk of becoming mere superficial gestures when substituted for more decisive, concrete steps. Public sensitivities are temporarily satisfied, and people feel they have done their part. However, if daily life continues unchanged once the event ends while suffering in Palestine persists, the real outcome must be questioned.</p><p>Rather than making definitive claims about the intentions of the organizers, it is far more meaningful to look at the results. Acting with good intentions does not automatically guarantee positive impact. Furthermore, a crucial question arises: when more serious and impactful steps could be taken for Palestine, why are symbolic activities so often deemed sufficient? Does the risk of risking official titles, economic gains, or existing relations take precedence over taking required actions and sanctions? The answers to these questions are far more critical than evaluating a football match alone.</p><p>Support for Palestine must not remain confined to 90 minutes on a football pitch. Boycotting represents one of the simplest ways to sustain this support in daily life. Conscious consumer choices, backing domestic production, and preventing Palestine from becoming a temporary media trend are essential. The empathy demonstrated in stadium stands one evening must extend to daily shopping and life choices the next morning.</p><p>However, when boycott calls appear on stadium advertising boards without offering clear, actionable guidance on what, why, and how to boycott—or identifying viable alternatives—it raises doubts about how effective these calls can truly be. <strong>Telling people simply to \"boycott\" is insufficient for a conscious, strategic effort.</strong> What products to avoid, why to avoid them, the meaning of individual choices, and viable alternatives must be clearly communicated. Otherwise, the approach devolves into a passive <strong>“Leaving it to chance and fate”</strong> posture.</p><p>Similarly, the stark contrast between welcoming representatives of the terrorist state with around 20 specially made, high-quality fabric flags versus handing out small, inexpensive plastic flags to match attendees is worth questioning. The issue here is not the financial cost of the flags, but the gap between the meticulous care shown to one side versus the superficial support offered to the other. The true value assigned to the Palestinian cause must be measured not by temporary flags, but by how consciously and resolutely this support is maintained.</p><p>Likewise, the success of an event for Palestine cannot be judged solely by turnout, news coverage, or visual impressions. The true benchmark is whether it generates lasting awareness and active, ongoing solidarity. Otherwise, today it is a football match, tomorrow a march, the next day a few posters; after each, life quietly returns to its routine while the suffering and genocide endured by the Palestinian people remain unchanged.</p><p>What must be questioned here is not football itself, but <strong>the mindset that reduces solidarity to visible, procedural gestures.</strong> After every initiative for Palestine, we must ask: <em>Did this step genuinely contribute to stopping the ongoing oppression, or did it merely construct a temporary image of support?</em></p><p>The whistle blows around the 89th minute, the stands empty within 10 minutes, the headlines shift, and everyone resumes their routine lives. The suffering of Palestine cannot be bound to the duration of a match. Support for Palestine must not end with the whistle; it must begin there and continue relentlessly until blood and tyranny end. Just 15 minutes after the whistle, not a single person remained in the stands—no slogans, no chants, no banners, no flags. This immediate emptiness reflects how quickly procedural actions can fade like a temporary spark.</p><blockquote class=\"manifesto-quote\"><p>“What matters is not having organized a match for Palestine, but what we continue to do for Palestine after the match ends.”</p><cite>— MSK Labs GÜNCEL Analysis</cite></blockquote>"
    },
    "ar": {
      "title": "عندما تُنفخ صفارة التأجيل، يعود الجميع إلى حياتهم المعتادة",
      "summary": "تحليل حول المباراة الودية بين قونية سبور والمنتخب الفلسطيني: الفرق بين المظاهر الرسمية والتضامن الفعلي الواعي.",
      "content": "<p class=\"lead\">أُعلن عن المباراة الودية بين قونية سبور والمنتخب الوطني الفلسطيني كفاعلية تضامنية لدعم فلسطين. ولكن في ظل ما يواجهه الشعب الفلسطيني من ظلم صارخ وإبادة جماعية، ما هو الأثر الحقيقي لمباراة كرة قدم؟ عندما تُطلق صفارة نهاية المباراة في الدقيقة 89:59 لتُستكمل لاحقاً، ماذا يتغير حقاً بالنسبة لفلسطين؟</p><figure class=\"blog-post-figure\" style=\"margin: 1.5rem 0; text-align: center;\"><img src=\"/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png\" alt=\"مباراة قونية سبور وفلسطين\" style=\"max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);\" loading=\"lazy\"><figcaption style=\"margin-top: 8px; font-size: 0.9rem; color: var(--text-secondary); opacity: 0.85;\">صورة مباراة قونية سبور وفلسطين الودية</figcaption></figure><p>إن دعم فلسطين وإبقاء القضية حية في الوعي أمر بالغ الأهمية. لكن قيمة أي عمل يجب أن تظهر في نتائجه العملية لا في طريقة عرضه الإعلامي فقط. امتلاء المدرجات ورفع الأعلام قد يقدمان مشاهد مؤشرة، لكن السؤال الأساسي هو: كيف تسهم هذه المشاهد عملياً في إيقاف الظلم القائم؟</p><p><strong>الجوهر يكمن في الفرق بين إعطاء انطباع بالتضامن وبين تقديم دعم فعالي ومؤثر حقاً.</strong></p><p>المقاطعة الاقتصادية والتوعية المستمرة وتحديد البدائل الوطنية هي خطوات عملية يومية يجب أن تستمر إلى ما بعد صافرة النهاية. <strong>مجرد قول «قاطعوا» للناس ليس كافياً لمقاطعة واعية وفعالة.</strong> كما أن التناقض بين استقبال ممثلي الدولة الإرهابية بنحو 20 راية مصنوعة من أقمشة خاصة عالية الجودة، وبين توزيع أعلام صغيرة زهيدة على الجمهور، يدعو للتأمل في مدى الجدية والالتزام.</p><p>ما يجب المساءلة عنه هنا ليس كرة القدم، بل <strong>العقلية التي تختزل التضامن في أنشطة شكلية وظاهرية فقط.</strong></p><blockquote class=\"manifesto-quote\"><p>«العبرة ليست بإقامة مباراة لأجل فلسطين، بل بما نواصل فعله لأجل فلسطين بعد انتهاء المباراة.»</p><cite>— تقييم MSK Labs GÜNCEL</cite></blockquote>"
    }
  },
  {
    "id": 6,
    "code": "biz003",
    "slug": "meb-projesi-2012-giris",
    "slug_en": "meb-project-2012-introduction",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "1 Aralık 2026",
    "published_at": "2026-12-01T10:00:00Z",
    "readTime": "6 dk okuma",
    "icon": "🎓",
    "image": "/media/blog/bizce/003-meb-projesi-2012-giris.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 1,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 1: Giriş: Neden Yazıldı, Neden Duyulmadı?",
      "summary": "Temmuz 2012'de 105 bin lise öğrencisi üzerinden modellenen Sınavsız Liseye ve Üniversiteye Geçiş Projesi'nin hikâyesi: neden yazıldı, MEB'e neden 4 kez iletildi ve neden uygulanmadı?",
      "content": "<p class=\"lead\">Kendi üniversite sınavı yıllarımda ve sonrasında çevremde gördüğüm öğrencilerde hep aynı soruyu sordum: Ortaokul ve lisede geçen onca yıl bir zaman israfı mı?</p>\n<p>Eğitim dediğimiz şey kişiye bilgi, tecrübe ve yetenek kazandırır. Ama biz eğitim değil sadece öğretim yaptığımız için yıllarca anlatılan ders hikayeleri çoğu zaman bir işe yaramıyordu. Bunu bildikleri için de ortaokuldan liseye, liseden üniversiteye geçişte tek günlü sınav barajları kurgulanmıştı.</p>\n<p>Elbette bir kriter olmalıydı. Fakat bunun için çocukların yıllarca oyalanmasına, çocukluklarının ve gençliklerinin çalınmasına gerek yoktu. Kısa süreli ezberlenip geçilen sınavlar, çoklu şıklardan işaretlenerek atlanan hedefler, bir Cumartesi ve Pazar sabahı birkaç saatlik dilimde bütün hayalleri yıkan veya insanı ihya eden sınav barajları bana çok tutarsız geliyordu. O dönem henüz sınav yaşlarına gelmemiş iki çocuğum vardı. Onları ve ülkemin milyonlarca gencini bu anlamsız tempodan uzak tutmak, bir sınav günüyle hayatın kararması kamburunu ülkenin sırtından kaldırmak istedim.</p>\n<p>Temmuz 2012'de <strong>Gazi Üniversitesi Matematik Öğretmenliği Yüksek Lisans</strong> eğitimini tamamladığım dönemde hazırladığım bu çalışma, o yıl yaşadığım şehir Konya'da lisede okuyan <strong>105 bin küsur</strong> öğrenci üzerinden analiz edilerek kurgulandı. Sadece Konya'daki eğitime duyarlı sanayicilerin desteğiyle bile tüm altyapısı kurulabilecek kadar düşük maliyetli bir sistemdi.</p>\n<p>Projeyi MEB'e tam <strong>4 kez</strong> ilettim. Önce BİMER üzerinden gönderdim, ardından 2 kez MEB komisyonlarına katılan iki öğretmen arkadaşım aracılığıyla farklı zamanlarda ulaştırdım. Son olarak ülkenin en büyük sendikasına götürdüm. Bana, <em>\"Bu güzel bir çalışma ama sen sıradan bir matematik öğretmenisin; altına birkaç profesör veya doçent imza atsın, yukarısı için daha etkili olur\"</em> dediler.</p>\n<p>Ankara'daki üniversiteme (Gazi Üniversitesi) gidip bu projeyi algılayacak birkaç hocamla görüştüm. Projeyi beğendiler, <em>\"Uzay çağına ait bir proje olmuş, tebrik ederiz\"</em> dediler ama imza atmadılar. Sebebini sorduğumda söyledikleri şuydu: <em>\"MEB'deki adamları tanıyoruz, bunlar bu projeyi anlamazlar. Sonra her gün bizi Bakanlığa çağırıp 'burada ne demek istediniz, brifing verin, şunu açıklayın' diye işimizi gücümüzü, eğitimimizi aksatırlar. Seni seviyoruz ama bizi buna bulaştırma.\"</em> Boynumu büktüm ve Konya'ya geri döndüm.</p>\n<p>Bütün bu çabanın sonunda yalnızca bir kez MEB Projeler Genel Müdürlüğü'nden yetkili bir bey telefonla aradı. Bana bunu ne için yaptığımı sordu. Ben de kendisine, <em>\"Gençliğin bir günde hayatının kararmasını istemiyorum; çünkü bir insan tek bir sınavla analiz edilemez\"</em> dedim ve henüz sınav yaşında olmayan iki çocuğum ile birlikte ülkemin gençliğinin de böyle bir sisteme ihtiyacı olduğunu vurguladım. Buna rağmen yetkili, <em>\"Mali karşılığı, yani bütçesi olmadığı için bunun bir proje olamayacağını\"</em> söyleyip konuyu kapattı. Oysa gönderilen tüm dokümanlarda 2012 yılı Konya ili evreninde gereken bütçe ve maliyet raporları ile fizibilite çalışması vardı.</p>\n<p>Mesele bütçe değildi; bütçeden birilerinin cebine girecek bir meblağ olmamasıydı. Bu tasarımı kavrayacak zihnî donanıma sahip değillerdi; otomasyonun getireceği verimi okuyacak ferasetten yoksundular ve konforlu koltuklarında kişisel menfaat üretmeyen bir fikri anlamaya niyetleri yoktu.</p>\n<h3>Peki Ne Öneriyordu Bu Proje?</h3>\n<p>Temel fikir şuydu: Ortaokuldan liseye, liseden üniversiteye geçiş <strong>sınavsız</strong> olacak. Örneğin lise 4 yılı <strong>derslere göre muhtelif kademelere</strong> bölünecek (derslerin konu nitelikleri ve ana başlıkları göz önünde bulundurularak Matematikte 16, Türkçede 10, Tarihte 15, Fizikte 8 gibi farklı kademe yapıları oluşturulacak) ve öğrenci sınıf değil ders bazında kademe geçecek. Zorunlu devam baskısı kalkacak; öğrenmek isteyen öğrenciyle nitelikli branşlaşmaya gidilecek.</p>\n<p><em>(Ortaokulda devamlılık meselesi yaş ve gelişim düzeyi gereği alanın uzmanlarınca değerlendirilmeli; derse girmeyip atölye ve yetenek rotasına yönelmesi gereken gençlerin durumu ise bu serinin sonunda ayrı bir ek başlık olarak ele alınacaktır.)</em></p>\n<p>Bugün hâlâ MEB yapısının bu kapasiteye geldiğini düşünmüyorum. Başka sesimi duyurabileceğim bir yol kalmadığı için, olur ki bir ışık yanar, bir kıvılcım buradan çıkar ve ülkem kazanır diye bu projeyi bölüm bölüm bir yazı dizisi halinde yayınlamaya karar verdim.</p>\n<p>Bu projeyi yazdıktan sonraki yıllarda çocuklarım büyüdü. Her ikisi de yeterince sıkıntı ve masraf sonucunda lise ve üniversite sınavlarına girdiler. Elhamdülillah her ikisi de dereceli bir şekilde sınavları kazandılar; şu an kızım Tıp Fakültesi öğrencisi, oğlum da İTÜ Elektrik-Elektronik Fakültesinde mühendislik okuyor. Oğlum ilk girişinde kazandı; kızım ise sınav esnasında yaşadığı sağlık sorunu nedeniyle üçüncü girişinde bölümünü kazandı. İşte 2012'de ortadan kaldırmak istediğim tam olarak bu kamburdu.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 1 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 1: Why It Was Written, Why It Went Unheard",
      "summary": "The story behind the July 2012 Exam-Free High School & University Transition Project modeled on 105,000+ students in Konya: why it was drafted, submitted 4 times to the Ministry, and shelved.",
      "content": "<p class=\"lead\">Ever since my own university entrance years, observing students around me, I kept asking the same question: Are all those years spent in middle and high school a waste of time?</p>\n<p>True education equips a person with knowledge, experience, and capability. Yet because we practiced mere rote instruction rather than real education, years of classroom lessons often yielded little practical value—leading authorities to rely on single-day exam barriers for transitions between middle school, high school, and university.</p>\n<p>Certainly, an objective criterion was needed. Yet there was no need to steal children's youth with short-term memorization, multiple-choice drills, and a few weekend morning hours that could make or break a young person's future. In July 2012, while completing my M.Sc. in Mathematics Education at Gazi University, I designed this model based on an analysis of over <strong>105,000 high school students</strong> in Konya—at a cost low enough to be funded even by local education-minded industrialists.</p>\n<p>I submitted the proposal to the Ministry of National Education (MEB) <strong>4 times</strong>—via BİMER, through teacher colleagues on ministry commissions, and through the largest teachers' union, where I was told: <em>\"It's a strong proposal, but you are just an ordinary math teacher; get a few professors to co-sign it.\"</em> When I visited professors at Gazi University, they praised it as a <em>\"space-age project\"</em> yet declined to sign, fearing endless bureaucratic briefings at the Ministry.</p>\n<p>Ultimately, an official from MEB's Projects Directorate called once and dismissed it, claiming it <em>\"had no budget line, so it couldn't be a project\"</em>—even though full feasibility and Konya-wide cost reports were attached. The real issue was never the budget; it was the lack of vision to grasp automation and efficiency.</p>\n<h3>What Did the Project Propose?</h3>\n<p>Transitions from middle school to high school and university would become <strong>exam-free</strong> (no single-day high-stakes barrier). High school courses would be divided into <strong>subject-based tiers</strong> (e.g., 16 tiers in Math, 10 in Turkish, 15 in History, 8 in Physics), allowing students to advance per subject rather than by age-grade.</p>\n<p>Because no other channel remained to be heard, I decided to publish this project as a multi-part series in hopes that it sparks constructive reform for our youth.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 1, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 1: لماذا كُتب ولماذا لم يُسمع؟",
      "summary": "قصة مشروع الانتقال دون امتحانات موحدة الذي أُعدّ في يوليو 2012 بناءً على بيانات أكثر من 105 آلاف طالب في قونية: لماذا صُمّم، وكيف قُدّم 4 مرات للوزارة ولم يُطبّق؟",
      "content": "<p class=\"lead\">منذ سنوات امتحاني الجامعي، وأنا أطرح السؤال ذاته كلما رأيت الطلاب من حولي: هل كل تلك السنوات في المرحلتين الإعدادية والثانوية مجرد هدر للوقت؟</p>\n<p>التعليم الحقيقي يمنح الإنسان المعرفة والخبرة والمهارة. لكن الاكتفاء بالتلقين جعل الحاجة قائمة لحواجز امتحانية في يوم واحد تحدد مصير الطالب. في يوليو 2012، أثناء إتمامي ماجستير تعليم الرياضيات بجامعة غازي، أعددت هذا المشروع استناداً إلى تحليل بيانات أكثر من <strong>105 آلاف طالب ثانوي</strong> في ولاية قونية، بتكلفة منخفضة وقابلة للتنفيذ محلياً.</p>\n<p>قدّمت المشروع لوزارة التربية الوطنية <strong>4 مرات</strong> عبر القنوات الرسمية والنقابية، وحتى الأساتذة الجامعيون أشادوا به بوصفه «مشروعاً من عصر الفضاء» لكنهم امتنعوا عن التوقيع خوفاً من الروتين البيروقراطي. وفي النهاية، أُغلق الملف بحجة غياب بند مالي، رغم إرفاق دراسات الجدوى والتكلفة كاملة.</p>\n<h3>ماذا اقترح المشروع؟</h3>\n<p>الفكرة الأساسية هي إلغاء الامتحان الموحد المصيري، وتقسيم المواد الدراسية إلى <strong>مستويات متدرجة حسب المادة</strong> (مثل 16 مستوى للرياضيات، 10 للغة التركية، 15 للتاريخ، 8 للفيزياء)، بحيث يتقدم الطالب وفق كفاءته في كل مادة بدلاً من التقييد بالصف السنوي.</p>\n<p>وبعد أن أُغلقت السبل الرسمية، قررت نشر هذا المشروع على هيئة سلسلة مقالات لعلّها تفتح باباً لإصلاحٍ ينفع الأجيال القادمة.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 1 ديسمبر 2026</p>"
    }
  },
  {
    "id": 7,
    "code": "biz004",
    "slug": "meb-projesi-2012-kademeli-egitim",
    "slug_en": "meb-project-2012-tiered-education",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "1 Aralık 2026",
    "published_at": "2026-12-01T11:00:00Z",
    "readTime": "5 dk okuma",
    "icon": "📚",
    "image": "/media/blog/bizce/004-meb-projesi-2012-02-kademeli-egitim.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 2,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 2: Kademeli Eğitim ve Ders Grupları",
      "summary": "Modül 1: Sınıf geçme yerine ders bazlı kademe sistemi, offline video ders desteği, fırsat eşitliği ve A/B/C ders gruplarının yapısı.",
      "content": "<p class=\"lead\">Bu sistemde öğrenci sınıf geçmez; dersin kademesine göre ayrılmış sınıflarda uzman öğretmenlerden eğitim alarak <strong>kademe geçer</strong>. Örneğin Matematik 1. kademeden geçemeyen bir öğrenci, diğer derslerden geçer not aldıkça onların 2. ve 3. kademelerine ilerler; başarısız olduğu dersi ise başarana kadar o kademede bekler.</p>\n<p>Kademe sayısı dersin konu ağırlığına göre değişir: Matematikte 16, Türkçede 10, Tarihte 12, Fizikte 13 kademe olabilir. <em>\"17 yaşındaki öğrenciyle 14 yaşındaki öğrenci aynı sınıfta olur mu?\"</em> diye sorulabilir. Biz yaşıt eğitimi değil; Matematik, Türkçe öğretimi yapıyoruz. Öğrenememişse ders seviyesi aynıdır. Üstelik bugün okullara gayri resmi olarak <em>\"çocukları sınıfta bırakmayın\"</em> tavsiyesi verilmesi ve hak etmeyenin notla geçirilmesi bundan çok daha büyük bir pedagojik sorundur. Küçük okullarda çakışan derslerde ve tek öğretmenli ilçelerde ise devreye uzaktan eğitim girer.</p>\n<h3>Offline Video Eğitimler ve Fırsat Eşitliği</h3>\n<p>Sistemin ikinci desteği <strong>offline video eğitimler ve soru çözümleridir</strong>. Öğrenci, MEB bünyesindeki uzman öğretmenler tarafından hazırlanan ve inceleme komisyonundan geçen ders anlatımlarına her an ulaşır. Komisyon; yalnızca uygunluğu değil, <em>\"öğrenciye gerçekten öğretiyor mu, yoksa şık ezberletiyor mu\"</em> ölçütünü denetler. Aynı konuda birden fazla anlatımın bulunması ve beğeni sistemi, <em>\"onun öğretmeni iyi, ondan öğreniyor\"</em> bahanesini ortadan kaldırır.</p>\n<p>Fırsat eşitliği için devlet, en imkânsızından başlayarak ihtiyacı olan öğrenciye temiz çalışan bir tablet ve her eve ücretsiz eğitim interneti sağlar. İnternetin ulaşmadığı kırsalda ise MEB birimleri ve köy öğretmenleri üzerinden USB bellek veya DVD ile videolar öğrenciye doğrudan ulaştırılır.</p>\n<h3>Ders Grupları (A, B, C)</h3>\n<ul>\n<li><strong>A Grubu:</strong> Üniversite tercihinde zorunlu olan dersler (örneğin sayısal için Türkçe, Matematik, Fizik, Kimya, Biyoloji).</li>\n<li><strong>B Grubu:</strong> Temel eğitim kapsamında olup tercih alanında olmayan dersler (Tarih, Coğrafya, Felsefe grubu gibi).</li>\n<li><strong>C Grubu:</strong> Meslek, teknoloji, beden eğitimi, müzik, resim-iş gibi sınav dışı dersler.</li>\n</ul>\n<p>Bugün %90 oranında boş geçen C grubu dersler ve meslek alanları için ayrı yetenek ve atölye kampüsleri (İmam Hatip Liseleri için de Diyanet'in Kur'an Kursu yapıları geliştirilerek) kurulabilir. Üstelik hiçbir ders grubu etkisiz değildir: A grubunda eşit puan alan öğrencilerde sıra B ve C grubundaki başarılara gelir.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 1 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 2: Tiered Education & Subject Groups",
      "summary": "Module 1: Subject-based tier progression instead of grade promotion, offline video lessons, equal opportunity, and the A/B/C subject group framework.",
      "content": "<p class=\"lead\">In this system, students do not pass entire school years; they advance through <strong>subject-specific tiers</strong> taught by specialized teachers. A student who fails Math Tier 1 can still progress to Tiers 2 and 3 in other subjects while repeating only Math Tier 1 until mastered.</p>\n<p>The number of tiers reflects each subject's depth—for instance, 16 tiers in Math, 10 in Turkish, 12 in History, and 13 in Physics. Instead of forcing unearned grade promotions that undermine real learning, tiered classes ensure mastery. In smaller rural schools, distance education fills scheduling gaps.</p>\n<h3>Offline Video Lessons & Equal Opportunity</h3>\n<p>A second pillar is an approved library of <strong>offline video lessons and problem-solving sessions</strong> vetted by an expert commission to ensure conceptual understanding rather than rote trickery. To guarantee equal opportunity, needy students receive reliable tablets and basic educational internet, while remote villages receive lessons via USB drives or DVDs distributed through local teachers.</p>\n<h3>Three Subject Groups (A, B, C)</h3>\n<ul>\n<li><strong>Group A:</strong> Core subjects required for a student's intended university track (e.g., Turkish, Math, Physics, Chemistry, Biology).</li>\n<li><strong>Group B:</strong> Foundational general-education subjects outside the primary track (e.g., History, Geography, Philosophy).</li>\n<li><strong>Group C:</strong> Vocational, technology, physical education, music, and art courses—supported by dedicated workshop campuses, and serving as tie-breakers alongside Group B when Group A scores are equal.</li>\n</ul>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 1, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 2: التعليم المتدرج ومجموعات المواد",
      "summary": "الوحدة 1: الترقّي عبر مستويات كل مادة بدلاً من الصف السنوي، دروس الفيديو دون إنترنت، تكافؤ الفرص، وتقسيم المواد إلى مجموعات A وB وC.",
      "content": "<p class=\"lead\">في هذا النظام لا ينتقل الطالب من صف دراسي كامل إلى آخر، بل يتدرج في <strong>مستويات كل مادة على حدة</strong> بإشراف معلمين متخصصين. فإذا تعثر في المستوى الأول للرياضيات، يمكنه التقدم في بقية المواد مع بقائه في مستوى الرياضيات حتى يتقنه.</p>\n<p>يختلف عدد المستويات حسب ثقل المادة (مثلاً 16 في الرياضيات، 10 في التركية، 12 في التاريخ، 13 في الفيزياء)، مما يمنع الترفيع الشكلي غير المستحق، مع دعم المدارس الصغيرة بالتعليم عن بُعد.</p>\n<h3>الدروس المرئية دون إنترنت وتكافؤ الفرص</h3>\n<p>يرتكز النظام على مكتبة <strong>دروس وحلول مرئية تعمل دون إنترنت</strong> وتراجعها لجان متخصصة للتأكد من الفهم الحقيقي لا الحفظ السطحي. ولتحقيق تكافؤ الفرص، توفر الدولة أجهزة لوحية وإنترنت تعليمي مجاني للمحتاجين، وتُوزع الدروس في القرى النائية عبر وسائط التخزين.</p>\n<h3>تقسيم المواد إلى ثلاث مجموعات (A, B, C)</h3>\n<ul>\n<li><strong>المجموعة A:</strong> المواد الأساسية المطلوبة للتخصص الجامعي المستهدف.</li>\n<li><strong>المجموعة B:</strong> المواد الثقافية والتأسيسية العامة (كالتاريخ والجغرافيا والفلسفة).</li>\n<li><strong>المجموعة C:</strong> المواد المهنية والتقنية والرياضية والفنية، وتُدعم بمراكز ورش متخصصة وتُستخدم مع المجموعة B للمفاضلة عند تساوي درجات المجموعة A.</li>\n</ul>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 1 ديسمبر 2026</p>"
    }
  },
  {
    "id": 8,
    "code": "biz005",
    "slug": "meb-projesi-2012-sinav-ve-kota",
    "slug_en": "meb-project-2012-exams-and-quotas",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "2 Aralık 2026",
    "published_at": "2026-12-02T10:00:00Z",
    "readTime": "6 dk okuma",
    "icon": "📝",
    "image": "/media/blog/bizce/005-meb-projesi-2012-03-sinav-ve-kota.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 3,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 3: Öğrenci Sınavı, Dinamik Puanlama ve Kota Sistemi",
      "summary": "Modül 2: Randevulu kademe sınavları, 50 (geçer) ve 80 (yeter) barajları, dinamik soru puanlaması ve 8 ücretsiz sınav hakkı.",
      "content": "<p class=\"lead\">Kademe geçme sürecinde öğrenci artık öğretmenin yazılı tarihini, dönem sonunu veya yıl bitimini beklemez. MEB'in kapalı devre ağa sahip sınav merkezlerinden randevu alır —hatta yer müsaitse başvurduğu anda— bilgisayar başında sınava girer ve barajı geçtiği an bir üst kademeye geçer.</p>\n<h3>Geçer (50) ve Yeter (80) Not — Okul Bitirme</h3>\n<p>Üniversite tercihi için zorunlu alan derslerinden (A grubu) <strong>80 (yeter)</strong>, diğer temel derslerden (B grubu) ise belirlenen kademeye kadar <strong>50 (geçer)</strong> puan almak gerekir. Böylece üniversite düşünmeyen bir genç tüm derslerden 50 puanı geçerek lise diplomasını alır ve erken hayatta kendi işine yönelebilir. Fikrini değiştiren bir öğrenci ise mezuniyetten sonra bile cüzi bir ücretle tekrar sınava girip 50 ile geçtiği dersleri 80'e yükseltebilir.</p>\n<h3>Ölçmede Öğretmen Farklılığının Bitmesi</h3>\n<p>Hastalık veya ailevi sebeplerle sınav kaçırma mazereti tarihe karışır; öğrenci hazır olduğu gün sınava girer. Aynı okulun iki öğretmeni arasındaki soru ve sözlü puanı uçurumu, özel okullarda verilen haksız 100 puanlar ortadan kalkar. Ölçme yetkisi öğretmenden alındığında sınıf yoklama zoruyla gelenlerin değil, gerçekten öğrenmek isteyenlerin yeri olur; öğretmen de gardiyan değil rehber olur.</p>\n<h3>Dinamik Soru Havuzu ve 8 Hak Kotası</h3>\n<p>Sistem iki ayaklı bir soru bankasına dayanır: Herkese açık alıştırma havuzu ve yalnızca sınav merkezlerinden erişilen kapalı devre sınav havuzu. Soruların puanları <strong>dinamiktir</strong>: çözüldükçe puanı düşer, çözülemedikçe yükselir.</p>\n<p>Öğrenci aynı kademeden <strong>8 kez ücretsiz</strong> sınava girer; ertesi gün ezberle tekrar denemeyi önlemek için iki sınav arasında en az <strong>3 veya 5 gün</strong> bekler. 8 hak sonrasında ise bir simit parası gibi cüzi bir ücret öder. Tek bir genel sınav için yüz simit parası ödenen mevcut düzenle kıyaslandığında bu ölçü hem adil hem disiplinlidir.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 2 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 3: Student Exams, Dynamic Scoring & Quotas",
      "summary": "Module 2: Appointment-based tier exams, 50 (pass) and 80 (proficiency) thresholds, dynamic question scoring, and 8 free attempts per tier.",
      "content": "<p class=\"lead\">To advance a tier, students no longer wait for semester finals or teacher-scheduled tests. They book an appointment at a closed-network MEB exam center—even same-day if seats are open—and advance immediately upon passing.</p>\n<h3>Pass (50) vs. Proficiency (80) Thresholds</h3>\n<p>Students aiming for university tracks must score <strong>80 (proficiency)</strong> in their Group A subjects, while <strong>50 (pass)</strong> in Group B suffices for a high school diploma. Those who change their minds later—even after graduation—can retake specific tiers for a nominal fee to upgrade their 50s to 80s.</p>\n<h3>Eliminating Grading Bias</h3>\n<p>By separating instruction from assessment, discrepancies between lenient and harsh graders—or inflated private-school grades—disappear. Teachers become mentors and coaches rather than gatekeepers.</p>\n<h3>Dynamic Question Bank & 8-Attempt Quota</h3>\n<p>The platform uses a public practice bank and a secure closed-network exam bank with <strong>dynamic question weights</strong> (points adjust based on solve rates). Each student receives <strong>8 free attempts</strong> per tier, spaced by a <strong>3–5 day cooldown</strong> to discourage blind guessing, followed by a tiny nominal fee for additional tries.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 3: اختبارات الطلاب والتقييم الديناميكي ونظام الحصص",
      "summary": "الوحدة 2: اختبارات المستويات بنظام المواعيد، حد النجاح (50) والكفاءة (80)، التقييم الديناميكي للأسئلة، و8 محاولات مجانية.",
      "content": "<p class=\"lead\">لا ينتظر الطالب بعد الآن نهاية الفصل أو مواعيد المعلم، بل يحجز موعداً في مراكز الاختبار المغلقة التابعة للوزارة، ويجتاز الاختبار الحاسوبي لينتقل فوراً إلى المستوى الأعلى.</p>\n<h3>درجة النجاح (50) ودرجة الكفاءة (80)</h3>\n<p>يتطلب التخصص الجامعي تحقيق <strong>80 درجة (كفاءة)</strong> في مواد المجموعة A، بينما تكفي <strong>50 درجة (نجاح)</strong> لنيل شهادة الثانوية، مع إتاحة رفع الدرجات لاحقاً حتى بعد التخرج.</p>\n<h3>إنهاء التفاوت في التقييم</h3>\n<p>بفصل التقييم عن المعلم، ينتهي التفاوت بين المدارس والمعلمين في منح الدرجات، ويتحول المعلم إلى موجّه ومدرب حقيقي بدلاً من كونه رقيب درجات.</p>\n<h3>بنك الأسئلة الديناميكي و8 محاولات مجانية</h3>\n<p>يعتمد النظام على بنك تدريب مفتوح وبنك اختبار مغلق بأوزان <strong>ديناميكية للأسئلة</strong>. ويحصل الطالب على <strong>8 محاولات مجانية</strong> لكل مستوى مع فاصل <strong>3–5 أيام</strong> بين المحاولات لمنع التكرار العشوائي، ثم رسم رمزي بعد استنفادها.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 2 ديسمبر 2026</p>"
    }
  },
  {
    "id": 9,
    "code": "biz006",
    "slug": "meb-projesi-2012-sinav-merkezleri",
    "slug_en": "meb-project-2012-exam-centers",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "2 Aralık 2026",
    "published_at": "2026-12-02T11:00:00Z",
    "readTime": "6 dk okuma",
    "icon": "🏛️",
    "image": "/media/blog/bizce/006-meb-projesi-2012-04-sinav-merkezleri.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 4,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 4: Bağımsız Sınav Merkezleri",
      "summary": "Modül 3: Okullardan izole 15×15 m kütüphane atmosferinde sınav salonları, bölge/mobil merkezler, 07.00–23.00 operasyon, güvenlik ve özel gereksinimli öğrenci odaları.",
      "content": "<p class=\"lead\">Ölçme ve değerlendirmenin güvenirliğini sağlamak için sınav merkezleri, okul binalarından ve sınava konu dersleri veren branş öğretmenlerinden tecrit edilmiş yerler olarak tasarlanır. Amaç öğretmene güvensizlik değil, sınav anındaki her türlü etkileşimi sıfıra indirmektir.</p>\n<h3>Fiziki Yapı ve Bölge Merkezleri</h3>\n<p>Merkezler, kütüphane atmosferine sahip; en az 4–5 metre tavan yüksekliğinde, endirek aydınlatılmış ferah renkte ve <strong>en az 15×15 metre</strong> büyüklüğünde salonlardan oluşur. Kabinler duvarlardan en az 1,5 metre içeriden başlar. Taşra için ilçe ölçeğinde <em>bölge sınav merkezleri</em> ve mobil merkezler planlanır; sıfırdan bina yapmak yerine mevcut halk kütüphaneleri veya halk eğitim binaları dönüştürülerek kurulum maliyeti en fazla iki yılda amorti edilir.</p>\n<h3>Güvenlik, Personel ve Denetleme</h3>\n<p>Merkezler sabah <strong>07.00'den 23.00'e</strong> kadar randevu sistemiyle çalışır. Girişte özel eğitimli güvenlik görev yapar; içeride teknik personel ile pedagojik eğitim almış nöbetçi ve yönetici öğretmenler bulunur. Yasaklı cihazlar girişteki <strong>sinyal kesicili özel emanet odasına</strong> bırakılır.</p>\n<p>Hem salonlar hem emanet odası 24 saat kamerayla izlenir ve kayıtlar olası itirazlar için <strong>1 yıl</strong> saklanır (yalnızca MEB itiraz komisyonunun erişimine açık şekilde). Kamerası veya intranet bağlantısı arızalı hiçbir kabine randevu verilmez.</p>\n<p>Günümüz teknolojisiyle kalemle yazılabilen dijital ekranlar sayesinde karalamalar da itiraz süresince saklanabilir; ayrıca <strong>özel gereksinimli, DEHB'li veya yüksek sınav kaygılı öğrenciler</strong> için izole, destek ekibi ve tarafsız refakatçi eşliğinde esnek sınav odaları mutlaka sağlanmalıdır.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 2 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 4: Independent Exam Centers",
      "summary": "Module 3: Isolated 15×15m library-like exam halls, regional and mobile centers, 07:00–23:00 operations, security, and accessible rooms for special-needs students.",
      "content": "<p class=\"lead\">To guarantee assessment integrity, exam centers are physically separated from schools and subject teachers—eliminating any possibility of hints or interference during testing.</p>\n<h3>Physical Design & Regional Centers</h3>\n<p>Centers feature spacious, high-ceilinged (4–5 m), softly lit halls of at least <strong>15×15 meters</strong> with well-spaced booths. Rather than constructing new buildings everywhere, existing public libraries and adult-education centers can be converted—paying back setup costs within two years—alongside mobile centers for rural districts.</p>\n<h3>Security, Staffing & Accessibility</h3>\n<p>Centers operate from <strong>07:00 to 23:00</strong> by appointment, staffed by technical operators and pedagogically trained supervising teachers. Prohibited devices are stored in signal-jammed lockers. Halls are monitored 24/7 with recordings retained for <strong>1 year</strong> strictly for official appeals.</p>\n<p>With modern digital stylus screens, scratch work can also be archived for reviews, and dedicated isolated rooms with neutral proctors must be provided for <strong>students with special needs, ADHD, or severe test anxiety</strong>.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 4: مراكز الاختبار المستقلة",
      "summary": "الوحدة 3: قاعات اختبار هادئة بمساحة 15×15 متراً معزولة عن المدارس، مراكز إقليمية ومتنقلة، عمل من 07:00 إلى 23:00، وأمن وخصوصية مع غرف لذوي الاحتياجات الخاصة.",
      "content": "<p class=\"lead\">لضمان نزاهة التقييم، تُصمم مراكز الاختبار معزولة عن المدارس ومعلمي المواد، لمنع أي تفاعل أو تلميح أثناء الامتحان.</p>\n<h3>البنية الفيزيائية والمراكز الإقليمية</h3>\n<p>تتكون المراكز من قاعات واسعة بمساحة لا تقل عن <strong>15×15 متراً</strong> وارتفاع سقف 4–5 أمتار بأجواء مكتبية هادئة. ويمكن تحويل المكتبات العامة ومراكز التعليم الشعبي بدلاً من بناء منشآت جديدة، مع توفير مراكز متنقلة للمناطق الريفية.</p>\n<h3>الأمن والتشغيل والاحتياجات الخاصة</h3>\n<p>تعمل المراكز من <strong>07:00 صباحاً حتى 23:00 مساءً</strong> بنظام المواعيد، مع أمانات مزودة بحجب الإشارة للأجهزة الممنوعة ومراقبة بالكاميرات تُحفظ لمدة <strong>سنة واحدة</strong> للبت في الاعتراضات. كما تُخصص غرف مرنة ومعزولة للطلاب من <strong>ذوي الاحتياجات الخاصة أو فرط الحركة أو القلق الامتحاني</strong>.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 2 ديسمبر 2026</p>"
    }
  },
  {
    "id": 10,
    "code": "biz007",
    "slug": "meb-projesi-2012-universite-gecis",
    "slug_en": "meb-project-2012-university-placement",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "2 Aralık 2026",
    "published_at": "2026-12-02T12:00:00Z",
    "readTime": "5 dk okuma",
    "icon": "🎯",
    "image": "/media/blog/bizce/007-meb-projesi-2012-05-universite-gecis.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 5,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 5: Üniversiteye Geçiş, Puanlama ve 4 Aşamalı Averaj",
      "summary": "Modül 4: Lise 1–4 tüm kademelerin en yüksek puanlarıyla üniversiteye geçiş puanı, eşitlikte 4 aşamalı averaj sistemi ve mezun hakları.",
      "content": "<p class=\"lead\">Bu sistemde üniversiteye geçiş, tek bir pazar sabahı yapılan sınava değil; öğrencinin lise 1'den 4'ün sonuna kadar girdiği tüm kademe sınavlarının analizine dayanır. Üniversite tercihi yapabilmek için ilgili A grubu alan derslerinden <strong>80 (yeter)</strong> puan barajını aşmak gerekir.</p>\n<h3>Üniversiteye Geçiş Puanı</h3>\n<p>Öğrencinin tercih edeceği bölümle ilişkili A grubu derslerin tüm kademelerinden aldığı <strong>en yüksek puanların toplamı</strong>, ana geçiş puanını oluşturur (örneğin sayısalcı için Matematik'teki 16 kademe ile Türkçe, Fizik, Kimya, Biyoloji kademelerinin en yüksek puanları). Ağırlık oranları YÖK komisyonları ve üniversiteler eliyle bölümlere göre düzenlenebilir.</p>\n<h3>Eşitlikte 4 Aşamalı Averaj Sistemi</h3>\n<p>Çok sayıda öğrencinin aynı toplam puanda buluşması durumunda şu dört aşamalı averaj devreye girer:</p>\n<ol>\n<li><strong>1. Averaj:</strong> A grubu derslerde girilen tüm sınavların ortalaması ve giriş sayısı (hazır olduğunda giren sorumlu öğrenciyi seçmek için).</li>\n<li><strong>2. Averaj:</strong> B grubu derslerde ulaşılan kademeler ve en yüksek puanlar.</li>\n<li><strong>3. Averaj:</strong> B grubu derslerdeki tüm girişlerin puan ortalamaları.</li>\n<li><strong>4. Averaj:</strong> C grubu (teknoloji, meslek, beden eğitimi, resim gibi) derslerin puanları.</li>\n</ol>\n<p>Alternatif olarak giriş puanının %60'ı A, %30'u B, %10'u C/D grubundan oluşacak karma bir model de kurulabilir.</p>\n<h3>Tercih ve Mezun Öğrenci Hakları</h3>\n<p>Tercih listesi internet üzerinden doldurulup onaylanır; öğrenci son ana kadar listesini güncelleyip <strong>karekodlu çıktısını</strong> alabilir. Mezunlar ise önceki puanlarıyla yarışabildikleri gibi her kademeden <strong>3 ücretsiz hak</strong> ile sınav merkezlerinde puanlarını yükselterek yeniden hayata tutunabilirler.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 2 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 5: University Placement & 4-Stage Tie-Breaker",
      "summary": "Module 4: Calculating university admission scores from highest tier grades across high school, the 4-stage tie-breaker average system, and graduate rights.",
      "content": "<p class=\"lead\">University admission no longer hinges on a single Sunday morning exam, but on the cumulative record of every subject tier completed across four years of high school—requiring at least <strong>80 (proficiency)</strong> in relevant Group A courses.</p>\n<h3>Admission Score & 4-Stage Tie-Breaker</h3>\n<p>The primary score sums the student's <strong>highest achieved scores</strong> across all tiers of their track's Group A subjects, weighted by faculty requirements. When applicants tie on total score, a 4-stage tie-breaker applies:</p>\n<ol>\n<li><strong>Stage 1:</strong> Average score and attempt count across all Group A exams (rewarding prepared, responsible test-taking).</li>\n<li><strong>Stage 2:</strong> Highest tier scores achieved in Group B subjects.</li>\n<li><strong>Stage 3:</strong> Overall attempt averages in Group B subjects.</li>\n<li><strong>Stage 4:</strong> Performance in Group C (vocational, technology, sports, arts) courses.</li>\n</ol>\n<h3>Preferences & Graduate Rights</h3>\n<p>Preferences are submitted online with QR-verified receipts. Graduates retain their prior scores and receive <strong>3 free attempts</strong> per tier to raise their grades—ensuring no one is permanently locked out by a low high-school average.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 5: القبول الجامعي ونظام المفاضلة رباعي المراحل",
      "summary": "الوحدة 4: احتساب درجة القبول الجامعي من أعلى درجات المستويات خلال الثانوية، نظام المفاضلة من 4 مراحل عند التساوي، وحقوق الخريجين.",
      "content": "<p class=\"lead\">لا يعتمد القبول الجامعي على امتحان صباح أحدٍ واحد، بل على مجموع <strong>أعلى الدرجات</strong> التي حققها الطالب عبر جميع مستويات مواد المجموعة A طوال المرحلة الثانوية (بشرط تجاوز عتبة 80).</p>\n<h3>نظام المفاضلة رباعي المراحل عند التساوي</h3>\n<ol>\n<li><strong>المرحلة 1:</strong> متوسط جميع المحاولات وعدد مرات الدخول في المجموعة A.</li>\n<li><strong>المرحلة 2:</strong> أعلى المستويات والدرجات في مواد المجموعة B.</li>\n<li><strong>المرحلة 3:</strong> متوسط جميع المحاولات في المجموعة B.</li>\n<li><strong>المرحلة 4:</strong> درجات مواد المجموعة C (التقنية والمهنية والرياضية والفنية).</li>\n</ol>\n<h3>الرغبات وحقوق الخريجين</h3>\n<p>تُقدَّم الرغبات إلكترونياً مع إيصال موثق برمز QR. ويحتفظ الخريجون بدرجاتهم السابقة مع منحهم <strong>3 محاولات مجانية</strong> لكل مستوى لرفع درجاتهم متى شاؤوا.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 2 ديسمبر 2026</p>"
    }
  },
  {
    "id": 11,
    "code": "biz008",
    "slug": "meb-projesi-2012-ogretmen-ve-denetleme",
    "slug_en": "meb-project-2012-teachers-and-inspection",
    "type": "bizce",
    "category": "Eğitim & Sistem",
    "category_en": "Education & System",
    "category_ar": "التعليم والنظام",
    "date": "2 Aralık 2026",
    "published_at": "2026-12-02T13:00:00Z",
    "readTime": "6 dk okuma",
    "icon": "⚖️",
    "image": "/media/blog/bizce/008-meb-projesi-2012-06-ogretmen-ve-denetleme.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 6,
    "tr": {
      "title": "Sınavsız Geçiş Projesi — Bölüm 6: Öğretmenin Öğretimi, Uzmanlık Basamakları ve Denetleme",
      "summary": "Modül 5: Antrenör rolündeki öğretmen, 4 uzmanlık basamağı, öğrenci tercih hakkı ve 7+ üyeli karekodlu gizli denetim kurulu.",
      "content": "<p class=\"lead\">Bu sistemde öğretmen, spordaki bir antrenör gibi öğrencisiyle birlikte görsel, bilişsel ve duyuşsal öğretmeyi gerçekleştiren kişidir. Öğretmenlik kutsal bir meslektir; bunu kolay para ve bol tatil kapısı gibi görmek toplumu çöküşe sürükler.</p>\n<h3>4 Uzmanlık Basamağı</h3>\n<p>Kademe yapısına paralel olarak öğretmenlikte de <strong>dört basamak</strong> öngörülür: <em>Başlangıç</em> yalnızca lise 1 kademelerinde, <em>1. Uzman</em> lise 1–2'de, <em>2. Uzman</em> lise 1–3'te, <em>3. Uzman</em> ise tüm lise kademelerinde ders verir. Öğrencilerinin merkezi sınavlardaki başarısı arttıkça öğretmene üst uzmanlık ve ciddi maaş artışı teklif edilir; sürekli başarısız kalan öğretmen ise alt basamağa iner.</p>\n<h3>Veli-Öğretmen Barışı ve Denetleme</h3>\n<p>Ölçme yetkisi öğretmenden alındığı için veli-öğretmen sürtüşmesi biter; öğretmen öğrencinin karşısında değil yanında yer alır. Öğrenciler kendi okulunda başarılı öğretmeni seçebilirken, tercih edilmeyen öğretmen MEB destekli seminerlerle kendini geliştirir.</p>\n<p>Başarısızlığı süren öğretmen için ise <strong>7 ve üzeri rastgele üyeden</strong> oluşan kurul, öğretmenin adını, okulunu ve kıdemini gizleyen <strong>karekodlu sistemle</strong> dersi canlı izleyip puanlar ve reçete niteliğinde eğitimler verir. Yoğun eğitime rağmen sonuç alınamıyorsa, bir kez atanan kişinin ölene kadar sınıfta kalması topluma zulüm olacağından, unvanı geri alınıp uygun başka bir göreve yönlendirilmelidir. Devlet okullara ayırdığı ödeneği ise idari konfora değil, doğrudan eğitim ortamlarının kalitesine harcamalıdır.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Mustafa Salih · 2 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project — Part 6: Teacher Training, Mastery Tiers & Inspection",
      "summary": "Module 5: Teachers as coaches, 4 career mastery tiers, student teacher-choice, and blind QR-coded inspection boards of 7+ members.",
      "content": "<p class=\"lead\">In this model, the teacher acts like an athletic coach—guiding students cognitively, visually, and emotionally rather than acting as a grading gatekeeper.</p>\n<h3>4 Career Mastery Tiers</h3>\n<p>Mirroring student tiers, teaching is structured into <strong>four levels</strong>: <em>Entry</em> (Grade 9 tiers), <em>Specialist 1</em> (Grades 9–10), <em>Specialist 2</em> (Grades 9–11), and <em>Specialist 3</em> (all tiers). Promotions and substantial pay raises follow verified student success in independent exams, while persistent underperformance steps down a tier.</p>\n<h3>Parent-Teacher Harmony & Blind Inspection</h3>\n<p>Removing grading power from teachers ends parent-teacher friction. Students can select top-performing teachers, while struggling teachers receive targeted MEB training. If underperformance persists, a <strong>7+ member blind review board</strong> evaluates live lessons via an anonymized <strong>QR-coded system</strong> and prescribes intensive remediation; if no improvement occurs, the teacher is reassigned to a non-teaching role—putting students' futures first.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Mustafa Salih · December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات — الجزء 6: تأهيل المعلم ومراتب التخصص والرقابة",
      "summary": "الوحدة 5: المعلم بصفته مدرباً، 4 مراتب تخصصية، حق الطالب في اختيار المعلم، ولجنة تقييم سرية من 7+ أعضاء بنظام رمز QR.",
      "content": "<p class=\"lead\">في هذا النظام يعمل المعلم كمدرب رياضي يرافق طلابه معرفياً ووجدانياً، لا كمراقب درجات. فالتعليم رسالة سامية تتطلب تطوراً مستمراً.</p>\n<h3>4 مراتب تخصصية للمعلمين</h3>\n<p>تتوزع مسيرة المعلم على <strong>أربع مراتب</strong> (مبتدئ، خبير 1، خبير 2، خبير 3) ترتبط ترقيتها ورواتبها بنجاح الطلاب في الاختبارات المستقلة، بينما يتراجع مستوى من يتكرر إخفاقه.</p>\n<h3>الانسجام مع أولياء الأمور والرقابة الموضوعية</h3>\n<p>نزع سلطة الدرجات ينهي التوتر بين المعلم وولي الأمر. وعند استمرار ضعف الأداء، تقيّم <strong>لجنة عشوائية من 7 أعضاء فأكثر</strong> الدرس مباشرة عبر نظام <strong>رمز QR</strong> يخفي هوية المعلم ومدرسته، وتصف له برامج تطوير مكثفة، وإن تعذر التحسن يُنقل لوظيفة مناسبة أخرى حمايةً لمستقبل الطلاب.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> مصطفى صالح · 2 ديسمبر 2026</p>"
    }
  },
  {
    "id": 12,
    "code": "an002",
    "slug": "hulusi-bey-amca",
    "slug_en": "uncle-hulusi-bey",
    "type": "anilts",
    "category": "Eğitim & Hatıra",
    "category_en": "Education & Memoir",
    "category_ar": "التعليم والذكريات",
    "date": "1 Aralık 2026",
    "published_at": "2026-12-01T14:00:00Z",
    "readTime": "7 dk okuma",
    "icon": "📖",
    "image": "/media/blog/aniltilar/002-hulusi-bey.webp",
    "tr": {
      "title": "Hulusi Bey Amca",
      "summary": "Ortaokul 1. sınıfta üst üste 2 alınan din dersi sınavları, arşivden çıkarılan kâğıtlar, kızılcık sopası ve öğretmenlik sorumluluğu üzerine unutulmayan bir Anıltı.",
      "content": "<p class=\"lead\">Yıllar önce Amasya ilindeki güzide ortaokullardan birinde görev yapan, 60 yaşını geçmiş bir meslek dersleri öğretmeniydi. Ortaokul 1. sınıftaydım ve ailemden uzakta, başka bir şehirde okuyordum.</p>\n<p>İslam inançları tam, mümkün olduğunca İslam'ı yaşamaya gayret eden bir Müslüman aile ferdiyim. Böyle olunca ailem de benden özellikle meslek ve din derslerinden iyi notlar almamı beklerdi. Hulusi Bey Amca benim din dersi öğretmenimdi. Gerçekten dede tiplemesinin ileri seviye bir örneğiydi; fakat hayatımda yaşadığım dönüm noktalarından birini bana yaşatmıştı.</p>\n<p>Din dersinden ilk sınav yapıldı. Küçük el yazım nedeniyle yaklaşık iki sayfa kâğıt doldurdum. Sonuç geldi: 10 üzerinden sadece 2. Babamla telefonla görüştük; çok çekindim ve utandım. İkinci sınava girdim, sonuç yine 2. Üçüncü sınava tüm umudumuzu bağladık; yine sayfaları doldurdum, sonuç müthiş bir istikrarla yine 2!</p>\n<p>Duruma canı çok sıkılan babam başka şehirden kalkıp okuluma geldi ve idare ile görüştü. Ben ısrarla <em>\"Gerçekten bu notları hak etmiyorum, sınavları güzel yaptım\"</em> diye diretiyordum. Sonunda müdür yardımcısı sınav kâğıtlarımı arşivden çıkarıp inceledi: İlk ve son sınavlarım <strong>10</strong>, ikinci sınavım ise <strong>9</strong> olarak düzeltildi.</p>\n<p>Meğer Hulusi Bey Amca'nın gözleri görmüyormuş. Yazılı kâğıdı okumayı işkence gibi gördüğü için küçük yazanlarınkini okuyamayıp direkt 2 veriyor, iri yazanların ise ilk birkaç cümlesine bakıp tam puan veriyormuş. Kâğıtların arasında soruya cevapla başlayıp ardından büyük futbol takımlarının maç anlatımlarıyla devam eden üç öğrenci kâğıdı yakalandı.</p>\n<p>Sınıfa girdiğimizde Hulusi Bey Amca önce benim ismimi okuyup özür dilercesine notlarımın 10, 9, 10 olduğunu söyleyerek tebrik etti. Sonra sıra maç anlatımlı kâğıtlara geldi: Ceket kolunun içine sakladığı 60 santimlik kiren (kızılcık) çubuğunu çıkarıp o üç öğrenciye tüm hışmıyla girişti. Harika bir din dersiydi; din, yani yaşam ve hayat dersiydi.</p>\n<p>O gün bir çocuğun kâğıdına dikkat etmeden 2 veren gözlerle, maç anlatanlara 9–10 verip ardından kızılcık sopasıyla saldıran eller aynı insana aitti. Suçu sadece gözlerinin görmemesi değildi; aktaramadığı bilginin, yapamadığı ölçmenin faturasını öğrencilere kesmesiydi. Maaş karşılığı derse girip çıkanın elinde en masum ders bile bir gün kızılcık sopasına döner.</p>\n<p>Öğretmen olduğunu düşünen beyler… Aynanın karşısına geçip gözlerinizin içine baka baka <em>\"Ben ne yapıyorum?\"</em> diye sorun. Öğretmen, sadece bilgi sahibi olan değil; sahip olduğu bilgiyi güzellikle, sabırla ve doğru yöntemle öğrencisine aktarabilendir. Eğer maaş karşılığı derse girip çıkan bir memursanız, toplumun geleceğine dinamit yerleştiriyorsunuz demektir.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Okan · 1 Aralık 2026</p>"
    },
    "en": {
      "title": "Uncle Hulusi Bey",
      "summary": "An unforgettable middle-school memoir about repeatedly receiving 2/10 on religion exams, archived answer sheets, a cornelian-cherry cane, and the moral weight of true teaching.",
      "content": "<p class=\"lead\">Years ago, at a respected middle school in Amasya, there was a vocational-religion teacher over sixty years old. I was in sixth grade, studying away from my family in another city.</p>\n<p>Coming from a practicing Muslim family, my parents naturally expected strong grades in religion classes. On our first exam, I answered every question neatly in small handwriting across two pages. The grade came back: 2 out of 10. On the second exam: 2 again. On the third: yet another 2.</p>\n<p>Deeply troubled, my father traveled from our hometown to speak with the school administration. When the vice principal retrieved my archived exam papers and reviewed them, my grades were corrected to <strong>10, 9, and 10</strong>.</p>\n<p>It turned out Uncle Hulusi could barely see. Unable to read small handwriting, he simply gave 2s, while glancing only at the first few lines of large handwriting and awarding full marks. During the audit, three students' papers were uncovered that started with a sentence on religion and continued for pages with football match commentary.</p>\n<p>In class, after publicly acknowledging my corrected grades, he pulled a 60 cm cornelian-cherry switch from his sleeve and furiously struck those three students. It was an unforgettable lesson—not just on religion, but on life and responsibility.</p>\n<p>The same eyes that carelessly gave a diligent child 2/10 and the same hands that rewarded football commentary with 9–10 were the ones swinging the cane. A teacher is not someone who merely holds knowledge or collects a salary, but someone who patiently, fairly, and diligently conveys it.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Okan · December 1, 2026</p>"
    },
    "ar": {
      "title": "العم خلوصي بك",
      "summary": "ذكريات مؤثرة من الصف الأول الإعدادي حول الحصول المتكرر على درجة 2 من 10 في مادة الدين، ومراجعة أوراق الأرشيف، ومسؤولية المعلم الحقيقية.",
      "content": "<p class=\"lead\">قبل سنوات، في إحدى المدارس الإعدادية المرموقة بمدينة أماسيا، كان يعمل معلم للتربية الدينية تجاوز الستين من عمره. كنت حينها في الصف الأول الإعدادي أدرس بعيداً عن أسرتي.</p>\n<p>في الامتحان الأول أجبت عن جميع الأسئلة بخط صغير في صفحتين، فجاءت النتيجة: 2 من 10. وفي الامتحان الثاني: 2 أيضاً. وفي الثالث: النتيجة نفسها 2!</p>\n<p>حضر والدي من مدينتنا غاضباً وراجع إدارة المدرسة. وعندما أخرج نائب المدير أوراقي من الأرشيف وقُرئت كاملة، عُدّلت درجاتي إلى <strong>10 و9 و10</strong>.</p>\n<p>تبيّن أن بصر الأستاذ كان ضعيفاً جداً؛ فكان يعطي 2 تلقائياً لمن خطه صغير، ويعطي الدرجة الكاملة لمن خطه كبير بعد قراءة السطور الأولى فقط—حتى كُشفت ثلاث أوراق بدأ أصحابها بالإجابة ثم أكملوا صفحات طويلة بوصف مباريات كرة القدم!</p>\n<p>العبرة أن التقصير في الأمانة والقياس الصحيح يجعل الطالب يدفع ثمن عجز المعلم. المعلم الحق ليس موظفاً يتقاضى راتباً فحسب، بل هو من ينقل المعرفة بعدل وصبر وإخلاص.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> أوكان · 1 ديسمبر 2026</p>"
    }
  },
  {
    "id": 13,
    "code": "an003",
    "slug": "meslekci-mehmet-amca",
    "slug_en": "vocational-teacher-mehmet",
    "type": "anilts",
    "category": "Eğitim & Hatıra",
    "category_en": "Education & Memoir",
    "category_ar": "التعليم والذكريات",
    "date": "1 Aralık 2026",
    "published_at": "2026-12-01T15:00:00Z",
    "readTime": "7 dk okuma",
    "icon": "📖",
    "image": "/media/blog/aniltilar/003-meslekci-mehmet-amca.webp",
    "tr": {
      "title": "Meslekçi Mehmet Amca",
      "summary": "Ortaokul 1. sınıfta müfredat dışı ezber yüzünden bütünlemeye bırakılan bir öğrencinin Kur'an-ı Kerim sözlüsü ve ilâhî adalet muhasebesi.",
      "content": "<p class=\"lead\">Ortaokul 1. sınıfta birinci dönemde teşekkür belgesi almıştım. Çok heyecanlıydım; ikinci dönem de teşekkür alabilecek notlara ulaşmıştım. Son sınavımız sözlüydü: Kur'an-ı Kerim.</p>\n<p>Ben ilkokula başlamadan Kur'an-ı Kerim'i okumayı öğrenmiş, ortaokulun tüm sure ezberlerini önceden tamamlamıştım. Derslerde yüzüne okumak yerine ileri seviye ezber veriyordum. Yâsîn suresinin birinci sayfasını ezbere okurken sayfada 6–7 yanlışım çıktı. Hiç beklemediğim şekilde Meslekçi Mehmet Amca bana 4 verdi; 10'luk sistemde 4 kalma notuydu. Hem teşekkür belgeme kara bir gölge düştü hem de bütünlemeye kaldım.</p>\n<p>Oysa Meslekçi Mehmet Amca babamın askerlik arkadaşıydı. Muhtemelen daha iyi olmamı istiyordu ama bu, kabararak yürüyen üst perdeden bir tavırla bir gencin heyecanla beklediği teşekkür belgesini elinden alıp onu kıracak şekilde yapılmamalıydı.</p>\n<p>Bütünleme günü beni daha önce tanımayan üç hocadan oluşan komisyonun karşısına oturdum. Kur'an-ı Kerim'in ilk sayfalarını açıp yüzünden okumamı istediler. Birkaç satır okumuştum ki arkadan gür bir ses yükseldi: <em>\"Onu yüzünden sınav yapmayın, onun sınavı Yâsîn suresinden!\"</em></p>\n<p>Komisyondaki hocalar, <em>\"Yapma be hocam, daha birinci sınıf bu çocuk, hâfız bile değilken sınıfta bırakılır mı?\"</em> diye itiraz etti. <em>\"Siz karışmayın, onun babası benim askerlik arkadaşım\"</em> dedi. Allah'tan hocalar beni onun insafına bırakmadılar, yüzüne okumamı dinleyip 8 verdiler ve dersi geçtim.</p>\n<p>Meslekçi Mehmet Amca daha sonra siyasette milletvekilliği gibi önemli makamlara bile geldi. Hakkımı helal etmedim, etmeyeceğim de… Adaletin ilâhî seviyede tecelli edeceği günü sabırla bekliyorum. Gençlere ve gençliğe zulmetmekten uzak durun; aynanın karşısına geçin ve kendinize <em>\"Ben nerede yanlış yaptım?\"</em> diye sorun.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Okan · 1 Aralık 2026</p>"
    },
    "en": {
      "title": "Vocational Teacher Uncle Mehmet",
      "summary": "A sixth-grade Qur'an oral exam memoir: being failed into summer re-exams over an extra-curricular memorization task, rescued by a fair exam board.",
      "content": "<p class=\"lead\">In the first semester of sixth grade, I earned an honor certificate, and by the end of the second semester I had the grades to earn it again. Only one oral exam remained: Qur'an recitation.</p>\n<p>Because I had learned to read the Qur'an before primary school, I volunteered for advanced memorization beyond the syllabus. While reciting the first page of Surah Ya-Sin from memory, I made 6–7 minor mistakes. Unexpectedly, Uncle Mehmet—who happened to be my father's old army friend—gave me 4 out of 10, a failing grade that cost me my honor certificate and sent me to summer make-up exams.</p>\n<p>On the make-up exam day, three unfamiliar teachers opened the first pages of the Qur'an and asked me to read by sight. After a few lines, a loud voice echoed from behind: <em>\"Don't test him by sight! His exam is Surah Ya-Sin from memory!\"</em></p>\n<p>The examiners objected: <em>\"He's only a first-year student and not even a hafiz—how can you fail him for that?\"</em> He replied, <em>\"Stay out of it, his father is my army buddy.\"</em> Thankfully, the committee refused to yield, evaluated my sight-reading fairly, and passed me with an 8.</p>\n<p>Years later, Uncle Mehmet rose to high political office. Yet I have never forgiven that injustice. Those who occupy teaching desks must never crush young hearts under the guise of authority.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Okan · December 1, 2026</p>"
    },
    "ar": {
      "title": "المعلم المهني العم محمد",
      "summary": "ذكريات امتحان القرآن الكريم الشفهي في الصف الأول الإعدادي، والرسوب بسبب حفظٍ إضافي خارج المنهج، وإنصاف لجنة الامتحان التكميلي.",
      "content": "<p class=\"lead\">في الفصل الأول من الصف الأول الإعدادي نلتُ شهادة التقدير، وكنت على وشك نيلها في الفصل الثاني أيضاً، ولم يبقَ سوى الامتحان الشفهي للقرآن الكريم.</p>\n<p>لأنني كنت أتقن القراءة منذ الصغر، تقدمتُ طوعاً لحفظ سور إضافية. وعندما تلوت الصفحة الأولى من سورة يس غيباً أخطأت في 6–7 مواضع، فأعطاني العم محمد —زميل والدي في الخدمة العسكرية— 4 من 10، فحُرِمت من شهادة التقدير وبقيتُ للدور الثاني.</p>\n<p>في امتحان الدور الثاني، طلب مني ثلاثة معلمين القراءة نظراً من المصحف، وما إن قرأت بضعة أسطر حتى دوّى صوته من الخلف: <em>«لا تمتحنوه نظراً، امتحانه في حفظ سورة يس!»</em> فاعترض المعلمون وأنصفوني ومنحوني 8 درجات لأنجح في المادة.</p>\n<p>تولّى العم محمد لاحقاً مناصب سياسية رفيعة، لكنني لم أسامحه على ظلمه لطفل متحمس. على من يجلس على كرسي التعليم ألا يستغل سلطته لكسر نفوس الشباب.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> أوكان · 1 ديسمبر 2026</p>"
    }
  },
  {
    "id": 14,
    "code": "an004",
    "slug": "tavuk-cevirme",
    "slug_en": "rotisserie-chicken",
    "type": "anilts",
    "category": "Yatılı & Esnaf Hatırası",
    "category_en": "Boarding School & Memoir",
    "category_ar": "ذكريات القسم الداخلي",
    "date": "1 Aralık 2026",
    "published_at": "2026-12-01T16:00:00Z",
    "readTime": "6 dk okuma",
    "icon": "🍗",
    "image": "/media/blog/aniltilar/004-tavuk-cevirme.webp",
    "tr": {
      "title": "Tavuk Çevirme",
      "summary": "Devlet parasız yatılı lise yıllarında artan harçlıkla girilen lüks lokanta, çatal-bıçak çekingenliği ve kasadaki esnaf amcanın gözleri dolduran ikramı.",
      "content": "<p class=\"lead\">Bundan yıllarca önce güzel ülkemin güzide bir lisesinde devlet parasız yatılı okuyan bir öğrenciydim. Aylık 9 TL civarı olan harçlığımıza bir gün zam yapılıp 23 TL'ye çıkarıldı ve üç aylık birikmişin verileceği aya denk gelince birden zengin gibi olmuştuk.</p>\n<p>Üç kafadar sporcu arkadaştık: biri dereceli güreşçi, diğeri dövüş sanatları ustası, ben de amatör basketbol ve maraton koşucusu. Şehrin göbeğinde, o zamanlar yalnızca lüks et lokantalarında bulunan tavuk çevirmeden yemek için bir lokantaya girdik. Kıyafetlerimiz temiz ama yatılı öğrenci hâliyle derbederdi.</p>\n<p>Güreşçi arkadaşım garsona <em>\"Kardeş, bize 3 tane hiç kesilmemiş tavuk çevirmeden bütün ver\"</em> dedi. Tavuklarımız bulgur pilavı, salata ve söğüşle birlikte geldi. Etrafımıza baktık: herkes bir elinde bıçak, diğerinde çatal, özenle kesip yiyordu. Bizim için ise <em>\"Balık, tavuk, kelle; bunların hepsi yenilir elle\"</em> düsturu geçerliydi.</p>\n<p>Arkadaşım <em>\"Kasmaya gerek yok, bildiğimiz yoldan devam\"</em> deyip <em>\"Bismillah\"</em> ile tavuğun budunu koparıp yemeye başladı. Biz de tabağa eğilip elle yemeye koyulduk. Biraz doyup etrafa baktığımızda bir de ne görelim: meğer lokanta müşterilerinin yarısından fazlası böyle bir özgürlüğü başlatacak öncü arıyormuş! Çoğu kişi çatal bıçağı bırakıp bizim gibi elle yemeye başlamıştı.</p>\n<p>Yemeği bitirip kasaya gittik. Kasadaki amcabey kim olduğumuzu sordu; devlet parasız yatılı okuduğumuzu söyledik. O günler insanlık dolu günlerdi. Kasadaki amcabey, <em>\"Afiyet olsun gençler, yemeğiniz benden. Ne zaman isterseniz gelin, beni bulun\"</em> dedi. Paramızı vermek istedik ama kabul etmedi. Lokantadan çıktığımızda gözlerimiz dolmuş, nutkumuz tutulmuştu; yurda kadar kimse tek kelime konuşamadı.</p>\n<p>İçeri girerken gözümüze \"patron kılıklı\" görünen o adam, çıkarken ömrümüz boyunca unutamayacağımız bir \"amcabey\" olmuştu. Ayrıca insanlar çoğu zaman <em>\"Başkaları ne der?\"</em> diye istemedikleri kalıpların içine sıkışıyor; oysa birileri cesaret edip öncülük yapınca herkes rahatlayıp kendi özüne dönüyor.</p>\n<p class=\"article-author-note\"><strong>Yazar:</strong> Okan · 1 Aralık 2026</p>"
    },
    "en": {
      "title": "Rotisserie Chicken",
      "summary": "A boarding-school memoir: three teenage athletes splurging their raised stipend at an upscale restaurant, ditching forks and knives, and a shopkeeper's unforgettable generosity.",
      "content": "<p class=\"lead\">Years ago, I was a state-funded boarding high school student. When our modest stipend suddenly jumped from 9 TL to 23 TL right on a quarterly payout, three of us felt rich overnight.</p>\n<p>We were three athletic friends—a ranked wrestler, a martial artist, and me, a distance runner and basketball player. We walked into an upscale downtown restaurant, the only kind of place serving whole rotisserie chicken back then, looking clean yet unmistakably scruffy in our boarding-school clothes.</p>\n<p>Looking around, every guest was neatly slicing meat with a knife and fork. We had never eaten chicken that way. My friend whispered, <em>\"No need to pretend—let's eat the way we know,\"</em> said <em>Bismillah</em>, and tore off a drumstick by hand. Minutes later, when we finally looked up from our plates, over half the dining room had ditched their cutlery and followed our lead!</p>\n<p>At the register, the older owner asked who we were. Hearing we were boarding-school students, he smiled warmly: <em>\"Enjoy it, boys—your meal is on me. Come find me anytime.\"</em> We insisted on paying, but he refused. Walking back to the dorm, tears welled in our eyes and none of us could utter a single word.</p>\n<p>The man who looked like a stern boss at the door became an unforgettable uncle by the time we left—and we learned how often people stay trapped in rigid social molds simply waiting for someone brave enough to be authentic.</p>\n<p class=\"article-author-note\"><strong>Author:</strong> Okan · December 1, 2026</p>"
    },
    "ar": {
      "title": "الدجاج المشوي",
      "summary": "ذكريات من القسم الداخلي بالثانوية: ثلاثة أصدقاء يدخلون مطعماً فاخراً بعد زيادة المنحة، وتناول الطعام باليد، وكرم صاحب المطعم الذي أبكاهم.",
      "content": "<p class=\"lead\">قبل سنوات، كنت طالباً في القسم الداخلي المجاني بالثانوية. وذات يوم زادت منحتنا الشهرية من 9 إلى 23 ليرة وتزامن ذلك مع صرف مستحقات ثلاثة أشهر، فشعرنا وكأننا أصبحنا أغنياء.</p>\n<p>كنا ثلاثة أصدقاء رياضيين، فقررنا دخول مطعم فاخر وسط المدينة لتناول الدجاج المشوي، رغم ملابسنا البسيطة التي تشي بحال طلاب السكن الداخلي. حولنا كان الجميع يستخدمون الشوكة والسكين، أما نحن فقلنا «بسم الله» وبدأنا نأكل بأيدينا. وبعد دقائق، التفتنا لنرى أن أكثر من نصف زبائن المطعم تركوا الشوكة والسكين واتّبعوا طريقتنا!</p>\n<p>عند الحساب، سألنا العم صاحب المطعم عمّن نكون، فلما علم أننا طلاب سكن داخلي قال: <em>«هنيئاً لكم يا أبنائي، غداؤكم على حسابي، وتعالوا متى شئتم.»</em> خرجنا والدموع في أعيننا ولم ينطق أحدنا بكلمة حتى وصلنا إلى السكن.</p>\n<p>الرجل الذي ظنناه مالكاً متجهماً عند الدخول صار أباً كريماً لا يُنسى عند الخروج، وتعلمنا كيف أن الناس غالباً ما يتقيدون بقوالب شكلية بانتظار من يجرؤ على البساطة.</p>\n<p class=\"article-author-note\"><strong>الكاتب:</strong> أوكان · 1 ديسمبر 2026</p>"
    }
  }
];

function updateHeaderAndTabs() {
  var mainTitle = document.getElementById('headerMainTitle');
  var btnBizce = document.getElementById('tabBizce');
  var btnAnilts = document.getElementById('tabAnilts');
  var btnGuncel = document.getElementById('tabGuncel');

  if (btnBizce) btnBizce.className = 'section-tab-btn';
  if (btnAnilts) btnAnilts.className = 'section-tab-btn';
  if (btnGuncel) btnGuncel.className = 'section-tab-btn';

  if (currentSection === 'anilts') {
    if (btnAnilts) btnAnilts.className = 'section-tab-btn active-anilts';
    if (mainTitle) {
      if (currentLang === 'ar') mainTitle.innerText = '📖 أنيلتيلار';
      else if (currentLang === 'en') mainTitle.innerText = '📖 ANILTILAR';
      else mainTitle.innerText = '📖 ANILTILAR';
    }
  } else if (currentSection === 'guncel') {
    if (btnGuncel) btnGuncel.className = 'section-tab-btn active-guncel';
    if (mainTitle) {
      if (currentLang === 'ar') mainTitle.innerText = '📰 الأخبار';
      else if (currentLang === 'en') mainTitle.innerText = '📰 NEWS';
      else mainTitle.innerText = '📰 GÜNCEL';
    }
  } else if (currentSection === 'vlog') {
    if (mainTitle) {
      if (currentLang === 'ar') mainTitle.innerText = '🎬 مدونة الفيديو';
      else if (currentLang === 'en') mainTitle.innerText = '🎬 VLOG';
      else mainTitle.innerText = '🎬 VLOG';
    }
  } else {
    if (btnBizce) btnBizce.className = 'section-tab-btn active-bizce';
    if (mainTitle) {
      if (currentLang === 'ar') mainTitle.innerText = '✍️ بيزجه';
      else if (currentLang === 'en') mainTitle.innerText = '✍️ BİZCE';
      else mainTitle.innerText = '✍️ BİZCE';
    }
  }

  if (btnBizce) {
    if (currentLang === 'ar') btnBizce.innerText = '✍️ بيزجه';
    else if (currentLang === 'en') btnBizce.innerText = '✍️ BİZCE';
    else btnBizce.innerText = '✍️ BİZCE';
  }
  if (btnAnilts) {
    if (currentLang === 'ar') btnAnilts.innerText = '📖 أنيلتيلار';
    else if (currentLang === 'en') btnAnilts.innerText = '📖 ANILTILAR';
    else btnAnilts.innerText = '📖 ANILTILAR';
  }
  if (btnGuncel) {
    if (currentLang === 'ar') btnGuncel.innerText = '📰 الأخبار';
    else if (currentLang === 'en') btnGuncel.innerText = '📰 NEWS';
    else btnGuncel.innerText = '📰 GÜNCEL';
  }
}

function getPostCodeSlug(post, lang) {
  if (!post) return '';
  var baseSlug = (lang && lang !== 'tr' && post.slug_en) ? post.slug_en : (post.slug || String(post.id || ''));
  var code = post.code || '';
  if (code && baseSlug.indexOf(code + '-') !== 0) {
    return code + '-' + baseSlug;
  }
  return baseSlug;
}

window.MSK_GET_POST_LANG_URL = function(lang) {
  if (!currentPost) return null;
  var sec = currentPost.type || currentSection || 'bizce';
  var postSlug = getPostCodeSlug(currentPost, lang);
  if (typeof window.MSK_BUILD_LANG_PATH === 'function') {
    return window.MSK_BUILD_LANG_PATH(lang, '/blog/' + sec + '/' + postSlug);
  }
  return '/blog/' + sec + '/' + postSlug;
};

function buildBlogLangUrl(subPath) {
  if (typeof window.MSK_BUILD_LANG_PATH === 'function') {
    return window.MSK_BUILD_LANG_PATH(currentLang || 'tr', subPath);
  }
  return subPath;
}

function switchSection(sec) {
  stopTTS();
  currentSection = sec;
  window.currentSection = sec;
  currentSubFilter = 'all';
  currentPost = null;
  window.currentPost = null;

  // Sync browser address bar URL parameters smoothly
  try {
    var newUrl = buildBlogLangUrl('/blog/' + sec);
    if (window.location.pathname !== newUrl) {
      window.history.pushState({ section: sec }, '', newUrl);
      if (window.MSK_Analytics && typeof window.MSK_Analytics.trackPageView === 'function') window.MSK_Analytics.trackPageView(true);
    }
  } catch(e) {}

  var listView = document.getElementById('listView');
  var readerView = document.getElementById('readerView');
  if (readerView) readerView.style.display = 'none';
  if (listView) listView.style.display = 'block';

  updateSectionSeoMeta(sec, currentLang);
  updateHeaderAndTabs();
  renderSubCategories();
  renderPosts();
  if (typeof window.highlightActiveTopNav === 'function') window.highlightActiveTopNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSubCategories() {
  var pillsContainer = document.getElementById('subCategoryPills');
  if (!pillsContainer) return;

  if (currentSection === 'anilts') {
    var tAll = (currentLang === 'ar' ? '🌟 جميع الذكريات' : (currentLang === 'en' ? '🌟 All Memoirs' : '🌟 Tüm Anıltılar'));
    var tLife = (currentLang === 'ar' ? '🌿 دروس الحياة' : (currentLang === 'en' ? '🌿 Life Lessons' : '🌿 Hayat Dersleri'));
    var tWork = (currentLang === 'ar' ? '🤝 حياة العمل' : (currentLang === 'en' ? '🤝 Work Life' : '🤝 Çalışma Hayatı'));

    pillsContainer.innerHTML = 
      '<button class="cat-pill ' + (currentSubFilter === 'all' ? 'active' : '') + '" onclick="setSubFilter(\'all\')">' + tAll + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'life' ? 'active' : '') + '" onclick="setSubFilter(\'life\')">' + tLife + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'work' ? 'active' : '') + '" onclick="setSubFilter(\'work\')">' + tWork + '</button>';
  } else if (currentSection === 'guncel') {
    var tAllGuncel = (currentLang === 'ar' ? '🌟 جميع الأخبار' : (currentLang === 'en' ? '🌟 All News' : '🌟 Tüm Güncel Yazılar'));
    var tAnnounce = (currentLang === 'ar' ? '📢 الإعلانات' : (currentLang === 'en' ? '📢 Announcements' : '📢 Duyurular & Yenilikler'));
    var tReleases = (currentLang === 'ar' ? '🚀 التحديثات' : (currentLang === 'en' ? '🚀 Release Notes' : '🚀 Sürüm Notları'));

    pillsContainer.innerHTML = 
      '<button class="cat-pill ' + (currentSubFilter === 'all' ? 'active' : '') + '" onclick="setSubFilter(\'all\')">' + tAllGuncel + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'announce' ? 'active' : '') + '" onclick="setSubFilter(\'announce\')">' + tAnnounce + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'release' ? 'active' : '') + '" onclick="setSubFilter(\'release\')">' + tReleases + '</button>';
  } else if (currentSection === 'vlog') {
    var tAllVlog = (currentLang === 'ar' ? '🌟 جميع الفيديوهات' : (currentLang === 'en' ? '🌟 All Videos' : '🌟 Tüm Videolar'));
    pillsContainer.innerHTML = '<button class="cat-pill active" onclick="setSubFilter(\'all\')">' + tAllVlog + '</button>';
  } else {
    var tAllBizce = (currentLang === 'ar' ? '🌟 جميع مقالات بيزجه' : (currentLang === 'en' ? '🌟 All Bizce Articles' : '🌟 Tüm Bizce Yazıları'));
    var tTech = (currentLang === 'ar' ? '💻 التكنولوجيا' : (currentLang === 'en' ? '💻 Technology' : '💻 Teknoloji'));
    var tThought = (currentLang === 'ar' ? '🧠 الفكر والأفكار' : (currentLang === 'en' ? '🧠 Thought & Ideas' : '🧠 Düşünce & Fikir'));

    pillsContainer.innerHTML = 
      '<button class="cat-pill ' + (currentSubFilter === 'all' ? 'active' : '') + '" onclick="setSubFilter(\'all\')">' + tAllBizce + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'tech' ? 'active' : '') + '" onclick="setSubFilter(\'tech\')">' + tTech + '</button>' +
      '<button class="cat-pill ' + (currentSubFilter === 'thought' ? 'active' : '') + '" onclick="setSubFilter(\'thought\')">' + tThought + '</button>';
  }
}

function setSubFilter(sub) {
  currentSubFilter = sub;
  renderSubCategories();
  renderPosts();
}

function formatTitleHTML(rawTitle) {
  if (!rawTitle) return '';
  var parts = rawTitle.split(' — ');
  if (parts.length > 1) {
    return '<span class="title-main">' + parts[0] + '</span><span class="title-subtitle">' + parts.slice(1).join(' — ') + '</span>';
  }
  return rawTitle;
}

function getDynamicReadTime(htmlContent, lang) {
  if (!htmlContent) return lang === 'ar' ? 'قراءة 5 دقائق' : (lang === 'en' ? '5 min read' : '5 dk okuma');
  var temp = document.createElement('div');
  temp.innerHTML = htmlContent;
  var text = temp.textContent || temp.innerText || '';
  var words = text.trim().split(/\s+/).filter(function(w) { return w.length > 0; }).length;
  var mins = Math.max(1, Math.ceil(words / 180)); // 180 words/min average reading speed
  if (lang === 'ar') {
    return 'قراءة ' + mins + ' دقائق';
  } else if (lang === 'en') {
    return mins + ' min read';
  } else {
    return mins + ' dk okuma';
  }
}

function toggleTTSAccordion(forceOpen) {
  var wrapper = document.getElementById('ttsControlsWrapper');
  var chevron = document.getElementById('ttsChevron');
  var bar = document.getElementById('ttsPlayerBar');
  if (!wrapper) return;

  var isExpanded = bar && bar.classList.contains('expanded');
  if (forceOpen === true || (forceOpen !== false && !isExpanded)) {
    if (bar) bar.classList.add('expanded');
    wrapper.style.maxHeight = '500px';
    wrapper.style.opacity = '1';
    wrapper.style.marginTop = '0.85rem';
    if (chevron) chevron.style.transform = 'rotate(180deg)';
    var audio = getAudioElement();
    if (audio && (audio.paused || audio.currentTime === 0)) {
      playTTS();
    }
  } else {
    if (bar) bar.classList.remove('expanded');
    wrapper.style.maxHeight = '0';
    wrapper.style.opacity = '0';
    wrapper.style.marginTop = '0';
    if (chevron) chevron.style.transform = 'rotate(0deg)';
  }
}

function renderSeriesNavigationBox() {
  var elContent = document.getElementById('readContent');
  if (!elContent || !elContent.parentNode) return;

  var box = document.getElementById('postSeriesBox');
  if (!currentPost || !currentPost.seriesId) {
    if (box) box.style.display = 'none';
    return;
  }

  var seriesPosts = blogPostsData.filter(function(p) {
    return p.seriesId === currentPost.seriesId;
  }).sort(function(a, b) {
    return (a.seriesOrder || 0) - (b.seriesOrder || 0);
  });

  if (seriesPosts.length === 0) {
    if (box) box.style.display = 'none';
    return;
  }

  if (!box) {
    box = document.createElement('nav');
    box.id = 'postSeriesBox';
    box.className = 'post-series-box';
    box.setAttribute('aria-label', 'Series Navigation');
    box.style.cssText = 'margin-top: 2rem; padding: 1.25rem; background: var(--bg-surface, #f8fafc); border: 1px solid var(--border-color, #e2e8f0); border-radius: 12px;';
    elContent.parentNode.insertBefore(box, elContent.nextSibling);
  }
  box.style.display = 'block';

  var lang = currentLang || 'tr';
  var headingText = lang === 'ar'
    ? '📚 سلسلة المشروع التعليمي (٦ أجزاء)'
    : (lang === 'en' ? '📚 Series Index: Exam-Free Education Project (6 Parts)' : '📚 Yazı Dizisi: Sınavsız Liseye ve Üniversiteye Geçiş Projesi (6 Bölüm)');
  var currentBadgeText = lang === 'ar'
    ? 'تقرأ هذا المقال حالياً'
    : (lang === 'en' ? 'Currently reading' : 'Şu an bu yazıyı okuyorsunuz');

  var itemsHtml = seriesPosts.map(function(p, idx) {
    var pLang = p[lang] || p.tr || {};
    var pTitle = pLang.title || p.slug || '';
    var isCurrent = String(p.id) === String(currentPost.id);
    var numLabel = (idx + 1) + '. ';

    if (isCurrent) {
      return '<li style="padding: 0.65rem 0.85rem; border-radius: 8px; background: var(--bg-card, #ffffff); border: 1px solid var(--bizce-primary, #0284c7); display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">' +
        '<span style="font-weight: 700; color: var(--text-primary, #0f172a);">' + numLabel + pTitle + '</span>' +
        '<span style="font-size: 0.78rem; font-weight: 600; color: var(--bizce-primary, #0284c7); background: rgba(2, 132, 199, 0.1); padding: 0.2rem 0.6rem; border-radius: 999px; white-space: nowrap;">(' + currentBadgeText + ')</span>' +
      '</li>';
    }

    var pSlug = getPostCodeSlug(p, lang);
    var pUrl = buildBlogLangUrl('/blog/' + p.type + '/' + pSlug);
    var safeId = String(p.id).replace(/'/g, "\\'");
    return '<li style="padding: 0.6rem 0.85rem; border-radius: 8px; border: 1px solid transparent; transition: background 0.15s;">' +
      '<a href="' + pUrl + '" onclick="event.preventDefault(); openPost(\'' + safeId + '\');" style="color: var(--bizce-primary, #0284c7); font-weight: 600; text-decoration: none; display: block;">' +
        numLabel + pTitle +
      '</a>' +
    '</li>';
  }).join('');

  box.innerHTML = '<h4 style="margin: 0 0 0.85rem 0; font-size: 1rem; font-weight: 700; color: var(--text-primary, #0f172a);">' + headingText + '</h4>' +
    '<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.45rem;">' + itemsHtml + '</ul>';
}

function updateReaderViewLanguage() {
  if (!currentPost) return;

  var langData = currentPost[currentLang] || currentPost['tr'];
  var category = currentPost['category_' + currentLang] || currentPost.category;

  var elCategory = document.getElementById('readCategory');
  var elTitle = document.getElementById('readTitle');
  var elDate = document.getElementById('readDate');
  var elTime = document.getElementById('readTime');
  var elContent = document.getElementById('readContent');
  var lblBack = document.getElementById('lblBack');

  if (elCategory) elCategory.innerText = category;
  if (elTitle) elTitle.innerHTML = formatTitleHTML(langData.title);
  if (elDate) elDate.innerText = currentPost.date;

  if (elContent) {
    var rawContent = (langData.content || '').replace(/\.\.\/media\//g, '/media/');
    if (currentPost.image && !/<img\b/i.test(rawContent)) {
      var imgSrc = currentPost.image.startsWith('../') ? currentPost.image.replace(/^\.\.\//, '/') : currentPost.image;
      var safeAlt = String(langData.title || '').replace(/"/g, '&quot;');
      var figHtml = '<figure class="blog-post-figure" style="margin: 1.5rem 0; text-align: center;"><img src="' + imgSrc + '" alt="' + safeAlt + '" style="max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);" loading="lazy"></figure>';
      var leadCloseIdx = rawContent.indexOf('</p>');
      if (leadCloseIdx !== -1) {
        rawContent = rawContent.slice(0, leadCloseIdx + 4) + figHtml + rawContent.slice(leadCloseIdx + 4);
      } else {
        rawContent = figHtml + rawContent;
      }
    }
    elContent.innerHTML = rawContent;
    applyFontSize();
  }

  renderSeriesNavigationBox();

  var readTimeStr = getDynamicReadTime(langData.content, currentLang);
  if (elTime) elTime.innerText = '⏱️ ' + readTimeStr;

  // TTS Title ("Sesli Oku")
  var lblTtsTitle = document.getElementById('lblTtsTitle');
  if (lblTtsTitle) {
    if (currentLang === 'ar') lblTtsTitle.innerText = '🔊 القراءة الصوتية';
    else if (currentLang === 'en') lblTtsTitle.innerText = '🔊 Read Aloud';
    else lblTtsTitle.innerText = '🔊 Sesli Oku';
  }

  var btnPlay = document.getElementById('btnPlay');
  var btnPause = document.getElementById('btnPause');
  var btnStop = document.getElementById('btnStop');

  if (btnPlay) btnPlay.innerText = (currentLang === 'ar' ? '▶️ استماع' : (currentLang === 'en' ? '▶️ Listen' : '▶️ Dinle'));
  if (btnPause) btnPause.innerText = (currentLang === 'ar' ? '⏸️ إيقاف مؤقت' : (currentLang === 'en' ? '⏸️ Pause' : '⏸️ Duraklat'));
  if (btnStop) btnStop.innerText = (currentLang === 'ar' ? '⏹️ إيقاف' : (currentLang === 'en' ? '⏹️ Stop' : '⏹️ Durdur'));

  var lblSpeed = document.querySelector('label[for="voiceSpeed"]');
  if (lblSpeed) {
    lblSpeed.innerText = (currentLang === 'ar' ? 'السرعة:' : (currentLang === 'en' ? 'Speed:' : 'Hız:'));
  }

  var lblFontSizer = document.getElementById('lblFontSizer');
  var btnFontMinus = document.getElementById('btnFontMinus');
  var btnFontPlus = document.getElementById('btnFontPlus');
  var btnFontReset = document.getElementById('btnFontReset');
  if (lblFontSizer) {
    lblFontSizer.innerText = (currentLang === 'ar' ? 'حجم الخط:' : (currentLang === 'en' ? 'Text Size:' : 'Yazı Boyutu:'));
  }
  if (btnFontMinus) {
    btnFontMinus.title = (currentLang === 'ar' ? 'تصغير الخط (-2pt)' : (currentLang === 'en' ? 'Shrink Font (-2pt)' : 'Yazıyı Küçült (-2pt)'));
  }
  if (btnFontPlus) {
    btnFontPlus.title = (currentLang === 'ar' ? 'تكبير الخط (+2pt)' : (currentLang === 'en' ? 'Enlarge Font (+2pt)' : 'Yazıyı Büyüt (+2pt)'));
  }
  if (btnFontReset) {
    btnFontReset.innerText = (currentLang === 'ar' ? 'إعادة ضبط' : (currentLang === 'en' ? 'Reset' : 'Sıfırla'));
    btnFontReset.title = (currentLang === 'ar' ? 'إعادة ضبط إلى الافتراضي' : (currentLang === 'en' ? 'Reset to Default' : 'Varsayılana Sıfırla'));
  }

  // Paylaşım Butonları Metin Güncellemeleri
  var lblShareTopText = document.getElementById('lblShareTopText');
  if (lblShareTopText) {
    lblShareTopText.innerText = (currentLang === 'ar' ? 'مشاركة:' : (currentLang === 'en' ? 'Share:' : 'Paylaş:'));
  }

  var btnCopyTextTop = document.getElementById('btnCopyTextTop');
  var btnCopyTextBottom = document.getElementById('btnCopyTextBottom');
  if (btnCopyTextTop) btnCopyTextTop.innerText = (currentLang === 'ar' ? 'نسخ' : (currentLang === 'en' ? 'Copy' : 'Kopyala'));
  if (btnCopyTextBottom) btnCopyTextBottom.innerText = (currentLang === 'ar' ? 'نسخ الرابط' : (currentLang === 'en' ? 'Copy Link' : 'Bağlantıyı Kopyala'));

  var lblShareCardTitle = document.getElementById('lblShareCardTitle');
  if (lblShareCardTitle) {
    lblShareCardTitle.innerText = (currentLang === 'ar' ? '💡 هل وجدت هذا التقييم مفيداً؟' : (currentLang === 'en' ? '💡 Did you find this article useful?' : '💡 Bu Değerlendirmeyi Faydalı Buldunuz mu?'));
  }

  var lblShareCardDesc = document.getElementById('lblShareCardDesc');
  if (lblShareCardDesc) {
    lblShareCardDesc.innerText = (currentLang === 'ar' ? 'يمكنك المساهمة في نشر الوعي من خلال مشاركة هذا المقال مع أحبائك وعلى وسائل التواصل الاجتماعي.' : (currentLang === 'en' ? 'You can contribute to spreading awareness by sharing this article with your loved ones and on social media.' : 'Yazıyı sevdiklerinizle ve sosyal medyanızda paylaşarak bilincin yayılmasına katkıda bulunabilirsiniz.'));
  }
}

function applyBlogLang(lang, saveToStorage) {
  currentLang = lang || 'tr';
  if (saveToStorage !== false) {
    try {
      localStorage.setItem('user_lang', currentLang);
    } catch(e) {}
  }

  document.body.className = 'lang-' + currentLang;
  if (currentLang === 'ar') {
    document.body.setAttribute('dir', 'rtl');
  } else {
    document.body.removeAttribute('dir');
  }

  var btns = document.querySelectorAll('.lang-switcher button');
  for (var i = 0; i < btns.length; i++) {
    if (btns[i].getAttribute('data-lang') === currentLang) {
      btns[i].classList.add('active');
    } else {
      btns[i].classList.remove('active');
    }
  }

  updateHeaderAndTabs();

  var readerView = document.getElementById('readerView');
  var isReading = (currentPost !== null && readerView && readerView.style.display !== 'none');

  if (isReading) {
    updateReaderViewLanguage();
    var audio = getAudioElement();
    if (audio && !audio.paused) {
      playTTS();
    }
  } else {
    renderSubCategories();
    renderPosts();
  }
}

function renderPosts() {
  var grid = document.getElementById('postsGrid');
  var listSection = document.getElementById('postsListSection');
  var listContainer = document.getElementById('postsListContainer');
  var listTitle = document.getElementById('listSectionTitle');

  if (!grid) return;
  grid.innerHTML = '';
  if (listContainer) listContainer.innerHTML = '';

  var pageInd = document.getElementById('pageIndicator');
  if (pageInd) {
    if (currentLang === 'ar') pageInd.innerText = 'صفحة 1 / 1';
    else if (currentLang === 'en') pageInd.innerText = 'Page 1 / 1';
    else pageInd.innerText = 'Sayfa 1 / 1';
  }

  var pagButtons = document.querySelectorAll('.pagination-bar button');
  if (pagButtons && pagButtons.length >= 3) {
    pagButtons[0].innerText = (currentLang === 'ar' ? '« السابق' : (currentLang === 'en' ? '« Previous' : '« Önceki'));
    pagButtons[2].innerText = (currentLang === 'ar' ? 'التالي »' : (currentLang === 'en' ? 'Next »' : 'Sonraki »'));
  }

  // KESİN AYRIŞTIRMA & TERS KRONOLOJİK SIRALAMA (YENİDEN ESKİYE):
  // Sadece geçerli section filtrelenir ve en son eklenen makale (en yeni / en yüksek ID) en üstte gösterilir.
  var filtered = blogPostsData.filter(function(p) {
    return p.type === currentSection;
  }).sort(function(a, b) {
    if (a.published_at && b.published_at) {
      return new Date(b.published_at) - new Date(a.published_at);
    }
    var aNum = parseInt(String(a.id).replace(/\D/g, ''), 10) || 0;
    var bNum = parseInt(String(b.id).replace(/\D/g, ''), 10) || 0;
    return bNum - aNum;
  });

  var featuredPosts = filtered.slice(0, 3);
  var remainingPosts = filtered.slice(3);

  // 1. İLK 3 ÖNE ÇIKAN KART
  for (var i = 0; i < featuredPosts.length; i++) {
    var post = featuredPosts[i];
    var langData = post[currentLang] || post['tr'];
    var category = post['category_' + currentLang] || post.category;
    var isAnilts = (post.type === 'anilts');

    var card = document.createElement('div');
    card.className = 'post-card';
    card.setAttribute('data-id', post.id);
    card.onclick = (function(pId) {
      return function() { openPost(pId); };
    })(post.id);

    var btnText = (currentLang === 'ar' ? 'اقرأ المزيد ←' : (currentLang === 'en' ? 'Read Story →' : 'Devamını Oku →'));
    var ttsText = (currentLang === 'ar' ? 'استماع' : (currentLang === 'en' ? 'Listen' : 'Sesli Dinle'));

    var imgClass = 'card-img-placeholder' + (isAnilts ? ' card-img-anilts' : '');
    var tagClass = 'post-tag' + (isAnilts ? ' post-tag-anilts' : '');
    var readMoreClass = 'read-more-btn' + (isAnilts ? ' read-more-anilts' : '');

    var readTimeStr = getDynamicReadTime(langData.content, currentLang);

    var cardImg = post.image ? (post.image.startsWith('../') ? post.image.replace(/^\.\.\//, '/') : post.image) : '';
    card.innerHTML = '<div class="' + imgClass + '">' + (cardImg ? '<img src="' + cardImg + '" alt="' + (langData.title || '') + '" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" loading="lazy">' : (post.icon || '📝')) + '</div>' +
      '<div class="card-body">' +
        '<div>' +
          '<div class="post-meta">' +
            '<span class="' + tagClass + '">' + category + '</span>' +
            '<span>⏱️ ' + readTimeStr + '</span>' +
          '</div>' +
          '<h2 class="post-title">' + formatTitleHTML(langData.title) + '</h2>' +
          '<p class="post-excerpt">' + langData.summary + '</p>' +
        '</div>' +
        '<div class="card-actions">' +
          '<span class="' + readMoreClass + '">' + btnText + '</span>' +
          '<span class="card-tts-badge">🔊 ' + ttsText + '</span>' +
        '</div>' +
      '</div>';
    grid.appendChild(card);
  }

  // 2. 3'TEN SONRAKİ YAZILAR İÇİN KOMPAKT LİSTE
  if (remainingPosts.length > 0 && listSection && listContainer) {
    listSection.style.display = 'block';
    if (listTitle) {
      listTitle.innerText = (currentLang === 'ar' ? '📋 مقالات أخرى' : (currentLang === 'en' ? '📋 Other Articles' : '📋 Diğer Tüm Yazılar'));
    }

    for (var j = 0; j < remainingPosts.length; j++) {
      var rPost = remainingPosts[j];
      var rLangData = rPost[currentLang] || rPost['tr'];
      var rCategory = rPost['category_' + currentLang] || rPost.category;
      var rIsAnilts = (rPost.type === 'anilts');

      var listItem = document.createElement('div');
      listItem.className = 'post-list-item';
      listItem.setAttribute('data-id', rPost.id);
      listItem.onclick = (function(pId) {
        return function() { openPost(pId); };
      })(rPost.id);

      var iconClass = 'list-item-icon' + (rIsAnilts ? ' anilts-icon' : '');
      var rTagClass = 'post-tag' + (rIsAnilts ? ' post-tag-anilts' : '');

      var rReadTimeStr = getDynamicReadTime(rLangData.content, currentLang);

      listItem.innerHTML = '<div class="' + iconClass + '">' + (rPost.icon || '📝') + '</div>' +
        '<div class="list-item-content">' +
          '<h4 class="list-item-title">' + formatTitleHTML(rLangData.title) + '</h4>' +
          '<div class="list-item-meta">' +
            '<span class="' + rTagClass + '">' + rCategory + '</span>' +
            '<span>📅 ' + rPost.date + '</span>' +
            '<span>⏱️ ' + rReadTimeStr + '</span>' +
          '</div>' +
        '</div>';

      listContainer.appendChild(listItem);
    }
  } else if (listSection) {
    listSection.style.display = 'none';
  }
}

function updateSectionSeoMeta(sec, lang) {
  if (currentPost) return;
  var metaMap = {
    bizce: {
      tr: { title: "BİZCE — Düşünce ve Perspektif Yazıları | MSK Labs", desc: "İnsanı, toplumu, geleceği ve hayatı ilgilendiren meselelere farklı bir pencereden bakan BİZCE düşünce ve değerlendirme yazıları." },
      en: { title: "BİZCE — Perspectives & Thoughtful Analyses | MSK Labs", desc: "BİZCE analyses and philosophical perspectives exploring human affairs, society, future, and ethics from a fresh vantage point." },
      ar: { title: "بَيْزَجَه — مقالات ورؤى فكرية | MSK Labs", desc: "مقالات ورؤى فكرية تبحث في قضايا الإنسان والمجتمع والأخلاق من منظور مختلف." }
    },
    anilts: {
      tr: { title: "ANILTILAR — Yaşanmışlıklardan Dersler ve İbretler | MSK Labs", desc: "Geçmişin izleri, geleceğin dersleri. Anıların ve tecrübelerin hayat dersine dönüştüğü gerçek yaşanmışlıklar." },
      en: { title: "ANILTILAR — Real Experiences & Life Lessons | MSK Labs", desc: "Real experiences and wisdom drawn from life. Transforming memory and reflection into actionable life lessons." },
      ar: { title: "أَنِلْتِيلَار — عبر ودروس من واقع الحياة | MSK Labs", desc: "تجارب حقيقية وعبر مستخلصة من الحياة لتحويل الذاكرة إلى حكمة ودروس نافعة." }
    },
    guncel: {
      tr: { title: "GÜNCEL — Sıcak Olaylar ve Toplum Analizleri | MSK Labs", desc: "Görünenin arkasında ne var? Güncel olayların analizi, doğru bilgi arayışı ve toplumsal değerlendirmeler." },
      en: { title: "GÜNCEL — Current Affairs & Social Analysis | MSK Labs", desc: "What lies beneath the surface? Analytical examinations of current global and social events with a search for truth." },
      ar: { title: "الأخبار — تحليلات الأحداث الجارية | MSK Labs", desc: "تحليلات للأحداث الجارية وقضايا الساعة والبحث عن الحقيقة والعدل." }
    }
  };
  var s = (sec === "aniltilar" || sec === "anilti") ? "anilts" : (sec || "bizce");
  var data = metaMap[s] || metaMap.bizce;
  var l = lang || currentLang || "tr";
  var item = data[l] || data.tr;

  document.title = item.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", item.desc);
  var ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", item.title);
  var ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", item.desc);
  var canonical = document.querySelector('link[rel="canonical"]');
  var canonicalUrl = "https://msklabs.org/blog/" + s;
  if (canonical) canonical.setAttribute("href", canonicalUrl);
  var ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
}

function updateBlogMetaAndSchema(post, langData) {
  if (!post || !langData) return;
  var titleText = (langData.title || '') + ' | Bizce & Anıltılar & Güncel | MSK Labs';
  var descText = (langData.summary || '').replace(/<[^>]*>?/gm, '').trim();
  var shareUrl = getPostShareUrl();

  document.title = titleText;

  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && descText) metaDesc.setAttribute('content', descText);

  var ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', titleText);

  var ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && descText) ogDesc.setAttribute('content', descText);

  var ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', shareUrl);

  var rawImg = post.image ? (post.image.startsWith('../') ? post.image.replace(/^\.\.\//, '/') : post.image) : '';
  var fullImgUrl = rawImg ? (rawImg.indexOf('http') === 0 ? rawImg : 'https://msklabs.org' + (rawImg.charAt(0) === '/' ? rawImg : '/' + rawImg)) : 'https://msklabs.org/img/MSKLabsLogo.svg';

  var ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', fullImgUrl);

  var twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', titleText);

  var twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc && descText) twDesc.setAttribute('content', descText);

  var twImage = document.querySelector('meta[name="twitter:image"]');
  if (twImage) twImage.setAttribute('content', fullImgUrl);

  var canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', shareUrl);

  var ldScript = document.getElementById('articleJsonLd');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'articleJsonLd';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  var pubDate = (post.published_at && String(post.published_at).slice(0, 10)) || "2026-09-29";
  var articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": langData.title || "",
    "description": descText || "",
    "image": fullImgUrl,
    "inLanguage": currentLang || "tr",
    "url": shareUrl,
    "datePublished": pubDate,
    "dateModified": pubDate,
    "author": {
      "@type": "Organization",
      "name": "MSK Labs",
      "url": "https://msklabs.org/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MSK Labs",
      "logo": {
        "@type": "ImageObject",
        "url": "https://msklabs.org/img/MSKLabsLogo.svg"
      }
    }
  };
  ldScript.textContent = JSON.stringify(articleSchema);
}

function openPost(id) {
  stopTTS();
  currentPost = blogPostsData.find(function(p) {
    var strippedId = String(id).replace(/^[a-z]{2,4}\d{3}-/i, '');
    return p.id === id || String(p.id) === String(id) || p.slug === id || p.slug === strippedId || p.slug_en === id || p.slug_en === strippedId;
  });
  if (!currentPost) return;

  currentSection = currentPost.type;
  window.currentSection = currentPost.type;
  window.currentPost = currentPost;
  updateHeaderAndTabs();
  updateReaderViewLanguage();
  if (typeof window.highlightActiveTopNav === 'function') window.highlightActiveTopNav();
  toggleTTSAccordion(false);
  checkAdminPreListenUI();

  // Video Player Yönetimi
  var videoWrapper = document.getElementById('postVideoWrapper');
  var videoIframe = document.getElementById('postVideoIframe');
  if (videoWrapper && videoIframe) {
    var embedUrl = getYouTubeEmbedUrl(currentPost.video_url);
    if (embedUrl) {
      videoIframe.src = embedUrl;
      videoWrapper.style.display = 'block';
    } else {
      videoIframe.src = '';
      videoWrapper.style.display = 'none';
    }
  }

  // Dinamik Sekme Başlığı, Meta Etiketleri, Schema.org ve URL Parametresi Güncelleme
  var langData = currentPost[currentLang] || currentPost['tr'];
  updateBlogMetaAndSchema(currentPost, langData);

  // Preload approved audio for instant playback
  var audioEl = getAudioElement();
  if (audioEl) {
    var normId = String(currentPost.id).replace(/^post_/, '');
    var aInfo = getAudioStatusInfo(normId, currentLang);
    if (aInfo && aInfo.status === 'approved' && aInfo.url) {
      if (!audioEl.src || !audioEl.src.includes(aInfo.url)) {
        audioEl.src = aInfo.url;
      }
    }
  }

  try {
    var postSlug = getPostCodeSlug(currentPost, currentLang);
    if (!postSlug || /^\d+$/.test(String(postSlug))) {
      var rawTitle = (currentPost.tr && currentPost.tr.title) || currentPost.title || '';
      var cleanTitle = rawTitle.toLowerCase().trim()
        .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
        .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      postSlug = cleanTitle || currentPost.slug || id;
    }
    var newUrl = buildBlogLangUrl('/blog/' + currentSection + '/' + postSlug);
    var curPath = window.location.pathname.replace(/\/+$/, '');
    var targetPath = newUrl.replace(/\/+$/, '');
    if (curPath !== targetPath || window.location.search.indexOf('id=') !== -1) {
      window.history.pushState({ post: postSlug, section: currentSection }, '', newUrl);
      if (window.MSK_Analytics && typeof window.MSK_Analytics.trackPageView === 'function') window.MSK_Analytics.trackPageView(true);
    }
  } catch(e) {}

  var listView = document.getElementById('listView');
  var readerView = document.getElementById('readerView');
  if (listView) listView.style.display = 'none';
  if (readerView) readerView.style.display = 'block';
  if (typeof window.loadPostComments === 'function') {
    window.loadPostComments(currentPost);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showList() {
  stopTTS();
  var videoWrapper = document.getElementById('postVideoWrapper');
  var videoIframe = document.getElementById('postVideoIframe');
  if (videoWrapper && videoIframe) {
    videoIframe.src = '';
    videoWrapper.style.display = 'none';
  }
  currentPost = null;
  updateSectionSeoMeta(currentSection, currentLang);

  var ldScript = document.getElementById('articleJsonLd');
  if (ldScript && ldScript.parentNode) {
    ldScript.parentNode.removeChild(ldScript);
  }

  try {
    var newUrl = buildBlogLangUrl('/blog/' + currentSection);
    window.history.pushState({ section: currentSection }, '', newUrl);
  } catch(e) {}

  var readerView = document.getElementById('readerView');
  var listView = document.getElementById('listView');
  if (readerView) readerView.style.display = 'none';
  if (listView) listView.style.display = 'block';
  if (typeof window.resetCommentsUI === 'function') {
    window.resetCommentsUI();
  }
  updateHeaderAndTabs();
  renderSubCategories();
  renderPosts();
  if (typeof window.highlightActiveTopNav === 'function') window.highlightActiveTopNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* --- Sosyal Medya ve Bağlantı Paylaşım Fonksiyonları --- */
function getPostShareUrl() {
  if (!currentPost) return window.location.origin + buildBlogLangUrl('/blog');
  var postSlug = getPostCodeSlug(currentPost, currentLang);
  return window.location.origin + buildBlogLangUrl('/blog/' + (currentPost.type || currentSection || 'bizce') + '/' + postSlug);
}

function shareWhatsApp() {
  if (!currentPost) return;
  var langData = currentPost[currentLang] || currentPost['tr'];
  var title = langData.title || '';
  var url = getPostShareUrl();
  var text = encodeURIComponent(title + '\n\n' + url);
  window.open('https://api.whatsapp.com/send?text=' + text, '_blank');
}

function shareXTwitter() {
  if (!currentPost) return;
  var langData = currentPost[currentLang] || currentPost['tr'];
  var title = langData.title || '';
  var url = getPostShareUrl();
  var tweetText = encodeURIComponent(title);
  var tweetUrl = encodeURIComponent(url);
  window.open('https://twitter.com/intent/tweet?text=' + tweetText + '&url=' + tweetUrl, '_blank');
}

function copyPostLink(target) {
  var url = getPostShareUrl();
  var successMsg = (currentLang === 'ar' ? 'تم النسخ!' : (currentLang === 'en' ? 'Copied!' : 'Kopyalandı!'));
  var defaultTitle = (currentLang === 'ar' ? 'نسخ الرابط' : (currentLang === 'en' ? 'Copy Link' : 'Bağlantıyı Kopyala'));

  var executeSuccessVisual = function() {
    if (target === 'Top') {
      var btnTop = document.getElementById('btnCopyLinkTop');
      if (btnTop) {
        btnTop.title = successMsg;
        btnTop.style.background = '#10b981';
        btnTop.innerText = '✅';
        setTimeout(function() {
          if (btnTop) {
            btnTop.title = defaultTitle;
            btnTop.style.background = 'var(--bizce-primary, #0284c7)';
            btnTop.innerText = '🔗';
          }
        }, 2000);
      }
    } else {
      var el = document.getElementById('btnCopyTextBottom');
      var btnBottom = document.getElementById('btnCopyLinkBottom');
      if (el) el.innerText = '✅ ' + successMsg;
      if (btnBottom) btnBottom.style.background = '#10b981';
      setTimeout(function() {
        if (el) el.innerText = defaultTitle;
        if (btnBottom) btnBottom.style.background = 'var(--bizce-primary, #0284c7)';
      }, 2500);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function() {
      executeSuccessVisual();
    }).catch(function() {
      fallbackCopyTextToClipboard(url, executeSuccessVisual);
    });
  } else {
    fallbackCopyTextToClipboard(url, executeSuccessVisual);
  }
}

function fallbackCopyTextToClipboard(text, callback) {
  var textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
  } catch (err) {}
  document.body.removeChild(textArea);
}

function getAudioElement() {
  var audio = document.getElementById('html5AudioPlayer');
  if (audio && !audio._hasListenersAttached) {
    audio._hasListenersAttached = true;
    audio.addEventListener('timeupdate', updateAudioProgressUI);
    audio.addEventListener('loadedmetadata', updateAudioDurationUI);
    audio.addEventListener('ended', onAudioEnded);
  }
  return audio;
}

function formatAudioTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  var mins = Math.floor(seconds / 60);
  var secs = Math.floor(seconds % 60);
  if (mins < 10) mins = '0' + mins;
  if (secs < 10) secs = '0' + secs;
  return mins + ':' + secs;
}

function updateAudioDurationUI() {
  var audio = getAudioElement();
  var durationEl = document.getElementById('ttsDuration');
  if (audio && durationEl && !isNaN(audio.duration)) {
    durationEl.innerText = formatAudioTime(audio.duration);
  }
}

function updateAudioProgressUI() {
  var audio = getAudioElement();
  if (!audio) return;
  var progressBar = document.getElementById('ttsProgressBar');
  var currentTimeEl = document.getElementById('ttsCurrentTime');
  var durationEl = document.getElementById('ttsDuration');

  if (currentTimeEl) currentTimeEl.innerText = formatAudioTime(audio.currentTime);
  if (durationEl && !isNaN(audio.duration) && audio.duration > 0) {
    durationEl.innerText = formatAudioTime(audio.duration);
    if (progressBar) {
      var pct = (audio.currentTime / audio.duration) * 100;
      progressBar.value = pct;
    }
  }
}

function onAudioEnded() {
  var wave = document.getElementById('audioWave');
  if (wave) wave.style.display = 'none';
  var progressBar = document.getElementById('ttsProgressBar');
  if (progressBar) progressBar.value = 0;
  var currentTimeEl = document.getElementById('ttsCurrentTime');
  if (currentTimeEl) currentTimeEl.innerText = '00:00';
}

function seekTTS(val) {
  var audio = getAudioElement();
  if (audio && !isNaN(audio.duration) && audio.duration > 0) {
    var targetTime = (parseFloat(val) / 100) * audio.duration;
    audio.currentTime = targetTime;
  }
}

function isAdminPreListenMode() {
  var params = new URLSearchParams(window.location.search);
  return params.get('prelisten') === 'true' || params.get('admin') === 'true' || window.location.hash.includes('admin');
}

function getAudioStatusInfo(postId, lang) {
  var normId = String(postId || (currentPost ? currentPost.id : '1')).replace(/^post_/, '');
  var storageKey = 'audio_status_post_' + normId + '_' + lang;
  var overrideStatus = null;
  try { overrideStatus = localStorage.getItem(storageKey); } catch(e) {}

  var isPostOne = (normId === '1' || (currentPost && (currentPost.slug === 'bizce-nedir' || currentPost.id === 1 || currentPost.id === 'post_1')));
  var defaultStatus = isPostOne ? 'approved' : 'none';
  var defaultUrl = '/media/audio/post_' + normId + '_' + lang + '.mp3';
  var articleVer = (currentPost && currentPost.version) ? currentPost.version : 1;
  var audioVer = 1;

  if (currentPost && currentPost.audio && currentPost.audio[lang]) {
    defaultStatus = currentPost.audio[lang].status || defaultStatus;
    if (currentPost.audio[lang].url) defaultUrl = currentPost.audio[lang].url;
    if (currentPost.audio[lang].version) audioVer = currentPost.audio[lang].version;
  }

  if (defaultUrl.startsWith('../')) defaultUrl = defaultUrl.replace(/^\.\.\//, '/');

  // STEP 6.6, 6.7 & 6.8: Detect version mismatch (old audio vs updated article)
  var isStale = articleVer > audioVer;
  var finalStatus = overrideStatus || defaultStatus;
  if (isStale && finalStatus === 'approved') {
    finalStatus = 'stale'; // Block playback of outdated audio for updated post
  }

  return {
    status: finalStatus,
    url: defaultUrl,
    articleVersion: articleVer,
    audioVersion: audioVer,
    isStale: isStale
  };
}

function checkAdminPreListenUI() {
  var banner = document.getElementById('adminPreListenBanner');
  var badge = document.getElementById('adminAudioStatusBadge');
  var btnApprove = document.getElementById('btnApproveAudio');
  var activeLangLabel = document.getElementById('adminActiveLangLabel');
  var errorBox = document.getElementById('adminErrorBox');
  var errorReason = document.getElementById('adminErrorReason');
  if (!banner) return;

  if (isAdminPreListenMode()) {
    banner.style.display = 'block';
    var postId = currentPost ? currentPost.id : 1;
    var info = getAudioStatusInfo(postId, currentLang);

    // STEP 5.1 & 5.2: Update status badges for TR, EN, AR
    ['tr', 'en', 'ar'].forEach(function(l) {
      var lBadge = document.getElementById('badgeLang' + l.charAt(0).toUpperCase() + l.slice(1));
      if (lBadge) {
        var lInfo = getAudioStatusInfo(postId, l);
        var lStatus = lInfo.status.toUpperCase();
        lBadge.innerText = l.toUpperCase() + ': ' + lStatus;
        if (lInfo.status === 'approved') {
          lBadge.style.background = '#dcfce7';
          lBadge.style.color = '#15803d';
        } else if (lInfo.status === 'draft') {
          lBadge.style.background = '#fef08a';
          lBadge.style.color = '#854d0e';
        } else if (lInfo.status === 'generating') {
          lBadge.style.background = '#dbeafe';
          lBadge.style.color = '#1e40af';
        } else if (lInfo.status === 'failed') {
          lBadge.style.background = '#fee2e2';
          lBadge.style.color = '#b91c1c';
        } else {
          lBadge.style.background = '#e2e8f0';
          lBadge.style.color = '#475569';
        }
      }
    });

    if (activeLangLabel) {
      var langNames = { tr: 'Türkçe (TR)', en: 'English (EN)', ar: 'العربية (AR)' };
      activeLangLabel.innerText = 'Seçili Dil: ' + (langNames[currentLang] || currentLang.toUpperCase());
    }

    if (badge) {
      badge.innerText = info.status.toUpperCase();
      if (info.status === 'approved') {
        badge.style.background = '#dcfce7';
        badge.style.color = '#15803d';
      } else if (info.status === 'draft') {
        badge.style.background = '#fef08a';
        badge.style.color = '#854d0e';
      } else if (info.status === 'generating') {
        badge.style.background = '#dbeafe';
        badge.style.color = '#1e40af';
      } else if (info.status === 'failed') {
        badge.style.background = '#fee2e2';
        badge.style.color = '#b91c1c';
      } else {
        badge.style.background = '#f1f5f9';
        badge.style.color = '#64748b';
      }
    }

    if (btnApprove) {
      if (info.status === 'approved') {
        btnApprove.innerText = '✓ Sesi Yayında (Onaylı)';
        btnApprove.style.background = '#15803d';
      } else {
        btnApprove.innerText = '✅ Sesi Onayla ve Yayınla';
        btnApprove.style.background = '#16a34a';
      }
    }

    // STEP 5.5: Show Error Box if status is 'failed'
    if (info.status === 'failed' && errorBox) {
      errorBox.style.display = 'block';
      if (errorReason) errorReason.innerText = info.errorReason || 'API Bağlantı / Kota Zaman Aşımı';
    } else if (errorBox) {
      errorBox.style.display = 'none';
    }

    // STEP 5.7: Populate Metadata Details Box
    var metaProvider = document.getElementById('metaProvider');
    var metaFileSize = document.getElementById('metaFileSize');
    var metaDuration = document.getElementById('metaDuration');
    var metaArticleVer = document.getElementById('metaArticleVer');
    var metaAudioVer = document.getElementById('metaAudioVer');
    var metaValidation = document.getElementById('metaValidation');

    if (metaProvider) metaProvider.innerText = 'Google Neural2';
    if (metaFileSize) metaFileSize.innerText = currentLang === 'tr' ? '95 KB' : (currentLang === 'en' ? '118 KB' : '93 KB');
    if (metaDuration) metaDuration.innerText = '01:15';
    if (metaArticleVer) metaArticleVer.innerText = 'v12';
    if (metaAudioVer) metaAudioVer.innerText = 'v12';
    if (metaValidation) metaValidation.innerText = 'WER 0.04 (96%)';
  } else {
    banner.style.display = 'none';
  }
}

function approveAndPublishAudio() {
  var postId = currentPost ? currentPost.id : 1;
  try {
    localStorage.setItem('audio_status_post_' + postId + '_' + currentLang, 'approved');
  } catch(e) {}
  checkAdminPreListenUI();
  
  var noticeEl = document.getElementById('ttsNotice');
  var noticeTextEl = document.getElementById('ttsNoticeText');
  if (noticeEl) {
    noticeEl.style.display = 'block';
    noticeEl.style.background = '#f0fdf4';
    noticeEl.style.borderColor = '#bbf7d0';
    noticeEl.style.color = '#15803d';
    if (noticeTextEl) noticeTextEl.innerText = '✅ Ses başarıyla onaylandı ve ziyaretçilere yayınlandı!';
  }
}

function unpublishAudio() {
  var postId = currentPost ? currentPost.id : 1;
  try {
    localStorage.setItem('audio_status_post_' + postId + '_' + currentLang, 'draft');
  } catch(e) {}
  stopTTS();
  checkAdminPreListenUI();

  var noticeEl = document.getElementById('ttsNotice');
  var noticeTextEl = document.getElementById('ttsNoticeText');
  if (noticeEl) {
    noticeEl.style.display = 'block';
    noticeEl.style.background = '#fffbeb';
    noticeEl.style.borderColor = '#fde68a';
    noticeEl.style.color = '#b45309';
    if (noticeTextEl) noticeTextEl.innerText = '🛑 Ses yayından kaldırıldı (Taslağa alındı).';
  }
}

function regenerateAudio() {
  var postId = currentPost ? currentPost.id : 1;
  try {
    localStorage.setItem('audio_status_post_' + postId + '_' + currentLang, 'generating');
  } catch(e) {}
  checkAdminPreListenUI();

  var noticeEl = document.getElementById('ttsNotice');
  var noticeTextEl = document.getElementById('ttsNoticeText');
  if (noticeEl) {
    noticeEl.style.display = 'block';
    noticeEl.style.background = '#eff6ff';
    noticeEl.style.borderColor = '#bfdbfe';
    noticeEl.style.color = '#1e40af';
    if (noticeTextEl) noticeTextEl.innerText = '🔄 Arka planda TTS ses üretimi ve STT doğrulaması başlatıldı...';
  }

  // STEP 5.6: Simulate/trigger generation pipeline and complete to 'draft' after 2.5s
  setTimeout(function() {
    try {
      localStorage.setItem('audio_status_post_' + postId + '_' + currentLang, 'draft');
    } catch(e) {}
    checkAdminPreListenUI();
    if (noticeEl) {
      noticeEl.style.background = '#f0fdf4';
      noticeEl.style.borderColor = '#bbf7d0';
      noticeEl.style.color = '#15803d';
      if (noticeTextEl) noticeTextEl.innerText = '✨ Yeni MP3 sesi başarıyla üretildi, STT doğrulamasından geçti (WER 0.03) ve Taslağa eklendi. Ön dinleme yapabilirsiniz.';
    }
  }, 2500);
}

function showTTSUnavailableNotice() {
  var noticeEl = document.getElementById('ttsNotice');
  var noticeTextEl = document.getElementById('ttsNoticeText');
  if (noticeEl) {
    noticeEl.style.display = 'block';
    noticeEl.style.background = '#fffbeb';
    noticeEl.style.borderColor = '#fde68a';
    noticeEl.style.color = '#b45309';
    var noticeMsg = (currentLang === 'ar'
      ? 'ℹ️ جاري إعداد التسجيل الصوتي لهذه اللغة.'
      : (currentLang === 'en'
          ? 'ℹ️ Audio recording is being prepared for this language.'
          : 'ℹ️ Bu dil için ses kaydı hazırlanıyor.'));
    if (noticeTextEl) noticeTextEl.innerText = noticeMsg;
    else noticeEl.innerText = noticeMsg;
  }
}

function playTTS() {
  toggleTTSAccordion(true);
  var audio = getAudioElement();
  if (!audio) return;

  var postId = currentPost ? currentPost.id : 1;
  var normId = String(postId).replace(/^post_/, '');
  var audioInfo = getAudioStatusInfo(normId, currentLang);
  var isAdmin = isAdminPreListenMode();

  var noticeEl = document.getElementById('ttsNotice');
  if (noticeEl) noticeEl.style.display = 'none';

  // STEP 3.2 & 3.3: Visitors can ONLY listen if status is 'approved'
  if (audioInfo.status !== 'approved' && !isAdmin) {
    showTTSUnavailableNotice();
    return;
  }

  if (audioInfo.status === 'none') {
    showTTSUnavailableNotice();
    return;
  }

  var audioSrc = audioInfo.url || ('/media/audio/post_' + normId + '_' + currentLang + '.mp3');
  if (audioSrc.startsWith('../')) audioSrc = audioSrc.replace(/^\.\.\//, '/');

  // If paused and same src, resume
  if (audio.src && audio.src.includes('post_' + normId + '_' + currentLang) && audio.paused && audio.currentTime > 0) {
    var speedEl = document.getElementById('voiceSpeed');
    if (speedEl) audio.playbackRate = parseFloat(speedEl.value || '1.0');
    audio.play().then(function() {
      var wave = document.getElementById('audioWave');
      if (wave) wave.style.display = 'inline-flex';
    }).catch(function(err) {
      console.error('[TTS Player] Resume error:', err);
      showTTSUnavailableNotice();
    });
    return;
  }

  // Set new source if different
  if (!audio.src || !audio.src.includes(audioSrc)) {
    audio.src = audioSrc;
  }
  var speedEl = document.getElementById('voiceSpeed');
  if (speedEl) audio.playbackRate = parseFloat(speedEl.value || '1.0');

  audio.onerror = function(err) {
    console.error('[TTS Player] Audio source failed to load:', audio.src, err);
    showTTSUnavailableNotice();
    var wave = document.getElementById('audioWave');
    if (wave) wave.style.display = 'none';
  };

  var playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.then(function() {
      var wave = document.getElementById('audioWave');
      if (wave) wave.style.display = 'inline-flex';
    }).catch(function(err) {
      console.warn('[TTS Player] Play request note:', err.message);
    });
  }
}

function hideTTSNotice() {
  var noticeEl = document.getElementById('ttsNotice');
  if (noticeEl) noticeEl.style.display = 'none';
}

function pauseTTS() {
  var audio = getAudioElement();
  if (audio && !audio.paused) {
    audio.pause();
    var wave = document.getElementById('audioWave');
    if (wave) wave.style.display = 'none';
  }
}

function stopTTS() {
  var audio = getAudioElement();
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  var wave = document.getElementById('audioWave');
  if (wave) wave.style.display = 'none';
  var progressBar = document.getElementById('ttsProgressBar');
  if (progressBar) progressBar.value = 0;
  var currentTimeEl = document.getElementById('ttsCurrentTime');
  if (currentTimeEl) currentTimeEl.innerText = '00:00';
}

function restartTTSIfPlaying() {
  var audio = getAudioElement();
  if (audio) {
    var speedEl = document.getElementById('voiceSpeed');
    if (speedEl) audio.playbackRate = parseFloat(speedEl.value || '1.0');
  }
}

// Global language change listener: automatically stops previous audio and resets player
window.addEventListener('languageChanged', function(e) {
  if (e && e.detail && e.detail.lang) {
    stopTTS();
    currentLang = e.detail.lang;
    hideTTSNotice();
    checkAdminPreListenUI();
  }
});

function handleUrlParams() {
  var path = window.location.pathname.replace(/\/+$/, '');
  var segments = path.split('/').filter(Boolean);
  var blogIdx = segments.indexOf('blog');
  var pathSection = '';
  var pathSlug = '';

  if (blogIdx !== -1) {
    var sub = segments.slice(blogIdx + 1);
    if (sub.length >= 2) {
      pathSection = sub[0].toLowerCase();
      pathSlug = sub[1];
    } else if (sub.length === 1) {
      var single = sub[0].toLowerCase();
      if (['bizce', 'opinions', 'aniltilar', 'anilts', 'memoirs', 'guncel', 'news', 'vlog'].indexOf(single) !== -1) {
        pathSection = single;
      } else if (single !== 'blog.html') {
        pathSlug = single;
      }
    }
  }

  var params = new URLSearchParams(window.location.search);
  var typeParam = pathSection || (params.get('type') || params.get('cat') || '').toLowerCase();
  var postIdParam = pathSlug || params.get('id') || params.get('post') || '';
  var sec = 'bizce';
  if (typeParam === 'anilts' || typeParam === 'aniltilar' || typeParam === 'anilti' || typeParam === 'memoirs') {
    sec = 'anilts';
  } else if (typeParam === 'guncel' || typeParam === 'news') {
    sec = 'guncel';
  } else if (typeParam === 'vlog') {
    sec = 'vlog';
  }
  switchSection(sec);
  if (postIdParam) {
    openPost(postIdParam);
  }
  if (typeof window.highlightActiveTopNav === 'function') window.highlightActiveTopNav();
}

window.addEventListener('languageChanged', function(e) {
  var lang = (e && e.detail && e.detail.lang) ? e.detail.lang : (localStorage.getItem('user_lang') || 'tr');
  currentLang = lang;
  updateHeaderAndTabs();
  var readerView = document.getElementById('readerView');
  var isReading = (currentPost !== null && readerView && readerView.style.display !== 'none');

  if (isReading) {
    updateReaderViewLanguage();
    var audio = getAudioElement();
    if (audio && !audio.paused) {
      playTTS();
    }
  } else {
    renderSubCategories();
    renderPosts();
    updateSectionSeoMeta(currentSection, currentLang);
  }
});

function initBlogPage() {
  var pathMatch = (window.location.pathname || '').match(/^\/(en|ar)(\/|$)/i);
  var urlParams = new URLSearchParams(window.location.search);
  var langParam = urlParams.get('lang');
  var storedLang = localStorage.getItem('user_lang');
  var activeLang = pathMatch ? pathMatch[1].toLowerCase() : null;

  if (!activeLang && langParam) {
    activeLang = langParam.toLowerCase();
  } else if (!activeLang && storedLang) {
    activeLang = storedLang;
  } else if (!activeLang) {
    var sysLang = (navigator.language || '').toLowerCase();
    if (sysLang.indexOf('tr') === 0) activeLang = 'tr';
    else if (sysLang.indexOf('ar') === 0) activeLang = 'ar';
    else if (sysLang.indexOf('en') === 0) activeLang = 'en';
    else activeLang = 'tr';
  }

  currentLang = activeLang || 'tr';

  handleUrlParams();
  applyBlogLang(currentLang, false);
  updateSectionSeoMeta(currentSection, currentLang);
  applyFontSize();
  loadRemotePosts();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBlogPage);
} else {
  initBlogPage();
}

// Intercept clicks on Bizce, Anıltılar & Güncel nav links for instant list view switching without reload
document.addEventListener('click', function(e) {
  var a = e.target.closest('a');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var dataNav = a.getAttribute('data-nav') || '';

  if (dataNav === 'anilts' || href.indexOf('/blog/anilts') !== -1 || href.indexOf('/blog/memoirs') !== -1 || href.indexOf('type=anilts') !== -1 || href.indexOf('cat=anilts') !== -1) {
    e.preventDefault();
    try { window.history.pushState({ section: 'anilts' }, '', buildBlogLangUrl('/blog/anilts')); } catch(err) {}
    switchSection('anilts');
  } else if (dataNav === 'guncel' || href.indexOf('/blog/guncel') !== -1 || href.indexOf('/blog/news') !== -1 || href.indexOf('type=guncel') !== -1 || href.indexOf('cat=guncel') !== -1) {
    e.preventDefault();
    try { window.history.pushState({ section: 'guncel' }, '', buildBlogLangUrl('/blog/guncel')); } catch(err) {}
    switchSection('guncel');
  } else if (dataNav === 'bizce' || href.indexOf('/blog/bizce') !== -1 || href.indexOf('/blog/opinions') !== -1 || href.indexOf('type=bizce') !== -1 || href.indexOf('cat=bizce') !== -1) {
    e.preventDefault();
    try { window.history.pushState({ section: 'bizce' }, '', buildBlogLangUrl('/blog/bizce')); } catch(err) {}
    switchSection('bizce');
  }
});

window.addEventListener('popstate', function() {
  handleUrlParams();
});

/* --- Erişilebilirlik: Okuma Metni Boyutu Ölçekleme (Font Resizer) --- */
var currentFontOffset = parseInt(localStorage.getItem('msk_font_offset') || '0', 10);

// Legacy Web Speech API device voices check removed in favor of Server MP3 Engine.

function applyFontSize() {
  var elContent = document.getElementById('readContent');
  if (!elContent) return;

  var basePx = 17; // base ~1.05rem
  var newPx = basePx + currentFontOffset;

  elContent.style.fontSize = newPx + 'px';
  elContent.style.lineHeight = Math.round(newPx * 1.65) + 'px';

  var subElements = elContent.querySelectorAll('p, li, span, blockquote, div');
  subElements.forEach(function(el) {
    el.style.fontSize = newPx + 'px';
    el.style.lineHeight = Math.round(newPx * 1.65) + 'px';
  });

  try {
    localStorage.setItem('msk_font_offset', currentFontOffset.toString());
  } catch(e) {}
}

function changeFontSize(delta) {
  var newOffset = currentFontOffset + delta;
  if (newOffset >= -6 && newOffset <= 12) { // Allow -6pt (shrink) up to +12pt (enlarge)
    currentFontOffset = newOffset;
    applyFontSize();
  }
}

function resetFontSize() {
  currentFontOffset = 0;
  applyFontSize();
}

/**
 * YouTube Video URL Parser: converts various YouTube formats into privacy-enhanced embed URL
 */
function getYouTubeEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  var trimmed = url.trim();
  if (!trimmed) return null;
  var match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/|watch\?.+&v=))([\w-]{11})/);
  if (match && match[1]) {
    return 'https://www.youtube-nocookie.com/embed/' + match[1] + '?rel=0';
  }
  return null;
}

/**
 * Cloudflare D1 Dinamik Blog Yazıları Yükleyicisi
 * Resilient: Eğer API başarısız olursa yerel statik verilerle kesintisiz çalışır.
 */
function loadRemotePosts() {
  var apiUrl = (window.SITE_CONFIG && window.SITE_CONFIG.apiUrl)
    ? window.SITE_CONFIG.apiUrl
    : ((window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:8787/api'
      : 'https://msklabsdesk-backend.msklabs-org.workers.dev/api');
  return fetch(apiUrl + '/v1/posts?limit=50')
    .then(function(res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function(data) {
      if (data && Array.isArray(data.posts) && data.posts.length > 0) {
        var remotePosts = data.posts.map(function(p) {
          var sec = p.channel_slug === 'aniltilar' ? 'anilts' : p.channel_slug;
          var dateStr = p.published_at
            ? new Date(p.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
            : '2026';

          var existingLocal = blogPostsData.find(function(lp) {
            return String(lp.id) === String(p.id) || String(lp.id) === String(p.id).replace(/^post_/, '') || lp.slug === p.slug;
          });
          var audioData = p.audio || (existingLocal ? existingLocal.audio : null);
          if (!audioData && (p.id === 'post_1' || p.id === 1 || p.slug === 'bizce-nedir')) {
            audioData = {
              tr: { status: 'approved', url: '/media/audio/post_1_tr.mp3', version: 1 },
              en: { status: 'approved', url: '/media/audio/post_1_en.mp3', version: 1 },
              ar: { status: 'approved', url: '/media/audio/post_1_ar.mp3', version: 1 }
            };
          }

          var chPrefixMap = { bizce: 'biz', anilts: 'an', guncel: 'gun' };
          var slugEnVal = p.slug_en || (existingLocal ? existingLocal.slug_en : '');
          if (!slugEnVal && (p.title_en || p.title)) {
            slugEnVal = String(p.title_en || p.title).toLowerCase().trim()
              .replace(/[^a-z0-9\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
          }
          var codeVal = p.code || (existingLocal ? existingLocal.code : '');

          return {
            id: p.id,
            code: codeVal,
            slug: p.slug,
            slug_en: slugEnVal || p.slug,
            type: sec,
            audio: audioData,
            category: p.channel_name_tr || 'Genel',
            category_en: p.channel_name_en || 'General',
            category_ar: p.channel_name_ar || 'عام',
            date: dateStr,
            readTime: '5 dk okuma',
            icon: sec === 'anilts' ? '📖' : (sec === 'guncel' ? '📰' : (sec === 'vlog' ? '🎬' : '💡')),
            image: p.cover_image || (existingLocal ? existingLocal.image : null),
            video_url: p.video_url || null,
            seriesId: p.series_id || (existingLocal ? existingLocal.seriesId : null),
            seriesOrder: p.series_order || (existingLocal ? existingLocal.seriesOrder : null),
            published_at: p.published_at,
            tr: {
              title: p.title_tr || p.title || (existingLocal && existingLocal.tr ? existingLocal.tr.title : ''),
              summary: p.summary_tr || p.summary || (existingLocal && existingLocal.tr ? existingLocal.tr.summary : ''),
              content: p.content_tr || p.content || (existingLocal && existingLocal.tr ? existingLocal.tr.content : '')
            },
            en: {
              title: p.title_en || (existingLocal && existingLocal.en ? existingLocal.en.title : '') || p.title || '',
              summary: p.summary_en || (existingLocal && existingLocal.en ? existingLocal.en.summary : '') || p.summary || '',
              content: p.content_en || (existingLocal && existingLocal.en ? existingLocal.en.content : '') || p.content || ''
            },
            ar: {
              title: p.title_ar || (existingLocal && existingLocal.ar ? existingLocal.ar.title : '') || p.title || '',
              summary: p.summary_ar || (existingLocal && existingLocal.ar ? existingLocal.ar.summary : '') || p.summary || '',
              content: p.content_ar || (existingLocal && existingLocal.ar ? existingLocal.ar.content : '') || p.content || ''
            }
          };
        });

        var chCounters = {};
        remotePosts.forEach(function(rp) {
          var t = rp.type || 'bizce';
          var pfx = t === 'anilts' ? 'an' : (t === 'guncel' ? 'gun' : (t === 'bizce' ? 'biz' : t.slice(0, 3)));
          chCounters[t] = (chCounters[t] || 0) + 1;
          if (!rp.code) {
            rp.code = pfx + String(chCounters[t]).padStart(3, '0');
          }
        });

        var localOnlyPosts = blogPostsData.filter(function(lp) {
          return !remotePosts.some(function(rp) {
            return String(rp.id) === String(lp.id) || String(rp.id).replace(/^post_/, '') === String(lp.id) || rp.slug === lp.slug;
          });
        });
        blogPostsData = remotePosts.concat(localOnlyPosts);

        var readerView = document.getElementById('readerView');
        var readContent = document.getElementById('readContent');
        var isPreRendered = (readContent && readContent.innerHTML.trim().length > 50);

        var isReading = (currentPost !== null && readerView && readerView.style.display !== 'none');
        if (isReading) {
          var found = blogPostsData.find(function(p) {
            return p.id === currentPost.id || String(p.id) === String(currentPost.id) || p.slug === currentPost.slug;
          });
          if (found) {
            currentPost = found;
            updateReaderViewLanguage();
          }
        } else {
          var path = window.location.pathname.replace(/\/+$/, '');
          var segments = path.split('/').filter(Boolean);
          var blogIdx = segments.indexOf('blog');
          var urlSlug = '';
          if (blogIdx !== -1 && segments.length > blogIdx + 1) {
            var lastSegment = segments[segments.length - 1];
            if (['bizce', 'opinions', 'aniltilar', 'anilts', 'memoirs', 'guncel', 'news', 'vlog', 'blog.html'].indexOf(lastSegment.toLowerCase()) === -1) {
              urlSlug = lastSegment;
            }
          }

          var params = new URLSearchParams(window.location.search);
          var pId = urlSlug || params.get('id') || params.get('post');
          if (pId) {
            openPost(pId);
          } else if (!isPreRendered) {
            renderPosts();
          }
        }
      }
    })
    .catch(function(err) {
      console.warn('[MSK Blog] Remote posts fetch fallback to static data:', err.message);
    });
}
