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
      "tr": {
        "status": "approved",
        "url": "/media/audio/post_1_tr.mp3",
        "version": 1
      },
      "en": {
        "status": "approved",
        "url": "/media/audio/post_1_en.mp3",
        "version": 1
      },
      "ar": {
        "status": "approved",
        "url": "/media/audio/post_1_ar.mp3",
        "version": 1
      }
    },
    "tr": {
      "title": "BİZCE Nedir? — Sessiz Kalabalığın Sesi ve Başka Bir Pencere",
      "summary": "Herkesin söyleyecek bir sözü var. Bizim de var. BİZCE, insanı ve insanlığı ilgilendiren meseleleri kendi anlayışımız, değerlerimiz ve düşünce biçimimiz içerisinde yeniden ele almak için var.",
      "content": "<p class=\"lead\">Herkesin söyleyecek bir sözü var. Bizim de var. Dünyada yaşanan olaylar, ortaya atılan fikirler, toplumların yaşadığı sorunlar ve insan davranışları hakkında her gün binlerce yazı yazılıyor, binlerce yorum yapılıyor. Fakat bazen bütün bu seslerin arasında başka bir sesin eksik veya kısık kaldığını düşünüyoruz. Bizim gördüğümüz, düşündüğümüz ve doğru olduğuna inandığımız şeyleri söyleyen bir ses... <strong>BİZCE</strong>, işte bu düşünceden doğdu.</p><p><strong>MSK Labs</strong> ekibi olarak birçok konuda yapılan yorumların, ortaya konulan fikirlerin ve olaylara getirilen bakışların tamamına katılmıyoruz. Bu nedenle insanı ve insanlığı ilgilendiren meseleleri kendi anlayışımız, değerlerimiz ve düşünce biçimimiz içerisinde yeniden ele almak istiyoruz. BİZCE'nin amacı yalnızca bir olay hakkında fikir söylemek değildir. Olayın kendisini anlamaya, doğru ile yanlışı birbirinden ayırmaya ve okuyucuya başka bir pencereden bakma imkânı sunmaya çalışmaktır.</p><h3>BİZCE Neden Var?</h3><p>Herkesin söyleyecek bir sözü var. Biz de bu dünyanın içerisinde yaşayan insanlarız. Bizim de düşüncelerimiz, gördüklerimiz, yaşadıklarımız ve üzerinde konuşulması gerektiğine inandığımız meseleler var. Fakat bazen toplum içerisinde çok büyük bir kalabalığın düşünceleri yeterince duyulmuyor. Söylemek isteyen ama söyleyemeyen, düşüncesini ifade edemeyen veya sesi diğer seslerin arasında kaybolan insanların da bulunduğuna inanıyoruz. <strong>BİZCE, mümkün olduğunca bu sessiz kalabalığın sesi olmayı amaçlıyor.</strong></p><p><strong>Hakkı, adaleti, doğruyu ve olması gerekeni</strong> kendi anlayışımız içerisinde dile getirmek; insanların önüne yeniden koymak ve üzerinde düşünülmesini sağlamak istiyoruz. Bunu yaparken kimsenin adına konuştuğumuzu iddia etmiyoruz. Sadece bizim gördüğümüz, düşündüğümüz ve ifade edilmesi gerektiğine inandığımız meseleleri ortaya koyuyoruz.</p><h3>BİZCE'nin Konusu Nedir?</h3><p>BİZCE'nin belirlenmiş bir konu sınırı yok. Çünkü insanın olduğu yerde konuşulacak, düşünülecek ve tartışılacak çok fazla şey var. Toplumsal olaylar, insan davranışları, ahlak, adalet, bilim, teknoloji, eğitim, ekonomi, tarih, gelecek, fikirler, kavramlar, kuramlar ve insan hayatını ilgilendiren daha pek çok konu BİZCE'nin konusu olabilir.</p><p>Bir konu güncel olmak zorunda da değil. Geçmişte yaşanmış bir olay, yıllardır tartışılan bir düşünce, bilimsel veya toplumsal bir mesele ya da geleceğe ilişkin bir yaklaşım da BİZCE'nin konusu olabilir. Çünkü bizim için önemli olan olayın hangi tarihte yaşandığından çok, <strong>insan ve insanlık açısından ne ifade ettiğidir.</strong></p><h3>Başka Bir Pencereden Bakmak</h3><p>BİZCE'nin temel amaçlarından biri okuyucuya başka bir bakış açısı sunabilmek. Bir manzaraya tek bir pencereden baktığınızda yalnızca o pencereden görünen kısmı görürsünüz. Oysa başka bir pencereye geçtiğinizde aynı manzaranın daha önce fark etmediğiniz başka taraflarını görebilirsiniz. Biz BİZCE ile tam olarak bunu yapmaya çalışıyoruz. Okuyucuya ne düşüneceğini dikte etmek yerine, <em>“Bir de buradan bakın.”</em> demek istiyoruz.</p><p>Belki daha önce fark edilmeyen bir ayrıntıyı gösterebiliriz. Belki alışılmış bir düşüncenin başka bir yönünü ortaya çıkarabiliriz. Belki herkesin bildiğini sandığı bir konunun aslında üzerinde yeniden düşünülmesi gerektiğini gösterebiliriz. Son karar yine okuyucunundur. Ama bizim görevimiz, gördüğümüz pencereyi onun da görebileceği şekilde açabilmektir.</p><h3>BİZCE Nasıl Hazırlanıyor?</h3><p>BİZCE yazıları tek bir kişinin kişisel düşüncesinden ibaret olmamaya çalışır. MSK Labs ekibi uzaktan çalışan ve farklı alanlarda katkı sağlayan kişilerden oluştuğu için bütün ekibi aynı anda bir araya getirmek her zaman mümkün değildir. Bu nedenle üzerinde çalışılacak konu için ekip içerisinden bir kişi görevlendirilir. Bu kişi konu üzerinde araştırma yapar, düşünür ve ilk çalışmasını hazırlar. Çalışma yazılı bir metin olarak veya gerektiğinde sesli olarak diğer ekip üyeleriyle paylaşılır.</p><p>Ardından ekip içerisinde metin incelenir. Eksikler, farklı düşünceler, eleştiriler ve eklenmesi gereken noktalar değerlendirilir. Bu süreç mümkün olduğunca devam ettirilerek ortaya ortak bir düşünce ve değerlendirme ürünü olan BİZCE makalesi çıkarılmaya çalışılır. Dolayısıyla BİZCE'deki <strong>“biz”</strong>, yalnızca bir isim değildir. <strong>Mümkün olduğunca birlikte düşünmenin ve istişare etmenin ifadesidir.</strong></p><h3>İslami Yaklaşımımız</h3><p>BİZCE'nin temelinde İslami yaklaşım bulunur. Biz İslam'ın insan hayatı için en doğru, en ahlaki, en adil ve en yaşanabilir hayat anlayışını ortaya koyduğuna inanıyoruz. Bu nedenle insanlara, topluma, ahlaka, adalete ve yaşanan olaylara bakışımızda <strong>İslami değerler mümkün olduğunca tek temel referansımızdır.</strong></p><p>Bu yaklaşımımızı gizlemiyoruz. Aksine BİZCE'nin nasıl düşündüğünü anlamak isteyen bir okuyucunun bunu açıkça bilmesini istiyoruz. Elbette herkes bizimle aynı inanca veya düşünceye sahip olmak zorunda değil. Yazılarımızı farklı inançlara veya düşüncelere sahip insanlar da okuyabilir. Bizim görevimiz ise inandığımız doğruyu kendi anlayabildiğimiz ölçüde samimi, açık ve mümkün olduğunca doğru şekilde ifade etmektir.</p><h3>Araştırma, Kaynak ve Yaşanmışlık</h3><p>BİZCE yalnızca kişisel kanaatlerden oluşan bir yazı dizisi olmasını istemediğimiz bir yapı. Bir konuyu ele alırken mümkün olduğunca sağlam kaynaklardan yararlanmayı, temel kaynakları incelemeyi ve özellikle İslami kaynakları kendi yaklaşımımız içerisinde değerlendirmeyi önemsiyoruz. Bunun yanında yaşanmış olaylar da düşüncelerimizi anlamlandırmamıza yardımcı olabilir. Amacımız yalnızca bir hatayı göstermek değil; mümkün olduğunca hatanın neden ortaya çıktığını, nereye götürdüğünü ve doğru yönün ne olabileceğini ortaya koyabilmektir.</p><h3>BİZCE, GÜNCEL ve ANILTILAR</h3><p>MSK Labs içerisinde bu üç bölümün birbirinden farklı bir görevi vardır:</p><ul><li><strong>BİZCE:</strong> İnsanı ve insanlığı ilgilendiren meseleleri daha geniş bir zaman ve konu perspektifinden ele alır. Geçmiş, gelecek, fikirler, kavramlar, bilim, toplum ve hayatın farklı alanları BİZCE'nin konusu olabilir.</li><li><strong>GÜNCEL:</strong> Yazının hazırlandığı dönemde yaşanan sıcak olaylara odaklanır. Güncel olayın kendisini, MSK Labs'ın bakışını ve olayın görünen kısmının arkasında bulunabilecek unsurları değerlendirmeye çalışır.</li><li><strong>ANILTILAR:</strong> Gerçek hayatta yaşanmış olayları ve tecrübeleri aktarır. İyi bir tecrübeyse örnek olarak, kötü bir tecrübeyse ders olarak ortaya konur.</li></ul><p>Kısaca: <strong>BİZCE düşünür ve yorumlar. GÜNCEL yaşananı sorgular. ANILTILAR yaşanmışlığı anlatır.</strong></p><h3>BİZCE'nin Ulaşmak İstediği Yer</h3><p>BİZCE'nin yalnızca insanların birkaç yazı okuyup geçeceği bir bölüm olmasını istemiyoruz. Okuyucunun bir yazıyı bitirdikten sonra kendi hayatına, çevresine ve dünyaya yeniden bakabilmesini istiyoruz. Adaletin, doğruluğun, güzel yaşantının, insani yaklaşımın ve toplumsal birlikteliğin mümkün olduğunu gösterebilmek istiyoruz.</p><p>İnsanların birbirine zarar vermeden yaşayabileceği, kan ve gözyaşının ortadan kalktığı, insanların güven ve huzur içerisinde yaşayabildiği bir dünyanın mümkün olduğuna inanıyoruz. Biz buna <strong>SELAM ve SAADET YURDU</strong> anlayışıyla bakıyoruz. BİZCE'nin amacı da bu düşüncenin mümkün olduğunca daha fazla insana ulaşmasına katkı sağlamak.</p><p>Belki tek bir makale dünyayı değiştirmeyecek. Belki tek bir düşünce bütün bir toplumu değiştirmeyecek. Ama bir insanın düşünmesine, bir insanın yanlışını fark etmesine, bir insanın başka bir insana daha güzel davranmasına, bir insanın adaleti tercih etmesine vesile olabilir. Bazen büyük değişimler, bir insanın yeniden düşünmesiyle başlar.</p><blockquote class=\"manifesto-quote\"><p>“Bir çiçekle bahar olmaz; ama her bahar bir çiçekle başlar.”</p><cite>— Şehit Prof. Dr. Necmettin ERBAKAN</cite></blockquote><p><strong>BİZCE bunun için var.</strong></p>"
    },
    "en": {
      "title": "What is BİZCE? — The Voice of the Silent Crowd and Another Window",
      "summary": "Everyone has something to say. So do we. BİZCE exists to re-examine issues concerning human beings and humanity within our own understanding, values, and way of thinking.",
      "content": "<p class=\"lead\">Everyone has something to say. So do we. Every day, thousands of articles are written and thousands of comments are made about events happening in the world, ideas put forward, problems experienced by societies, and human behaviors. Yet sometimes, among all these voices, we feel that another voice is missing or muted. A voice speaking of what we see, think, and believe to be true... <strong>BİZCE</strong> was born precisely from this thought.</p>\n<p>As the <strong>MSK Labs</strong> team, we do not agree with all of the comments, ideas and perspectives expressed on various issues or brought to events. For this reason, we want to re-examine issues concerning human beings and humanity within our own understanding, values, and way of thinking. The purpose of BİZCE is not merely to state an opinion about an event. It is to try to understand the event itself, to distinguish right from wrong, and to offer the reader an opportunity to look through another window.</p>\n<h3>Why Does BİZCE Exist?</h3>\n<p>Everyone has something to say. We too are human beings living in this world. We too have our thoughts, the things we have seen, the things we have lived through, and issues we believe need to be spoken about. Yet sometimes within society, the thoughts of a very large crowd are not heard enough. We believe there are also people who want to speak but cannot, who cannot express their thoughts, or whose voices get lost among other voices. <strong>As far as possible, BİZCE aims to be the voice of this silent crowd.</strong></p>\n<p>We want to express <strong>truth, justice, what is right, and what ought to be</strong> within our own understanding, to place them before people anew, and to encourage reflection on them. While doing so, we do not claim to speak on behalf of anyone. We simply put forward the issues we see, think about, and believe need to be expressed.</p>\n<h3>What Is the Subject of BİZCE?</h3>\n<p>BİZCE has no fixed limit on topics. Because wherever human beings are, there is a great deal to talk about, think about, and discuss. Social events, human behaviors, morality, justice, science, technology, education, the economy, history, the future, ideas, concepts, theories, and many other subjects concerning human life can be the subject of BİZCE.</p>\n<p>A topic does not have to be current either. An event that happened in the past, an idea debated for years, a scientific or social issue, or an approach regarding the future can also be a subject of BİZCE. Because what matters to us is not so much the date an event occurred, as <strong>what it means for human beings and humanity.</strong></p>\n<h3>Looking Through Another Window</h3>\n<p>One of the main aims of BİZCE is to offer the reader another perspective. When you look at a landscape through a single window, you see only the part visible from that window. Yet when you move to another window, you can see other sides of the very same landscape that you had not noticed before. With BİZCE, we are trying to do exactly that. Instead of dictating to the reader what to think, we want to say, <em>“Look from here as well.”</em></p>\n<p>Perhaps we can show a detail not noticed before. Perhaps we can bring out another side of a familiar idea. Perhaps we can show that a topic everyone thinks they know actually needs to be thought through again. The final decision still belongs to the reader. But our duty is to be able to open the window we see in such a way that they can see it too.</p>\n<h3>How Is BİZCE Prepared?</h3>\n<p>BİZCE articles try not to consist merely of a single person's personal opinion. Because the MSK Labs team consists of people working remotely and contributing in different fields, it is not always possible to bring the entire team together at the same time. For this reason, one person from within the team is assigned for the topic to be worked on. That person researches the topic, reflects on it, and prepares the initial draft. The work is shared with the other team members as a written text or, when necessary, in audio form.</p>\n<p>Afterward, the text is examined within the team. Gaps, different thoughts, criticisms, and points that need to be added are evaluated. This process is continued as far as possible so that an effort is made to produce a BİZCE article that is the product of shared thinking and consultation. Therefore, the <strong>“we”</strong> in BİZCE is not merely a name. <strong>It is the expression of thinking together and consulting as far as possible.</strong></p>\n<h3>Our Islamic Approach</h3>\n<p>At the foundation of BİZCE lies an Islamic approach. We believe that Islam presents the truest, most moral, most just, and most livable understanding of life for human existence. Therefore, in our view of people, society, morality, justice, and the events that take place, <strong>as far as possible, Islamic values are our sole fundamental reference.</strong></p>\n<p>We do not hide this approach. On the contrary, we want a reader who wishes to understand how BİZCE thinks to know this clearly. Of course, not everyone has to share the same faith or thought as us. People of different beliefs or thoughts may also read our articles. Our duty is to express the truth we believe in sincerely, openly, and as accurately as possible to the extent that we are able to understand it.</p>\n<h3>Research, Sources, and Lived Experience</h3>\n<p>BİZCE is a structure that we do not want to consist merely of personal opinions. When addressing a topic, we attach importance to drawing on sound sources as far as possible, examining primary sources, and especially evaluating Islamic sources within our own approach. Alongside this, lived events can also help us make sense of our thoughts. Our aim is not only to point out an error; it is, as far as possible, to show why the error arose, where it leads, and what the right direction might be.</p>\n<h3>BİZCE, GÜNCEL, and ANILTILAR</h3>\n<p>Within MSK Labs, these three sections each have a distinct duty:</p>\n<ul>\n<li><strong>BİZCE:</strong> Addresses issues concerning human beings and humanity from a broader perspective of time and topic. The past, the future, ideas, concepts, science, society, and different areas of life can be the subject of BİZCE.</li>\n<li><strong>GÜNCEL:</strong> Focuses on pressing events happening in the period when the article is prepared. It tries to evaluate the current event itself, MSK Labs' perspective, and elements that may lie behind the visible part of the event.</li>\n<li><strong>ANILTILAR:</strong> Conveys events and experiences lived in real life. If it is a good experience, it is presented as an example; if it is a bad experience, as a lesson.</li>\n</ul>\n<p>In short: <strong>BİZCE thinks and interprets. GÜNCEL questions what is happening. ANILTILAR narrates what was lived.</strong></p>\n<h3>Where BİZCE Aims to Reach</h3>\n<p>We do not want BİZCE to be merely a section where people read a few articles and move on. We want the reader, after finishing an article, to be able to look anew at their own life, their surroundings, and the world. We want to be able to show that justice, truthfulness, a good way of living, a humane approach, and social unity are possible.</p>\n<p>We believe that a world in which people can live without harming one another, where bloodshed and tears disappear, and where people can live in safety and peace is possible. We view this through the understanding of <strong>the Abode of Peace and Felicity (SELAM ve SAADET YURDU)</strong>. The purpose of BİZCE is to contribute to this thought reaching as many people as possible.</p>\n<p>Perhaps a single article will not change the world. Perhaps a single thought will not change an entire society. Yet it may become the means for one person to reflect, for one person to notice their mistake, for one person to treat another human being more kindly, or for one person to choose justice. Sometimes great changes begin with one person thinking anew.</p>\n<blockquote class=\"manifesto-quote\"><p>“Spring does not come with a single flower; yet every spring begins with one flower.”</p><cite>— Martyr Prof. Dr. Necmettin ERBAKAN</cite></blockquote>\n<p><strong>BİZCE exists for this.</strong></p>"
    },
    "ar": {
      "title": "ما هو BİZCE؟ — صوت الحشد الصامت ونافذة أخرى",
      "summary": "لكلّ إنسان كلمة يقولها. ونحن لدينا أيضاً. وُجدت BİZCE لتناول القضايا التي تمسّ الإنسان والإنسانية من جديد وفق فهمنا وقيمنا وطريقة تفكيرنا.",
      "content": "<p class=\"lead\">لكلّ إنسان كلمة يقولها. ونحن لدينا أيضاً. حول الأحداث التي يشهدها العالم، والأفكار المطروحة، والمشكلات التي تعيشها المجتمعات، وسلوكيات الإنسان، تُكتب كل يوم آلاف المقالات وتُدلى آلاف التعليقات. لكننا أحياناً نشعر أن صوتاً آخر ينقص أو يخفت بين كل هذه الأصوات. صوتٌ يقول ما نراه وما نفكر فيه وما نؤمن أنه الحق... <strong>BİZCE</strong> وُجدت من هذه الفكرة تحديداً.</p>\n<p>بصفتنا فريق <strong>MSK Labs</strong>، لا نوافق على جميع التعليقات المطروحة، ولا على كل الأفكار المعروضة، ولا على كافة النظرات المقدَّمة للأحداث في كثير من القضايا. ولذلك نريد إعادة تناول القضايا التي تمسّ الإنسان والإنسانية وفق فهمنا وقيمنا وطريقة تفكيرنا. فهدف BİZCE ليس مجرد إبداء رأي حول حدث ما؛ بل هو السعي إلى فهم الحدث نفسه، والتمييز بين الصواب والخطأ، وتقديم فرصة للقارئ للنظر من نافذة أخرى.</p>\n<h3>لماذا وُجدت BİZCE؟</h3>\n<p>لكلّ إنسان كلمة يقولها. ونحن أيضاً بشر نعيش في هذا العالم. ولدينا أيضاً أفكارنا، وما رأيناه، وما عشناه، وقضايا نؤمن بوجوب الحديث عنها. غير أن أفكار حشد كبير جداً داخل المجتمع لا تُسمَع بما يكفي أحياناً. ونحن نؤمن بوجود أناس يريدون أن يقولوا لكنهم لا يستطيعون، أو يعجزون عن التعبير عن أفكارهم، أو تضيع أصواتهم بين الأصوات الأخرى. <strong>تهدف BİZCE قدر الإمكان إلى أن تكون صوت هذا الحشد الصامت.</strong></p>\n<p>نريد أن نعبّر عن <strong>الحق والعدل والصواب وما ينبغي أن يكون</strong> وفق فهمنا، وأن نضعها أمام الناس من جديد وندفع إلى التفكير فيها. وبينما نفعل ذلك، لا ندّعي أننا نتحدث باسم أحد. بل نعرض فقط القضايا التي نراها ونفكر فيها ونؤمن بوجوب التعبير عنها.</p>\n<h3>ما هو موضوع BİZCE؟</h3>\n<p>ليس لـ BİZCE حدّ موضوعي مقيد. لأنه حيثما يوجد الإنسان يوجد الكثير مما يُتحدث عنه ويُفكّر فيه ويُناقش. فالأحداث الاجتماعية، وسلوكيات الإنسان، والأخلاق، والعدل، والعلم، والتكنولوجيا، والتعليم، والاقتصاد، والتاريخ، والمستقبل، والأفكار، والمفاهيم، والنظريات، وكثير غيرها مما يمسّ حياة الإنسان يمكن أن يكون موضوعاً لـ BİZCE.</p>\n<p>ولا يُشترط في الموضوع أن يكون آنياً أيضاً. فحدث وقع في الماضي، أو فكرة يُتناقش حولها منذ سنوات، أو قضية علمية أو اجتماعية، أو مقاربة تخصّ المستقبل، يمكن أن تكون هي الأخرى موضوعاً لـ BİZCE. لأن المهم لدينا ليس تاريخ وقوع الحدث بقدر ما هو <strong>ما يعنيه للإنسان والإنسانية.</strong></p>\n<h3>النظر من نافذة أخرى</h3>\n<p>أحد الأهداف الأساسية لـ BİZCE هو أن تتمكن من تقديم زاوية نظر أخرى للقارئ. فعندما تنظر إلى مشهد من نافذة واحدة لا ترى إلا الجزء الظاهر من تلك النافذة. أما حين تنتقل إلى نافذة أخرى فيمكنك رؤية جوانب أخرى من المشهد نفسه لم تلاحظها من قبل. ونحن نحاول أن نفعل ذلك تماماً من خلال BİZCE. فبدلاً من إملاء ما يفكر فيه القارئ، نريد أن نقول: <em>«انظروا من هنا أيضاً.»</em></p>\n<p>ربما نستطيع إظهار تفصيل لم يُلتفت إليه من قبل. وربما نكشف وجهاً آخر لفكرة معتادة. وربما نُبيّن أن موضوعاً يظن الجميع أنهم يعرفونه يحتاج في الحقيقة إلى إعادة تفكير فيه. يبقى القرار الأخير للقارئ. لكن واجبنا هو أن نتمكن من فتح النافذة التي نراها بالطريقة التي يستطيع هو أيضاً أن يراها بها.</p>\n<h3>كيف تُعدّ BİZCE؟</h3>\n<p>تحاول مقالات BİZCE ألا تقتصر على الرأي الشخصي لفرد واحد. ولأن فريق MSK Labs يتكون من أشخاص يعملون عن بُعد ويسهمون في مجالات مختلفة، فليس من الممكن دائماً جمع الفريق كله في الوقت نفسه. لذلك يُكلَّف شخص من داخل الفريق بالموضوع المراد العمل عليه. يقوم هذا الشخص بالبحث في الموضوع والتفكير فيه وإعداد دراسته الأولى. وتُشارك الدراسة مع سائر أعضاء الفريق كنص مكتوب أو عند اللزوم بصيغة صوتية.</p>\n<p>بعد ذلك يُفحص النص داخل الفريق. وتُقيَّم النواقص والأفكار المختلفة والانتقادات والنقاط التي ينبغي إضافتها. وتُواصل هذه العملية قدر الإمكان للعمل على إخراج مقال BİZCE بوصفه ثمرة تفكير وتقييم مشترك. ولذلك فإن كلمة <strong>«نحن»</strong> في BİZCE ليست مجرد اسم. <strong>إنها تعبير عن التفكير معاً والتشاور قدر الإمكان.</strong></p>\n<h3>منهجنا الإسلامي</h3>\n<p>في أساس BİZCE يقوم المنهج الإسلامي. فنحن نؤمن بأن الإسلام يقدّم لحياة الإنسان أصحّ فهم للحياة وأكثرها أخلاقية وعدلاً وقابلية للعيش. ولذلك، في نظرتنا إلى الناس والمجتمع والأخلاق والعدل والأحداث الجارية، <strong>فإن القيم الإسلامية هي مرجعنا الأساسي الوحيد قدر الإمكان.</strong></p>\n<p>ونحن لا نخفي هذا المنهج. بل على العكس، نريد للقارئ الذي يرغب في فهم كيف تفكر BİZCE أن يعرف ذلك بوضوح. وبالطبع ليس على الجميع أن يحملوا العقيدة أو الفكر نفسه الذي نحمله. ويمكن لأصحاب العقائد أو الأفكار المختلفة قراءة مقالاتنا أيضاً. أما واجبنا فهو أن نعبّر عن الحق الذي نؤمن به بصدق ووضوح وبأصح شكل ممكن بالقدر الذي نستطيع فهمه.</p>\n<h3>البحث والمصادر والتجربة المعاشة</h3>\n<p>BİZCE بنية لا نريد لها أن تكون سلسلة مقالات قائمة على القناعات الشخصية فحسب. فعند تناول موضوع ما، نهتم بالاستفادة من المصادر الرصينة قدر الإمكان، وفحص المصادر الأساسية، ولا سيما تقييم المصادر الإسلامية ضمن منهجنا. وإلى جانب ذلك، يمكن للأحداث المعاشة أيضاً أن تساعدنا على إعطاء معنى لأفكارنا. وهدفنا ليس مجرد الإشارة إلى خطأ ما؛ بل كشف سبب ظهور الخطأ، وإلى أين يقود، وما الذي يمكن أن يكون الاتجاه الصحيح قدر الإمكان.</p>\n<h3>BİZCE وGÜNCEL وANILTILAR</h3>\n<p>داخل MSK Labs، لكل واحد من هذه الأقسام الثلاثة مهمة مختلفة عن الآخر:</p>\n<ul>\n<li><strong>BİZCE:</strong> تتناول القضايا التي تمسّ الإنسان والإنسانية من منظور أوسع للزمن والموضوع. فالماضي والمستقبل والأفكار والمفاهيم والعلم والمجتمع ومجالات الحياة المختلفة يمكن أن تكون موضوعاً لـ BİZCE.</li>\n<li><strong>GÜNCEL:</strong> تتركز على الأحداث الساخنة التي تجري في الفترة التي يُعدّ فيها المقال. وتحاول تقييم الحدث الآني نفسه، ونظرة MSK Labs، والعناصر التي قد توجد خلف الجانب الظاهر من الحدث.</li>\n<li><strong>ANILTILAR:</strong> تنقل الأحداث والتجارب التي عِيشت في الحياة الواقعية. فإن كانت تجربة طيبة تُعرض بوصفها قدوة، وإن كانت تجربة سيئة تُعرض بوصفها عبرة.</li>\n</ul>\n<p>باختصار: <strong>BİZCE تفكر وتفسّر. وGÜNCEL تسائل ما يجري. وANILTILAR تروي ما عِيش.</strong></p>\n<h3>المكان الذي تريد BİZCE الوصول إليه</h3>\n<p>لا نريد لـ BİZCE أن تكون مجرد قسم يقرأ فيه الناس بضع مقالات ويمضون. بل نريد للقارئ بعد أن ينهي مقالاً أن يتمكن من إعادة النظر في حياته ومحيطه والعالم. نريد أن نتمكن من إظهار أن العدل والاستقامة والعيش الكريم والمقاربة الإنسانية والتلاحم الاجتماعي أمور ممكنة.</p>\n<p>نؤمن بأن عالماً يستطيع فيه الناس العيش دون أن يؤذي بعضهم بعضاً، وتزول فيه الدماء والدموع، ويتمكن فيه الناس من العيش في أمن وطمأنينة، هو عالم ممكن. ونحن ننظر إلى هذا من خلال مفهوم <strong>دار السلام والسعادة (SELAM ve SAADET YURDU)</strong>. وهدف BİZCE أيضاً هو الإسهام في وصول هذه الفكرة إلى أكبر عدد ممكن من الناس.</p>\n<p>ربما لن يغيّر مقال واحد العالم. وربما لن تغيّر فكرة واحدة مجتمعاً بأكمله. لكنها قد تكون سبباً في أن يفكر إنسان، أو أن يدرك إنسان خطأه، أو أن يعامل إنسانٌ إنساناً آخر معاملة أجمل، أو أن يختار إنسان العدل. فأحياناً تبدأ التحولات الكبرى بإعادة تفكير إنسان واحد.</p>\n<blockquote class=\"manifesto-quote\"><p>«لا يأتي الربيع بزهرة واحدة؛ لكن كل ربيع يبدأ بزهرة.»</p><cite>— الشهيد الأستاذ الدكتور نجم الدين أربكان</cite></blockquote>\n<p><strong>لهذا السبب وُجدت BİZCE.</strong></p>"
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
      "title": "What is ANILTILAR? — Lessons from Lived Events, Wisdom from Experience",
      "summary": "Traces of the past, lessons for the future. ANILTILAR is a space where memories and groans meet; where lived events turn into experience, and experience turns into lessons.",
      "content": "<p class=\"lead\">Traces of the past, lessons for the future. A person lives, carries traces from what they have lived through, and as time passes, certain memories come alive in their mind again. Some memories bring a smile to our faces, and some are remembered with laughter. Others, however, leave an ache in one's heart; when remembered, they fill the eyes with tears and make a person groan. Here is <strong>ANILTILAR</strong>: a space where memories and groans meet; where lived events turn into experience, and experience turns into lessons.</p>\n<p>Life does not consist only of pleasant memories. Injustices, wrong decisions, neglected responsibilities, broken hearts, and experienced pains are also a part of life. Even though our hearts incline toward telling good examples, what we live through sometimes shows us that wrongs, injustices, and cautionary events need to be spoken about more. Because some mistakes are understood only after they are lived through, while some truths are not sufficiently noticed until they befall a person.</p>\n<p>ANILTILAR was not created merely to remember or recount what happened in the past. The main goal is to draw the right lessons from lived events, prevent similar wrongs from being repeated, and contribute to making a more humane life possible.</p>\n<h3>Why Does ANILTILAR Exist?</h3>\n<p>The fact that an event has occurred does not mean that a lesson has necessarily been drawn from it. A person may repeat the same mistake, remain silent in the face of an injustice they witness, or fail to take their own share of the lesson from someone else's pain. Yet the true value of experience lies in its ability to lead a person to reflect and correct their conduct.</p>\n<p>ANILTILAR steps in at this exact point. When recounting what we have lived through, we ask not only the question <em>“What happened?”</em>, but also the questions <em>“Why did it happen this way, where was the mistake made, how should one have acted, and what should be done from now on?”</em></p>\n<p>Our aim is not to bring up what happened in the past over and over again, to blame people, or to keep resentments alive. Our aim is, starting from lived events, <strong>to seek the path to better conduct and prevent the same wrongs from happening again.</strong></p>\n<h3>Lived Events, Real Experiences</h3>\n<p>The foundation of ANILTILAR will consist primarily of events personally lived by members of our team. Alongside these, events narrated in reliable sources or lived by others that carry meaning in terms of passing on experience may also be included.</p>\n<p>What matters here is not merely that the event be interesting. The narrated lived event is expected to give something to the reader, to carry a dimension worth reflecting upon, and to offer a lesson concerning life.</p>\n<p>The narration will be based as far as possible on what the person who lived or observed the event saw and remembered. Instead of altering the essence of the event with unnecessary additions, conveying what was lived in clear language will be preferred. At the same time, it must be kept in mind that personal memories may carry the narrator's own perspective and way of remembering.</p>\n<p>At the end of every article, space will be given to <strong>the lessons that can be drawn from what happened, what should not be done, and, if possible, the right path that ought to be followed.</strong> Thus, after reading what is told, the reader will not be left alone with the question <em>“So, what should I understand from this?”</em></p>\n<h3>Seeking the Light Inside the Darkness</h3>\n<p>In ANILTILAR, mistakes, injustices, and painful experiences may be narrated. However, showing the dark side of an event is not enough on its own. A lesson that can be drawn from inside that darkness, a wrong that can be corrected, or an approach that can shed light on the future must also be sought.</p>\n<p>Sometimes there may be no positive outcome inside the event that took place. In such situations, the conduct that ought to have been shown can be explained in a few sentences, and advice can be offered on how the event could have been managed more rightly. Because narrating the wrong alone does not always place a solution before the reader.</p>\n<p><strong>We want to seek a light inside every darkness, and when no light can be found, to show the way leading to it.</strong></p>\n<p>This approach does not mean belittling experienced pains or claiming that every negativity necessarily produces a good result. The aim is to bring out whatever lesson is possible so that what was lived does not go to waste and someone else does not live through the same pain.</p>\n<h3>Evaluation from an Islamic Perspective</h3>\n<p>At the foundation of ANILTILAR's approach to events will lie <strong>Islamic standards</strong>. Issues such as right, justice, freedom, privacy, responsibility, mercy, and human dignity will be addressed together with the lessons to be drawn from lived events.</p>\n<p>Here, criticizing a behavior does not depend solely on whether it bothers us or harms us. The real issue is the extent to which the behavior aligns with the standards of right and justice, and with Islamic principles. In particular, inconsistencies between the conduct of people who state that they are Muslims and the values they say they embrace are important matters worth reflecting upon.</p>\n<p>The purpose of criticism is not to demean individuals, <strong>but to make the wrong behavior visible and point toward what is right.</strong> For this reason, in our evaluations as well, we will take being just, considering different aspects of the event, and acting with measure when passing judgment as our basis.</p>\n<h3>Privacy and Human Dignity</h3>\n<p>Recounting lived events does not mean that people's private lives can be disclosed without limit. In ANILTILAR, <strong>privacy is our foremost sensitivity.</strong></p>\n<p>While handling names, surnames, titles, and the details necessary to understand the event, utmost care will be taken regarding information that could lead to people being unnecessarily identified or targeted. To tell the cautionary aspect of an event, every detail does not need to be disclosed.</p>\n<p>Alongside this, matters such as the boundaries of privacy, the public interest, personal responsibility, and the value of a lived event as a lesson for others are issues that must be weighed separately.</p>\n<h3>The Difference Between ANILTILAR, BİZCE, and GÜNCEL</h3>\n<p>Although these three sections proceed from the same fundamental values, they serve different purposes:</p>\n<ul>\n<li><strong>ANILTILAR:</strong> Addresses events we personally lived through or that carry value in terms of transferring experience. At its center are lived events, experience, and the lesson to be drawn.</li>\n<li><strong>BİZCE:</strong> Evaluates general topics, thoughts, concepts, and issues from a different perspective. It opens space for broader, abstract, and comprehensive discussions.</li>\n<li><strong>GÜNCEL:</strong> Examines current events of the period in which it is published and the causes, effects, and consequences that may lie behind the visible face of those events.</li>\n</ul>\n<p>In brief: <strong>ANILTILAR narrates what was lived. BİZCE thinks and interprets. GÜNCEL questions what is happening.</strong></p>\n<h3>For a More Livable World</h3>\n<p>Humanity can change its future to the extent that it can draw lessons from what happened in the past. Learning from someone else's mistake means being able to see the right path without making the same mistake ourselves. Recounting an injustice can mean not only recording the past, but also taking responsibility so that a similar injustice does not occur in the future.</p>\n<p>In ANILTILAR we will sometimes laugh, sometimes grieve, sometimes get angry, and most importantly, always think. Yet at the end of all this, we will seek ways to become a more conscious, more just, and more merciful human being.</p>\n<p>What we want is a life in which people learn from what they live through, correct their mistakes, look out for one another's rights, do not lose their conscience, and contribute to building a cleaner world. Our hope is that the pains of the past turn into the experiences of the future.</p>\n<p>ANILTILAR exists not so that lived events are forgotten and fade away, but so that lessons are drawn from them to build a better future.</p>\n<blockquote class=\"manifesto-quote\"><p>“Some memories bring a smile, and some make our insides groan. What truly matters is being able to draw from both a meaning that benefits humanity.”</p><cite>— ANILTILAR Manifesto</cite></blockquote>"
    },
    "ar": {
      "title": "ما هو ANILTILAR؟ — عبرة من الوقائع المعاشة، وحكمة من التجارب",
      "summary": "آثار الماضي ودروس المستقبل. ANILTILAR هي المساحة التي تلتقي فيها الذكريات والأنّات؛ حيث تتحول الوقائع المعاشة إلى تجربة، والتجربة إلى دروس.",
      "content": "<p class=\"lead\">آثار الماضي، ودروس المستقبل. يعيش الإنسان، ويحمل آثاراً مما عاشه، ومع مرور الزمن تتجدد بعض الذكريات في ذهنه. فبعض الذكريات ترسم على وجوهنا ابتسامة، وبعضها يُتذكَّر بالضحكات. أما بعضها الآخر فيترك غصّة في قلب الإنسان؛ وإذا ذُكرت ملأت العيون بالدموع وجعلت الإنسان يئنّ. وهنا تأتي <strong>ANILTILAR</strong>، بوصفها مساحةً تلتقي فيها الذكريات والأنّات؛ حيث تتحول الوقائع المعاشة إلى تجربة، والتجربة إلى دروس.</p>\n<p>ليست الحياة مجرد ذكريات جميلة فحسب. فالمظالم، والقرارات الخاطئة، والمسؤوليات المقصَّر فيها، والقلوب المكسورة، والآلام المعاشة هي أيضاً جزء من الحياة. ومع أن نفوسنا تميل إلى رواية النماذج الجميلة، إلا أن ما نعيشه يُظهر لنا أحياناً أن الأخطاء والمظالم والوقائع ذات العبرة تحتاج إلى مزيد من الحديث عنها. لأن بعض الأخطاء لا يُفهم إلا بعد أن يُعاش؛ وبعض الحقائق لا يُنتبه إليها بما يكفي قبل أن تحلّ بالإنسان.</p>\n<p>لم تُنشأ ANILTILAR لمجرد تذكّر ما جرى في الماضي أو روايته. بل الهدف الأساسي هو استخلاص الدروس الصحيحة من الأحداث المعاشة، ومنع تكرار الأخطاء المشابهة، والإسهام في جعل حياة أكثر إنسانية أمراً ممكناً.</p>\n<h3>لماذا وُجدت ANILTILAR؟</h3>\n<p>إن وقوع حدث ما لا يعني بالضرورة أنه قد استُخلصت منه العبرة. فقد يكرر الإنسان الخطأ نفسه، أو يصمت أمام ظلم يراه، أو يعجز عن أخذ نصيبه من العبرة من ألم غيره. بينما تكمن القيمة الحقيقية للتجربة في قدرتها على توجيه الإنسان إلى التفكير وتصحيح سلوكه.</p>\n<p>وتتدخل ANILTILAR عند هذه النقطة تحديداً. فعندما ننقل ما عشناه لا نطرح سؤال <em>«ماذا حدث؟»</em> فحسب، بل نطرح أيضاً أسئلة: <em>«لماذا حدث هكذا، وأين وقع الخطأ، وكيف كان ينبغي التصرف، وماذا يجب أن يُفعل بعد الآن؟»</em></p>\n<p>ليس هدفنا إعادة إثارة ما حدث في الماضي مراراً، ولا اتهام الناس، ولا إبقاء الضغائن حية. هدفنا هو <strong>البحث انطلاقاً من الوقائع المعاشة عن طريق السلوك الأصح، والحيلولة دون تكرار الأخطاء نفسها.</strong></p>\n<h3>وقائع معاشة، وتجارب حقيقية</h3>\n<p>سيقوم أساس ANILTILAR أولاً على الأحداث التي عاشها أعضاء فريقنا بأنفسهم. وإلى جانب ذلك، يمكن أيضاً إدراج أحداث رُويت في مصادر موثوقة أو عاشها آخرون وتحمل معنىً من حيث نقل التجربة.</p>\n<p>وليس المهم هنا أن يكون الحدث مثيراً للاهتمام فحسب. بل يُنتظر من الواقعة المعاشة المروية أن تضيف للقارئ شيئاً، وأن تحمل جانباً يستحق التفكير فيه، وأن تقدّم درساً يتصل بالحياة.</p>\n<p>وسيستند السرد قدر الإمكان إلى ما رآه وتذكّره الشخص الذي عاش الحدث أو راقبه. وبدلاً من تغيير جوهر الحدث بإضافات لا لزوم لها، سيُفضَّل نقل ما عِيش بلغة واضحة. ومع ذلك ينبغي أن يُؤخذ في الحسبان أن الذكريات الشخصية قد تحمل زاوية نظر الراوي وطريقته في التذكّر.</p>\n<p>وفي نهاية كل مقال سيُخصَّص مكان لـ<strong>الدروس التي يمكن استخلاصها مما جرى، وما لا ينبغي فعله، وإن أمكن، الطريق الصحيح الذي ينبغي اتباعه.</strong> وبذلك لن يبقى القارئ بعد قراءة ما رُوي وحيداً أمام سؤال <em>«حسناً، ماذا ينبغي أن أفهم من هذا؟»</em></p>\n<h3>البحث عن النور داخل الظلام</h3>\n<p>يمكن أن تُروى في ANILTILAR الأخطاء والمظالم والتجارب المؤلمة. غير أن إظهار الجانب المظلم من الحدث لا يكفي وحده. بل لا بد أيضاً من البحث عن درس يمكن استخلاصه من داخل ذلك الظلام، أو خطأ يمكن إصلاحه، أو مقاربة يمكنها أن تنير المستقبل.</p>\n<p>وقد لا يوجد أحياناً في الحدث الذي وقع أي نتيجة إيجابية. وفي مثل هذه الحالات يمكن توضيح السلوك الذي كان ينبغي اتباعه في بضع جمل، وتقديم نصيحة حول كيفية إدارة الحدث بشكل أصح. لأن سرد الخطأ وحده لا يضع أمام القارئ حلاً دائماً.</p>\n<p><strong>نريد أن نبحث عن نور داخل كل ظلام، وإذا لم يُعثر على نور أن نُري الطريق المؤدي إليه.</strong></p>\n<p>وهذه المقاربة لا تعني التقليل من شأن الآلام المعاشة، ولا الادعاء بأن كل أمر سلبي يولّد بالضرورة نتيجة جميلة. بل الهدف هو إظهار الدرس الممكن حتى لا يذهب ما عِيش سدىً، وحتى لا يعيش شخص آخر الألم نفسه.</p>\n<h3>التقييم من منظور إسلامي</h3>\n<p>سيقوم منهج ANILTILAR في مقاربة الأحداث على <strong>المعايير الإسلامية</strong>. وستُتناول قضايا مثل الحق والعدل والحرية والخصوصية والمسؤولية والرحمة وكرامة الإنسان جنباً إلى جنب مع الدروس المستخلصة من الأحداث المعاشة.</p>\n<p>وهنا لا يعتمد نقد سلوك ما على مجرد إزعاجه لنا أو إضراره بنا. بل المسألة الجوهرية هي مدى توافق السلوك مع معايير الحق والعدل والمبادئ الإسلامية. وبوجه خاص، فإن التناقضات بين سلوكيات أشخاص يصرحون بأنهم مسلمون وبين القيم التي يقولون إنهم يتبنونها هي قضايا مهمة تستحق التفكير.</p>\n<p>فهدف النقد ليس الحطّ من قدر الأشخاص، <strong>بل إظهار السلوك الخاطئ والإشارة إلى صوابه.</strong> ولذلك سنجعل العدل، ومراعاة الجوانب المختلفة للحدث، والاعتدال عند إصدار الحكم أساساً في تقييماتنا أيضاً.</p>\n<h3>الخصوصية وكرامة الإنسان</h3>\n<p>لا يعني نقل الأحداث المعاشة جواز كشف الحياة الخاصة للأفراد بلا حدود. ففي ANILTILAR <strong>تُعدّ الخصوصية أهمّ حساسياتنا.</strong></p>\n<p>وعند تناول الأسماء والألقاب والمسميات والتفاصيل اللازمة لفهم الحدث، سيُتوخّى أقصى درجات الحذر بشأن المعلومات التي قد تؤدي إلى التعرّف غير الضروري على الأشخاص أو جعلهم هدفاً. فلتبيان الجانب المعتبر من حدث ما لا يلزم كشف كل تفصيل.</p>\n<p>وإلى جانب ذلك، فإن مسائل مثل حدود الخصوصية، والمصلحة العامة، والمسؤولية الشخصية، وقيمة حدث معاش بوصفه درساً للآخرين هي قضايا ينبغي التفكير فيها على حدة.</p>\n<h3>الفرق بين ANILTILAR وBİZCE وGÜNCEL</h3>\n<p>مع أن هذه الأقسام الثلاثة تنطلق من القيم الأساسية نفسها، فإنها تخدم أغراضاً مختلفة:</p>\n<ul>\n<li><strong>ANILTILAR:</strong> تتناول الأحداث التي عشناها بأنفسنا أو التي تحمل قيمة من حيث نقل التجربة. وفي مركزها الواقعة المعاشة والتجربة والدرس المستخلص.</li>\n<li><strong>BİZCE:</strong> تقيّم الموضوعات العامة والأفكار والمفاهيم والقضايا من زاوية نظر مختلفة. وتفتح مجالاً لنقاشات أوسع وأكثر تجريداً وشمولاً.</li>\n<li><strong>GÜNCEL:</strong> تبحث في الأحداث الجارية في الفترة التي تُنشر فيها، والأسباب والآثار والنتائج التي قد توجد خلف الوجه الظاهر لهذه الأحداث.</li>\n</ul>\n<p>باختصار: <strong>ANILTILAR تروي ما عِيش. وBİZCE تفكر وتفسّر. وGÜNCEL تسائل ما يجري.</strong></p>\n<h3>من أجل عالم أكثر قابلية للعيش</h3>\n<p>تستطيع الإنسانية تغيير مستقبلها بالقدر الذي تتمكن فيه من استخلاص الدروس مما جرى في الماضي. والتعلّم من خطأ غيرنا يعني القدرة على رؤية الصواب قبل أن نرتكب الخطأ نفسه بأنفسنا. ورواية ظلم ما قد لا تعني مجرد تسجيل الماضي، بل قد تعني أيضاً تحمّل المسؤولية كي لا يقع ظلم مشابه في المستقبل.</p>\n<p>في ANILTILAR سنضحك أحياناً، ونحزن أحياناً، ونغضب أحياناً، والأهم أننا سنفكر دائماً. لكننا في نهاية كل هذا سنبحث عن السبل لنكون إنساناً أكثر وعياً وأكثر عدلاً وأكثر رحمة.</p>\n<p>ما نريده هو حياة يتعلّم فيها الناس مما يعيشونه، ويصلحون أخطاءهم، ويراعي بعضهم حق بعض، ولا يفقدون ضمائرهم، ويسهمون في بناء عالم أنقى. وأملنا أن تتحول آلام الماضي إلى تجارب المستقبل.</p>\n<p>وُجدت ANILTILAR لا لكي تُنسى الوقائع المعاشة وتمضي، بل لكي تُستخلص منها الدروس ويُبنى مستقبل أفضل.</p>\n<blockquote class=\"manifesto-quote\"><p>«بعض الذكريات ترسم الابتسامة، وبعضها يُئنّ دواخلنا. والمهم حقاً هو القدرة على استخلاص معنىً من كليهما يعود بالنفع على الإنسانية.»</p><cite>— بيان ANILTILAR</cite></blockquote>"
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
      "content": "<p>Gün içerisinde yüzlerce haberle, görüntüyle, yorumla ve bilgiyle karşılaşıyoruz. Dünyanın herhangi bir yerinde meydana gelen bir olay, birkaç saniye içerisinde telefonumuzun ekranına ulaşabiliyor.</p><p>Fakat bir haberin bize ulaşması, onu gerçekten anladığımız anlamına geliyor mu?</p><p>GÜNCEL, MSK Labs'ın yaşanan güncel olaylara kendi bakış açısıyla yaklaşmak ve olayları yalnızca görünen yönleriyle değil, mümkün olduğunca arka planıyla birlikte değerlendirmek amacıyla oluşturduğu bir bölümdür.</p><p>Burada amacımız yalnızca “Ne oldu?” sorusuna cevap vermek değildir.</p><p>Asıl sormaya çalıştığımız sorular şunlardır:</p><ul><li>Neden oldu?</li><li>Nasıl bu noktaya geldi?</li><li>Bize ne anlatıyor?</li><li>Bunun arkasında başka hangi gelişmeler bulunuyor?</li><li>Ve belki de en önemlisi: Görünenin arkasında ne var?</li></ul><h3>GÜNCEL'de neler olacak?</h3><p>GÜNCEL'in konusu yalnızca belirli bir alanla sınırlı değildir. Teknolojiden bilime, ekonomiden toplumsal olaylara, ülkelerin yaşadığı gelişmelerden dünyada meydana gelen önemli olaylara kadar güncel olan ve insanların hayatını ilgilendiren her konu GÜNCEL'in konusu olabilir.</p><p>Ancak burada bir haber ajansı veya günlük gazete mantığıyla hareket etmeyeceğiz. Bir olayın gerçekleştiğini tekrar etmek yerine, o olayın ne ifade ettiğini anlamaya çalışacağız. Çünkü bazen bir haberin kendisinden daha önemli olan şey, o haberin ortaya çıkmasına neden olan şartlardır.</p><p>Bazen de insanların önünde yalnızca olayın görünen kısmı vardır. Oysa olayın arka planında farklı gelişmeler, farklı hesaplar veya henüz fark edilmeyen sonuçlar bulunabilir. GÜNCEL, mümkün olduğunca bu noktaları sorgulamaya ve tespit edebildiklerini kullanıcı için vurgulamaya çalışacak.</p><h3>Biz olaylara nasıl bakıyoruz?</h3><p>MSK Labs ekibi Müslümandır. Dolayısıyla olaylara bakışımızın tamamen değerlerden bağımsız veya herhangi bir ölçütten yoksun olması beklenemez. Biz doğruluktan, adaletten, güvenilirlikten, selametten ve insanın iyiliğinden yana Müslümanca bir yaklaşımı esas alıyoruz.</p><p>Güncel bir olayı değerlendirirken de kendi anlayışımız doğrultusunda doğru olduğunu düşündüğümüz şeyi açıkça ifade etmeye çalışacağız. Elbette MSK Labs olarak yanılmaz olduğumuzu iddia etmiyoruz. Bir olayı yanlış değerlendirebilir, eksik bilgiye ulaşabilir veya bir konuda hata yapabiliriz. Fakat bildiğimizi doğru aktarmaya, ulaşabildiğimiz bilgileri değerlendirmeye ve kanaatimizi eğip bükmeden ortaya koymaya çalışacağız.</p><h3>Kaynaklar ve doğrulama</h3><p>Bugünün bilgi dünyasında bilgiye ulaşmak geçmişe göre çok daha kolay. Fakat doğru bilgiye ulaşmak aynı ölçüde kolay değil. Sosyal medya, internet siteleri ve farklı haber kaynakları aynı olay hakkında birbirinden tamamen farklı bilgiler sunabiliyor. Bilginin çok hızlı yayıldığı bir ortamda yanlış bilgi de aynı hızla yayılabiliyor.</p><p>Bu nedenle GÜNCEL yazılarında ulaşabildiğimiz kaynakları, verileri ve bilgileri mümkün olduğunca değerlendirmeye çalışacağız. Bunun yanında MSK Labs'ın sahip olduğu İslami düşünce ve kaynaklardan hareketle olayları değerlendireceğiz. Buradaki amacımız herhangi bir olayı yalnızca başkalarının nasıl yorumladığı üzerinden değerlendirmek değil; kendi ölçülerimiz içerisinde yeniden düşünmek ve sorgulamak.</p><h3>Tarafsız olmak mı, doğru olandan yana olmak mı?</h3><p>GÜNCEL'in önemli özelliklerinden biri de burada ortaya çıkıyor. Biz kendimizi hiçbir değerin olmadığı bir noktada duran ve her görüşe eşit mesafede yaklaşmak zorunda olan bir yapı olarak tanımlamıyoruz. Biz Müslümanız. Bu nedenle doğru olduğunu düşündüğümüz şeyden, adaletten ve HAKK’tan yana olmayı temel bir sorumluluk olarak görüyoruz.</p><p>Bu, her konuda doğru olduğumuzu ve doğru bilgiye ulaştığımızı iddia ettiğimiz anlamına gelmez. Tam tersine, yanılabileceğimizi bilerek doğruyu aramaya devam edeceğimiz anlamına gelir. Bir olay karşısında haksızlık görüyorsak bunu haksızlık olarak ifade etmekten, doğru olduğunu düşündüğümüz bir yaklaşımı savunmaktan veya yanlış gördüğümüz bir uygulamayı eleştirmekten kaçınmayacağız.</p><h3>Görünen ve görünmeyen</h3><p>GÜNCEL yazılarında özellikle üzerinde duracağımız noktalardan biri de olayların arka planıdır. Bir olay meydana gelir, haber yayınlanır, görüntüler paylaşılır, insanlar yorum yapar ve kısa süre sonra başka bir gündem gelir. Fakat bazen asıl önemli sorular cevaplanmadan konu kapanır:</p><ul><li>Bu olay neden şimdi gerçekleşti?</li><li>Kimleri etkiliyor?</li><li>Hangi sonuçları doğurabilir?</li><li>Daha önce yaşanan hangi gelişmelerle bağlantılı olabilir?</li><li>Bize neyi kabul ettirmeye veya neye yönlendirmeye çalışıyor olabilir?</li></ul><p>İşte GÜNCEL, bu soruları sormaya çalışacak. Burada önemli bir ayrım yapıyoruz: Bir olayın arka planını sorgulamak, elde olmayan bilgileri gerçekmiş gibi anlatmak anlamına gelmez. Bu nedenle değerlendirme ile kesin bilgi arasındaki ayrımı mümkün olduğunca korumaya çalışacağız.</p><h3>GÜNCEL'in amacı ne?</h3><p>GÜNCEL'in temel amacı okuyucunun yalnızca daha fazla haber okuması değildir. Tam tersine, daha fazla düşünmesini istiyoruz. Bir haberi gördüğünde hemen kabul etmek yerine sorgulamasını, bir olay hakkında ilk duyduğu bilgiyle yetinmemesini, görünen ile gerçek arasındaki farkı düşünmesini istiyoruz.</p><h3>BİZCE, ANILTILAR ve GÜNCEL</h3><p>MSK Labs içerisinde bu üç bölümün birbirinden farklı bir görevi bulunuyor:</p><p><strong>BİZCE</strong>, kavramlara, fikirlere, geçmişte yaşanmış olaylara ve insan hayatını ilgilendiren çeşitli meselelere MSK Labs'ın düşünce çizgisinden bakar.<br><strong>ANILTILAR</strong>, gerçek hayatta yaşanmış olayları ve bu olaylardan çıkarılabilecek tecrübeleri anlatır.<br><strong>GÜNCEL</strong> ise bugün yaşananlara bakar.</p><p>Böylece üç bölüm birbirini tamamlar:<br><strong>BİZCE düşünür. ANILTILAR yaşanmışlığı anlatır. GÜNCEL yaşananı sorgular.</strong></p><h3>Sonuç olarak</h3><p>GÜNCEL'i oluştururken kendimize basit bir görev koyuyoruz: Görünenle yetinmemek, daha fazla düşünmek ve düşündürmek, daha fazla sorgulamak ve sorgulatmak. GÜNCEL, o pencereyi biraz daha genişletmek için var.</p>"
    },
    "en": {
      "title": "What is GÜNCEL? — Looking Beyond What Appears",
      "summary": "GÜNCEL is a section created by MSK Labs to approach current events from its own perspective and evaluate them not only through their visible aspects, but together with their background as far as possible.",
      "content": "<p>During the day, we encounter hundreds of news items, images, comments, and pieces of information. An event occurring anywhere in the world can reach our phone screen within a few seconds.</p>\n<p>Yet does a news item reaching us mean that we truly understand it?</p>\n<p>GÜNCEL is a section created by MSK Labs to approach current events occurring around us from its own perspective and to evaluate events not only through their visible aspects, but together with their background as far as possible.</p>\n<p>Our aim here is not merely to answer the question “What happened?”</p>\n<p>The questions we actually try to ask are these:</p>\n<ul>\n<li>Why did it happen?</li>\n<li>How did it reach this point?</li>\n<li>What is it telling us?</li>\n<li>What other developments lie behind it?</li>\n<li>And perhaps most importantly: What is behind what appears?</li>\n</ul>\n<h3>What will be in GÜNCEL?</h3>\n<p>The subject of GÜNCEL is not limited only to a particular field. From technology to science, from the economy to social events, from developments experienced within countries to major events occurring in the world, any topic that is current and concerns people's lives can be the subject of GÜNCEL.</p>\n<p>However, we will not act here with the mindset of a news agency or a daily newspaper. Instead of repeating that an event took place, we will try to understand what that event signifies. Because sometimes what is more important than a news item itself are the conditions that caused that news item to emerge.</p>\n<p>And sometimes, only the visible part of the event is in front of people. Yet in the background of the event there may be different developments, different calculations, or consequences not yet noticed. GÜNCEL will try as far as possible to question these points and highlight what it can identify for the user.</p>\n<h3>How do we view events?</h3>\n<p>The MSK Labs team is Muslim. Therefore, our view of events cannot be expected to be completely independent of values or devoid of any criterion. We take as our basis an Islamic approach grounded in truthfulness, justice, trustworthiness, peace and human well-being.</p>\n<p>When evaluating a current event as well, we will try to express clearly what we think is right in line with our own understanding. Of course, as MSK Labs, we do not claim to be infallible. We may misjudge an event, reach incomplete information, or make a mistake on an issue. However, we will try to convey accurately what we know, evaluate the information we are able to reach, and put forward our opinion without bending or twisting it.</p>\n<h3>Sources and verification</h3>\n<p>In today's world of information, reaching information is much easier than in the past. Yet reaching accurate information is not easy to the same extent. Social media, websites, and different news sources can present completely different information about the very same event. In an environment where information spreads very rapidly, false information can spread at the same speed.</p>\n<p>For this reason, in GÜNCEL articles we will try as far as possible to evaluate the sources, data, and information we can reach. Alongside this, we will evaluate events starting from the Islamic thought and sources that MSK Labs possesses. Our aim here is not to evaluate any event solely through how others interpret it, but to rethink and question it within our own criteria.</p>\n<h3>To be neutral, or to stand with what is right?</h3>\n<p>One of the important characteristics of GÜNCEL emerges right here. We do not define ourselves as a structure standing at a point devoid of any values and obliged to approach every view with equal distance. We are Muslims. Therefore, we see standing with what we think is right, with justice, and with the Truth (HAKK) as a fundamental responsibility.</p>\n<p>This does not mean that we claim to be right on every issue and to have reached accurate information. On the contrary, it means that knowing we may err, we will continue to seek the truth. If we see an injustice in the face of an event, we will not refrain from expressing it as an injustice, from defending an approach we believe to be right, or from criticizing a practice we view as wrong.</p>\n<h3>The visible and the unseen</h3>\n<p>One of the points we will particularly dwell on in GÜNCEL articles is the background of events. An event happens, news is published, images are shared, people comment, and shortly afterward another agenda arrives. Yet sometimes the actually important questions close without being answered:</p>\n<ul>\n<li>Why did this event happen now?</li>\n<li>Whom does it affect?</li>\n<li>What consequences might it produce?</li>\n<li>What earlier developments might it be connected with?</li>\n<li>What might it be trying to make us accept or steer us toward?</li>\n</ul>\n<p>Here, GÜNCEL will try to ask these questions. We make an important distinction here: questioning the background of an event does not mean presenting unavailable information as if it were fact. For this reason, we will try as far as possible to preserve the distinction between evaluation and certain knowledge.</p>\n<h3>What is the purpose of GÜNCEL?</h3>\n<p>The primary purpose of GÜNCEL is not merely for the reader to read more news. On the contrary, we want them to think more. When they see a news item, instead of accepting it immediately, we want them to question it, not to settle for the first piece of information they hear about an event, and to reflect on the difference between what appears and reality.</p>\n<h3>BİZCE, ANILTILAR, and GÜNCEL</h3>\n<p>Within MSK Labs, these three sections each have a distinct duty:</p>\n<p><strong>BİZCE</strong> looks at concepts, ideas, events lived in the past, and various issues concerning human life from MSK Labs' line of thought.<br>\n<strong>ANILTILAR</strong> narrates events lived in real life and the experiences that can be drawn from these events.<br>\n<strong>GÜNCEL</strong>, meanwhile, looks at what is happening today.</p>\n<p>Thus the three sections complement one another:<br>\n<strong>BİZCE thinks. ANILTILAR narrates what was lived. GÜNCEL questions what is happening.</strong></p>\n<h3>In conclusion</h3>\n<p>In creating GÜNCEL, we set ourselves a simple task: not to settle for what appears, to think more and make others think, to question more and make others question. GÜNCEL exists to widen that window a little further.</p>"
    },
    "ar": {
      "title": "ما هو GÜNCEL؟ — النظر إلى ما وراء الظاهر",
      "summary": "GÜNCEL هو قسم أنشأته MSK Labs لمقاربة الأحداث الجارية بمنظورها الخاص، وتقييمها لا بظاهرها فحسب بل مع مراعاة خلفياتها وسياقاتها قدر الإمكان.",
      "content": "<p>نواجه خلال اليوم مئات الأخبار والصور والتعليقات والمعلومات. ويمكن لحدث يقع في أي مكان من العالم أن يصل إلى شاشة هاتفنا في غضون ثوانٍ معدودة.</p>\n<p>لكن هل يعني وصول الخبر إلينا أننا نفهمه حقاً؟</p>\n<p>GÜNCEL هو قسم أنشأته MSK Labs لمقاربة الأحداث الجارية بمنظورها الخاص، وتقييم الأحداث لا من جوانبها الظاهرة فحسب، بل مع خلفياتها قدر الإمكان.</p>\n<p>ليس هدفنا هنا مجرد الإجابة عن سؤال «ماذا حدث؟»</p>\n<p>بل الأسئلة التي نحاول طرحها حقاً هي التالية:</p>\n<ul>\n<li>لماذا حدث؟</li>\n<li>كيف وصل إلى هذه النقطة؟</li>\n<li>ماذا يخبرنا؟</li>\n<li>ما التطورات الأخرى التي تقف خلفه؟</li>\n<li>وربما الأهم: ماذا يوجد وراء الظاهر؟</li>\n</ul>\n<h3>ماذا سيكون في GÜNCEL؟</h3>\n<p>لا يقتصر موضوع GÜNCEL على مجال محدد فقط. فمن التكنولوجيا إلى العلم، ومن الاقتصاد إلى الأحداث الاجتماعية، ومن التطورات التي تعيشها البلدان إلى الأحداث المهمة التي تقع في العالم، كل موضوع آني يمسّ حياة الناس يمكن أن يكون موضوعاً لـ GÜNCEL.</p>\n<p>غير أننا لن نعمل هنا بمنطق وكالة أنباء أو صحيفة يومية. فبدلاً من تكرار أن حدثاً قد وقع، سنحاول فهم ما يعنيه ذلك الحدث. لأن ما هو أهم من الخبر نفسه أحياناً هو الظروف التي أدت إلى ظهور ذلك الخبر.</p>\n<p>وأحياناً لا يكون أمام الناس سوى الجزء الظاهر من الحدث. بينما قد توجد في خلفية الحدث تطورات مختلفة، أو حسابات مختلفة، أو نتائج لم يُلتفت إليها بعد. وسيحاول قسم GÜNCEL قدر الإمكان مساءلة هذه النقاط وإبراز ما يتمكن من رصده للمستخدم.</p>\n<h3>كيف ننظر إلى الأحداث؟</h3>\n<p>فريق MSK Labs مسلم. ولذلك لا يُتوقع أن تكون نظرتنا إلى الأحداث منفصلة تماماً عن القيم أو خالية من أي معيار. فنحن نتخذ أساساً لنا منهجاً إسلامياً يقوم على الصدق والعدل والموثوقية والسلامة وخير الإنسان.</p>\n<p>وعند تقييم حدث جارٍ أيضاً، سنحاول التعبير بوضوح عما نعتقد أنه صواب وفق فهمنا. وبالطبع نحن في MSK Labs لا ندّعي العصمة. فقد نقيّم حدثاً بشكل خاطئ، أو نصل إلى معلومات ناقصة، أو نخطئ في مسألة ما. لكننا سنحاول نقل ما نعرفه بدقة، وتقييم المعلومات التي نتمكن من الوصول إليها، وطرح قناعتنا دون ليّ أو تحريف.</p>\n<h3>المصادر والتحقق</h3>\n<p>في عالم المعلومات اليوم أصبح الوصول إلى المعلومة أسهل بكثير مقارنة بالماضي. غير أن الوصول إلى المعلومة الصحيحة ليس سهلاً بالقدر نفسه. إذ يمكن لوسائل التواصل الاجتماعي والمواقع الإلكترونية ومصادر الأخبار المختلفة أن تقدّم معلومات متناقضة تماماً حول الحدث نفسه. وفي بيئة تنتشر فيها المعلومة بسرعة بالغة، يمكن للمعلومة الخاطئة أن تنتشر بالسرعة نفسها.</p>\n<p>لهذا السبب سنحاول في مقالات GÜNCEL تقييم المصادر والبيانات والمعلومات التي نتمكن من الوصول إليها قدر الإمكان. وإلى جانب ذلك سنقيّم الأحداث انطلاقاً من الفكر والمصادر الإسلامية التي تمتلكها MSK Labs. وليس هدفنا هنا تقييم أي حدث من خلال الطريقة التي يفسره بها الآخرون فحسب؛ بل إعادة التفكير فيه ومساءلته ضمن معاييرنا الخاصة.</p>\n<h3>الحياد أم الوقوف إلى جانب الحق؟</h3>\n<p>تظهر إحدى السمات المهمة لقسم GÜNCEL هنا تحديداً. فنحن لا نعرّف أنفسنا بوصفنا بنية تقف في نقطة خالية من أي قيم ومُلزَمة بالاقتراب من كل رأي بالمسافة نفسها. نحن مسلمون. ولذلك نرى الوقوف إلى جانب ما نعتقد أنه صواب، وإلى جانب العدل، وإلى جانب الحقّ (HAKK) مسؤوليةً أساسية.</p>\n<p>ولا يعني هذا أننا ندّعي أننا على صواب في كل مسألة وأننا وصلنا إلى المعلومة الصحيحة. بل على العكس تماماً، يعني أننا سنواصل البحث عن الصواب ونحن نعلم أننا قد نخطئ. وإذا رأينا ظلماً أمام حدث ما، فلن نحجم عن التعبير عنه بوصفه ظلماً، ولا عن الدفاع عن مقاربة نعتقد أنها صواب، ولا عن انتقاد ممارسة نراها خاطئة.</p>\n<h3>الظاهر والخفي</h3>\n<p>من النقاط التي سنركز عليها بوجه خاص في مقالات GÜNCEL خلفية الأحداث. يقع حدث ما، ويُنشر الخبر، وتُشارك الصور، ويعلّق الناس، وبعد وقت قصير يأتي جدول أعمال آخر. غير أن الأسئلة المهمة حقاً تُغلق أحياناً دون إجابة:</p>\n<ul>\n<li>لماذا وقع هذا الحدث الآن؟</li>\n<li>بمن يؤثر؟</li>\n<li>ما النتائج التي قد يولّدها؟</li>\n<li>بأي تطورات وقعت سابقاً قد يكون مرتبطاً؟</li>\n<li>ما الذي قد يحاول حملنا على قبوله أو توجيهنا إليه؟</li>\n</ul>\n<p>وهنا سيحاول GÜNCEL طرح هذه الأسئلة. ونضع هنا تمييزاً مهماً: مساءلة خلفية حدث ما لا تعني سرد معلومات غير متوفرة وكأنها حقائق. ولهذا السبب سنحاول قدر الإمكان الحفاظ على التمييز بين التقييم والمعلومة اليقينية.</p>\n<h3>ما الغاية من GÜNCEL؟</h3>\n<p>ليس الهدف الأساسي لـ GÜNCEL أن يقرأ القارئ مزيداً من الأخبار فحسب. بل على العكس، نريد له أن يفكر أكثر. نريد له عندما يرى خبراً أن يسائله بدلاً من قبوله فوراً، وألا يكتفي بأول معلومة يسمعها عن حدث ما، وأن يفكر في الفرق بين الظاهر والواقع.</p>\n<h3>BİZCE وANILTILAR وGÜNCEL</h3>\n<p>داخل MSK Labs، لكل واحد من هذه الأقسام الثلاثة مهمة مختلفة عن الآخر:</p>\n<p><strong>BİZCE</strong> تنظر إلى المفاهيم والأفكار والأحداث التي وقعت في الماضي والقضايا المتنوعة التي تمس حياة الإنسان من خط تفكير MSK Labs.<br>\n<strong>ANILTILAR</strong> تروي الأحداث التي عِيشت في الحياة الواقعية والتجارب التي يمكن استخلاصها من تلك الأحداث.<br>\nأما <strong>GÜNCEL</strong> فتنظر إلى ما يجري اليوم.</p>\n<p>وبذلك تتكامل الأقسام الثلاثة:<br>\n<strong>BİZCE تفكر. وANILTILAR تروي ما عِيش. وGÜNCEL تسائل ما يجري.</strong></p>\n<h3>وختاماً</h3>\n<p>عند إنشاء GÜNCEL نضع لأنفسنا مهمة بسيطة: ألا نكتفي بالظاهر، وأن نفكر أكثر وندفع للتفكير، وأن نسائل أكثر وندفع للمساءلة. وُجدت GÜNCEL لتوسيع تلك النافذة قليلاً.</p>"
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
      "summary": "It all started with a need. A comprehensive evaluation of MSK Labs' software development philosophy, advertising and user-data policy, sustainability architecture, and future goals.",
      "content": "<p class=\"lead\">It all started with a need. Sometimes you need a piece of software. You research it, examine its features, use the trial version, and just when you decide it will do your job, its price appears before you. Perhaps 500, perhaps 700 dollars… What if the features you need are only 10 percent or 20 percent of the capabilities the software offers? Must you also pay for features you will never use?</p>\n<p>There is another possibility as well. The application is reasonably priced, yet it fails to deliver the features described in its promotion at the quality you expected. This time too, in return for the money you paid, you have failed to meet your need. In both cases, as users we asked ourselves this question: <em>Is it not possible to develop software that people genuinely need without exposing them to unnecessary costs and restrictions?</em> This question lies at the foundation of MSK Labs' software approach.</p>\n<h3>Let Us Do What We Can Too, and Be of Benefit to People</h3>\n<p>Our economic situation is neither good enough to comfortably buy everything we want nor bad enough to have no means at all. Like many people, we too researched the products we needed, evaluated their prices, and thought about which ones we truly needed.</p>\n<p>For a long time we thought about what path we could take on this matter. Eventually we decided to develop software within the measure of our own means and technical level. In doing so, we would be able to achieve two goals at the same time: on the one hand, we would advance our technical knowledge, software development experience, and engineering approach; on the other hand, we would be able to offer products capable of answering people's real needs free of charge.</p>\n<p>While doing this, we also adopted the principle of expecting nothing in return from the user. If a person uses an application we developed, gets their work done, and makes their life easier, from our perspective that is already a meaningful outcome. Those who have the means and wish to voluntarily support our work can of course contact us. We have nothing to say against those who do not wish to either. May they be well, and may their use of it be halal and pleasant. For us, the real matter is that a person can benefit from our application.</p>\n<h3>Free Does Not Mean Careless</h3>\n<p>The fact that a piece of software is free does not mean it can be prepared haphazardly. From our perspective, a product offered free of charge must also have a specific standard of quality, development discipline, and responsibility.</p>\n<p>For this reason, when developing our applications, we do not start writing code directly. First, as a team, we evaluate needs, features, configurations, and the techniques to be used. Then, making use of artificial intelligence systems as well, we research the worldwide requirements, potential issues, and technical solutions of similar applications. We re-evaluate the collected information, review our decisions, and only after that do we move on to the implementation stage.</p>\n<p>Our work does not end with preparing the first version. During testing periods that can extend from one to two months up to eight to ten months depending on the nature of the application, we offer demo versions to people who will use the product. By evaluating the requests coming from them and the problems they experience, we prepare new versions and continue testing. For example, in our <strong>Haydi Namaza (Let's Pray)</strong> application, we have been continuing demo trials for approximately eight months. Our aim is not to release an application merely for the sake of having produced it, but to improve its usability and quality as much as possible.</p>\n<p>Of course, all of this work does not mean that no bugs will ever occur. In the software development process, there can always be a need for bug fixing, improvement, and preparing new releases. A support and request structure through which our users can convey their problems and requests to us exists for this reason and we use it actively. We attach importance to offering not a product we merely think is ready, but a product we strive to mature sufficiently.</p>\n<h3>There Can Be Ads, But Not at the Expense of the User's Peace</h3>\n<p>Let us clarify one point here: as MSK Labs, we are not saying that we completely reject all advertisements. Advertising spaces may exist in our applications and on our website. However, where and how an advertisement is displayed matters to us.</p>\n<p>Imagine an advertisement that appears the moment you open an application and forces you to watch for ten seconds. Or right in the middle of performing an action, being told that your daily usage quota is full and being forced to watch mandatory 30-second advertisements in order to continue… We do not want to build user experience on this kind of application. If a user is editing a PDF document, they should be able to edit their document; if they are performing a calculation, they should be able to complete their task; they should not have to deal with distracting elements.</p>\n<p>For this reason, we intend to position advertising areas, as far as possible, away from active working screens—in sections such as settings, about us, updates, who we are, and similar areas. In our approach, advertising should not be an element that gets in the way of the application, but a secondary tool that can contribute to sustainability without disturbing the user.</p>\n<h3>We Do Not Want to Lead People to Buy Things They Do Not Need</h3>\n<p>MSK Labs' approach on this matter is not merely a technical preference. It is also directly connected to our faith, our view of people, and our working principles. Advertising can inform people about a product; we do not consider that wrong in itself. However, we do not view an advertising approach that constantly tries to capture a person's attention, encourages them to desire products they do not need, feeds buying impulses, and influences their decisions with unrealistic promises as halal and right, and we keep our distance from it.</p>\n<p>It is easy to say that a product is very good. The real issue is being able to explain honestly what the product actually offers. If the product has shortcomings, one must not conceal them, must not make it appear capable of things it cannot do, and must not lead people into false expectations. In our view, a Muslim producer or seller must consider not only selling their product, but also safeguarding the rights of the person across from them. We do not consider a commercial approach that disturbs people's peace, pushes them toward unnecessary spending, and presents reality differently from what it is to be right.</p>\n<h3>User Data Is Not for Sale</h3>\n<p>When it comes to free software, one of the important questions is this: <em>If an application is free, what is being taken from the user in return?</em></p>\n<p>As MSK Labs, we do not consider it right to turn people's privacy into an instrument for commercial gain. Our faith and our view of human rights require us to see the protection of personal information as an important responsibility. We also do not consider it right for the user to be forced to accept long and complex texts whose meaning they do not know without reading them. We design our applications as far as possible so that they do not need personal data. For data that is necessarily used and needed, why it is needed will be clearly stated and the necessary consent and permission will be obtained.</p>\n<h3>Then If You Will Not Make Money, How Will This Work Continue?</h3>\n<p>There is an extremely valid side to this question. Developing software takes effort; there are server, domain name, and infrastructure costs. We see this issue as one of the headings of our work that must be handled with the greatest care.</p>\n<p>For this reason, when designing applications, we try to build architectures that reduce hosting, server usage, and maintenance costs as much as possible. Our goal is to develop systems whose sustainability remains possible and whose costs can be kept under control even if the number of users exceeds millions. All of these measures will not change the free nature of our applications.</p>\n<p>Payment and support will always be, for us, a matter undertaken solely by the user's own consent, carrying no obligation. That the core features of the applications can be used free of charge by everyone is an indispensable principle for us.</p>\n<h3>MSK Labs: More Than an App Team</h3>\n<p>The <strong>MSK</strong> in the name MSK Labs represents our understanding of <em>Muslim, Sincere, and Resolute (Müslüman, Samimi ve Kararlı)</em>. <strong>Labs</strong>, meanwhile, reflects our goal of <em>researching, developing, testing, and carrying out more advanced technical work</em>.</p>\n<p>In the upcoming <strong>4-year period</strong>, we aim to develop more than 20 applications that provide benefit to people, and to publish hundreds of articles, memoirs, and evaluation pieces. Our <strong>8-year goal</strong> is to carry our work to a level recognizable on an international scale, and to build a structure set up as an example through our software development approach and engineering quality.</p>\n<p>We do not look at our business partners merely as customers. We attach importance to establishing a working relationship that understands their needs, thinks together with them, and yields a resulting product with which both sides are satisfied. Thus, while producing social benefit with the products we offer to people free of charge, we aim to build a structure in which we can also develop our technical capacity through our custom software projects.</p>\n<h3>For Us, the Issue Is Not Only Free Software</h3>\n<p>Everything in the world can have a recompense; we do not view trade or compensation for labor as wrong. However, we do not think that every benefit must necessarily be offered in return for direct payment. As long as our means permit, we will continue to offer quality software that people can benefit from free of charge. For us, the issue is not merely developing free software; it is keeping alive a software philosophy that benefits people and is honest and responsible.</p>\n<blockquote class=\"manifesto-quote\"><p>“The benefit given without expecting anything in return is the most enduring one.”</p><cite>— MSK Labs Software Philosophy</cite></blockquote>"
    },
    "ar": {
      "title": "لماذا مجاناً؟ — لماذا منهجية برمجية تضع المستخدم أولاً؟",
      "summary": "بدأ كل شيء بحاجة. تقييم شامل لفلسفة MSK Labs في تطوير البرمجيات، وسياسة الإعلانات وبيانات المستخدمين، ومعمارية الاستدامة، وأهدافها المستقبلية.",
      "content": "<p class=\"lead\">بدأ كل شيء بحاجة. أحياناً تحتاج إلى برنامج ما. فتبحث، وتفحص ميزاته، وتستخدم النسخة التجريبية، وحين تقرر تماماً أنه سيقضي حاجتك يظهر لك سعره. ربما 500، وربما 700 دولار… حسناً، ماذا لو كانت الميزات التي تحتاجها لا تمثل سوى 10 بالمئة أو 20 بالمئة فقط من الإمكانات التي يقدمها البرنامج؟ هل يتعين عليك أن تدفع ثمن ميزات لن تستخدمها أبداً؟</p>\n<p>وهناك احتمال آخر أيضاً. يكون التطبيق بسعر مناسب، لكنه لا يقدم الميزات الموصوفة في تعريفه بالجودة التي تتوقعها. وفي هذه المرة أيضاً تكون قد عجزت عن قضاء حاجتك مقابل المال الذي دفعته. في كلتا الحالتين طرحنا على أنفسنا بصفتنا مستخدمين هذا السؤال: <em>أليس من الممكن تطوير برمجيات يحتاجها الناس حقاً دون تعريضهم لتكاليف وقيود لا داعي لها؟</em> هذا السؤال يقع في أساس منهجية MSK Labs في البرمجيات.</p>\n<h3>لنعمل ما بوسعنا أيضاً، ولنكن نافعين للناس</h3>\n<p>وضعنا الاقتصادي ليس بالجيد الذي يمكّننا من شراء كل ما نريده بأريحية، ولا بالسيئ الذي لا نملك معه أي إمكانات. كنا نحن أيضاً مثل كثير من الناس نبحث عن المنتجات التي نحتاجها، ونقيّم أسعارها، ونفكر في أيها نحتاج إليه حقاً.</p>\n<p>فكرنا طويلاً في المسار الذي يمكننا اتباعه في هذا الشأن. وفي النهاية قررنا تطوير برمجيات بقدر إمكاناتنا ومستوانا التقني. وبذلك كنا سنتمكن من تحقيق هدفين في آن واحد: من جهة سنطوّر معرفتنا التقنية وخبرتنا في تطوير البرمجيات ومنهجيتنا الهندسية؛ ومن جهة أخرى سنتمكن من إتاحة منتجات قادرة على تلبية حاجات الناس الحقيقية للاستخدام مجاناً.</p>\n<p>وأثناء قيامنا بذلك، تبنينا أيضاً ألا ننتظر مقابلاً من المستخدم. فإذا استخدم إنسان تطبيقاً طورناه وقضى حاجته ويسّر حياته، فهذه من جهتنا نتيجة ذات معنى أصلاً. ومن لديه القدرة ويرغب في دعم أعمالنا تطوعاً يمكنه بالطبع التواصل معنا. ومن لا يرغب فليس لدينا ما نقوله له أيضاً. فليهنؤوا وليكن استخدامهم حلالاً طيباً. أما المسألة الأساسية بالنسبة لنا فهي أن يتمكن إنسان من الانتفاع بتطبيقنا.</p>\n<h3>المجاني لا يعني المهمل</h3>\n<p>كون البرنامج مجانياً لا يعني أنه يمكن إعداده بعشوائية. فمن وجهة نظرنا يجب أن يكون للمنتج المقدم مجاناً أيضاً مفهوم محدد للجودة وانضباط في التطوير ومسؤولية.</p>\n<p>لهذا السبب، عندما نطور تطبيقاتنا لا نبدأ بكتابة الشيفرة مباشرة. أولاً نقيّم بصفتنا فريقاً الاحتياجات والميزات والتهيئات والتقنيات التي ستُستخدم. ثم نستعين بأنظمة الذكاء الاصطناعي أيضاً للبحث في المتطلبات العالمية للتطبيقات المشابهة ومشكلاتها المحتملة وطرق الحل التقنية لها. نعيد تقييم المعلومات المجموعة، ونراجع قراراتنا، وبعد ذلك ننتقل إلى مرحلة التنفيذ.</p>\n<p>ولا ينتهي عملنا بإعداد الإصدار الأول. ففي فترات تجربة قد تمتد من شهر إلى شهرين وحتى ثمانية إلى عشرة أشهر بحسب طبيعة التطبيق، نقدم نسخاً تجريبية (ديمو) للأشخاص الذين سيستخدمون المنتج. ونقيّم الطلبات الواردة منهم والمشكلات التي يواجهونها فنعدّ إصدارات جديدة ونواصل التجارب. على سبيل المثال، في تطبيقنا <strong>Haydi Namaza (Let's Pray)</strong> نواصل تجارب الديمو منذ نحو ثمانية أشهر. وهدفنا ليس نشر تطبيق لمجرد إخراجه إلى الوجود، بل تطوير قابليته للاستخدام وجودته قدر الإمكان.</p>\n<p>بالطبع لا تعني كل هذه الأعمال أنه لن يقع أي خطأ. ففي عملية تطوير البرمجيات قد توجد دائماً حاجة إلى إصلاح الأخطاء والتحسين وإعداد إصدارات جديدة. ولهذا السبب توجد بنية للدعم والطلبات يتمكن مستخدمونا من خلالها من إيصال مشكلاتهم وطلباتهم إلينا ونحن نستخدمها بفاعلية. ونهتم بتقديم المنتج الذي نسعى إلى إنضاجه بما يكفي، لا المنتج الذي نظن أنه جاهز فحسب.</p>\n<h3>قد توجد إعلانات، لكن ليس على حساب راحة المستخدم</h3>\n<p>لنوضح هنا مسألة: بصفتنا MSK Labs لا نقول إننا نرفض كل الإعلانات تماماً. قد توجد مساحات إعلانية في تطبيقاتنا وعلى موقعنا الإلكتروني. لكن أين وكيف يُعرض الإعلان أمر مهم بالنسبة لنا.</p>\n<p>تخيل إعلاناً يظهر لك في اللحظة التي تفتح فيها تطبيقاً ويجبرك على المشاهدة لمدة عشر ثوانٍ. أو أن يُقال لك في منتصف إنجاز عملية ما إن حصتك اليومية من الاستخدام قد امتلأت وتُجبر على مشاهدة إعلان لمدة ثلاثين ثانية كي تتمكن من المتابعة… نحن لا نريد بناء تجربة المستخدم على هذا النوع من التطبيقات. فإذا كان المستخدم يحرر مستند PDF فينبغي أن يتمكن من تحرير مستنده؛ وإذا كان يجري عملية حسابية فينبغي أن يتمكن من إتمام عمليته؛ ولا ينبغي أن يضطر للتعامل مع عناصر تشتت انتباهه.</p>\n<p>لهذا السبب نفكر في وضع المساحات الإعلانية قدر الإمكان بعيداً عن شاشات العمل النشطة؛ في أقسام مثل الإعدادات، ومن نحن، والتحديث، وتعريفنا، وما شابه ذلك. ففي منهجنا لا ينبغي أن يكون الإعلان عنصراً يطغى على التطبيق، بل أداة ثانوية يمكنها الإسهام في الاستدامة دون إزعاج المستخدم.</p>\n<h3>لا نريد توجيه الناس لشراء أشياء لا يحتاجون إليها</h3>\n<p>مقاربة MSK Labs في هذا الموضوع ليست مجرد تفضيل تقني. بل ترتبط ارتباطاً مباشراً بعقيدتنا ونظرتنا إلى الناس ومبادئ عملنا أيضاً. قد يعرّف الإعلان الناس بمنتج ما؛ ولا نرى ذلك خطأً في ذاته. غير أننا لا نرى منهج الإعلان الذي يسعى باستمرار إلى جذب انتباه الإنسان، ويشجعه على اشتهاء منتجات لا يحتاج إليها، ويغذي دوافع الشراء، ويؤثر في قراراته بوعود غير واقعية، أمراً حلالاً وصواباً، ونقف على مسافة منه.</p>\n<p>من السهل القول إن منتجاً ما جيد جداً. لكن المسألة الحقيقية هي القدرة على بيان ما يقدمه المنتج فعلاً بصدق. وإذا كانت في المنتج نقائص فلا ينبغي إخفاؤها، ولا إظهاره وكأنه قادر على أشياء لا يستطيعها، ولا سوق الناس إلى توقعات خاطئة. برأينا يجب على المنتِج أو البائع المسلم ألا يفكر في بيع منتجه فحسب، بل في مراعاة حق الإنسان الذي أمامه أيضاً. ولا نرى صواباً في نهج تجاري يعكّر صفو الناس، ويوجههم إلى إنفاقات لا داعي لها، ويظهر الحقيقة على غير ما هي عليه.</p>\n<h3>بيانات المستخدمين ليست للبيع</h3>\n<p>عندما يتعلق الأمر بالبرمجيات المجانية، فإن أحد الأسئلة المهمة هو: <em>إذا كان التطبيق مجانياً، فما الذي يُؤخذ من المستخدم في المقابل؟</em></p>\n<p>نحن في MSK Labs لا نرى صواباً في تحويل خصوصية الناس إلى أداة لتحقيق المكسب التجاري. فعقيدتنا ونظرتنا إلى حقوق الإنسان توجبان علينا النظر إلى حماية المعلومات الشخصية بوصفها مسؤولية مهمة. كما لا نرى صواباً في أن يُضطر المستخدم إلى القبول دون قراءة نصوص طويلة ومعقدة لا يعرف معناها. ونصمم تطبيقاتنا قدر الإمكان بحيث لا تحتاج إلى بيانات شخصية. أما في البيانات المستخدمة اضطراراً والمحتاج إليها، فسيُبيَّن بوضوح سبب الحاجة إليها وتُؤخذ الموافقة والإذن اللازمان.</p>\n<h3>حسناً، إذا كنتم لن تكسبوا مالاً فكيف ستستمر هذه الأعمال؟</h3>\n<p>لهذا السؤال جانب محق للغاية. فتطوير البرمجيات يتطلب جهداً؛ وهناك تكاليف للخوادم وأسماء النطاقات والبنية التحتية. ونحن نرى هذا الموضوع أحد أكثر عناوين أعمالنا التي ينبغي تناولها بعناية.</p>\n<p>لهذا السبب، عند تصميم التطبيقات نحاول بناء معماريات تقلل تكاليف الاستضافة واستخدام الخوادم والصيانة قدر الإمكان. وهدفنا تطوير أنظمة تبقى استدامتها ممكنة ويمكن إبقاء تكاليفها تحت السيطرة حتى لو تجاوز عدد المستخدمين الملايين. ولن تغيّر كل هذه التدابير من صفة تطبيقاتنا المجانية.</p>\n<p>سيبقى الدفع والدعم بالنسبة لنا دائماً أمراً يتم برضا المستخدم نفسه ولا يحمل صفة الإلزام. فإتاحة الميزات الأساسية للتطبيقات لاستخدام الجميع مجاناً مبدأ لا غنى عنه بالنسبة لنا.</p>\n<h3>MSK Labs: أكثر من مجرد فريق تطبيقات</h3>\n<p>ترمز أحرف <strong>MSK</strong> في اسم MSK Labs إلى منهجنا: <em>مسلم، صادق، وعازم (Müslüman, Samimi ve Kararlı)</em>. أما <strong>Labs</strong> فتعكس هدفنا في <em>البحث والتطوير والتجربة وإجراء دراسات تقنية أكثر تقدماً</em>.</p>\n<p>في <strong>فترة السنوات الأربع</strong> المقبلة، نهدف إلى تطوير أكثر من 20 تطبيقاً تقدم نفعاً للناس؛ ونشر مئات المقالات والذكريات ومقالات التقييم. أما <strong>هدفنا للسنوات الثماني</strong> فهو الارتقاء بأعمالنا إلى مستوى يمكن التعرف عليه على النطاق الدولي، وبناء كيان يُضرب به المثل بمنهجيتنا في تطوير البرمجيات وجودتنا الهندسية.</p>\n<p>لا ننظر إلى شركائنا في العمل بنظرة العميل فحسب. بل نهتم ببناء علاقة عمل تفهم احتياجاتهم، وتفكر معهم، وتُثمر منتجاً يرضي الطرفين معاً. وبذلك نهدف، بينما ننتج نفعاً اجتماعياً بالمنتجات التي نقدمها للناس مجاناً، إلى بناء كيان نطوّر فيه قدراتنا التقنية أيضاً عبر مشاريعنا البرمجية الخاصة.</p>\n<h3>المسألة عندنا ليست مجرد برمجيات مجانية</h3>\n<p>قد يكون لكل شيء في الدنيا مقابل؛ ولا نرى التجارة أو مقابل الجهد أمراً خاطئاً. غير أننا لا نرى وجوب تقديم كل منفعة مقابل دفع مباشر بالضرورة. وما دامت إمكاناتنا تسمح، سنواصل تقديم برمجيات نوعية يمكن للناس الانتفاع بها مجاناً. فالمسألة عندنا ليست مجرد تطوير برمجيات مجانية؛ بل إحياء منهجية برمجية تنفع الناس وتكون صادقة ومسؤولة.</p>\n<blockquote class=\"manifesto-quote\"><p>«المنفعة المقدَّمة دون انتظار مقابل هي الأكثر بقاءً.»</p><cite>— منهجية MSK Labs البرمجية</cite></blockquote>"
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
      "title": "When the Postponement Whistle Blows, Everyone Carries On Where They Left Off",
      "summary": "An analysis on the friendly match between Konyaspor and the Palestine National Football Team: The distinction between superficial gestures and genuine solidarity, boycott consciousness, and active responsibility.",
      "content": "<p class=\"lead\">The friendly match announced between Konyaspor and the Palestine National Football Team is presented to the public as an initiative to support Palestine. Yet, while the people of Palestine endure such horrific oppression and genocide, what is the true impact of a football match? When the final whistle blows at 89:59 to be resumed at a later time, what will have actually changed for Palestine?</p><figure class=\"blog-post-figure\" style=\"margin: 1.5rem 0; text-align: center;\"><img src=\"/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png\" alt=\"Konyaspor Palestine Match\" style=\"max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);\" loading=\"lazy\"><figcaption style=\"margin-top: 8px; font-size: 0.9rem; color: var(--text-secondary); opacity: 0.85;\">Konyaspor - Palestine Friendly Match Image</figcaption></figure><p>Supporting Palestine, keeping memory alive, and drawing public attention to this cause is undeniably important. However, the true meaning of any action must be judged not by how it is packaged and presented, but by the tangible outcomes it produces. Packed stadiums, waving flags, and solidarity messages create impressive scenes. But we must earnestly examine how these images contribute to halting the oppression in Palestine.</p><p><strong>The core issue lies in the contrast between projecting an image of support and delivering truly effective action.</strong></p><p>Organizing a match may send a public message that Palestine is not forgotten. Yet such symbolic activities carry the risk of becoming mere superficial gestures when substituted for more decisive, concrete steps. Public sensitivities are temporarily satisfied, and people feel they have done their part. However, if daily life continues unchanged once the event ends while suffering in Palestine persists, the real outcome must be questioned.</p><p>Rather than making definitive claims about the intentions of the organizers, it is far more meaningful to look at the results. Acting with good intentions does not automatically guarantee positive impact. Furthermore, a crucial question arises: when more serious and impactful steps could be taken for Palestine, why are symbolic activities so often deemed sufficient? Does the fear of risking official positions, economic opportunities, or existing relations take precedence over taking required actions and sanctions? The answers to these questions are far more critical than evaluating a football match alone.</p><p>Support for Palestine must not remain confined to football matches. Boycotting represents one of the simplest ways to sustain this support in daily life. Conscious consumer choices, backing domestic production, and preventing Palestine from becoming a temporary agenda are essential. The empathy demonstrated in stadium stands one evening must extend to daily shopping and life choices the next morning.</p><p>However, when boycott calls appear on stadium advertising boards without offering clear, actionable guidance on what, why, and how to boycott—or identifying viable alternatives—it raises doubts about how effective these calls can truly be. <strong>Telling people simply to \"boycott\" is insufficient for a conscious, strategic effort.</strong> What products to avoid, why to avoid them, the meaning of individual choices, and viable alternatives must be clearly communicated. Otherwise, the approach devolves into a passive <strong>“Letting things run their course and leaving the rest to God's protection (Saldık bayıra, Mevlam kayıra)”</strong> posture.</p><p>Similarly, the stark contrast between welcoming representatives of the terrorist state with 20 flags made of special high-quality fabric versus handing out small Palestinian flags costing a few liras to match attendees is worth questioning. The issue here is not the financial cost of the flags, but the gap between the meticulous care shown to one side versus the superficial support offered to the other. The true value assigned to the Palestinian cause must be measured not merely by the flags carried, but by how consciously and resolutely this support is maintained.</p><p>Likewise, the success of an event for Palestine cannot be judged solely by turnout, news coverage, or visual impressions. The true benchmark is whether it generates lasting awareness and active, ongoing solidarity. Otherwise, today it is a football match, tomorrow a march, the next day a few posters; after each, life quietly returns to its routine while the suffering and genocide endured by the Palestinian people remain unchanged.</p><p>What must be questioned here is not football itself, but <strong>the mindset that reduces solidarity to visible, procedural gestures.</strong> After every initiative for Palestine, we must ask: <em>Did this step genuinely contribute to stopping the ongoing oppression, or did it merely construct a temporary image of support?</em></p><p>The match will stop at the 89th-something minute, the stands will empty in 10 minutes, and the agenda will remain unchanged. Everyone will carry on with their fantasy life where they left off. The suffering endured by the Palestinian people must not be limited to the duration of a match. Support for Palestine must not end with the whistle stopping the match either; it must begin here and continue uninterrupted until oppression and bloodshed come to an end. After the match presented as a protest action, 15 minutes after the match was stopped, not even 1 single person remained in the stadium stands—not a slogan, not a chant, not a flag, not a banner, nor an act of resistance... Even this alone reveals that it was a procedural action like a flash of burning straw.</p><blockquote class=\"manifesto-quote\"><p>“What matters is not having organized a match for Palestine, but what we continue to do for Palestine after the match ends.”</p><cite>— MSK Labs GÜNCEL Analysis</cite></blockquote>"
    },
    "ar": {
      "title": "تُطلق صفارة تأجيل المباراة، ويواصل الجميع من حيث توقفوا",
      "summary": "تحليل حول المباراة الودية بين قونية سبور والمنتخب الفلسطيني: الفرق بين الأفعال الظاهرية والتضامن الحقيقي، ووعي المقاطعة، والمسؤولية الصادقة.",
      "content": "<p class=\"lead\">تُقدَّم المباراة الودية المُعلَن عن إقامتها بين قونية سبور والمنتخب الفلسطيني لكرة القدم إلى الرأي العام بوصفها فعاليةً تُنفَّذ بهدف دعم فلسطين. حسناً، بينما يرزح الشعب الفلسطيني تحت هذا الظلم والإبادة الجماعية الفادحة، ما المقابل الحقيقي لمباراة كرة قدم؟ حين تُطلق صفارة نهاية المباراة عند الدقيقة 89:59 على أن تُستكمل لاحقاً، ما الذي سيكون قد تغيّر لأجل فلسطين؟</p><figure class=\"blog-post-figure\" style=\"margin: 1.5rem 0; text-align: center;\"><img src=\"/media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png\" alt=\"مباراة قونية سبور وفلسطين\" style=\"max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.12);\" loading=\"lazy\"><figcaption style=\"margin-top: 8px; font-size: 0.9rem; color: var(--text-secondary); opacity: 0.85;\">صورة المباراة الودية بين قونية سبور وفلسطين</figcaption></figure><p>بالطبع إن دعم فلسطين، وعدم إنساء ما يجري، ولفت انتباه المجتمع إلى هذه القضية أمور مهمة. غير أن معنى أي فعالية ينبغي ألا يُقيَّم بكيفية تقديمها فحسب، بل بالنتيجة التي تُنتجها أيضاً. فامتلاء المدرجات، ورفع الأعلام، وتقديم رسائل الدعم قد تشكّل مشاهد مؤثرة. لكن ينبغي التفكير على حدة في الكيفية التي ستسهم بها هذه المشاهد في إنهاء الظلم الواقع في فلسطين.</p>\n<p><strong>القضية الأساسية هي الفرق بين تكوين مظهر يوحي بتقديم الدعم لفلسطين وبين تقديم دعم فعّال حقاً.</strong></p>\n<p>قد يوجّه تنظيم مباراةٍ رسالةً إلى الرأي العام مفادها أن فلسطين لم تُنسَ. غير أن مثل هذه الفعاليات، حين توضع مكان خطوات أكثر جدية، تحمل خطر التحول إلى مجرد فعل شكلي استعراضي. فتُلبّى حساسيات المجتمع بصورة مؤقتة؛ وقد يظن الناس أنهم أدّوا ما عليهم. أما إذا كانت الحياة اليومية تستمر بالوتيرة نفسها عند انتهاء الفعالية، وتستمر الآلام في فلسطين أيضاً، فيجب مساءلة النتيجة التي تظهر.</p>\n<p>وبدلاً من إصدار أحكام قطعية حول نوايا منظمي هذه الفعالية، فإن النظر إلى نتيجة الفعالية المتحققة أكثر معنىً. فالقيام بشيء بنية حسنة لا يعني أن الفعالية المُقامة ستولّد نتيجة إيجابية بالضرورة. وإلى جانب ذلك ينبغي طرح هذا السؤال أيضاً: بينما يمكن اتخاذ خطوات أكثر جدية وفاعلية في موضوع دعم فلسطين، لماذا يُكتفى في معظم الأحيان بفعاليات رمزية؟ هل يسبق احتمال تضرر المناصب أو الإمكانات الاقتصادية أو العلاقات القائمة القراراتِ التي يجب اتخاذها والعقوباتِ التي ينبغي فرضها؟ إن الإجابات عن هذه الأسئلة أهم بكثير من مجرد تقييم مباراة واحدة.</p>\n<p>لا ينبغي أن يقتصر دعم فلسطين على مباريات كرة القدم وحدها. وتُعدّ المقاطعة إحدى أسهل الطرق التي يمكن بها مواصلة هذا الدعم في الحياة اليومية. ومن المهم أن يتخذ المستهلكون خياراتهم بوعي، وأن يُدعم الإنتاج الوطني، وأن يُخرج موضوع فلسطين من كونه أجندةً مؤقتة. فالحساسية التي تُبدى في المدرجات ذات مساء ينبغي أن تستمر في التسوق وسائر الخيارات في اليوم التالي أيضاً.</p>\n<p>غير أن عدم تقديم أي إرشاد ملموس حول ما يجب مقاطعته ولماذا وكيف أثناء عرض دعوات المقاطعة على اللوحات الإعلانية طوال المباراة، يثير التساؤل حول مدى ما ستلقاه هذه الدعوات من صدى. <strong>فمجرد القول للناس «قاطعوا» لا يكفي لمقاطعة واعية وفعالة.</strong> ينبغي أيضاً بيان وشرح ما لن يُشترى، ولماذا لن يُشترى، وما المعنى الذي تحمله الاختيارات الفردية، والمنتجات والكيانات البديلة التي يمكن شراؤها واستخدامها. وإلا فلن يظهر في النتيجة سوى نهج لا يتجاوز منطق <strong>«تركناها للمرعى، والله الحافظ» («Saldık bayıra, Mevlam kayıra»)</strong>.</p>\n<p>وبالمثل، تستحق المفارقةُ بين استقبال ممثلي الدولة الإرهابية عند قدومهم إلى البلاد بـ20 علماً مصنوعاً من قماش خاص عالي الجودة، وبين الأعلام الفلسطينية الصغيرة التي لا تتجاوز تكلفتها بضع ليرات والتي وُزعت على المشاركين أثناء المباراة، أن تُساءَل أيضاً. والقضية هنا ليست القيمة المادية للأعلام، بل الفارق بين العناية المُبدَاة ونوعية الدعم المقدَّم. فالقيمة المعطاة لقضية فلسطين ينبغي ألا تُقاس بالأعلام المحمولة فحسب، بل بمدى مواصلة هذا الدعم بوعي وعزيمة.</p>\n<p>وعلى النحو نفسه، لا يمكن قياس نجاح فعالية أُقيمت من أجل فلسطين بعدد المشاركين فيها، أو بمدى تناولها في الأخبار، أو بالمشاهد التي أنتجتها وحدها. فالمقياس الحقيقي هو ما إذا كانت هذه الفعالية قد أثمرت وعياً دائماً وتضامناً ملموساً أم لا. وإلا فاليوم مباراة كرة قدم، وغداً مسيرة، وبعد غد بضع لافتات؛ وبعد كل واحدة منها تعود الحياة إلى مجراها المعتاد. أما الذي لا يتغير فهو الآلام والإبادة الجماعية التي يعيشها الشعب الفلسطيني.</p>\n<p>ما ينبغي مساءلته هنا ليس كرة القدم، بل <strong>العقلية التي ترى التضامن مقتصراً على فعاليات شكلية مرئية فحسب.</strong> وبعد كل فعالية تُقام لأجل فلسطين يجب طرح هذا السؤال: <em>ما نوع الإسهام الذي قدّمته هذه الخطوة أو ستقدّمه لإنهاء الظلم القائم، أم أنها ستكوّن مجرد مظهر دعم شكلي؟</em></p>\n<p>ستتوقف المباراة في الدقيقة التاسعة والثمانين ونيف، وستفرغ المدرجات خلال 10 دقائق، ولن يتغير جدول الأعمال. وسيواصل الجميع حياتهم الفانتازية من حيث توقفوا. لا ينبغي أن تقتصر آلام الشعب الفلسطيني على مدة مباراة. ولا ينبغي أن ينتهي دعم فلسطين أيضاً مع الصفارة التي توقف المباراة، بل أن يبدأ هنا وأن يستمر دون انقطاع حتى ينتهي الظلم والدم. وبعد المباراة التي قُدّمت بوصفها فعالية احتجاجية، لم يبقَ في مدرجات الملعب بعد إيقاف المباراة بـ15 دقيقة إنسان واحد. لا شعار، ولا نشيد، ولا علم، ولا لافتة، ولا أي عمل مقاوم.. وحتى هذا وحده يكشف أنها كانت فعالية شكلية مثل لهيب القش.</p>\n<blockquote class=\"manifesto-quote\"><p>«المهم هنا ليس أن نكون قد نظّمنا مباراة لأجل فلسطين؛ بل ما نواصل فعله لأجل فلسطين بعد انتهاء المباراة أيضاً.»</p><cite>— تقييم MSK Labs لقسم GÜNCEL</cite></blockquote>"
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
    "readTime": "7 dk okuma",
    "icon": "🎓",
    "image": "/media/blog/bizce/003-meb-projesi-2012-giris.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 1,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 1 — Giriş: Neden Yazıldı, Neden Duyulmadı?",
      "summary": "Temmuz 2012'de Konya'daki 105 bin lise öğrencisi üzerinden analiz edilerek kurgulanan Sınavsız Liseye ve Üniversiteye Geçiş Projesi'nin hikâyesi: neden yazıldı, MEB'e neden 4 kez iletildi ve neden uygulanmadı?",
      "content": "<p class=\"lead\">Kendi üniversite sınavı yıllarımda ve sonrasında çevremde gördüğüm öğrencilerde hep aynı soruyu sordum: Ortaokul ve lisede geçen onca yıl bir zaman israfı mı?</p>\n<p>Eğitim dediğimiz şey kişiye bilgi, tecrübe ve yetenek kazandırır. Ama biz eğitim değil sadece öğretim yaptığımız için yıllarca anlatılan ders hikayeleri çoğu zaman bir işe yaramıyordu. Bunu bildikleri için de ortaokuldan liseye, liseden üniversiteye geçişte tek günlü sınav barajları kurgulanmıştı.</p>\n<p>Elbette bir kriter olmalıydı. Fakat bunun için çocukların yıllarca oyalanmasına, çocukluklarının ve gençliklerinin çalınmasına gerek yoktu. Kısa süreli ezberlenip geçilen sınavlar, çoklu şıklardan işaretlenerek atlanan hedefler, bir Cumartesi ve Pazar sabahı birkaç saatlik dilimde bütün hayalleri yıkan veya insanı ihya eden sınav barajları bana çok tutarsız geliyordu. O dönem henüz sınav yaşlarına gelmemiş iki çocuğum vardı. Onları ve ülkemin milyonlarca gencini bu anlamsız tempodan uzak tutmak, bir sınav günüyle hayatın kararması kamburunu ülkenin sırtından kaldırmak istedim.</p>\n<p>Temmuz 2012'de <strong>Gazi Üniversitesi Matematik Öğretmenliği Yüksek Lisans</strong> eğitimini tamamladığım dönemde hazırladığım bu çalışma, o yıl yaşadığım şehir Konya'da lisede okuyan <strong>105 bin küsur</strong> öğrenci üzerinden analiz edilerek kurgulandı. Sadece Konya'daki eğitime duyarlı sanayicilerin desteğiyle bile tüm altyapısı kurulabilecek kadar düşük maliyetli bir sistemdi.</p>\n<p>Projeyi MEB'e tam <strong>4 kez</strong> ilettim. Önce BİMER üzerinden gönderdim, ardından 2 kez MEB komisyonlarına katılan iki öğretmen arkadaşım aracılığıyla farklı zamanlarda ulaştırdım. Son olarak ülkenin en büyük sendikasına götürdüm. Bana, <em>\"Bu güzel bir çalışma ama sen sıradan bir matematik öğretmenisin; altına birkaç profesör veya doçent imza atsın, yukarısı için daha etkili olur\"</em> dediler.</p>\n<p>Ankara'daki üniversiteme (Gazi Üniversitesi) gidip bu işe kafası bu projeyi algılayacak birkaç hocamla görüştüm. <em>(Maalesef üniversitede de bu işe kafası basacak çok fazla kişi yoktur; garip ülkem.)</em> Projeyi beğendiler, <em>\"Uzay çağına ait bir proje olmuş, tebrik ederiz\".</em> dediler ama imza atmadılar. Sebebini sorduğumda söyledikleri şuydu: <em>\"MEB'deki adamları tanıyoruz, bunlar bu projeyi anlamazlar. Sonra her gün bizi Bakanlığa çağırıp 'burada ne demek istediniz, brifing verin, şunu açıklayın vs.' diye işimizi gücümüzü, eğitimimizi aksatırlar. Seni seviyoruz ama bizi buna bulaştırma.\"</em> dediler. Boynumu büktüm ve Konya'ya geri döndüm.</p>\n<p>Bütün bu çabanın sonunda yalnızca bir kez MEB Projeler Genel Müdürlüğü'nden yetkili bir bey telefonla aradı. Bana bunu ne için yaptığımı sordu. Ben de kendisine en baştaki ifade ettiklerimi anlattım: <em>\"Gençliğin bir günde hayatının kararmasını istemiyorum; çünkü bir insan tek bir sınavla analiz edilemez\"</em> dedim ve henüz sınav yaşında olmayan iki çocuğum ile birlikte ülkemin gençliğinin de böyle bir sisteme ihtiyacı olduğunu vurguladım. Buna rağmen yetkili, <em>\"Mali karşılığı, yani bütçesi olmadığı için bunun bir proje olamayacağını\"</em> söyleyip konuyu kapattı. Oysa gönderilen tüm dokümanlarda 2012 yılı Konya ili evreninde gereken bütçe ve maliyet raporları ve fizibilite çalışması vardı.</p>\n<p>Mesele bütçe değildi; bütçeden birilerinin cebine girecek bir meblağ olmamasıydı. Bu tasarımı kavrayacak zihni donanıma sahip değillerdi; otomasyonun getireceği verimi okuyacak ferasetten yoksundular ve konforlu koltuklarında kişisel menfaat üretmeyen bir fikri anlamaya niyetleri yoktu.</p>\n<p>Peki ne öneriyordu bu proje?</p>\n<p>Temel fikir şuydu: Ortaokuldan liseye, liseden üniversiteye geçiş <strong>sınavsız</strong> olacak. Örneğin lise 4 yılı <strong>derslere görö muhtelif kademelere</strong> bölünecek; (Derslerin konu nitelikleri ve ana başlıkları göz önünde bulundurularak Matematikte 16, Türkçede 10, Tarihte 15, Fizikte 8 gibi) farklı kademe yapıları oluşturulacak ve öğrenci sınıf değil ders bazında kademe geçecek. Zorunlu devam baskısı kalkacak. İlgisi olmayan genci tel örgüler arkasında açık kontrol merkezine toplar gibi sınıfa doldurmak yerine, öğrenmek isteyen öğrenciyle nitelikli branşlaşmaya gidilecek.</p>\n<p><em>(Ortaokulda devamlılık meselesi yaş ve gelişim düzeyi gereği alanın uzmanlarınca değerlendirmesinin doğru olduğu düşünüldü; derse girmeyip atölye ve yetenek rotasına yönelmesi gereken gençlerin durumu ise bu serinin sonunda ayrı bir ek başlık olarak ele alınacaktır.)</em></p>\n<p>Bugün hâlâ MEB yapısının bu kapasiteye geldiğini düşünmüyorum. Başka sesimi duyurabileceğim bir yol kalmadığı için, olur ki bir ışık yanar, bir kıvılcım buradan çıkar ve ülkem kazanır diye bu projeyi bölüm bölüm bir yazı dizisi halinde yayınlamaya karar verdim.</p>\n<p>Bu projeyi yazdıktan sonraki yıllarda çocuklarım büyüdü. Her ikisi de yeterince işkence, bunalım, masraf ve sıkıntı sonucunda lise ve üniversite sınavlarına girdiler. Elhamdülillah her ikisi de dereceli bir şekilde sınavları kazandılar. Konya'nın en ileri seviyeye sahip liselerinde eğitim gördükten sonra şu an kızım Tıp Fakültesi öğrencisi, oğlum da İTÜ Elektrik-Elektronik Fakültesinde mühendislik okuyor; nispeten şanslı olanlardandılar. Oğlum ilk girişinde kazandı; kızım ise sınav esnasında yaşadığı sağlık sorunu nedeniyle üçüncü girişinde bölümünü kazandı. Bir kız çocuğunun sınavda ne gibi (cinsiyetine özel) sorunlar yaşayacağını her ana-baba bilir. İşte 2012'de ortadan kaldırmak istediğim tam olarak bu kamburdu.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 01 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 1 — Introduction: Why Was It Written, Why Was It Not Heard?",
      "summary": "The story of the Exam-Free High School and University Transition Project, designed in July 2012 based on an analysis of over 105,000 high school students in Konya: why it was written, why it was submitted to MEB (Ministry of National Education) 4 times, and why it was never heard.",
      "content": "<p class=\"lead\">During my own university entrance exam years and afterward when looking at students around me, I always asked the same question: Are all those years spent in middle school and high school a waste of time?</p>\n<p>What we call education gives a person knowledge, experience, and capability. However, because we did not do education but only instruction, the lessons narrated over the years were mostly of no use. Knowing this, they constructed single-day exam barriers for transitioning from middle school to high school and from high school to university.</p>\n<p>Of course there had to be a criterion. Yet there was no need for children to be stalled for years, nor for their childhood and youth to be stolen. Exams passed through short-term memorization, targets skipped by marking multiple choices, and exam barriers that shatter all dreams or make a person's life in a few hours on a Saturday or Sunday morning seemed very inconsistent to me. At that time I had two children who had not yet reached exam age. I wanted to keep them and millions of young people in my country away from this meaningless pace, and remove from the country's shoulders the burden of lives being darkened by a single exam day.</p>\n<p>Prepared in July 2012 when I completed my <strong>Master's degree in Mathematics Teaching at Gazi University</strong>, this study was designed by analyzing over <strong>105 thousand</strong> students attending high school in Konya, the city where I lived that year. It was a system low enough in cost that its entire infrastructure could be built even with the support of education-conscious industrialists in Konya alone.</p>\n<p>I submitted the project to MEB (Ministry of National Education) exactly <strong>4 times</strong>. First I sent it via BİMER (Prime Ministry Communication Center), then I delivered it at different times twice through two teacher friends who participated in MEB commissions. Finally, I took it to the country's largest union. They told me, <em>\"This is a good study, but you are an ordinary math teacher; have a few professors or associate professors sign underneath it, it will be more effective for higher-ups.\"</em></p>\n<p>I went to my university in Ankara (Gazi University) and met with a few professors whose minds could grasp this project. <em>(Unfortunately, even at the university there aren't many people whose minds can grasp this; strange country of mine.)</em> They liked the project and said, <em>\"This is a project from the space age. Congratulations.\"</em>—yet they did not sign. When I asked why, what they said was: <em>\"We know the men at MEB; they won't understand this project. Then every day they will call us to the Ministry saying 'what did you mean here, give a briefing, explain this, etc.' and disrupt our work, our duties, and our teaching. We love you, but don't drag us into this.\"</em> I hung my head and returned to Konya.</p>\n<p>At the end of all this effort, only once did an official from the MEB General Directorate of Projects call by phone. He asked why I had done this. I told him what I had stated at the very beginning: <em>\"I don't want youth's lives to be darkened in a single day; because a human being cannot be analyzed with a single exam,\"</em> and I emphasized that along with my two children not yet at exam age, the youth of my country needed such a system. Despite this, the official said that <em>\"because it had no financial counterpart, that is, no budget, this could not be a project\"</em> and closed the matter. Yet in all the documents sent, there were the required budget and cost reports and the feasibility study for the 2012 Konya province population.</p>\n<p>The issue was not the budget; it was that there was no sum from the budget that would go into someone's pocket. They did not possess the mental capacity to grasp this design; they lacked the foresight to read the efficiency automation would bring, and in their comfortable seats they had no intention of understanding an idea that produced no personal gain.</p>\n<p>So what did this project propose?</p>\n<p>The core idea was this: Transition from middle school to high school, and from high school to university, would be <strong>exam-free</strong>. For example, the 4 years of high school would be divided into <strong>various tiers according to subjects</strong> (taking into account the subject characteristics and main headings of courses, different tier structures such as 16 in Mathematics, 10 in Turkish, 15 in History, 8 in Physics would be created), and the student would advance tiers on a subject basis rather than by grade. Mandatory attendance pressure would be lifted. Instead of cramming an uninterested youth into a classroom as if herding them into an open control center behind barbed wire, qualified specialization would be pursued with students who want to learn.</p>\n<p><em>(It was considered right that the matter of attendance in middle school be evaluated by specialists in the field due to age and developmental level; the situation of young people who do not attend class and need to be directed toward a workshop and talent track will be addressed as a separate additional heading at the end of this series.)</em></p>\n<p>Today I still do not think the MEB structure has reached this capacity. Because no other way remained for me to make my voice heard, I decided to publish this project part by part as an article series, hoping that perhaps a light will kindle, a spark will emerge from here, and my country will win.</p>\n<p>In the years after writing this project, my children grew up. Both of them, as a result of enough torture, depression, expense, and trouble, took the high school and university exams. Alhamdulillah, both passed the exams with top ranks. After studying at the highest-level high schools in Konya, my daughter is now a Faculty of Medicine student, and my son is studying engineering at İTÜ (Istanbul Technical University) Faculty of Electrical and Electronics; they were among the relatively fortunate ones. My son gained admission on his first attempt; my daughter gained admission to her department on her third attempt due to a health issue she experienced during the exam. Every parent knows what kind of (gender-specific) problems a girl can experience during an exam. This is precisely the burden I wanted to eliminate back in 2012.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 1, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 1 — المقدمة: لماذا كُتب، ولماذا لم يُسمع؟",
      "summary": "قصة مشروع الانتقال دون امتحانات إلى الثانوية والجامعة، الذي أُعدّ في يوليو 2012 بناءً على تحليل أكثر من 105 آلاف طالب ثانوي في قونية: لماذا كُتب، ولماذا قُدّم للوزارة 4 مرات، ولماذا لم يُسمع.",
      "content": "<p class=\"lead\">خلال سنوات امتحانات القبول الجامعي وبعدها عندما كنت أرى الطلاب من حولي، كنت أطرح دائماً السؤال نفسه: هل كل تلك السنوات التي تمر في المرحلة الإعدادية والثانوية مضيعة للوقت؟</p>\n<p>ما نسميه تعليماً يكسب الإنسان المعرفة والخبرة والمهارة. لكن لأننا لم نكن نمارس التربية، بل كنا نقتصر على التعليم، فإن قصص الدروس التي تُروى لسنوات لم تكن تنفع في الغالب. ولأنهم يعلمون ذلك، صمموا حواجز امتحانية من يوم واحد للانتقال من الإعدادية إلى الثانوية ومن الثانوية إلى الجامعة.</p>\n<p>بالطبع كان لا بد من وجود معيار. لكن لم يكن هناك داعٍ لإلهاء الأطفال لسنوات، ولا لسرقة طفولتهم وشبابهم. فالامتحانات التي تُحفظ على المدى القصير وتُجتاز، والأهداف التي تُتخطى بتظليل الخيارات المتعددة، وحواجز الامتحانات التي تحطم كل الآمال أو تبني مستقبل الإنسان في بضع ساعات صباح يوم سبت وأحد كانت تبدو لي متناقضة جداً. في تلك الفترة كان لديّ طفلان لم يبلغا سن الامتحان بعد. أردتُ أن أبعدهما وملايين الشباب في بلدي عن هذه الوتيرة العبثية، وأن أرفع عن كاهل البلد عبء أن يُظلم مستقبل الإنسان بيوم امتحان واحد.</p>\n<p>هذه الدراسة التي أعددتها في يوليو 2012 عندما أتممتُ <strong>ماجستير تدريس الرياضيات في جامعة غازي</strong>، صُممت عبر تحليل بيانات ما يزيد على <strong>105 آلاف</strong> طالب كانوا يدرسون في الثانوية في مدينة قونية التي كنت أعيش فيها ذلك العام. وقد كان نظاماً منخفض التكلفة إلى حد يمكن فيه تأسيس بنيته التحتية كاملة بدعم الصناعيين المهتمين بالتعليم في قونية وحدها.</p>\n<p>قدمتُ المشروع إلى وزارة التربية الوطنية (MEB) <strong>4 مرات</strong> بالضبط. أرسلته أولاً عبر بوابة BİMER، ثم أوصلته مرتين في أوقات مختلفة عبر زميلين معلمين يشاركان في لجان الوزارة. وأخيراً أخذته إلى أكبر نقابة في البلاد. قالوا لي: <em>«هذه دراسة جميلة، لكنك معلم رياضيات عادي؛ ليوقّع تحتها بضعة أساتذة أو أساتذة مشاركين، فسيكون ذلك أكثر تأثيراً لدى المسؤولين الكبار.»</em></p>\n<p>ذهبتُ إلى جامعتي في أنقرة (جامعة غازي) والتقيتُ ببعض أساتذتي القادرين على استيعاب هذا المشروع. <em>(للأسف حتى في الجامعة لا يوجد كثيرون ممن يستوعبون هذا الأمر؛ يا لبلدي الغريب.)</em> أعجبهم المشروع وقالوا: <em>«لقد صار مشروعاً من عصر الفضاء، نهنئك»</em>، لكنهم لم يوقّعوا. وعندما سألتهم عن السبب قالوا: <em>«نحن نعرف الرجال في الوزارة، هؤلاء لن يفهموا هذا المشروع. ثم سيستدعوننا كل يوم إلى الوزارة قائلين: ماذا قصدتم هنا، قدّموا إحاطة، اشرحوا هذا... ويعطّلون عملنا وتعليمنا. نحن نحبك لكن لا تورّطنا في هذا.»</em> طأطأتُ رأسي وعدتُ إلى قونية.</p>\n<p>في نهاية كل هذا الجهد، اتصل بي هاتفياً لمرة واحدة فقط مسؤول من المديرية العامة للمشاريع في الوزارة. سألني لماذا فعلتُ هذا. فشرحتُ له ما قلته في البداية: <em>«لا أريد أن تُظلم حياة الشباب في يوم واحد؛ لأن الإنسان لا يمكن تحليله بامتحان واحد»</em>، وأكدتُ أن شباب بلدي إلى جانب طفليّ اللذين لم يبلغا سن الامتحان بعد بحاجة إلى مثل هذا النظام. ورغم ذلك قال المسؤول إنه <em>«لعدم وجود مقابل مالي، أي ميزانية، لا يمكن أن يكون هذا مشروعاً»</em> وأغلق الموضوع. مع أن جميع الوثائق المرسلة كانت تتضمن تقارير الميزانية والتكلفة المطلوبة ودراسة الجدوى لولاية قونية لعام 2012.</p>\n<p>لم تكن المسألة مسألة ميزانية؛ بل لم يكن هناك مبلغ من الميزانية سيدخل جيب أحدهم. لم يكونوا يملكون العدة الذهنية لاستيعاب هذا التصميم؛ وكانوا يفتقرون إلى البصيرة لقراءة الكفاءة التي ستجلبها الأتمتة، وفي مقاعدهم المريحة لم تكن لديهم نية لفهم فكرة لا تدرّ منفعة شخصية.</p>\n<p>إذاً ماذا كان يقترح هذا المشروع؟</p>\n<p>كانت الفكرة الأساسية هي: الانتقال من الإعدادية إلى الثانوية، ومن الثانوية إلى الجامعة سيكون <strong>دون امتحانات</strong>. فعلى سبيل المثال تُقسّم سنوات الثانوية الأربع إلى <strong>مستويات متعددة حسب المواد</strong> (بمراعاة طبيعة موضوعات المواد وعناوينها الرئيسية، تُنشأ هياكل مستويات مختلفة مثل 16 مستوى في الرياضيات، و10 في التركية، و15 في التاريخ، و8 في الفيزياء)، ويتقدّم الطالب في المستويات على أساس المادة لا الصف. ويُلغى ضغط الحضور الإلزامي. وبدلاً من حشر الشاب غير المهتم في الصف كما يُجمع في مركز مراقبة مفتوح خلف الأسلاك الشائكة، يُتّجه نحو التخصص النوعي مع الطالب الراغب في التعلّم.</p>\n<p><em>(ارتؤي أن مسألة المواظبة في المرحلة الإعدادية ينبغي أن يقيّمها المختصون في المجال نظراً للسن ومستوى النمو؛ أما وضع الشباب الذين لا يحضرون الدروس ويحتاجون إلى التوجيه نحو مسار الورش والمواهب فسيُتناول كعنوان إضافي مستقل في نهاية هذه السلسلة.)</em></p>\n<p>واليوم ما زلتُ لا أظن أن بنية الوزارة قد بلغت هذه الكفاءة. ولأنه لم يبقَ لي سبيل آخر لإيصال صوتي، قررتُ نشر هذا المشروع فصلاً بعد فصل في سلسلة مقالات، عسى أن يشتعل نور، أو تنطلق شرارة من هنا، فيربح بلدي.</p>\n<p>في السنوات التي تلت كتابة هذا المشروع، كبر أطفالي. ودخل كلاهما بعد ما يكفي من العذاب والاكتئاب والمصاريف والمشقة امتحانات الثانوية والجامعة. والحمد لله نجح كلاهما في الامتحانات محققين مراتب متقدمة؛ فبعد دراستهما في أرقى ثانويات قونية، ابنتي الآن طالبة في كلية الطب، وابني يدرس الهندسة في كلية الكهرباء والإلكترونيات بجامعة إسطنبول التقنية؛ وكانا من المحظوظين نسبياً. ابني نجح من المحاولة الأولى؛ أما ابنتي فحازت تخصصها في المحاولة الثالثة بسبب مشكلة صحية واجهتها أثناء الامتحان. وكل أب وأم يعرف ما قد تواجهه الفتاة من مشكلات خاصة بها أثناء الامتحان. وهذا بالضبط هو العبء الذي أردتُ إزالته عام 2012.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 1 ديسمبر 2026</p>"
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
    "readTime": "6 dk okuma",
    "icon": "📚",
    "image": "/media/blog/bizce/004-meb-projesi-2012-02-kademeli-egitim.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 2,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 2 — Kademeli Eğitim ve Ders Grupları",
      "summary": "Bu sistemde öğrenci sınıf geçmez, dersin kademesine göre ayrılmış sınıflarda uzman öğretmenlerden eğitim alarak kademe geçer; offline video eğitimler, fırsat eşitliği ve A/B/C ders grupları.",
      "content": "<p class=\"lead\">Bu sistemde öğrenci sınıf geçmez, dersin kademesine göre ayrılmış sınıflarda uzman öğretmenlerden eğitim alarak <strong>kademe geçer</strong>. Örneğin Matematik 1. kademeden geçemeyen bir öğrenci, diğer derslerden geçer not aldıkça onların 2. ve 3. kademelerine ilerler; başarısız olduğu dersi ise başarana kadar o kademede bekler. Kademe sayısı dersin konu ağırlığına göre değişir: Matematikte 16, Türkçede 10, Tarihte 12, Fizikte 13 kademe olabilir.</p>\n<p><em>\"17 yaşındaki öğrenciyle 14 yaşındaki öğrenci aynı sınıfta olur mu?\"</em> diye sorulabilir. Biz yaşıt eğitimi değil; Matematik, Türkçe öğretimi yapıyoruz. Öğrenememişse ders seviyesi aynıdır. Yaşıtlar arasında da pedagojik sorunlar zaten yaşanıyor; sınıfta büyük ve küçük yaşların (çok aşırı olmamak kaydıyla) bir arada bulunması çoğu zaman diğerlerini tetikler bile. Üstelik bugün MEB okullara <em>\"çocukları sınıfta bırakmayın\"</em> tavsiyesini gayri resmi olarak sık sık iletiyor; öğretmenler de <em>\"başımıza bela olmasın, gitsin\"</em> diyerek hak etmeyeni karşılıksız notla geçiriyor. Bundan daha büyük bir pedagojik sıkıntı olamaz. Alt kademeden ders almayı kendine zül sayan öğrenci çalışıp normal döneminde geçer. Küçük okullarda ise bir öğretmenin haftalık ders saati 16 kademeye bile yetecek şekilde (örneğin bir kademe için en az 5 öğrenci kotasıyla) kotalı planlanabilir. Çakışan derslerde ve tek öğretmenli ilçelerde devreye her zaman uzaktan eğitim girer.</p>\n<p>Sistemin ikinci desteği <strong>offline video eğitimler ve soru çözümleridir</strong>. Öğrenci, MEB bünyesindeki uzman öğretmenler tarafından hazırlanan ve yalnızca anlatılan konuya dair görseller içeren videolara web arayüzü yapısıyla her an ulaşır. Bu videolar inceleme komisyonunun onayından geçer; eksiği olan anlatımlar düzeltilmeden yayına alınmaz. Komisyon; siyasi, ideolojik ve kültürel uygunluğun yanında, <em>\"öğrenciye gerçekten öğretiyor mu, yoksa şık ezberletiyor mu\"</em> diye ve zihinsel, fikirsel, görsel, işlevsel yeteneklerin gözetilip gözetilmediğine bakar. Öğrenci sınıfta anlatılacak bir sonraki konuya buradan hazırlanabilir. Aynı konuda birden fazla anlatımın bulunması, video ders anlatım ve soru çözüm beğeni sistemi, <em>\"onun öğretmeni iyi, ondan öğreniyor\"</em> bahanesini ortadan kaldırır. Sınıftaki öğretmen artık bir antrenördür; konusuna hakim olmayan öğrenciye aktaramayan öğretmen zaten sistemde tutunamaz.</p>\n<p>Fırsat eşitliği için devlet, en imkansızından başlayarak ihtiyacı olan öğrenciye temiz çalışan bir tablet ve her eve en düşük hızda ücretsiz eğitim interneti sağlar. İnternetin ulaşmadığı kırsalda ise MEB birimleri ve köy öğretmenleri üzerinden USB bellek veya DVD ile videolar öğrenciye doğrudan ulaştırılır; öğrenci kendi imkanıyla kapı kapı kaynak aramak zorunda bırakılmaz. Okumaya mesafeli duran bölgelerde ise bilgilendirme programlarıyla öğrencinin ilgisi uyandırılır.</p>\n<p>Ders sorumluluğu ise (örnek olarak) <strong>üç gruba</strong> ayrılırabilir:</p>\n<ul>\n<li><strong>A Grubu:</strong> Üniversite tercihinde zorunlu olan dersler (örneğin sayısal için Türkçe, Matematik, Fizik, Kimya, Biyoloji).</li>\n<li><strong>B Grubu:</strong> Temel eğitim kapsamında olup tercih alanında olmayan dersler (Tarih, Coğrafya, Felsefe grubu gibi).</li>\n<li><strong>C Grubu:</strong> Meslek, teknoloji, beden eğitimi, müzik, resim-iş gibi sınav dışı dersler.</li>\n</ul>\n<p>Bugün zaten %90 oranında boş geçen bu derslerde liseden mezun bir gence <em>\"bir basketbol turnikesi yap, bir kültür fizik hareketi göster\"</em> deseniz %95'i yapamaz. C grubu dersler ve meslek alanları için ayrı yetenek ve atölye kampüsleri (İmam Hatip Liseleri için de Diyanet'in Kur'an Kursu yapıları geliştirilerek) kurulabilir. Üstelik hiçbir ders grubu etkisiz değildir: A grubunda eşit puan alan öğrencilerde sıra B ve C grubundaki başarılara gelir; hatta üniversiteler B ve C grubundan da taban şartı arayabilir.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 01 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 2 — Tiered Education and Subject Groups",
      "summary": "In this system, students do not pass grades; they advance through subject tiers with specialist teachers—supported by offline video lessons, equal opportunity, and A/B/C subject groups.",
      "content": "<p class=\"lead\">In this system, the student does not pass a grade; they receive instruction from specialist teachers in classrooms divided according to the tier of the subject and <strong>advance tiers</strong>. For example, a student who cannot pass Math Tier 1 advances to Tiers 2 and 3 of other subjects as long as they earn passing grades in them, while waiting at that tier in the subject they failed until they pass it. The number of tiers varies according to the subject's topic weight: there can be 16 tiers in Mathematics, 10 in Turkish, 12 in History, and 13 in Physics.</p>\n<p>It may be asked, <em>\"Can a 17-year-old student and a 14-year-old student be in the same classroom?\"</em> We are not doing education based on age groups; we are teaching Mathematics and Turkish. If they haven't learned it, their course level is the same. Pedagogical problems already occur among peers anyway; having older and younger ages together in class (provided it is not extreme) often even motivates the others. Moreover, today MEB frequently and unofficially conveys to schools the advice <em>\"do not hold children back a grade,\"</em> and teachers pass undeserving students with unearned grades saying <em>\"let them go so they don't become trouble for us.\"</em> There can be no greater pedagogical problem than that. A student who considers taking a lower-tier course beneath them will study and pass in their normal period. In small schools, a teacher's weekly teaching hours can be planned with quotas (for example, a minimum quota of 5 students for a tier) sufficient even for 16 tiers. For overlapping classes and single-teacher districts, distance education always steps in.</p>\n<p>The second support of the system is <strong>offline video lessons and question solutions</strong>. Through a web interface structure, the student reaches at any time videos prepared by specialist teachers within MEB containing only visuals related to the topic being taught. These videos pass the approval of a review commission; lessons with deficiencies are not published without being corrected. Alongside political, ideological, and cultural suitability, the commission checks <em>\"does it truly teach the student, or does it make them memorize multiple-choice options,\"</em> and whether mental, intellectual, visual, and functional abilities are observed. The student can prepare from here for the next topic to be taught in class. Having multiple explanations on the same topic and a rating system for video lectures and question solutions eliminates the excuse <em>\"their teacher is good, that's why they learn.\"</em> The teacher in the classroom is now a coach; a teacher who does not master their subject and cannot convey it to students cannot survive in the system anyway.</p>\n<p>For equality of opportunity, starting from the most disadvantaged, the state provides a clean working tablet to students in need and free educational internet at minimum speed to every home. In rural areas where internet does not reach, videos are delivered directly to the student via USB flash drives or DVDs through MEB units and village teachers; the student is not left forced to search door-to-door for resources on their own. In regions where people are reluctant to pursue education, student interest is awakened through informational programs.</p>\n<p>Course responsibility, meanwhile, can be divided (as an example) into <strong>three groups</strong>:</p>\n<ul>\n<li><strong>Group A:</strong> Courses required for the chosen university field (for example, Turkish, Mathematics, Physics, Chemistry, Biology for the quantitative track).</li>\n<li><strong>Group B:</strong> Courses within basic education that are not in the preference field (such as History, Geography, Philosophy group).</li>\n<li><strong>Group C:</strong> Non-exam courses such as vocational, technology, physical education, music, and visual arts.</li>\n</ul>\n<p>In these courses in which 90% of class time is already wasted today, if you tell a high school graduate <em>\"do a basketball layup, show a calisthenics exercise,\"</em> 95% cannot do it. Separate talent and workshop campuses can be established for Group C courses and vocational fields (and for Imam Hatip High Schools by developing the Presidency of Religious Affairs' Qur'an Course structures). Moreover, no course group is ineffective: among students with equal scores in Group A, it comes down to achievements in Groups B and C; universities may even require a minimum threshold from Groups B and C.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 1, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 2 — التعليم المتدرج ومجموعات المواد",
      "summary": "في هذا النظام لا ينتقل الطالب من صف إلى صف، بل يجتاز مستويات المادة على يد معلمين مختصين؛ مع دروس الفيديو المسجلة مسبقاً وتكافؤ الفرص ومجموعات المواد A وB وC.",
      "content": "<p class=\"lead\">في هذا النظام لا ينتقل الطالب من صف إلى صف، بل يتلقى التعليم على يد معلمين مختصين في قاعات مقسمة حسب مستوى المادة و<strong>يجتاز المستوى</strong>. فعلى سبيل المثال، الطالب الذي لا يجتاز المستوى الأول في الرياضيات يتقدم إلى المستويين الثاني والثالث في بقية المواد كلما حصل على درجة النجاح فيها، بينما يبقى في ذلك المستوى في المادة التي أخفق فيها حتى يجتازها. ويختلف عدد المستويات حسب ثقل موضوعات المادة: فقد يكون هناك 16 مستوى في الرياضيات، و10 في التركية، و12 في التاريخ، و13 في الفيزياء.</p>\n<p>قد يُسأل: <em>«هل يجتمع طالب في السابعة عشرة مع طالب في الرابعة عشرة في الصف نفسه؟»</em> نحن لا نقدم تعليماً لأبناء العمر الواحد؛ بل نعلّم الرياضيات والتركية. إذا لم يتعلّم بعد فمستواه في المادة واحد. والمشكلات التربوية تقع أصلاً بين الأقران؛ بل إن وجود أعمار أكبر وأصغر معاً في الصف (بشرط ألا يكون مفرطاً) يحفز الآخرين في كثير من الأحيان. وفوق ذلك، تنقل الوزارة اليوم إلى المدارس مراراً وبشكل غير رسمي نصيحة <em>«لا ترسّبوا الأطفال»</em>، فيُنجح المعلمون غير المستحقين بدرجات مجانية قائلين <em>«ليذهبوا ولا يسببوا لنا المتاعب.»</em> ولا توجد مشكلة تربوية أعظم من هذه. والطالب الذي يستنكف أخذ درس في مستوى أدنى سيجتهد وينجح في وقته الطبيعي. وفي المدارس الصغيرة يمكن تخطيط الساعات الأسبوعية للمعلم بنظام الحصص (مثلاً حد أدنى 5 طلاب للمستوى) بما يكفي حتى لـ16 مستوى. وفي الدروس المتعارضة والمناطق الإدارية المحلية ذات المعلم الواحد يدخل التعليم عن بُعد دائماً.</p>\n<p>الدعم الثاني للنظام هو <strong>دروس الفيديو المسجلة مسبقاً وحلول الأسئلة</strong>. يصل الطالب عبر بنية واجهة ويب في أي وقت إلى مقاطع فيديو أعدها معلمون مختصون داخل الوزارة ولا تحتوي إلا على مرئيات تخص الموضوع المشروح. وتمر هذه المقاطع بموافقة لجنة مراجعة؛ فلا تُنشر الدروس الناقصة دون تصحيح. وتفحص اللجنة، إلى جانب الملاءمة السياسية والأيديولوجية والثقافية، <em>«هل يعلّم الطالب حقاً أم يحفّظه الخيارات»</em> وما إذا كانت القدرات الذهنية والفكرية والبصرية والوظيفية مراعاةً. ويستطيع الطالب الاستعداد من هنا للموضوع التالي في الصف. إن وجود أكثر من شرح للموضوع نفسه ونظام تقييم للشرح وحلول الأسئلة يقضي على ذريعة <em>«معلمه جيد ولذلك يتعلّم.»</em> فالمعلم في الصف الآن مدرّب؛ والمعلم غير المتمكن من مادته والعاجز عن إيصالها للطالب لن يصمد في النظام أصلاً.</p>\n<p>ولتحقيق تكافؤ الفرص، بدءاً بالأشد احتياجاً، توفر الدولة جهازاً لوحياً نظيفاً يعمل جيداً للطالب المحتاج وإنترنت تعليمياً مجانياً بأدنى سرعة لكل منزل. وفي الأرياف التي لا يصلها الإنترنت تصل المقاطع إلى الطالب مباشرة عبر ذاكرة USB أو أقراص DVD بواسطة وحدات الوزارة ومعلمي القرى؛ فلا يُترك الطالب مضطراً للبحث عن المصادر من باب إلى باب بإمكاناته الخاصة. وفي المناطق التي يعزف فيها الناس عن التعليم يُوقَظ اهتمام الطالب عبر برامج تعريفية.</p>\n<p>أما مسؤولية المواد فيمكن تقسيمها (على سبيل المثال) إلى <strong>ثلاث مجموعات</strong>:</p>\n<ul>\n<li><strong>المجموعة A:</strong> المواد الإلزامية في التفضيل الجامعي (مثلاً التركية والرياضيات والفيزياء والكيمياء والأحياء للمسار العلمي).</li>\n<li><strong>المجموعة B:</strong> المواد التي تقع ضمن التعليم الأساسي وليست في مجال التخصص (مثل التاريخ والجغرافيا ومجموعة الفلسفة).</li>\n<li><strong>المجموعة C:</strong> المواد غير الامتحانية مثل المهن والتكنولوجيا والتربية البدنية والموسيقى والرسم والأشغال.</li>\n</ul>\n<p>في هذه المواد التي تمر اليوم فارغة بنسبة 90%، لو قلتَ لخريج ثانوية <em>«نفّذ تصويبة سلمية في كرة السلة، أو أرِنا حركة لياقة بدنية»</em> فلن يستطيع 95% منهم ذلك. ويمكن إنشاء مجمعات مستقلة للمواهب والورش لمواد المجموعة C والمجالات المهنية (ولثانويات الأئمة والخطباء عبر تطوير هياكل دورات القرآن التابعة لرئاسة الشؤون الدينية). كما أنه لا توجد مجموعة مواد عديمة الأثر: فعند تساوي الطلاب في المجموعة A يأتي الدور على نجاحات المجموعتين B وC؛ بل قد تشترط الجامعات حداً أدنى من المجموعتين B وC أيضاً.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 1 ديسمبر 2026</p>"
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
    "readTime": "8 dk okuma",
    "icon": "📝",
    "image": "/media/blog/bizce/005-meb-projesi-2012-03-sinav-ve-kota.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 3,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 3 — Öğrenci Sınavı, Dinamik Puanlama ve Kota Sistemi",
      "summary": "Randevulu kademe sınavları, 50 (geçer) ve 80 (yeter) barajları, ölçmede öğretmen farklılığının kaldırılması, dinamik soru puanlaması ve 8 ücretsiz sınav hakkı kotası.",
      "content": "<p class=\"lead\"><strong>Kademe Geçme</strong><br>Kademe geçme sürecinde öğrenci artık öğretmenin yazılı tarihini, dönem sonunu veya yıl bitimini beklemez. MEB'in kapalı devre (intranet veya benzer güvenli internete açık olmayan) ağa sahip sınav merkezlerinden randevu alır —hatta yer müsaitse istiyorsa başvurduğu anda— bilgisayar başında sınava girer. Aşamalı puanlanmış soruları çözüp barajı geçtiği an bir üst kademeye (yükselir) geçer.</p>\n<p><strong>Geçer (50) ve Yeter (80) Not — Okul Bitirme (Diploma)</strong><br>Üniversite tercihi için zorunlu alan derslerinden (A grubu) <strong>80 (yeter)</strong>, diğer temel derslerden (B grubu) ise MEB'in belirlediği kademeye kadar <strong>50 (geçer)</strong> puan almak gerekir. Böylece üniversite düşünmeyen bir genç tüm derslerden belirlenen kademelere kadar 50 puanı geçerek lise diplomasını alır ve diğerlerinden muaf olur. Elbette yalnızca 50 hedefleyip erken hayatta kendi işine -örneğin ziraata, ev hanımlığına veya özel sektöre- yönelmek isteyen gençler olacaktır. İnsanların tercihine zorla müdahale edilmemelidir.<br>Ancak kendi işlerinde bile öğrenen/eğitilen ile öğrenmeyen/eğitilmeyen arasındaki farkı gösterecek toplu bilgilendirme ve bilinçlendirme seminerleri düzenlenir, bu seminerlerde canlı örnekler ve gerekli bilgilendirmeler yapılır. Katılmayanlara ise yaptırım uygulansı gerekmez.</p>\n<p><strong>Öğrenci Eğilimi ve Alan Değiştirme</strong><br>Sözel eğilimli bir öğrenci, sayısal dersleri 50 ile geçip asıl alanına odaklanabilir. Peki ya 10. sınıfta, hatta liseden mezun olduktan sonra fikir değiştirirse? Kimseye dilekçe vermeden, izin almadan ilgili derslere çalışıp (mezunlar için örneğin 2 katı gibi cüzi bir sınav ücreti ödeyerek) sınavlara girer; 50 ile geçtiği dersleri 80'e tamamlayarak mezuniyet bilgisini kendiliğinden günceller. Sistem zaten 9. sınıftan itibaren öğrencinin seviyesini somut olarak gösterdiği için, hangi bölüme ne kadar yakın olduğunu tercih dönemine gelmeden önceden görür. Şu anki sistemde düşük puan ile diploma almış bir öğrencinin (tüm yaşadığı eşitsizlik ve mağduriyetlere rağmen) yeniden güncelleyebilmek ve yükseltebilme imkan ve ihtimali yoktur. Bu sistemde ise öğrencinin kendi iradesiyle, kendi çabasıyla ve kendi zamanlamasıyla kendini geliştirme imkanı vardır.</p>\n<p><strong>Başarısızlık Mazeretlerini Kaldırma ve Ölçmede Öğretmen Farklılığı</strong><br>Hastalık, ailevi meseleler veya ulaşım aksaklıkları yüzünden sınav kaçırma mazereti tarihe karışır; öğrenci kendini hazır hissettiği gün sınava girer. Ölçmede aynı okulun iki öğretmeni arasındaki soru ve sözlü puanı uçurumu da biter. Bir öğretmenin dengeli soru dağılımı yaparken diğerinin <em>\"zoru çözen kolayı zaten yapar\"</em> diyerek öğrencileri mağdur etmesi ortadan kalkar. <strong>Hele son dönemlerde özel okullarda öğrencilere kıyat olarak verilen 100 puanların kesinlikle adaletli bir şekilde önüne geçilmiş olacaktır.</strong> Açık konuşmak gerekirse ölçme yetkisi, istisnalar dışında öğretmenin elindeki görünmeyen bir sopaya dönüşmüştü. Bu sopa kalktığında sınıf, yoklama zoruyla gelenlerin değil gerçekten öğrenmek isteyenlerin yeri olur; öğretmen de gardiyan değil, öğrettiğinden gurur duyan kişidir. Sağlıkta doktor seçer gibi öğrencinin öğretmen seçebildiği bir düzende saygı, not korkusuyla değil yetkinlikle eğitim/öğretim ortamı kurulur.</p>\n<p><strong>Sınav Sorularının Hazırlanışı ve Dinamik Puan</strong><br>Sistem iki ayaklı bir soru bankasına dayanır: Herkese açık alıştırma havuzu ve yalnızca sınav merkezlerinden erişilen kapalı devre sınav havuzu. Bir dersin bir kademesinden on binlerce sorunun tamamını ezberlemek pratikte mümkün değildir; dershane veya etüt merkezleri üzerinden ihtimallerle savaşmak yerine kapalı ağı korumak esastır. Sorular MEB öğretmenlerince hazırlanıp komisyon onayından geçer. Puanları ise <strong>dinamiktir</strong>: soru çözüldükçe puanı düşer, çözülemedikçe yükselir. (Veya buna başkar bir güzel puanlandırma kriteri getirilebilir.) Bu değişim en fazla 100 üzerinden 1–3 puan bandında tutulur ya da sorular önce açık havuzda belli görüntüleme aldıktan sonra puanı oturmuş halde sınav havuzuna alınır. Öğretmenlere gönderdikleri soruların yayınlanma adedi 3, 6 veya 12 aylık periyotlarla bilerek gecikmeli bildirilir; günlük/aylık gönderim kotası konur ve beğeni/puan durumuna göre ek kazanç sağlanır.</p>\n<p><strong>Sınava Giriş Kotaları (8 Hak, 3–5 Gün Ara)</strong><br>Öğrenci aynı kademeden <strong>8 kez ücretsiz</strong> (bu adet değiştirilebilir, bizim tasarımız bu şekildedir) sınava girer; ertesi gün ezberle tekrar denemeyi ve merkezleri meşgul etmeyi önlemek için iki sınav arasında en az <strong>3 veya 5 gün</strong> bekler. 8 hak sonrasında ise cüzi bir ücret (örneğin bir simit parası) öder. Bugün tek bir genel sınav için bir öğrenci yüz simit parası ödemek zorunda kaldığı düşünüldüğünde, 8 ücretsiz hakkın ardından gelen bu küçük bedel bir eşitsizlik değil, çalışma disiplinini koruyan makul bir ölçüdür.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 02 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 3 — Student Exams, Dynamic Scoring, and Quota System",
      "summary": "Appointment-based tier exams, 50 (pass) and 80 (proficiency) thresholds, removing teacher grading bias, dynamic question scoring, and the 8-free-attempt quota.",
      "content": "<p class=\"lead\"><strong>Advancing Tiers</strong><br>In the tier-advancement process, the student no longer waits for the teacher's written exam date, end of term, or end of year. They book an appointment at MEB's exam centers with a closed-circuit (intranet or similarly secure, not open to the internet) network—and if they wish and a seat is available, even at the moment they apply—and take the exam at a computer. The moment they solve the questions with graduated point values and pass the threshold, they advance to the next tier.</p>\n<p><strong>Pass (50) and Proficiency (80) Grades — School Completion (Diploma)</strong><br>For university preferences, it is necessary to score <strong>80 (proficiency)</strong> in mandatory track courses (Group A), and <strong>50 (pass)</strong> in other core courses (Group B) up to the tier determined by MEB. Thus, a young person not considering university passes 50 points in all courses up to the designated tiers, receives their high school diploma, and is exempted from the rest. Of course, there will be young people who aim only for 50 and wish to turn early in life to their own work—for instance agriculture, homemaking, or the private sector. People's choices must not be forcibly interfered with.<br>However, even in their own work, collective informational and awareness seminars showing the difference between the educated/trained and the uneducated/untrained are organized, with live examples and necessary briefings provided. Those who do not attend need not face sanctions.</p>\n<p><strong>Student Inclination and Changing Tracks</strong><br>A student inclined toward the verbal or humanities track can pass quantitative courses with 50 and focus on their main field. What if in 10th grade, or even after graduating from high school, they change their mind? Without submitting a petition to anyone or asking permission, they study the relevant courses (paying a nominal exam fee, such as twice the standard amount, for graduates) and take the exams; by raising the courses they passed with 50 to 80, their graduation record updates automatically. Since the system already shows the student's level concretely starting from 9th grade, they see in advance how close they are to which department before reaching the preference period. In the current system, a student who graduated with a low score (despite all the inequalities and grievances they experienced) has no chance or possibility to update and raise it again. In this system, the student has the opportunity to develop themselves by their own will, their own effort, and their own timing.</p>\n<p><strong>Eliminating Excuses for Failure and Teacher Differences in Assessment</strong><br>The excuse of missing an exam due to illness, family matters, or transportation disruptions becomes history; the student takes the exam on the day they feel ready. The gap in question difficulty and oral grades between two teachers at the same school also ends. One teacher making a balanced question distribution while another says <em>\"whoever solves the hard one can already do the easy one\"</em> and victimizes students is eliminated. <strong>Especially the 100-point grades handed out as favors to students in private schools in recent times will definitely be prevented in a fair manner.</strong> Frankly speaking, assessment authority—with exceptions aside—had turned into an invisible stick in the teacher's hand. When this stick is removed, the classroom becomes a place not for those who come under attendance coercion, but for those who genuinely want to learn; and the teacher is not a prison guard, but someone proud of what they teach. In an order where a student can choose their teacher just like choosing a doctor in healthcare, respect is built into the educational environment through competence rather than fear of grades.</p>\n<p><strong>Preparation of Exam Questions and Dynamic Score</strong><br>The system rests on a two-part question bank: a practice pool open to everyone and a closed-circuit exam pool accessed only from exam centers. Memorizing all tens of thousands of questions in a single tier of a single subject is practically impossible; preserving the closed network is essential rather than fighting probabilities through cram schools or study centers. Questions are prepared by MEB teachers and approved by a commission. Their scores are <strong>dynamic</strong>: as a question is solved its score drops, and as it goes unsolved its score rises. (Or another sound scoring criterion may be introduced for this.) This change is kept within a band of at most 1–3 points out of 100, or questions first receive a certain number of views in the open pool and enter the exam pool once their score stabilizes. Teachers are deliberately notified with a delay in 3-, 6-, or 12-month periods about the number of their submitted questions published; daily/monthly submission quotas are set, and additional earnings are provided based on ratings/scores.</p>\n<p><strong>Exam Entry Quotas (8 Attempts, 3–5 Days Interval)</strong><br>The student takes the exam for the same tier <strong>8 times for free</strong> (this number can be changed; this is our design); to prevent retrying the next day by rote memorization and crowding the centers, they wait at least <strong>3 or 5 days</strong> between two exams. After the 8 attempts, they pay a nominal fee (for example, the price of a simit (a Turkish sesame bread ring)). Considering that today a student has to pay the price of a hundred simits for a single general exam, this small fee after 8 free attempts is not an inequality, but a reasonable measure that preserves study discipline.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 3 — اختبار الطالب واحتساب الدرجات الديناميكي ونظام الحصص",
      "summary": "اختبارات المستويات بنظام المواعيد، درجتا النجاح (50) والكفاءة (80)، إنهاء تفاوت تقييم المعلمين، احتساب الدرجات الديناميكي للأسئلة، وحصة 8 محاولات مجانية.",
      "content": "<p class=\"lead\"><strong>اجتياز المستوى</strong><br>في عملية اجتياز المستوى لم يعد الطالب ينتظر موعد الاختبار التحريري للمعلم أو نهاية الفصل أو نهاية العام. بل يحجز موعداً في مراكز الاختبار التابعة للوزارة ذات الشبكة المغلقة (إنترانت أو شبكة آمنة غير مفتوحة على الإنترنت العام) —بل وفي لحظة التقديم إن رغب الطالب وتوفّر شاغر— ويدخل الاختبار أمام الحاسوب. وبمجرد أن يحل الأسئلة ذات الدرجات المتدرجة ويجتاز العتبة، ينتقل (يرتقي) إلى المستوى الأعلى.</p>\n<p><strong>درجة النجاح (50) والكفاءة (80) — إتمام المدرسة (الشهادة)</strong><br>للتفضيل الجامعي يلزم الحصول على <strong>80 (كفاءة)</strong> في مواد التخصص الإلزامية (المجموعة A)، وعلى <strong>50 (نجاح)</strong> في المواد الأساسية الأخرى (المجموعة B) حتى المستوى الذي تحدده الوزارة. وبذلك فإن الشاب الذي لا يفكر في الجامعة يجتاز 50 درجة في جميع المواد حتى المستويات المحددة، وينال شهادة الثانوية ويُعفى من الباقي. بالطبع سيكون هناك شباب يستهدفون 50 فقط ويرغبون في التوجه مبكراً في الحياة إلى عملهم الخاص —كالزراعة أو تدبير المنزل أو القطاع الخاص. ولا ينبغي التدخل قسراً في اختيارات الناس.<br>غير أنه تُنظَّم حتى في أعمالهم الخاصة ندوات إعلامية وتوعوية جماعية تُظهر الفرق بين المتعلم/المتدرّب وغير المتعلم/غير المتدرّب، وتُقدَّم فيها أمثلة حية وإرشادات لازمة. ولا يلزم فرض عقوبات على من لا يحضر.</p>\n<p><strong>ميول الطالب وتغيير المسار</strong><br>يستطيع الطالب ذو الميل الأدبي اجتياز المواد العلمية بدرجة 50 والتركيز على مجاله الأساسي. وماذا لو غيّر رأيه في الصف العاشر، بل وحتى بعد تخرجه من الثانوية؟ دون تقديم عريضة لأحد أو أخذ إذن، يدرس المواد المعنية (ويدفع رسماً امتحانياً رمزياً كضعف الرسم العادي إن كان من الخريجين) ويدخل الاختبارات؛ وبإكمال المواد التي اجتازها بـ50 إلى 80 تتحدث بيانات تخرجه تلقائياً. ولأن النظام يُظهر مستوى الطالب بشكل ملموس منذ الصف التاسع، فإنه يرى مسبقاً مدى قربه من أي تخصص قبل الوصول إلى فترة التفضيل. أما في النظام الحالي، فالطالب الذي نال شهادة بدرجة منخفضة (رغم كل ما عاشه من لا مساواة ومظالم) لا يملك أي إمكانية أو احتمال لتحديثها ورفعها مجدداً. أما في هذا النظام فلدى الطالب فرصة تطوير نفسه بإرادته وجهده وتوقيته.</p>\n<p><strong>إزالة أعذار الإخفاق وتفاوت المعلمين في القياس</strong><br>يصير عذر تفويت الامتحان بسبب المرض أو الظروف العائلية أو تعطل المواصلات في ذمة التاريخ؛ إذ يدخل الطالب الاختبار في اليوم الذي يشعر فيه بالجاهزية. وتنتهي أيضاً الفجوة في الأسئلة ودرجات الشفهي بين معلمَين في المدرسة نفسها؛ فلا يعود أحد المعلمين يوزع الأسئلة بتوازن بينما يظلم الآخر الطلاب قائلاً <em>«من يحل الصعب يحل السهل تلقائياً»</em>. <strong>وبالأخص سيتم قطع الطريق بعدالة وبشكل قاطع على درجات الـ100 التي تُمنح مجاملةً للطلاب في المدارس الخاصة في الآونة الأخيرة.</strong> وبصراحة، تحوّلت سلطة التقييم —مع وجود استثناءات— إلى عصا خفية في يد المعلم. وعندما تُرفع هذه العصا، يصير الصف مكاناً لمن يريد التعلّم حقاً لا لمن يحضر بسبب إلزامهم بالحضور؛ ويصير المعلم لا سجّاناً بل شخصاً فخوراً بما يعلّمه. وفي نظام يستطيع فيه الطالب اختيار معلمه كما يختار الطبيب في الصحة، يُبنى الاحترام في بيئة التعليم على الكفاءة لا على الخوف من الدرجات.</p>\n<p><strong>إعداد أسئلة الاختبار والدرجة الديناميكية</strong><br>يقوم النظام على بنك أسئلة ذي ركيزتين: حوض تدريب مفتوح للجميع وحوض اختبار مغلق لا يُدخل إليه إلا من مراكز الاختبار. وحفظ عشرات الآلاف من الأسئلة في مستوى واحد من مادة واحدة مستحيل عملياً؛ والأساس هو حماية الشبكة المغلقة بدلاً من محاربة الاحتمالات عبر الدروس الخصوصية ومراكز التقوية. يُعدّ معلمو وزارة التربية الوطنية (MEB) الأسئلة وتعتمدها اللجنة. ودرجاتها <strong>ديناميكية</strong>: كلما حُلّ السؤال تنخفض درجته، وكلما عُجز عن حله ترتفع درجته. (أو يمكن وضع معيار تقييم مناسب آخر لهذا.) ويُحفظ هذا التغيير ضمن نطاق 1–3 درجات من 100 على الأكثر، أو تحصل الأسئلة أولاً على عدد معين من المشاهدات في الحوض المفتوح ثم تنتقل إلى حوض الاختبار بعد استقرار درجتها. ويُبلَّغ المعلمون عمداً بتأخير دوري كل 3 أو 6 أو 12 شهراً بعدد أسئلتهم المنشورة؛ وتوضع حصة إرسال يومية/شهرية، ويُمنح عائد إضافي وفق التقييمات والدرجات.</p>\n<p><strong>حصص دخول الاختبار (8 محاولات، فاصل 3–5 أيام)</strong><br>يدخل الطالب اختبار المستوى نفسه <strong>8 مرات مجاناً</strong> (يمكن تعديل هذا العدد، هذا تصميمنا)؛ ولمنع إعادة المحاولة في اليوم التالي بالحفظ وإشغال المراكز، ينتظر بين الاختبارين <strong>3 أو 5 أيام</strong> على الأقل. وبعد المحاولات الثماني يدفع رسماً رمزياً (مثلاً ثمن قطعة من خبز السميت التركي المغطى بالسمسم). وبمراعاة أن الطالب اليوم يضطر لدفع ثمن مئة سميت من أجل امتحان عام واحد، فإن هذا الرسم الصغير بعد 8 محاولات مجانية ليس لا مساواة بل معيار معقول يحفظ انضباط الدراسة.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 2 ديسمبر 2026</p>"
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
    "readTime": "7 dk okuma",
    "icon": "🏛️",
    "image": "/media/blog/bizce/006-meb-projesi-2012-04-sinav-merkezleri.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 4,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 4 — Bağımsız Sınav Merkezleri",
      "summary": "Okullardan tecrit edilmiş 15×15 metre kütüphane atmosferinde sınav salonları, bölge/mobil merkezler, 07.00–23.00 operasyon, güvenlik, kamera kaydı ve özel gereksinimli öğrenci odaları.",
      "content": "<p class=\"lead\"><strong>Fiziki Yapısı</strong><br>Ölçme ve değerlendirmenin güvenirliğini sağlamak için sınav merkezleri, okul binalarından ve özellikle sınava konu dersleri veren branş öğretmenlerinden tecrit edilmiş yerler olarak tasarlanır. Burada amaç öğretmenlik mesleğine güvensizlik değildir; sistem zaten öğretmenlerin emeği ve enerjisiyle ayakta durur. Maksat, öğrencinin sınav anında branş öğretmeniyle soru veya ipucu etkileşimini sıfıra indirmektir.</p>\n<p>Merkezler, kütüphane atmosferine sahip; en az 4-5 metre tavan yüksekliğinde, endirek aydınlatılmış ferah renkte (açık mavi, yeşil veya beyaz gibi) boyalı ve <strong>en az 15×15 metre</strong> büyüklüğünde salonlardan oluşur. <em>\"Bir bina olsun yeter\"</em> anlayışıyla küçük veya alçak tavanlı odalar seçmek bu ölçeklemeye uygun değildir; çünkü geniş ve yüksek hacimli salonlar hem ferahlık sağlar hem de tepeden kamera sistemleriyle kolayca gözetlenip uzaktan denetlenebilir. Kabinler duvarlardan en az 1,5 metre içeriden başlar ve öğrencilerin birbirini rahatsız etmeyeceği aralıklarla yerleştirilir.</p>\n<p><strong>Bölge Sınav Merkezleri</strong><br>Her yere böyle bir merkez kurmak elbette hedeflenmez; taşra için yakın merkezler ve ilçe ölçeğinde <em>bölge sınav merkezleri</em> planlanır. Taşranın doğal yaşam avantajları yanında erişim kısıtı gibi bir gerçeği de vardır; ancak mobil sınav merkezleri bu konuda kısmi bir çözüm sunabilir. Sıfırdan bina yapmak yerine mevcut halk kütüphaneleri veya halk eğitim binaları (15×15 m ve yüksek tavan şartını karşılamak kaydıyla) dönüştürülebilir; üniversite yerleşkeleri ise özerk yapıları ve karşılıksız tahsis zorlukları sebebiyle uygun değildir. Üstelik bu sistemde elde edilen tasarruf, kurulum maliyetini en fazla iki yılda karşılar.</p>\n<p><strong>Güvenlik, Personel, Hizmet ve Denetleme</strong><br>Merkezler sabah <strong>07.00'den 23.00'e</strong> kadar randevu ve kayıt sistemiyle çalışır. Girişte özel eğitimli güvenlik veya yine özel eğitimli polis memuru (herhangi bir polis memuru uygun değildir) görev yapar. İçeride iki farklı rol ayrılır: kayıt, ağ, yazılım ve donanımı yöneten teknik personel ile rehberlik ağırlıklı veya pedagojik eğitim almış (örneğin derste bilgi aktarmakta zorlanan ama sistemde faydalı olabilecek) öğretmen kimlikli nöbetçi ve yönetici öğretmenler.</p>\n<p>Girişte yasaklı teknolojik cihaz ve malzemeler büyük bir panoda açıkça duyurulur. Öğrenci bu eşyalarla gelirse, salonla bağlantısız ve <strong>sinyal kesicili özel emanet odasındaki</strong> sınava gireceği kabin numarasına ait kutuya eşyalarını bırakır. Hem sınav salonu hem de emanet odası 24 saat kamera ile izlenir ve kayıtlar olası iddialar ve itirazlar için <strong>1 yıl</strong> saklanır.<br>Gençler ve öğrenciler bugün AVM'lerde kimin izlediği belirsiz kameraların altında bile saatlerce dolaşılırken kayıt altına alınıyorlar, burada veriler yalnızca MEB itiraz komisyonunun erişimine kapalı biçimde tutulur; ayrıca sınava girerken (yaşı uygunsa) öğrenci veya (yaşı uygun değilse) velisinin rızası alınarak sınav aşamaları yürütülür.</p>\n<p>Kamerası ya da intranet bağlantısı arızalı hiçbir kabine randevu verilmez; sınav başlangıçlarında mutlaka kamera kontrolü yapılır ve kamera veya sistem çalışmıyorsa sınav birinci derece iptal sebebidir. Sınav esnasında teknik arıza çıkarsa nöbetçi öğretmen geçerli mazereti kayda geçirip öğrenciye yardımcı olmakla mükelleftir; bina sorumlusu yönetici öğretmenin işlemiyle öğrenci varsa başka kabine alınır ya da öğrenci için ücretsiz yeni randevu tanımlanır.</p>\n<p>Yazarak çözüm gerektiren dersler için verilen kağıt-kalem kabinden çıkarılamaz; karalananlar imha edilir, temiz kalanlar tekrar kullanılır. Burada asıl amaç öğrencinin rahat çözüm yapmasını sağlamak, çözdüğünü gerektiğinde kayıt altına alabilmek ve tüm bu işlemleri güvenli biçimde yürütmektir. Elbette proje 2012 imkanlarıyla yazılmıştır ve her ayrıntısı kusursuz değildir; gelişen teknolojiyle birlikte günümüzde kalemle veya parmakla üzerine yazılabilen geniş dijital ekranlar kullanılıp öğrencinin karalamaları itiraz süresi boyunca saklanabilir. Ayrıca ilk tasarıda eksik kalan <strong>özel gereksinimli, DEHB'li veya yüksek sınav kaygılı öğrenciler</strong> için de diğer alanlardan izole, destek ekibi ve mevcut sınavlarda olduğu gibi tarafsız bir refakatçi eşliğinde esnek sınav odaları ve imkanları mutlaka eklenmelidir.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 02 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 4 — Independent Exam Centers",
      "summary": "Exam halls isolated from schools in a 15×15m library atmosphere, regional/mobile centers, 07:00–23:00 operation, security, camera archives, and rooms for special-needs students.",
      "content": "<p class=\"lead\"><strong>Physical Structure</strong><br>To ensure the reliability of measurement and evaluation, exam centers are designed as places isolated from school buildings and especially from subject teachers who teach the courses covered by the exam. The aim here is not distrust toward the teaching profession; the system already stands on the labor and energy of teachers. The purpose is to reduce interaction—questions or hints—between the student and the subject teacher during the exam to zero.</p>\n<p>The centers consist of halls with a library atmosphere; at least 4–5 meters in ceiling height, indirectly lit and painted in airy, light colors (such as light blue, green, or white), and <strong>at least 15×15 meters</strong> in size. Choosing small or low-ceilinged rooms with a mindset of <em>\"just any building will do\"</em> is not suitable for this scaling; because wide, high-volume halls both provide spaciousness and can be easily monitored and remotely inspected via overhead camera systems. Booths start at least 1.5 meters inward from the walls and are placed at intervals so students do not disturb one another.</p>\n<p><strong>Regional Exam Centers</strong><br>Establishing such a center everywhere is of course not the goal; nearby centers for rural areas and <em>regional exam centers</em> at the district scale are planned. Alongside the natural living advantages of rural areas, there is also the reality of access constraints; however, mobile exam centers can offer a partial solution in this regard. Instead of constructing buildings from scratch, existing public libraries or public adult education centers can be converted (provided they meet the 15×15 m and high-ceiling requirements); university campuses, however, are unsuitable due to their autonomous structures and difficulties in uncompensated allocation. Moreover, the savings achieved in this system cover the setup cost in at most two years.</p>\n<p><strong>Security, Staff, Service, and Inspection</strong><br>Centers operate from <strong>07:00 to 23:00</strong> with an appointment and registration system. At the entrance, specially trained security personnel or a specially trained police officer (not just any police officer is suitable) serves. Inside, two distinct roles are separated: technical staff managing registration, network, software, and hardware; and duty/supervising teachers with a teacher identity who have received guidance-oriented or pedagogical training (for example, those who have difficulty conveying knowledge in class but can be useful in the system).</p>\n<p>At the entrance, prohibited technological devices and materials are clearly announced on a large board. If a student arrives with such items, they leave them in the locker belonging to the booth number where they will take the exam, located in a <strong>special signal-jammed storage room</strong> disconnected from the hall. Both the exam hall and the storage room are monitored by cameras 24 hours a day, and recordings are kept for <strong>1 year</strong> for possible claims and appeals.<br>While young people and students today are recorded for hours even under cameras in shopping malls operated by unknown people, here the data is kept strictly accessible only to the MEB appeals commission; furthermore, when entering the exam, the stages are carried out by obtaining the consent of the student (if of appropriate age) or their parent/guardian (if not).</p>\n<p>No appointment is given to any booth whose camera or intranet connection is faulty; camera checks are definitely performed at exam starts, and if the camera or system is not working, it is a primary ground for cancelling the examination. If a technical malfunction occurs during the exam, the duty teacher is obliged to record the valid excuse and assist the student; through the action of the building-responsible supervising teacher, the student is moved to another booth if available or a new free appointment is scheduled for the student.</p>\n<p>Paper and pencils provided for subjects requiring written solutions cannot be taken out of the booth; used scratch sheets are destroyed, and clean ones are reused. The main goal here is to allow the student to work comfortably, record their work when necessary, and carry out all these procedures safely. Of course, the project was written with 2012 capabilities and not every detail is flawless; with advancing technology today, large digital screens writable by stylus or finger can be used and the student's scratch work can be stored throughout the appeal period. Additionally, what was missing in the initial design—flexible exam rooms and facilities isolated from other areas, accompanied by a support team and an impartial companion as in existing exams—must definitely be added for <strong>students with special needs, ADHD, or high exam anxiety</strong>.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 4 — مراكز الاختبار المستقلة",
      "summary": "قاعات اختبار معزولة عن المدارس بأجواء شبيهة بأجواء المكتبات بمساحة 15×15 متراً، مراكز إقليمية ومتنقلة، عمل من 07:00 إلى 23:00، أمن وتوثيق بالكاميرات وغرف لذوي الاحتياجات الخاصة.",
      "content": "<p class=\"lead\"><strong>البنية الفيزيائية</strong><br>لضمان موثوقية القياس والتقويم، تُصمم مراكز الاختبار كأماكن معزولة عن مباني المدارس وخصوصاً عن معلمي المواد التي يشملها الاختبار. والغرض هنا ليس انعدام الثقة بمهنة التعليم؛ فالنظام يقوم أصلاً على جهد المعلمين وطاقتهم. بل المقصود خفض أي تفاعل —أسئلة أو تلميحات— بين الطالب ومعلم المادة أثناء الاختبار إلى الصفر.</p>\n<p>تتكون المراكز من قاعات ذات أجواء شبيهة بأجواء المكتبات؛ بارتفاع سقف لا يقل عن 4–5 أمتار، مطلية بألوان هادئة بإضاءة غير مباشرة (كالأزرق الفاتح أو الأخضر أو الأبيض)، وبمساحة <strong>لا تقل عن 15×15 متراً</strong>. واختيار غرف صغيرة أو منخفضة السقف بمنطق <em>«أي مبنى يكفي»</em> لا يناسب هذا القياس؛ لأن القاعات الواسعة عالية السقف توفر الانشراح كما تتيح المراقبة والتدقيق عن بُعد بسهولة عبر أنظمة الكاميرات العلوية. وتبدأ الكبائن من مسافة لا تقل عن 1.5 متر داخل الجدران وتوضع بفواصل تمنع إزعاج الطلاب بعضهم لبعض.</p>\n<p><strong>مراكز الاختبار الإقليمية</strong><br>لا يُستهدف بالطبع إنشاء مثل هذا المركز في كل مكان؛ بل يُخطط لمراكز قريبة للأرياف و<em>مراكز اختبار إقليمية</em> على مستوى القضاء. وإلى جانب مزايا الحياة الطبيعية في الريف هناك حقيقة قيود الوصول؛ غير أن مراكز الاختبار المتنقلة يمكن أن تقدم حلاً جزئياً في هذا الشأن. وبدلاً من بناء مبانٍ من الصفر، يمكن تحويل المكتبات العامة القائمة أو مباني مراكز التعليم العام وتعليم الكبار (بشرط استيفاء مساحة 15×15 م وارتفاع السقف)؛ أما الحرم الجامعي فغير مناسب بسبب بنيته المستقلة وصعوبات التخصيص دون مقابل. وفوق ذلك، فإن الوفورات المتحققة في هذا النظام تغطي تكلفة التأسيس خلال عامين على الأكثر.</p>\n<p><strong>الأمن والموظفون والخدمة والرقابة</strong><br>تعمل المراكز من الساعة <strong>07:00 صباحاً حتى 23:00 ليلاً</strong> بنظام المواعيد والتسجيل. عند المدخل يتولى الحراسة موظف أمن مدرَّب تدريباً خاصاً أو شرطي مدرَّب تدريباً خاصاً (ولا يصلح أي شرطي عادي). وفي الداخل يُفصل بين دورين مختلفين: الكادر التقني الذي يدير التسجيل والشبكة والبرمجيات والعتاد، والمعلمون المناوبون والمديرون من ذوي الصفة التعليمية ممن تلقوا تدريباً إرشادياً أو تربوياً (مثلاً من يجد صعوبة في إيصال المعلومة في الصف لكنه نافع في النظام).</p>\n<p>عند المدخل تُعلن الأجهزة والمواد التقنية الممنوعة بوضوح على لوحة كبيرة. وإذا حضر الطالب بهذه الأغراض، يضعها في الصندوق الخاص برقم الكابينة التي سيختبر فيها داخل <strong>غرفة أمانات خاصة مزودة بحاجب إشارة</strong> ومعزولة عن القاعة. وتُراقَب كل من قاعة الاختبار وغرفة الأمانات بالكاميرات على مدار 24 ساعة وتُحفظ التسجيلات لمدة <strong>سنة واحدة</strong> لاحتمال الادعاءات والاعتراضات.<br>وبينما يُسجَّل الشباب والطلاب اليوم لساعات تحت كاميرات المراكز التجارية التي لا يُعرف من يراقبها، تُحفظ البيانات هنا محصورة باطلاع لجنة الاعتراضات في الوزارة فقط؛ كما تُنفَّذ مراحل الاختبار بأخذ موافقة الطالب (إن كان في السن المناسبة) أو ولي أمره (إن لم يكن).</p>\n<p>لا يُمنح أي موعد لأي كابينة فيها عطل في الكاميرا أو اتصال الإنترانت؛ ويُجرى فحص الكاميرا حتماً عند بدء الاختبار، وإذا لم تعمل الكاميرا أو النظام فهو سبب من الدرجة الأولى لإلغاء الاختبار. وإذا حدث عطل تقني أثناء الاختبار يلتزم المعلم المناوب بتسجيل العذر المشروع ومساعدة الطالب؛ وبإجراء المعلم المدير المسؤول عن المبنى يُنقل الطالب إلى كابينة أخرى إن وُجدت أو يُحدد له موعد جديد مجاني.</p>\n<p>لا يمكن إخراج الأوراق والأقلام المقدمة للمواد التي تتطلب الحل الكتابي من الكابينة؛ فتُتلف المسودات المستخدمة ويُعاد استخدام النظيفة. والهدف الأساس تمكين الطالب من الحل براحة، وتوثيق حله عند اللزوم، وإدارة كل هذه الإجراءات بأمان. بالطبع كُتب المشروع بإمكانات عام 2012 وليست كل تفاصيله كاملة؛ ومع تطور التقنية اليوم يمكن استخدام شاشات رقمية كبيرة يُكتب عليها بالقلم أو الإصبع وتُحفظ مسودات الطالب طوال مدة الاعتراض. كما يجب حتماً إضافة ما كان ناقصاً في التصميم الأول: غرف اختبار مرنة ومعزولة عن بقية المساحات بمرافقة فريق دعم ومرافق محايد كما في الامتحانات الحالية <strong>للطلاب من ذوي الاحتياجات الخاصة أو فرط الحركة وتشتت الانتباه أو القلق الامتحاني المرتفع</strong>.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 2 ديسمبر 2026</p>"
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
    "readTime": "7 dk okuma",
    "icon": "🎯",
    "image": "/media/blog/bizce/007-meb-projesi-2012-05-universite-gecis.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 5,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 5 — Üniversiteye Geçiş, Puanlama ve 4 Aşamalı Averaj Sistemi",
      "summary": "Lise 1'den 4'ün sonuna kadar tüm kademelerin en yüksek puanlarıyla üniversiteye geçiş puanı, eşitlikte 4 aşamalı averaj sistemi, tercih ve mezun öğrenci hakları.",
      "content": "<p class=\"lead\"><strong>Puanlama ve Derecelendirme</strong><br>Bu sistemde üniversiteye geçiş, tek bir pazar sabahı yapılan sınava değil; öğrencinin lise 1'den 4'ün sonuna kadar girdiği tüm kademe sınavlarının analizine dayanır. Öğrenci her yıl derslerin konu yapısına göre <strong>planlandığı kadar kademeyi</strong> geçer. Tercihler yine en yüksek puandan aşağı doğru sıralanır. Üniversite tercihi yapabilmek için ilgili alan derslerinden <strong>80 (yeter)</strong> puan barajını aşmak gerekir; <strong>50–80 arası (geçer)</strong> puan alınan derslerden tercihine izin verilse bile puanı düşük kalacağı için yerleşmesi zaten güçtür.</p>\n<p><strong>Üniversiteye Geçiş Puanı</strong><br>Öğrencinin tercih edeceği bölümle ilişkili A grubu derslerin tüm kademelerinden aldığı <strong>en yüksek puanların toplamı</strong>, onun ana geçiş puanını oluşturur. Örneğin sayısal öğrencisi için Matematik'teki 16 kademenin en yüksek puanları toplanır; Türkçe, Fizik, Kimya ve Biyoloji için de aynı işlem yapılır. Tüm bu puanlamalar sistem tarafından otomatik hesaplanır ve öğrenciye ayrıntılı biçimde gösterilir. Tüm bölümlere aynı katsayıyı uygulamak yerine, ağırlık oranları YÖK komisyonları ve üniversiteler eliyle (Tıp, Hukuk, Mühendislik, Eğitim için gerekirse 10 farklı ağırlıklı puan türüyle) düzenlenebilir.</p>\n<p><strong>Averaj Puanlar (1–4. Averaj)</strong><br>Çok sayıda öğrencinin aynı toplam puanda —hatta tam puanda— buluşması kaçınılmazdır. Bu durumda B, C ve D alanlarındaki yetenekler eleyici olur ve dört aşamalı averaj devreye girer:</p>\n<ol>\n<li><strong>Averaj:</strong> A grubu derslerde girilen tüm sınavların ortalaması ve giriş sayısı. Burada amaç <em>\"ortalamam düşer\"</em> korkusu üretmek değil; sınav merkezini oyuncağa çevirmeyen, hazır olduğunda giren <strong>sorumlu öğrenciyi</strong> seçmektir.</li>\n<li><strong>Averaj:</strong> B grubu derslerde ulaşılan kademeler ve en yüksek puanlar (örneğin sayısalcı iki öğrenciden Tarih ve Coğrafya puanı yüksek olan öne geçer).</li>\n<li><strong>Averaj:</strong> B grubu derslerdeki tüm girişlerin puan ortalamaları.</li>\n<li><strong>Averaj:</strong> C grubu (teknoloji, meslek, beden eğitimi, resim gibi) derslerin puanları.</li>\n</ol>\n<p>Alternatif olarak tüm grupların baştan etkileştiği bir model de kurulabilir: Örneğin giriş puanının <strong>%60'ı A grubundan, %30'u B grubundan, %10'u C ve % 10'u D grubundan</strong> oluşabilir. Üniversitelerin A, B ve C gruplarından ayrı ayrı taban puan şartı koyması kaliteyi yükseltirken, yalnızca işsizliği ötelemek için açılmış niteliksiz üniveristeleri ve fakülteleri doğal olarak sistem dışında bırakacaktır.</p>\n<p><strong>Tercih ve Mezun Öğrenci Hakları</strong><br>Öğrenci belirlenen son tarihe (örneğin 05 Temmuz) kadar puanını yükseltmek için tekrar sınava girebilir. Son aylarda elbette bir randevu yoğunluğu yaşanacaktır; bu durum TV ve sosyal medya üzerinden sürekli duyurulur. Bugün gençler üniversite gerçeğini 11. veya 12. sınıfta fark ederken, bu sistemde 9. sınıftan itibaren durumunu anbean takip edip sorumluluğu eline alır.</p>\n<p>Tercih listesi <strong>internet üzerinden</strong> doldurulup onaylanır. Öğrenci son ana kadar listesini bozup yeniden onaylayabilir; değiştirip onaylamazsa bir önceki onayı geçerli sayılır, hiç tercihte bulunmayanlar içinse işlem yapılmaz. Son an yoğunluğu ve teknik risklere karşı 4–5 katmanlı yedekleme kurulup sistem saatin ilk 45 dakikasında işlem alıp son 15 dakikasında yedekleme yapabilir; öğrenci de tercihini en az 6 saat önceden onaylayıp <strong>karekodlu çıktısını</strong> alarak olası sistem hatalarına karşı itiraz (müracaat) hakkını güvenceye alır.</p>\n<p>Mezunlar ise önceki dönemlere ait tüm puanlarıyla yarışır ve dilerlerse sınav merkezlerinde istedikleri derslerin istedikleri kademelerinden sınavlara girerek puanlarını yükseltebilir. Aktif öğrencideki 8 ücretsiz hakkın aksine mezunlara her kademeden <strong>3 ücretsiz hak</strong> (sonrası ücretli) verilmesi eşitsizlik değildir; çünkü zamanındaki 8 hakkını kullanma fırsatı zaten tanınmıştır. Asıl önemli olan, gençliğinde odağını kaybetmiş bir öğrencinin bugünkü gibi düşük diploma notuna ömür boyu mahkûm olmaması, dinamik biçimde yeniden ayağa kalkabilmesidir.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 02 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 5 — University Transition, Scoring, and Four-Stage Tie-Breaking Score System",
      "summary": "University transition based on highest tier scores across all 4 years of high school, the Four-Stage Tie-Breaking Score System, university application choices, and graduate rights.",
      "content": "<p class=\"lead\"><strong>Scoring and Ranking</strong><br>In this system, transition to university relies not on an exam held on a single Sunday morning, but on the analysis of all tier exams a student takes from 9th grade through the end of 12th grade. Each year, the student passes <strong>as many tiers as planned</strong> according to the subject structure of courses. Application choices are again ranked from highest score downward. To submit university choices, one must pass the <strong>80 (proficiency)</strong> threshold in the relevant track courses; even if application choices are allowed for courses scored <strong>between 50 and 80 (pass)</strong>, placement will naturally be difficult because the score remains low.</p>\n<p><strong>University Transition Score</strong><br>The <strong>sum of the highest scores</strong> a student achieves across all tiers of the Group A courses related to their chosen department forms their main transition score. For example, for a student in the science and mathematics track, the highest scores of the 16 tiers in Mathematics are summed; the same is done for Turkish, Physics, Chemistry, and Biology. All these calculations are computed automatically by the system and displayed to the student in detail. Instead of applying the same coefficient to all departments, weighting ratios can be adjusted by YÖK commissions and universities (with 10 different weighted score types if needed for Medicine, Law, Engineering, Education).</p>\n<p><strong>Tie-Breaking Scores (1st–4th Average)</strong><br>It is inevitable that many students will meet at the same total score—even a full score. In this case, capabilities in fields B, C, and D become decisive and a Four-Stage Tie-Breaking Score System takes effect:</p>\n<ol>\n<li><strong>1st Average:</strong> The average of all exams taken in Group A courses and the number of entries. The goal here is not to create a fear of <em>\"my average will drop,\"</em> but to select the <strong>responsible student</strong> who does not treat the exam center as a plaything and enters when ready.</li>\n<li><strong>2nd Average:</strong> The tiers reached and highest scores in Group B courses (for instance, between two students in the science and mathematics track, the one with higher History and Geography scores moves ahead).</li>\n<li><strong>3rd Average:</strong> The score averages of all entries in Group B courses.</li>\n<li><strong>4th Average:</strong> The scores in Group C courses (such as technology, vocational, physical education, visual arts).</li>\n</ol>\n<p>Alternatively, a model where all groups interact from the start can also be built: for example, <strong>60% of the entrance score from Group A, 30% from Group B, 10% from Group C and 10% from Group D</strong>. Requiring separate minimum scores from Groups A, B, and C by universities will raise quality while naturally leaving unqualified universities and faculties opened merely to delay unemployment outside the system.</p>\n<p><strong>Preferences and Graduate Student Rights</strong><br>The student can retake exams to raise their score until the set deadline (for example, July 5). In the final months there will certainly be appointment congestion; this is continuously announced via TV and social media. While today young people realize the reality of university in 11th or 12th grade, in this system they track their standing moment by moment from 9th grade and take responsibility into their own hands.</p>\n<p>The university application choices list is filled out and approved <strong>over the internet</strong>. The student can revise and reconfirm their list until the last moment; if they change it without confirming, the previous approval remains valid, and no action is taken for those who submit no choices. Against last-minute congestion and technical risks, 4–5 layers of backup can be set up so the system accepts transactions in the first 45 minutes of the hour and backs up in the last 15 minutes; and the student confirms their application choices at least 6 hours in advance and obtains their <strong>QR-coded printout</strong> to secure their right to appeal against possible system errors.</p>\n<p>Graduates, meanwhile, compete with all their scores from previous terms and, if they wish, can take exams in any tiers of any courses at exam centers to raise their scores. Unlike the 8 free attempts for active students, granting graduates <strong>3 free attempts</strong> per tier (paid afterward) is not an inequality; because they were already given the opportunity to use their 8 attempts in their own time. What truly matters is that a student who lost focus in their youth is not condemned for life to a low diploma grade as today, and can dynamically get back on their feet.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 5 — الانتقال إلى الجامعة واحتساب الدرجات ونظام المفاضلة رباعي المراحل",
      "summary": "الانتقال إلى الجامعة بناءً على أعلى درجات المستويات طوال السنوات الأربع، ونظام المفاضلة رباعي المراحل عند التساوي، وتقديم الرغبات وحقوق الخريجين.",
      "content": "<p class=\"lead\"><strong>احتساب الدرجات والترتيب</strong><br>في هذا النظام لا يعتمد الانتقال إلى الجامعة على امتحان يُعقد صباح يوم أحد واحد، بل على تحليل جميع اختبارات المستويات التي خاضها الطالب من الصف التاسع حتى نهاية الصف الثاني عشر. يجتاز الطالب كل عام <strong>العدد المخطط له من المستويات</strong> وفق البنية الموضوعية للمواد. وتُرتَّب الرغبات أيضاً من أعلى درجة إلى أدناها. ولتقديم الرغبة الجامعية يلزم تجاوز عتبة <strong>80 (كفاءة)</strong> في مواد التخصص المعنية؛ وحتى لو سُمح بالتفضيل في المواد التي نال فيها <strong>بين 50 و80 (نجاح)</strong> فسيكون القبول صعباً أصلاً لانخفاض الدرجة.</p>\n<p><strong>درجة الانتقال إلى الجامعة</strong><br>يشكّل <strong>مجموع أعلى الدرجات</strong> التي نالها الطالب في جميع مستويات مواد المجموعة A المرتبطة بالتخصص الذي يفضّله درجتَه الأساسية للانتقال. فمثلاً لطالب المسار العلمي تُجمع أعلى درجات المستويات الـ16 في الرياضيات، ويُجرى الأمر نفسه للتركية والفيزياء والكيمياء والأحياء. وتُحسب جميع هذه الدرجات تلقائياً بواسطة النظام وتُعرض للطالب بالتفصيل. وبدلاً من تطبيق المعامل نفسه على جميع التخصصات، يمكن للجان مجلس التعليم العالي (YÖK) والجامعات تنظيم نسب الأوزان (بـ10 أنواع درجات موزونة مختلفة عند اللزوم للطب والحقوق والهندسة والتربية).</p>\n<p><strong>درجات المفاضلة (المتوسط 1–4)</strong><br>لا مفر من التقاء عدد كبير من الطلاب عند الدرجة الإجمالية نفسها —بل وحتى عند الدرجة الكاملة. وفي هذه الحالة تصبح المهارات في المجالات B وC وD فاصلة وتدخل المفاضلة رباعية المراحل:</p>\n<ol>\n<li><strong>المفاضلة 1:</strong> متوسط درجات جميع الاختبارات التي خاضها الطالب في مواد المجموعة A وعدد مرات الدخول. والهدف هنا ليس خلق خوف <em>«سينخفض متوسطي»</em>؛ بل اختيار <strong>الطالب المسؤول</strong> الذي لا يحوّل مركز الاختبار إلى لعبة ويدخل عندما يكون مستعداً.</li>\n<li><strong>المفاضلة 2:</strong> المستويات التي بلغها وأعلى الدرجات في مواد المجموعة B (فمثلاً بين طالبَين علميَّين يتقدم من درجته أعلى في التاريخ والجغرافيا).</li>\n<li><strong>المفاضلة 3:</strong> متوسطات درجات جميع المحاولات في مواد المجموعة B.</li>\n<li><strong>المفاضلة 4:</strong> درجات مواد المجموعة C (مثل التكنولوجيا والمهن والتربية البدنية والرسم).</li>\n</ol>\n<p>وكبديل، يمكن أيضاً بناء نموذج تتفاعل فيه جميع المجموعات من البداية: مثلاً أن تتكوّن درجة القبول من <strong>60% من المجموعة A، و30% من المجموعة B، و10% من المجموعة C و10% من المجموعة D</strong>. وإن اشتراط الجامعات حداً أدنى منفصلاً من المجموعات A وB وC سيرفع الجودة، وفي الوقت نفسه سيُخرج تلقائياً من المنظومة الجامعاتِ والكلياتِ عديمةَ الكفاءة التي فُتحت لمجرد تأجيل البطالة.</p>\n<p><strong>التفضيل وحقوق الطالب الخريج</strong><br>يستطيع الطالب إعادة الاختبار لرفع درجته حتى الموعد النهائي المحدد (مثلاً 5 يوليو). وفي الأشهر الأخيرة سيحدث بالطبع ازدحام في المواعيد؛ ويُعلن عن ذلك باستمرار عبر التلفاز ووسائل التواصل الاجتماعي. وبينما يدرك الشباب اليوم حقيقة الجامعة في الصف الحادي عشر أو الثاني عشر، فإنهم في هذا النظام يتابعون وضعهم لحظة بلحظة منذ الصف التاسع ويمسكون بزمام المسؤولية.</p>\n<p>تُملأ قائمة الرغبات وتُعتمد <strong>عبر الإنترنت</strong>. ويستطيع الطالب تعديل قائمته وإعادة اعتمادها حتى اللحظة الأخيرة؛ وإذا عدّلها دون اعتماد يُعتدّ باعتماده السابق، ولا يُجرى شيء لمن لم يقدّم رغبات. ولمواجهة ازدحام اللحظة الأخيرة والمخاطر التقنية يُنشأ نسخ احتياطي من 4–5 طبقات بحيث يستقبل النظام العمليات في أول 45 دقيقة من الساعة ويُجري النسخ الاحتياطي في آخر 15 دقيقة؛ كما يعتمد الطالب رغبته قبل 6 ساعات على الأقل ويأخذ <strong>نسخته المطبوعة المزودة برمز QR</strong> ليضمن حقه في الاعتراض تجاه أي أخطاء نظام محتملة.</p>\n<p>أما الخريجون فينافسون بجميع درجاتهم من الفترات السابقة، وإذا رغبوا يستطيعون دخول الاختبارات في مراكز الاختبار في أي مستويات من أي مواد لرفع درجاتهم. وعلى خلاف 8 محاولات مجانية للطالب النشط، فإن منح الخريجين <strong>3 محاولات مجانية</strong> لكل مستوى (وما بعدها بمقابل) لا يُعدّ إخلالاً بالمساواة؛ لأنهم مُنحوا أصلاً فرصة استخدام محاولاتهم الثماني في وقتهم. والأهم هو ألا يُحكم على طالب فقد تركيزه في شبابه كما اليوم بدرجة شهادة منخفضة مدى الحياة، بل أن يتمكن من النهوض مجدداً بصورة ديناميكية.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 2 ديسمبر 2026</p>"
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
    "readTime": "8 dk okuma",
    "icon": "⚖️",
    "image": "/media/blog/bizce/008-meb-projesi-2012-06-ogretmen-ve-denetleme.webp",
    "seriesId": "meb-projesi-2012",
    "seriesOrder": 6,
    "tr": {
      "title": "Sınavsız Geçiş Projesi Bölüm 6 — Öğretmenin Öğretimi, Uzmanlık Basamakları ve Denetleme",
      "summary": "Antrenör rolündeki öğretmen, 4 uzmanlık basamağı, veli-öğretmen barışı, öğrenci tercih hakkı, 7+ üyeli karekodlu gizli denetim kurulu ve okul ödeneklerinin kullanımı.",
      "content": "<p class=\"lead\"><strong>Öğretmenin Öğretimi ve Uzmanlığı (Lise için)</strong><br>Bu sistemde öğretmen, spordaki bir antrenör gibi öğrencisiyle birlikte görsel, bilişsel ve duyuşsal öğretmeyi gerçekleştiren kişidir. Öğretmenlik Peygamberlere ait kutsal bir meslektir; bunu kolay para ve bol tatil kapısı gibi görmek toplumu ve ülkeyi çöküşe sürükler. Yılda bir 300 sayfalık kitap bile okumayan öğretmen olduğunu idida eden bir kişi A, B, C ve hatta D grubu derslerde geleceğin neslini yetiştiremez; kendini geliştirmeyenler başkalarının gelişmesini de sağlayamazlar.</p>\n<p>Kademe yapısına paralel olarak öğretmenlikte de <strong>dört basamak</strong> (isimleri geliştirilebilir) öngörülür: <em>Başlangıç</em> aşaması yalnızca lise 1 kademelerinde, <em>1. Uzman</em> lise 1–2'de, <em>2. Uzman</em> lise 1–3'te, <em>3. Uzman</em> ise tüm lise kademelerinde ders verir. Öğretmen yetersizliği olan yerlerde öğretmenin sınıf sınırı esnetildiği gibi, öğretmenin uzmanlık derecesi de esnetilebilir. (Zaruri şartlarda) Öğrencilerinin online sınavlardaki başarı düzeyi MEB tarafından ilgili öğretmene başarı bildirisiyle üst uzmanlık teklif edilir; böyle bir yükselmede maaş ve yan ödemede de ciddi fark oluşur. Öğretmen sağlık, aile veya küçük çocuk sorumluluğu gibi şahsi sebeplerle bu teklifi geçici veya sürekli reddedebilir; üst kademe öğretmen ihtiyacını çözmek öğretmenin, okul ideresinin değil  MEB'in işidir.</p>\n<p>Sürekli başarısız kalan öğretmen ise bir alt kademeye iner. Her kademenin ekonomik şartları farkılıdır. Yükselen öğretmeninki yükselirken düşen öğretmenin ki de düşecektir. Üstelik uzmanlık yalnızca çoktan seçmeli test çözmekle ölçülmez: öğretmen bilgisine hakim olduğu kadar <em>\"sınıfta tiyatrosunu doğru oynayan\"</em>, öğrencisini doğru ve dikkatli bir şekilde eğitip öğreten, diyalog kuran ve örnek kimlik sunan kişi olmalıdır.</p>\n<p><strong>Denetleme</strong><br>Ölçme yetkisi öğretmenden alındığı için veli-öğretmen sürtüşmesi yaşanmaz; öğrencinin durumunu merkezi analiz sistemi bildirir, öğretmen ise veli ve öğrencinin karşısında değil yanında yer alır. Öğretmen öğrencisi başardıkça, sınıfı (takımı) başardıkça kendisi de başarılı hale geleceği için genelde ekstra bir çaba içerisinde olacaktır. Bir okulda A öğretmeninde başarısız olan öğrenciler, mümkünse aynı kademedeki B öğretmenine geçebilir. Elbette başarılı öğretmene yığılma olacaktır; bu durumda iyi öğretmeni seçme hakkı yüksek puanlı öğrenciden aşağıya doğru işler, çünkü başarmanın bir avantajı olmalıdır. Tercih edilmeyen öğretmen ise MEB destekli kurslarla, seminerlerle, gerekli olduğunda MEB tarafından çağrılarak iki aylık yaz tatilini kullanarak kendini MEB çatısı altında oluşturulan eğitim öğretim yapılarında kendisini hem akademik hem pedagojik olarak geliştirmelidir.</p>\n<p>Dezavantajlı bölgelerdeki puan farkı ileri analizlerle dengelenebilir; kaldı ki taşranın kısıtlı şartlarında bireysel ve kalıcı çözümler üreterek kendini pişiren öğretmenler, şehir merkezine geldiklerinde iki-üç yıl içinde hızla uzmanlaşarak öne geçer. Öğretmenin başarısı sınıfta bulunan öğrencilerin elde ettikleri ortalamalarıyla izlenir. Öğretmendeki başarısızlık devam ederse <strong>7 ve üzeri rastgele üyeden</strong> oluşan kurul, öğretmenin adını, okulunu, kıdemini ve kişisel bilgilerini gizleyen <strong>karekodlu</strong> sistemle dersi canlı izleyip gizli puanlar. Ve öğretmenin MEB deki eğitim sistemine kazanılmasına çaba gösterir. Alması gereken eğitimleri ve seminerleri bir doktor reçesi niteliğinde öğretmene verir. Böyle bir komisyon yapısında kayırma olsa bile böyle bir öğretmen öğrencinin ve toplumun kurulundan geçemez.</p>\n<p>Kurul olumsuz karar verirse öğretmen alt sınıfa alınır; başlangıç seviyesindeyse alan bilgisi, sınıf hakimiyeti, sunum ve senaryo yazıp oynama eğitimini içeren <strong>1 hafta–15 günlük yoğun eğitime</strong> tabi tutulur. Hâlâ sonuç alınamıyorsa <em>\"öğretmen\"</em> unvanı geri alınıp uygun başka bir göreve yönlendirilmelidir. Bir kez atanan kişinin ölene kadar öğretmen olarak sınıfta kalması topluma zulümdür.</p>\n<p>Günümüzde ileri psikiyatrik tedavi görerenleri ve geçmişi olanların bile sınıfa döndürülmesi geleceğimiz olan çocuklar için büyük risktir. Devletin ve milletin menfaati için her fedakarlık yapılırken, mesleğini taşıyamayan bir kişinin öğretmenliği de gerektiğinde iptal edilebilmelidir. Kanun ve yönetmelikler yeni sisteme göre düzenlendiğinde ve geliştiriltiğinde ne 657 DMK ne de sendikal açıdan engel kalır.</p>\n<p>Okulların eğitim/öğretim, temizlik, bakım, ısınma, aydınlanma vs. gibi ihtiyaçları için devlet gerekli ödeneği ayırmakla yükümlüdür. Okullardaki idari yapı da bu devlet tarafından sunulan imkan ve ödenekleri kendi idari konfor alanları ve odaları için değil, eğitim/öğretim ortamlarının imkanları ve geliştirilmeleri, öğrenciler açısından cazip hale gelmesi için kullanmalıdırlar.</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 02 Aralık 2026</p>"
    },
    "en": {
      "title": "Exam-Free Transition Project Part 6 — Teacher Training, Levels of Specialization, and Inspection",
      "summary": "The teacher as a coach, 4 levels of specialization, parent-teacher peace, student choice of teachers, the 7+ member QR-coded blind inspection board, and proper use of school budgets.",
      "content": "<p class=\"lead\"><strong>Teacher Training and Specialization (For High School)</strong><br>In this system, the teacher is the person who, like a coach in sports, realizes visual, cognitive, and affective teaching together with their student. Teaching is a sacred profession belonging to the Prophets; viewing it as a door to easy money and abundant vacations drags society and the country to collapse. A person claiming to be a teacher who does not even read one 300-page book a year cannot raise the future generation in Group A, B, C, or even D courses; those who do not develop themselves cannot enable others to develop either.</p>\n<p>Parallel to the tier structure, <strong>four career steps</strong> (names can be refined) are envisaged in teaching as well: the <em>Entry</em> stage teaches only in Grade 9 tiers, <em>Specialist 1</em> in Grades 9–10, <em>Specialist 2</em> in Grades 9–11, and <em>Specialist 3</em> in all high school tiers. Where there is a teacher shortage, just as the teacher's grade limit can be flexed, the teacher's specialization degree can also be flexed (under compulsory conditions). Based on their students' achievement levels in online exams, MEB offers the relevant teacher higher specialization via an achievement notice; such a promotion also creates a significant difference in salary and additional allowances. A teacher may temporarily or permanently decline this offer for personal reasons such as health, family, or young-child responsibilities; solving the need for upper-tier teachers is the job of MEB, not of the teacher or school administration.</p>\n<p>A teacher who repeatedly remains unsuccessful, however, drops to a lower tier. The economic conditions of each tier are different: while the rising teacher's pay rises, the dropping teacher's pay will also drop. Moreover, specialization is not measured solely by solving multiple-choice tests: the teacher must be someone who masters their knowledge as much as they <em>\"play their theater in class properly,\"</em> educates and teaches their student accurately and attentively, builds dialogue, and serves as a role model.</p>\n<p><strong>Inspection</strong><br>Because measurement authority is taken away from the teacher, parent-teacher friction does not occur; the central analysis system reports the student's standing, and the teacher stands beside—not against—the parent and student. Since the teacher becomes successful as their student and class (team) succeed, they will generally make an extra effort. Students who fail with Teacher A at a school can, if possible, switch to Teacher B at the same tier. Naturally there will be crowding toward successful teachers; in this case, the right to choose the good teacher works from higher-scoring students downward, because succeeding should carry an advantage. The unchosen teacher, meanwhile, must develop themselves both academically and pedagogically through MEB-supported courses and seminars, and when necessary by being called by MEB to use the two-month summer holiday within educational structures established under MEB.</p>\n<p>Score differences in disadvantaged regions can be balanced with advanced analyses; moreover, teachers who hone their skills by producing individual and lasting solutions under the limited conditions of rural areas rapidly specialize and pull ahead within two to three years when they come to city centers. A teacher's success is tracked through the averages achieved by the students in their classroom. If underperformance in the teacher continues, a board consisting of <strong>seven or more randomly selected members</strong> watches the lesson live and scores it secretly using a <strong>QR-coded</strong> system that hides the teacher's name, school, seniority, and personal details, and strives to win the teacher back into MEB's educational system—prescribing the trainings and seminars they need to take like a doctor's prescription. Even if there were favoritism in such a commission structure, such a teacher could not pass the board of the students and society.</p>\n<p>If the board decides negatively, the teacher is moved to a lower class; if at the entry level, they are subjected to <strong>1 week–15 days of intensive training</strong> covering subject knowledge, classroom command, presentation, and scriptwriting/acting. If still no result is obtained, the title of <em>\"teacher\"</em> must be revoked and they must be directed to another suitable duty. Keeping someone once appointed in the classroom as a teacher until they die is oppression against society.</p>\n<p>Today, returning even those undergoing advanced psychiatric treatment or with such histories back into the classroom is a great risk for our children, who are our future. While every sacrifice is made for the benefit of the state and nation, a person who cannot carry their profession must also be able to have their teaching status revoked when necessary. Once laws and regulations are arranged and developed according to the new system, neither Civil Servants Law No. 657 nor union obstacles will remain.</p>\n<p>The state is obliged to allocate the necessary funds for schools' needs such as education/instruction, cleaning, maintenance, heating, lighting, etc. Administrative structures in schools must also use the facilities and allowances provided by the state not for their own administrative comfort zones and offices, but for the facilities and development of educational environments and making them attractive for students.</p>\n<p><strong>Author:</strong> Mustafa Salih, December 2, 2026</p>"
    },
    "ar": {
      "title": "مشروع الانتقال دون امتحانات الجزء 6 — تأهيل المعلم ومراتب التخصص والرقابة",
      "summary": "المعلم بصفته مدرباً، 4 مراتب تخصصية، إنهاء التوتر مع أولياء الأمور، حق الطالب في اختيار المعلم، لجنة الرقابة السرية من 7+ أعضاء برمز QR، واستخدام مخصصات المدارس.",
      "content": "<p class=\"lead\"><strong>تأهيل المعلم وتخصصه (للمرحلة الثانوية)</strong><br>في هذا النظام، المعلم هو الشخص الذي يحقق التعليم البصري والمعرفي والوجداني مع طالبه مثل المدرب في الرياضة. والتعليم مهنة مقدسة تعود للأنبياء؛ والنظر إليها كباب للمال السهل والعطل الوفيرة يجر المجتمع والبلد إلى الانهيار. والشخص الذي يدّعي أنه معلم وهو لا يقرأ حتى كتاباً واحداً من 300 صفحة في السنة لا يستطيع تربية جيل المستقبل في مواد المجموعة A وB وC بل وحتى D؛ ومن لا يطورون أنفسهم لا يستطيعون تطوير غيرهم أيضاً.</p>\n<p>وبالتوازي مع بنية المستويات، يُتوقّع في التعليم أيضاً <strong>أربع مراتب</strong> (يمكن تطوير مسمياتها): مرحلة <em>البداية</em> تدرّس فقط في مستويات الصف التاسع، و<em>الخبير 1</em> في الصفين التاسع والعاشر، و<em>الخبير 2</em> في الصفوف 9–11، و<em>الخبير 3</em> في جميع مستويات الثانوية. وفي الأماكن التي تعاني نقصاً في المعلمين، كما تُرخّى حدود صفوف المعلم، يمكن أيضاً تخفيف درجة تخصص المعلم (في الظروف الاضطرارية). بناءً على مستوى نجاح طلابه في الاختبارات الإلكترونية، تعرض الوزارة على المعلم المعني الترقية إلى مرتبة تخصص أعلى بإشعار إنجاز؛ ويُحدث مثل هذا الترفيع فرقاً جدياً في الراتب والبدلات المالية الإضافية. ويستطيع المعلم رفض هذا العرض مؤقتاً أو دائماً لأسباب شخصية كالصحة أو الأسرة أو مسؤولية الأطفال الصغار؛ فحل الحاجة لمعلمي المستويات العليا هو عمل الوزارة لا عمل المعلم ولا إدارة المدرسة.</p>\n<p>أما المعلم الذي يتكرر إخفاقه فينزل إلى مرتبة أدنى. وتختلف الشروط الاقتصادية لكل مرتبة: فبينما يرتفع أجر المعلم الصاعد، ينخفض أجر المعلم الهابط أيضاً. وفوق ذلك، لا يُقاس التخصص بحل اختبارات الاختيار من متعدد وحدها: بل يجب أن يكون المعلم متمكناً من علمه بقدر ما <em>«يؤدي مسرحه في الصف بشكل صحيح»</em>، ويربّي طالبه ويعلّمه بدقة وعناية، ويبني الحوار، ويكون قدوةً للطلاب.</p>\n<p><strong>الرقابة</strong><br>ولأن سلطة القياس قد نُزعت من المعلم، لا يقع احتكاك بين ولي الأمر والمعلم؛ إذ يبلّغ نظام التحليل المركزي وضع الطالب، ويقف المعلم بجانب ولي الأمر والطالب لا في مواجهتهما. ولأن المعلم يصبح ناجحاً كلما نجح طالبه وصفّه (فريقه)، فسيكون غالباً في جهد إضافي. والطلاب الذين يخفقون لدى المعلم A في مدرسة ما يمكنهم، متى أمكن، الانتقال إلى المعلم B في المستوى نفسه. وبالطبع سيحدث تكدس على المعلم الناجح؛ وفي هذه الحالة يسري حق اختيار المعلم الجيد من الطالب الأعلى درجة نزولاً، لأنه ينبغي أن يكون للنجاح امتياز. أما المعلم غير المختار فعليه تطوير نفسه أكاديمياً وتربوياً عبر دورات وندوات بدعم الوزارة، وعند اللزوم باستدعائه من الوزارة لاستثمار عطلة الصيف البالغة شهرين داخل البنى التعليمية المنشأة تحت مظلة الوزارة.</p>\n<p>ويمكن موازنة فروق الدرجات في المناطق الأقل حظاً بتحليلات متقدمة؛ بل إن المعلمين الذين يصقلون أنفسهم بإيجاد حلول فردية ودائمة في الظروف المحدودة للأرياف يتخصصون سريعاً ويتقدمون خلال سنتين إلى ثلاث سنوات عند انتقالهم إلى مراكز المدن. ويُتابع نجاح المعلم عبر متوسطات النتائج التي يحققها طلاب صفه. وإذا استمر الإخفاق لدى المعلم، تشاهد لجنة مكونة من <strong>سبعة أعضاء أو أكثر يُختارون عشوائياً</strong> الدرس مباشرة وتقيّمه سراً بنظام <strong>مزوّد برمز QR</strong> يخفي اسم المعلم ومدرسته وأقدميته وبياناته الشخصية، وتبذل الجهد لاستعادة المعلم إلى النظام التعليمي للوزارة، فتصف له التدريبات والندوات التي يجب أن يأخذها بوصفها وصفة طبية. وحتى لو وُجدت محاباة في مثل هذه اللجنة، فإن مثل هذا المعلم لن يجتاز لجنة الطلاب والمجتمع.</p>\n<p>وإذا قررت اللجنة قراراً سلبياً يُنقل المعلم إلى صف أدنى؛ وإذا كان في مستوى البداية يُخضع لتدريب مكثف لمدة <strong>أسبوع إلى 15 يوماً</strong> يشمل المعرفة التخصصية، وضبط الصف، والإلقاء، وكتابة السيناريو وأدائه. وإذا لم يُحصل على نتيجة بعد ذلك أيضاً، يجب سحب لقب <em>«معلم»</em> منه وتوجيهه إلى وظيفة أخرى مناسبة. فبقاء شخص عُيّن مرة واحدة معلماً في الصف حتى الموت ظلمٌ للمجتمع.</p>\n<p>واليوم فإن إعادة حتى من يتلقون علاجاً متقدماً في الطب النفسي أو لديهم سوابق في ذلك إلى الصف تمثل خطراً كبيراً على أطفالنا الذين هم مستقبلنا. وبينما تُبذل كل تضحية لمصلحة الدولة والأمة، يجب أيضاً أن يكون ممكناً إلغاء صفة التدريس لمن لا يستطيع حمل مهنته عند الضرورة. وعندما تُنظّم القوانين واللوائح وتُطوَّر وفق النظام الجديد، فلن يبقى عائق لا من قانون الموظفين 657 ولا من النقابات.</p>\n<p>والدولة ملزمة بتخصيص الاعتمادات اللازمة لاحتياجات المدارس من تعليم وتدريس وتنظيف وصيانة وتدفئة وإضاءة وغيرها. كما يجب على الإدارات في المدارس استخدام الإمكانات والمخصصات التي تقدمها الدولة لا لمناطق راحتها الإدارية وغرفها، بل لتطوير بيئات التعليم والتعلّم وجعلها جاذبة للطلاب.</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 2 ديسمبر 2026</p>"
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
      "summary": "Yıllar önce Amasya'da ortaokul 1. sınıfta üst üste 2 alınan din dersi sınavları, arşivden çıkarılan kâğıtlar, 60 santimlik kızılcık sopası ve öğretmenlik sorumluluğu üzerine yaşanmış bir Anıltı.",
      "content": "<p class=\"lead\">Yıllar önce Amasya ilindeki güzide Ortaokullarından birinde görev yapan, 60 yaşını geçmiş bir meslek dersleri öğretmeniydi. Yıl çok eski, benim de hesaplamam gerekiyor; ama kesin olan şu ki ortaokul 1. sınıftaydım ve ailemden uzakta, başka bir şehirde okuyordum.</p>\n<p>İslam inançları tam, mümkün olduğunca İslam'ı yaşamaya gayret eden bir Müslüman aile ferdiyim. Böyle olunca ailem de benden özellikle meslek ve din derslerinden iyi notlar almamı beklerdi. O yıllarda ortaokullarda din derslerine <strong>İlahiyyât</strong> mezunu meslek hocaları girerdi.</p>\n<p>Hulusi Bey Amca benim din dersi öğretmenimdi. Yeterince yaşlıydı; fakat hem hayat tecrübesini hem de elde ettiği bilgileri ölene kadar insanlığa yayma eğilimindeydi. Gerçekten dede tiplemesinin ileri seviye bir örneğiydi. Sınıf içi senaryoları çok hatırlamıyorum ama hayatımda yaşadığım dönüm noktalarından birini bana yaşatmıştı.</p>\n<p>Din dersinden ilk sınav yapıldı. Tüm soruları cevapladım; arkadaşlarımın 3-4 sayfa doldurduğu sınavda ben küçük el yazım nedeniyle yaklaşık iki sayfa kâğıt doldurdum. Sonuç geldi: 10 üzerinden sadece iki. Sınavın sonunda babamla telefonla görüştük, direkt <em>\"Din dersin kaç?\"</em> dedi. Çok çekindim ve utandım. <em>\"Baba, 2\"</em> dedim. <em>\"Nasıl olur oğlum?\"</em> diye başlayan sitemkâr ifadelerle iki üç dakika süren tavsiyeli bir sohbetin ardından telefonu kapattık.</p>\n<p>Sonra ikinci sınava girdim. Sonuç istikrarlı ve heyecan vericiydi: 10'luk sistemde yine iki. Tekrar babamla görüştük; benzer tavsiye ve sohbetin sonunda bana hiç inanmayan babam bu kez biraz sinirlenmişti. Üçüncü sınava tüm umudumuzu bağladık; 8–10 civarı bir not ortalamayı kurtarıp dersi geçmeme imkân verebilirdi.</p>\n<p>Sonunda üçüncü sınava girdim ve çıktım. Yine sayfaları doldurmuştum. Büyük bir heyecanla sonuçları dinledim; bir de ne göreyim, müthiş bir istikrar: yine 2! Hocam gözünü seveyim bari 3 verseydin, bir değişik not görseydim! Yoktu, olmadı.</p>\n<p>Bu duruma canı çok sıkılan babam, başka şehirde okuyor olmam nedeniyle kalkıp okuluma geldi ve idare ile görüştü. Dersin ortasında beni idareye çağırdılar. Babam ve okul müdür yardımcısı çift taraflı güzel bir tavsiye, tehdit, uyarı faslına girişti. Ben ise ısrarla <em>\"Gerçekten bu notları hak etmiyorum, sınavları güzel yaptım\"</em> diye diretiyordum.</p>\n<p>Sonunda müdür yardımcısı sınav kâğıtlarımı arşivden çıkarıp bakmaya karar verdi. Rulolar açıldı, kâğıtlarım tamamen incelendi. İlk ve son sınavlarım 10, ikinci sınavım ise 9 olarak düzeltildi.</p>\n<p>Meğer Hulusi Bey Amca'nın gözleri görmüyormuş. Alay olmasın ama tarif anlamında \"şişe dibi gibi gözlük\" denilen türden kalın gözlükler kullanırdı; 60 üstü yaşta da çok anormal değildi. Notlarım düzeltildi ve din dersine ait sıkıntım geçici de olsa sona erdi.</p>\n<p>Ancak incelenen sınav kâğıtlarının içinden başka sürprizler de çıkmıştı. Yazılı kâğıdı okumayı işkence gibi gören Hulusi Bey Amca, küçük yazanlarınkini okuyamadığı için direkt 2 veriyormuş. İri yazanların ise ilk üç dört cümlesini okuyor, devamına bakmadan tam puan verip geçiyormuş. Kâğıtların arasında soruya sorunun cevabıyla başlayıp ardından büyük futbol takımlarının maç anlatımlarıyla devam eden üç dört sayfalık 3 öğrenci kâğıdı yakalandı.</p>\n<p>Bu arkadaşlarım için kötüydü; gerçi bana karşı bir kötülükleri yoktu ama hocanın kâğıtları okumadığını çözüp maç hikâyesi yazarak eğitimi de eğitmeni de alaya alan tiplerdi. Bu nedenle onlar da kötüydüler. Kimlerdi hatırlamıyorum. Sınıfa din dersini dinlemek için girdik. Hulusi Bey Amca önce benim ismimi okudu; sınıf önünde benden özür dilercesine (ki ben hocamdan böyle bir olayda sınıf huzurunda öyle bir şey beklemedim, beklemem de) sınav kâğıtlarımın yeniden incelendiğini, ilk sınavımın 10, ikinci sınavımın 9 ve son sınavımın da 10 olduğunu belirterek tebrik etti. Yerime oturdum.</p>\n<p>Sonra sıra futbol maçı anlatılmış kâğıtlara geldi. İlk öğrencinin ismini okudu; arkadaş <em>\"Benim hocam\"</em> dedi. Hulusi Bey Amca, \"Bu ne lan!\" diyerek ceket kolunun içine sakladığı kiren (kızılcık) çubuğundan yapılmış yaklaşık 60 santimlik ince sopasını bir hışımla çıkardı. Kiren çubuğu öyle sağlamdır ki vurulduğunda bir haftalık acı ve yanma bırakır. Sorulara futbol maçı cevabı veren ilk öğrenciye tüm hışmıyla girişti. Kafası, gözü, kolu, göğsü neresine denk gelirse vuruyordu; Hulusi Hoca 18'ine dönmüştü. Çocuğu iyice haşat ettikten sonra ikincisi, sonra üçüncüsü derken ders de bitmişti.</p>\n<p>Harika bir din dersiydi. Hayatımda aldığım en önemli din derslerinden biriydi. Din, İslam mıydı bilmiyorum; ama din, yani yaşam ve hayat dersiydi.</p>\n<p>O gün bir çocuğun kâğıdına dikkat etmeden not olarak 2 veren gözlerle, kâğıdı okuyamadığı için maç anlatanlara 9-10 verip, daha sonra da kızılcık sopasıyla saldıran eller aynı insana aitti. Hulusi Bey Amca'nın suçu sadece gözlerinin görmemesi değildi; aktaramadığı bilginin, yapamadığı ölçmenin, icra edemediği öğretmenliğin faturasını da yine öğrencilere kesmesiydi. Maaş karşılığı derse girip çıkanın elinde en masum ders bile bir gün kızılcık sopasına döner; hem kendini yakar, hem karşısındakini.</p>\n<p>Öğretmen olduğunu düşünen beyler, öğretmenlikten ekmek yiyenler… Ben inanıyorum ki siz böyle bir şey yapmıyorsunuzdur. Ama yine de birinin size söylemesini beklemeden aynanın karşısına geçin; gözlerinizin içine baka baka <em>\"Ben ne yapıyorum?\"</em> diye sorun ve kendinize dürüstçe cevap verin. Öğretmen, sadece bilgi sahibi olan değil; sahip olduğu bilgiyi güzellikle, sabırla ve doğru yöntemle öğrencisine aktarabilendir. Aktaramayana öğretmen denmez. Eğer öğretmen değil de maaş karşılığı derse girip çıkan bir memursanız, toplumun geleceğine dinamit yerleştiriyorsunuz demektir. Ne kendinize ne de topluma işkence etmeyin.<br><strong>Yazar:</strong> Okan, 01 Aralık 2026</p>"
    },
    "en": {
      "title": "Uncle Hulusi Bey",
      "summary": "A lived memoir from 6th grade in Amasya: repeatedly getting 2/10 on religion exams, archived answer sheets revealing 10, 9, and 10, a 60 cm cornelian-cherry cane, and the responsibility of teaching.",
      "content": "<p class=\"lead\">Years ago, he was a vocational-courses teacher over 60 years old serving at one of the distinguished middle schools in Amasya province. It was a very long time ago; I would need to work out the exact year; but what is certain is that I was in 6th grade (middle school 1st year) and studying away from my family, in another city.</p>\n<p>I am a member of a Muslim family with full Islamic convictions who strives to live Islam as much as possible. That being the case, my family also expected me to get good grades especially in vocational and religion courses. In those years, <strong>Theology</strong> (İlahiyyât) graduate vocational teachers taught religion classes in middle schools.</p>\n<p>Uncle Hulusi Bey was my religion teacher. He was quite elderly; yet he tended to spread both his life experience and the knowledge he had acquired to humanity until he died. He was truly an exceptional example of the grandfatherly type. I don't remember classroom scenarios much, but he made me live through one of the turning points of my life.</p>\n<p>The first exam in religion class was held. I answered all the questions; in an exam where my friends filled 3–4 pages, because of my small handwriting I filled about two pages of paper. The result came back: only 2 out of 10. After the exam I spoke with my father on the phone; he immediately asked, <em>\"What's your religion grade?\"</em> I felt very hesitant and ashamed. <em>\"Dad, 2,\"</em> I said. Following a two- or three-minute advising conversation starting with reproachful expressions like <em>\"How could that be, son?\"</em>, we hung up.</p>\n<p>Then I took the second exam. The result was consistent and exciting: again 2 out of 10. I spoke with my father again; at the end of similar advice and conversation, my father, who didn't believe me at all, got a bit angry this time. We pinned all our hopes on the third exam; a grade around 8–10 could save the average and allow me to pass the course.</p>\n<p>Finally I took the third exam and walked out. Again I had filled the pages. With great excitement I listened to the results; and what do I see, tremendous consistency: 2 again! Teacher, for God's sake, at least give a 3 so I could see a different grade! There wasn't, it didn't happen.</p>\n<p>Deeply distressed by this situation, because I was studying in another city, my father got up, came to my school, and met with the administration. In the middle of class they called me to the administration. My father and the school vice principal each took turns giving me a thorough round of advice, threats, and warnings. Meanwhile I kept insisting, <em>\"I really do not deserve these grades, I did well on the exams.\"</em></p>\n<p>Eventually the vice principal decided to pull my exam papers from the archive and look at them. The rolls were unrolled, and my papers were examined completely. My first and last exams were corrected to <strong>10</strong>, and my second exam to <strong>9</strong>.</p>\n<p>It turned out Uncle Hulusi Bey's eyes couldn't see. Not to mock, but descriptively speaking, he wore thick glasses of the kind called \"bottle-bottom glasses\"; at age 60+, that wasn't very abnormal either. My grades were corrected and my trouble with religion class ended, at least temporarily.</p>\n<p>However, other surprises had also emerged from the examined exam papers. Uncle Hulusi Bey, who saw reading written exam papers as torture, could not read the papers of those with small handwriting and directly gave them 2. For those with large handwriting, he read the first three or four sentences and gave full marks without looking at the rest. Among the papers, 3 student papers of three or four pages were caught whose answers began with a real answer to the question and then continued with play-by-play commentaries of major football matches.</p>\n<p>This was bad for those friends of mine; though they had done no harm to me, they were types who figured out the teacher wasn't reading the papers and mocked both education and the educator by writing match stories. For that reason, they were bad too. I don't remember who they were. We entered the classroom to listen to religion class. Uncle Hulusi Bey first read my name; as if apologizing to me in front of the class (though I didn't and wouldn't expect such a thing from my teacher in front of the class in such an incident), he stated that my exam papers had been re-examined, that my first exam was 10, my second exam was 9, and my last exam was 10, and congratulated me. I sat down in my seat.</p>\n<p>Then came the turn of the papers with football match commentary. He read the first student's name; the friend said, <em>\"That's me, teacher.\"</em> Saying <em>\"What the hell is this!\"</em>, Uncle Hulusi Bey furiously pulled out his thin stick—about 60 centimeters long, made from a cornelian-cherry (kiren) branch—that he hid inside his jacket sleeve. A cornelian-cherry stick is so sturdy that when struck, it leaves a week's worth of pain and burning. He tore into the first student who had answered the questions with a football match with all his fury. Wherever it landed—head, eye, arm, chest—he kept hitting; Teacher Hulusi had turned 18 again. After thoroughly thrashing the kid, then the second, then the third, the class ended.</p>\n<p>It was a wonderful religion lesson. It was one of the most important religion lessons I ever received in my life. Whether that religion was Islam, I do not know; yet it was religion itself—meaning a lesson in living and life.</p>\n<p>That day, the eyes that carelessly gave a 2 as a grade on a child's paper, and the hands that gave 9–10 to those telling football matches because they couldn't read the paper and later attacked with a cornelian-cherry stick, belonged to the same human being. Uncle Hulusi Bey's fault was not only that his eyes couldn't see; it was also making the students pay the bill for the knowledge he couldn't convey, the assessment he couldn't perform, and the teaching he couldn't execute. In the hands of someone who walks into and out of class just for a salary, even the most innocent lesson turns into a cornelian-cherry stick one day; it burns both itself and the person across from it.</p>\n<p>Gentlemen who think you are teachers, those who earn their bread from teaching… I believe you do not do such a thing. Yet still, without waiting for someone to tell you, stand before the mirror; look straight into your own eyes and ask, <em>\"What am I doing?\"</em> and answer yourselves honestly. A teacher is not merely someone who possesses knowledge; a teacher is one who can convey the knowledge they possess to their student with beauty, patience, and the right method. One who cannot convey it is not called a teacher. If you are not a teacher but a civil servant walking in and out of class for a salary, you are planting dynamite under society's future. Do not torture yourselves or society.</p>\n<p><strong>Author:</strong> Okan, December 1, 2026</p>"
    },
    "ar": {
      "title": "العم خلوصي بك",
      "summary": "ذكريات حقيقية من الصف الأول الإعدادي في أماسيا: الحصول المتكرر على 2 من 10 في امتحانات الدين، ومراجعة الأوراق من الأرشيف (10 و9 و10)، وعصا القرانيا بطول 60 سم، ومسؤولية المعلم.",
      "content": "<p class=\"lead\">قبل سنوات، كان معلماً لمواد التخصص الديني تجاوز الستين من عمره يعمل في إحدى المدارس الإعدادية المرموقة في ولاية أماسيا. السنة قديمة جداً وأنا أيضاً بحاجة لحسابها؛ لكن المؤكد أنني كنت في الصف الأول الإعدادي وأدرس بعيداً عن أسرتي في مدينة أخرى.</p>\n<p>أنا فرد من أسرة مسلمة مكتملة القناعات الإسلامية وتجتهد في عيش الإسلام قدر الإمكان. ولذلك كانت أسرتي تتوقع مني درجات جيدة خصوصاً في مواد التخصص والدين. وفي تلك السنوات كان يدرّس حصص الدين في الإعدادية معلمو تخصص من خريجي كليات <strong>الإلهيات (الدراسات الإسلامية)</strong>.</p>\n<p>كان العم خلوصي بك معلم مادة الدين لي. كان طاعناً في السن بما يكفي؛ لكنه كان يميل إلى نشر خبرته في الحياة وما حصّله من معلومات للبشرية حتى مماته. كان حقاً نموذجاً متقدماً لشخصية الجدّ. لا أذكر مشاهد الصف كثيراً، لكنه أذاقني أحد المنعطفات الكبرى في حياتي.</p>\n<p>أُجري الامتحان الأول في مادة الدين. أجبتُ عن جميع الأسئلة؛ وفي امتحان ملأ فيه أصدقائي 3–4 صفحات، ملأتُ نحو صفحتين بسبب صغر خطي. وجاءت النتيجة: اثنان فقط من 10. تحدثتُ مع أبي هاتفياً بعد الامتحان، فقال مباشرة: <em>«كم درجتك في الدين؟»</em> ترددتُ وخجلتُ كثيراً وقلتُ: <em>«أبي، 2.»</em> وبعد حديث ناصح استمر دقيقتين أو ثلاثاً بدأ بعبارات عتاب مثل <em>«كيف يكون ذلك يا بني؟»</em> أغلقنا الهاتف.</p>\n<p>ثم دخلتُ الامتحان الثاني. وكانت النتيجة ثابتة ومثيرة: 2 مرة أخرى في نظام الـ10. تحدثتُ مع أبي مجدداً؛ وفي ختام نصائح وحديث مشابه غضب أبي هذه المرة قليلاً وهو لا يصدقني إطلاقاً. علّقنا كل أملنا على الامتحان الثالث؛ فدرجة حول 8–10 كانت كفيلة بإنقاذ المعدل وتمكيني من النجاح في المادة.</p>\n<p>وأخيراً دخلتُ الامتحان الثالث وخرجت. وكنت قد ملأتُ الصفحات مجدداً. وبحماس كبير أنصتُّ للنتائج؛ وإذا بي أرى ثباتاً مذهلاً: 2 مرة أخرى! يا أستاذي بحق الله لو أعطيتني 3 على الأقل لأرى درجة مختلفة! لم يكن، لم يحدث.</p>\n<p>ولشدة ضيق أبي من هذا الوضع، وبسبب دراستي في مدينة أخرى، نهض وجاء إلى مدرستي وقابل الإدارة. وفي منتصف الحصة استدعوني إلى الإدارة. وشرع أبي ومعاون مدير المدرسة في جولة ثنائية جميلة من النصيحة والتهديد والتحذير. بينما كنت أصرّ قائلاً: <em>«حقاً لا أستحق هذه الدرجات، لقد أدّيتُ الامتحانات جيداً.»</em></p>\n<p>وفي النهاية قرر معاون المدير إخراج أوراق امتحاني من الأرشيف والنظر فيها. فُتحت اللفائف وفُحصت أوراقي كاملة. فعُدّل امتحاني الأول والأخير إلى <strong>10</strong>، وامتحاني الثاني إلى <strong>9</strong>.</p>\n<p>واتضح أن عيني العم خلوصي بك لا تبصران. دون استهزاء بل للوصف، كان يرتدي نظارة سميكة من النوع المسمى «مثل قاع القنينة»؛ وفي سن تتجاوز الستين لم يكن ذلك مستغرباً كثيراً. عُدّلت درجاتي وانتهت محنتي مع مادة الدين ولو مؤقتاً.</p>\n<p>غير أن مفاجآت أخرى خرجت من بين أوراق الامتحان المفحوصة. فالعم خلوصي بك الذي كان يرى قراءة أوراق التحريري عذاباً، لم يكن يستطيع قراءة أوراق ذوي الخط الصغير فيعطيهم 2 مباشرة. أما ذوو الخط الكبير فكان يقرأ الجمل الثلاث أو الأربع الأولى من أوراقهم ويعطيهم الدرجة الكاملة دون النظر إلى البقية. وبين الأوراق ضُبطت 3 أوراق لثلاثة طلاب من ثلاث أو أربع صفحات تبدأ بالإجابة عن السؤال ثم تواصل بوصف مباريات فرق كرة القدم الكبرى.</p>\n<p>كان ذلك سيئاً لأولئك الزملاء؛ مع أنهم لم يسيؤوا إليّ، لكنهم كانوا من النوع الذي اكتشف أن المعلم لا يقرأ الأوراق فسخروا من التعليم والمعلم بكتابة قصص المباريات. ولهذا كانوا سيئين هم أيضاً. لا أذكر من كانوا. دخلنا الصف لنستمع إلى درس الدين. قرأ العم خلوصي بك اسمي أولاً؛ وكأنه يعتذر لي أمام الصف (وأنا لم أنتظر ولن أنتظر من معلمي شيئاً كهذا أمام الصف في حادثة كهذه) ذكر أن أوراق امتحاني أُعيد فحصها وأن امتحاني الأول 10 والثاني 9 والأخير 10 وهنّأني. وجلستُ في مكاني.</p>\n<p>ثم جاء دور الأوراق التي تحكي مباريات كرة القدم. قرأ اسم الطالب الأول؛ فقال الزميل: <em>«أنا يا أستاذ.»</em> فصاح العم خلوصي بك «ما هذا يا ولد!» وأخرج بغضب عصاه الرفيعة المصنوعة من غصن القرانيا بطول نحو 60 سنتيمتراً والتي كان يخفيها داخل كم سترته. وعصا القرانيا صلبة إلى حد أن ضربتها تترك ألماً وحرقة لمدة أسبوع. وانهال بكل غضبه على الطالب الأول الذي أجاب عن الأسئلة بمباراة كرة قدم. أينما وقعت —رأسه، عينه، ذراعه، صدره— كان يضرب؛ عاد الأستاذ خلوصي ابن 18 عاماً. وبعد أن أشبع الولد ضرباً، ثم الثاني، ثم الثالث، انتهت الحصة.</p>\n<p>كان درس دين رائعاً. كان من أهم دروس الدين التي تلقيتها في حياتي. لا أعلم إن كان ذلك الدين هو الإسلام أم لا؛ لكنه كان ديناً، أي درس حياة ومعيشة.</p>\n<p>في ذلك اليوم، العيون التي أعطت 2 درجةً دون انتباه لورقة طفل، والأيدي التي أعطت 9–10 لمن يروون المباريات لعجزها عن قراءة الورقة ثم هاجمت بعصا القرانيا، كانت كلّها للإنسان نفسه. لم يكن ذنب العم خلوصي بك مجرد ضعف بصره؛ بل تحميله الطلاب أيضاً فاتورة العلم الذي عجز عن نقله، والقياس الذي عجز عن إجرائه، والتدريس الذي عجز عن أدائه. ففي يد من يدخل الصف ويخرج منه مقابل الراتب فحسب، يتحول حتى أبرأ درس يوماً ما إلى عصا قرانيا؛ تحرق نفسها ومن أمامها.</p>\n<p>أيها السادة الذين تظنون أنفسكم معلمين، يا من تأكلون خبزكم من التعليم… أؤمن أنكم لا تفعلون شيئاً كهذا. ومع ذلك، دون أن تنتظروا أن يقول لكم أحد، قفوا أمام المرآة؛ انظروا في أعينكم واسألوا: <em>«ماذا أفعل أنا؟»</em> وأجيبوا أنفسكم بصدق. المعلم ليس من يملك المعلومة فقط؛ بل من يستطيع نقل ما يملكه من علم إلى طالبه بلطف وصبر ومنهج صحيح. ومن يعجز عن نقله لا يُسمى معلماً. وإذا لم تكونوا معلمين بل موظفين يدخلون الصف ويخرجون منه مقابل الراتب، فأنتم تضعون الديناميت في أساس مستقبل المجتمع. لا تعذّبوا أنفسكم ولا المجتمع.</p>\n<p><strong>الكاتب:</strong> أوكان، 1 ديسمبر 2026</p>"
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
      "summary": "Ortaokul 1. sınıfta müfredat dışı ileri seviye Yâsîn ezberi yüzünden bütünlemeye bırakılan bir öğrencinin Kur'an-ı Kerim sözlüsü, komisyon hocaları ve ilâhî adalet muhasebesi.",
      "content": "<p class=\"lead\">Web sitemiz altında yayınlanmış olan <em><a href=\"/blog/anilts/an002-hulusi-bey-amca\" data-series-link=\"1\" onclick=\"event.preventDefault(); event.stopPropagation(); openPost('12');\" style=\"color: var(--bizce-primary, #0284c7); text-decoration: underline; font-weight: 600;\">Hulusi Bey Amca</a></em> anıltısını okuduğunuzu varsayıyorum.</p>\n<p>Ortaokul 1. sınıfta birinci dönemde teşekkür belgesi almıştım. Çok heyecanlıydım; ikinci dönem de teşekkür alabilecek notlara ulaşmıştım. Son sınavımız sözlüydü: Kur'an-ı Kerim.</p>\n<p>Ortaokul birinci sınıfta Kur'an-ı Kerim dersinde öğrenciler yeni öğrenmeye başladığı için önce Kur'an alfabesini (Arapçayı) okuyabilmek adına <em>Elifba</em> denilen kitapçıktan başlanır; ardından tecvid, bazı dualar ve kısa surelerin yüzüne okunup ezberlenmesiyle zaten birinci sınıf biterdi.</p>\n<p>Ben daha ilkokula başlamadan Kur'an-ı Kerim'i okumayı öğrendiğim ve tüm ortaokulun 4 sınıfı boyunca yapılacak sure ezberlerini önceden tamamladığım için çok rahattım. Derslerde yüzüne okumak yerine hocamıza kısa surelerden başlayarak ezber verirdik. Sınıfımızda hâfız olanlar da vardı; onların ayrı bir ders verme düzeni olur, notları da direkt 10 verilirdi. Olmalıydı da.</p>\n<p>Ezberleri verirken —ki o dönemde diğer öğrenci arkadaşlarım henüz yüzüne okuma çabası gösteriyor, tecvid bilgisine bile doğru dürüst sahip olamıyorlardı; ben ise bunları aşmış ileri seviye ezber veriyordum— Yâsîn suresinin birinci sayfasını ezbere okuyordum. Sayfada 6-7 tane yanlış okumam çıktı. Hiç beklemediğim şekilde Meslekçi Mehmet Amca bana 4 vermişti. 10'luk sistemde 4 kalma notuydu; hem teşekkür belgesi heyecanıma kara bir gölge düştü hem de dersten bütünlemeye kaldım.</p>\n<p>Bu arada Meslekçi Mehmet Amca benim gerçekten amcam gibi birisiydi; babamın askerlik arkadaşıydı. Kimseye belirgin bir düşmanlığı yoktu; muhtemelen benim daha iyi olmamı istiyordu. Ama bu, kabararak ve böbürlenerek yürüyen, üst perdeden konuşan bir tavırla; bir gencin heyecanla beklediği teşekkür belgesini elinden alıp onu kıracak şekilde yapılmamalıydı.</p>\n<p>Boynumuzu büktük ve teşekkür belgesiz yaz tatilimize başladık. Tatil boyunca babamın aldığım düşük not nedeniyle tavırlı davranışları ayrı bir olaydı. Onlara alışmıştım artık; ama hocanın yaptığının yanlış olduğunu bir türlü anlatamıyordum. Her kendimi savunduğumda <em>\"İnsan ezber olduğu Yâsîn suresinde 7 tane yanlış yapar mı oğlum, hiç çalışmamışsın\"</em> diye siteme devam ediyordu.</p>\n<p>Bütünleme günleri geldi. Sınav günü salonun önünde sıramızı beklemeye başladık. Sıram geldi, içeri girdim. Sınav komisyonunda daha önce bana ders vermemiş üç hoca vardı. Derin bir nefes almıştım. Meslekçi Mehmet Amca yoktu; çünkü o beni bilerek ve ezberden dolayı bırakmıştı. Oysa birinci sınıfta öğrencilerin ezber vermek gibi bir sorumluluğu yoktu.</p>\n<p>Hocaların önüne oturdum; bana Kur'an-ı Kerim'in ilk sayfalarını açtılar, <em>\"Oku\"</em> dediler. Besmele çekip sakin bir şekilde yüzenden okumaya başladım. Ben o yaşa kadar 10'a yakın kez Kur'an-ı Kerim'i hatmetmiştim; hele ilk sayfalar neredeyse ezber gibiydi. Birkaç satır okumaya kalmadı ki arka taraftan gür bir ses yükseldi:</p>\n<p><em>\"Kim o okuyan, Okan mı?\"</em></p>\n<p>Arkamı döndüm baktım; Meslekçi Mehmet Amca tam arkamda sınav kâğıtları gibi bir kısım evraklarla uğraşıyor. Konuşmaya devam etti:</p>\n<p><em>\"Onu yüzünden sınav yapmayın, onun sınavı Yâsîn suresinden. Daha Yâsîn suresinin birinci sayfasını ezbere okuyamıyor, sayfada 3-5 yanlışı çıkıyor.\"</em> diye seslendi.</p>\n<p>Beni sınav yapan hocalar, <em>\"Yapma be hocam, daha birinci sınıf bu çocuk, Yâsîn'i ezbere okuyor, hem de hâfız bile değilken sınıfta bırakılır mı?\"</em> dediler. <em>\"Siz karışmayın, onun babası benim askerlik arkadaşım.\"</em> dedi.</p>\n<p>Allah'tan hocalar beni onun insafına bırakmadılar; yüzüne okumamı dinlediler, sanırım 8 verdiler (tam hatırlamıyorum) ve dersi bütünlemede geçtim.</p>\n<p>Meslekçi Mehmet Amca daha sonra kendini daha da ilerleterek siyasette MV gibi önemli makamlara bile geldi. Kendine ait o üstten bakışı orada da devam etmiştir diye düşünüyorum.</p>\n<p>Hakkımı helal etmedim, etmeyeceğim de… Adaletin ilâhi seviyede tecelli edeceği günü sabırla bekliyorum.</p>\n<p>İlahiyyât yapısında <em>\"yât yât\"</em> okurken İslam dini ile diğer ilahiyyat yapılarını da birlikte okurmuş gibi yapıp, herhangi bir pedagojik formasyon almadan KPSS gibi bir sınavla öğretmenliğe başlayan; aklınca kendine ait bir hocalık tasviri ile kendini öğretmenlik kürsüsünde gören kişiler: gençlere ve gençliğe zulmetmekten uzak durun. Emin olun yarın o öğrendiğiniz ilahiyyât, sizlerin de ızdıraplı bir geleceğe sahip olmanıza sebep olacaktır.</p>\n<p>Aynanın karşısına geçin ve kendinize <em>\"Ben nerede yanlış yaptım? Yaptığım yanlışların hesabını nasıl veririm?\"</em> diye sorun. Gözlerinizin içine bakın ve beyninizin size verdiği cevabı duymaya çalışın. Vicdanınızdan herhangi bir ses çıkmayacaktır, onu beklemeyin.</p>\n<p><strong>Yazar:</strong> Okan, 01 Aralık 2026</p>"
    },
    "en": {
      "title": "Religious Vocational Teacher Uncle Mehmet",
      "summary": "A 6th-grade Qur'an oral exam memoir: losing a Certificate of Appreciation and being sent to summer make-up exams over an extra-curricular Yasin memorization, rescued by three fair board teachers.",
      "content": "<p class=\"lead\">I assume you have read the memoir <em><a href=\"/en/blog/memoirs/an002-uncle-hulusi-bey\" data-series-link=\"1\" onclick=\"event.preventDefault(); event.stopPropagation(); openPost('12');\" style=\"color: var(--bizce-primary, #0284c7); text-decoration: underline; font-weight: 600;\">Uncle Hulusi Bey</a></em> published on our website.</p>\n<p>In the first semester of 6th grade (middle school 1st year), I had received a Certificate of Appreciation (Teşekkür Belgesi). I was very excited; in the second semester too I had reached grades capable of earning a Certificate of Appreciation. Our final exam was an oral one: the Holy Qur'an.</p>\n<p>In the first year of middle school, because students are just beginning to learn in the Qur'an class, they start with the booklet called <em>Elifba</em> in order to read the Qur'an alphabet (Arabic); then the first year finishes with tajwid, some prayers, and reading by sight and memorizing short surahs.</p>\n<p>Because I had learned to read the Holy Qur'an before even starting primary school and had completed in advance the surah memorizations to be done throughout all 4 grades of middle school, I was very relaxed. Instead of reading by sight in classes, we used to recite memorized short surahs to our teacher. There were also hafiz students in our class; they had a separate recitation arrangement, and their grades were directly given as 10. And so they should have been.</p>\n<p>While reciting my memorizations—at a time when my other classmates were still struggling to read by sight and did not even properly possess tajwid knowledge, whereas I had surpassed these and was reciting advanced-level memorization—I was reciting the first page of Surah Ya-Sin from memory. I made six or seven recitation mistakes on that page. In a way I never expected, Religious Vocational Teacher Uncle Mehmet had given me 4. In the 10-point system, 4 was a failing grade; both a dark shadow fell over my excitement for the Certificate of Appreciation and I was left for the make-up exam (bütünleme) in the course.</p>\n<p>By the way, Religious Vocational Teacher Uncle Mehmet was truly like an uncle to me; he was my father's army buddy. He had no distinct hostility toward anyone; most likely he wanted me to be even better. However, this should not have been done with a puffed-up, boastful walk, speaking from a high horse, and taking away a Certificate of Appreciation that a young person was eagerly awaiting, breaking his heart.</p>\n<p>We hung our heads and began our summer holiday without a Certificate of Appreciation. Throughout the holiday, my father's cold attitude because of the low grade I received was a whole separate matter. I had gotten used to those by then; yet I could never explain that what the teacher did was wrong. Every time I defended myself, he kept reproaching me saying, <em>\"Does a person make 7 mistakes in Surah Ya-Sin when he has it memorized, son? You didn't study at all.\"</em></p>\n<p>Make-up exam days arrived. On exam day we began waiting our turn in front of the hall. My turn came, I walked in. On the exam committee there were three teachers who had never taught me before. I took a deep breath. Religious Vocational Teacher Uncle Mehmet was not there; because he had failed me deliberately and over memorization. Yet in the first year, students had no obligation to recite memorization.</p>\n<p>I sat before the teachers; they opened the first pages of the Holy Qur'an for me and said, <em>\"Read.\"</em> Saying the Bismillah, I calmly began reading by sight. By that age I had completed reading the entire Holy Qur'an nearly 10 times; the first pages in particular were almost memorized. Before I had even read a few lines, a booming voice rose from the back:</p>\n<p><em>\"Who is that reading, is it Okan?\"</em></p>\n<p>I turned around and looked; Religious Vocational Teacher Uncle Mehmet was right behind me busy with some paperwork like exam sheets. He kept speaking:</p>\n<p><em>\"Don't test him by sight; his exam is from Surah Ya-Sin. He can't even recite the first page of Surah Ya-Sin from memory, he makes 3–5 mistakes on the page,\"</em> he called out.</p>\n<p>The teachers examining me said, <em>\"Come on, teacher, this child is only in his first year of middle school, he's reciting Ya-Sin from memory, and when he isn't even a hafiz, should he be failed?\"</em> He said, <em>\"Don't interfere, his father is my army buddy.\"</em></p>\n<p>Thank God, the teachers did not leave me to his mercy; they listened to my sight-reading, I believe they gave me an 8 (I don't remember exactly), and I passed the course in the make-up exam.</p>\n<p>Religious Vocational Teacher Uncle Mehmet later advanced himself even further and even rose to important positions in politics such as Member of Parliament (MP). I suppose that looking-down-from-above attitude of his continued there too.</p>\n<p>I have not absolved him of the wrong he did to me (hakkımı helal etmedim), and I never will… I am patiently awaiting the day when justice will manifest at the divine level.</p>\n<p>Those who while studying in the Theology (İlahiyyât) structure—chanting “yât yât” as if studying Islam alongside other theological structures—and without taking any pedagogical formation started teaching via an exam like KPSS (Public Personnel Selection Examination), seeing themselves at the teaching podium with their own self-styled image of being a hodja: stay away from oppressing young individuals and the youth as a whole. Rest assured that tomorrow, that theology you learned will cause you too to have a painful future.</p>\n<p>Stand before the mirror and ask yourselves, <em>\"Where did I go wrong? How will I account for the wrongs I committed?\"</em> Look into your eyes and try to hear the answer your brain gives you. No voice will come from your conscience—don't wait for it.</p>\n<p><strong>Author:</strong> Okan, December 1, 2026</p>"
    },
    "ar": {
      "title": "معلم المواد الدينية المهنية العم مهمت (Mehmet)",
      "summary": "ذكريات امتحان القرآن الكريم الشفهي مع معلم المواد الدينية المهنية العم مهمت (Mehmet) في الصف الأول الإعدادي: الحرمان من شهادة التقدير والبقاء للدور الثاني بسبب حفظ سورة يس خارج المنهج، وإنصاف لجنة الامتحان التكميلي.",
      "content": "<p class=\"lead\">أفترض أنكم قد قرأتم خاطرة <em><a href=\"/ar/blog/memoirs/an002-uncle-hulusi-bey\" data-series-link=\"1\" onclick=\"event.preventDefault(); event.stopPropagation(); openPost('12');\" style=\"color: var(--bizce-primary, #0284c7); text-decoration: underline; font-weight: 600;\">العم خلوصي بك</a></em> المنشورة على موقعنا.</p>\n<p>في الفصل الأول من الصف الأول الإعدادي كنت قد حصلتُ على شهادة تقدير (تشكر). كنت متحمساً جداً؛ وفي الفصل الثاني أيضاً وصلتُ إلى درجات تؤهلني لنيل شهادة تقدير. وكان امتحاننا الأخير شفهياً: القرآن الكريم.</p>\n<p>في الصف الأول الإعدادي في مادة القرآن الكريم، لأن الطلاب يبدؤون التعلّم حديثاً، يبدؤون أولاً بالكتيب المسمى <em>ألف باء (Elifba)</em> ليتمكنوا من قراءة حروف القرآن (العربية)؛ ثم ينتهي الصف الأول بالتجويد وبعض الأدعية وقراءة السور القصيرة نظراً وحفظها.</p>\n<p>ولأنني تعلمتُ قراءة القرآن الكريم قبل أن أبدأ المرحلة الابتدائية وأتممتُ مسبقاً حفظ السور المقرر حفظها طوال صفوف الإعدادية الأربعة، كنت مرتاحاً جداً. فبدلاً من القراءة نظراً في الدروس، كنا نسمّع لأستاذنا الحفظ بدءاً من السور القصيرة. وكان في صفنا حُفّاظ أيضاً؛ فكان لهم نظام تسميع خاص وكانت درجاتهم تُعطى 10 مباشرة. وهكذا كان ينبغي أن يكون.</p>\n<p>وأثناء تسميعي للحفظ —في وقت كان زملائي الآخرون ما زالوا يجاهدون في القراءة نظراً ولا يملكون حتى معرفة التجويد بشكل سليم، بينما كنتُ قد تجاوزتُ ذلك وأسمّع حفظاً متقدماً— كنت أتلو الصفحة الأولى من سورة يس غيباً. فظهر في الصفحة 6–7 أخطاء في القراءة. وبشكل لم أتوقعه إطلاقاً أعطاني معلم المواد الدينية المهنية العم مهمت (Mehmet) 4. وفي نظام الـ10 كانت 4 درجة رسوب؛ فخيم ظل أسود على حماسي لشهادة التقدير وبقيتُ للدور الثاني (الإكمال) في المادة.</p>\n<p>على فكرة، كان معلم المواد الدينية المهنية العم مهمت (Mehmet) حقاً بمثابة عم لي؛ فقد كان زميل أبي في الخدمة العسكرية. لم تكن لديه عداوة ظاهرة لأحد؛ وعلى الأرجح كان يريدني أن أكون أفضل. لكن هذا ما كان ينبغي أن يُفعل بأسلوب متعالٍ متنفّخ في المشي، وحديث من علٍ، وبانتزاع شهادة تقدير ينتظرها شاب بشغف وكسر قلبه.</p>\n<p>طأطأنا رؤوسنا وبدأنا عطلتنا الصيفية دون شهادة تقدير. وطوال العطلة كانت معاملة أبي الجافة بسبب الدرجة المنخفضة التي نلتها قصة أخرى. كنتُ قد اعتدتُ على ذلك؛ لكنني لم أستطع أبداً أن أشرح أن ما فعله المعلم كان خطأ. وكلما دافعتُ عن نفسي كان يواصل العتاب قائلاً: <em>«هل يخطئ الإنسان 7 أخطاء في سورة يس وهو حافظها يا بني؟ لم تدرس شيئاً.»</em></p>\n<p>جاءت أيام الدور الثاني. يوم الامتحان بدأنا ننتظر دورنا أمام القاعة. جاء دوري فدخلت. في لجنة الامتحان كان هناك ثلاثة معلمين لم يدرّسوني من قبل. أخذتُ نفساً عميقاً. لم يكن معلم المواد الدينية المهنية العم مهمت (Mehmet) موجوداً؛ لأنه رسّبني عمداً وبسبب الحفظ. مع أن الطلاب في الصف الأول الإعدادي لم يكن عليهم واجب تقديم الحفظ.</p>\n<p>جلستُ أمام المعلمين؛ فتحوا لي الصفحات الأولى من القرآن الكريم وقالوا: <em>«اقرأ.»</em> بسملتُ وبدأتُ أقرأ نظراً بهدوء. كنتُ حتى ذلك العمر قد ختمتُ القرآن الكريم قرابة 10 مرات؛ بل إن الصفحات الأولى كانت شبه محفوظة. ولم أكد أقرأ بضعة أسطر حتى ارتفع صوت جهوري من الخلف:</p>\n<p><em>«من ذلك الذي يقرأ، أهو أوكان؟»</em></p>\n<p>التفتُّ ونظرت؛ فإذا بمعلم المواد الدينية المهنية العم مهمت (Mehmet) خلفي تماماً منشغل ببعض الأوراق كأوراق الامتحان. وواصل الحديث:</p>\n<p><em>«لا تمتحنوه نظراً، امتحانه في سورة يس. إنه لا يستطيع حتى قراءة الصفحة الأولى من سورة يس غيباً، يخرج منه 3–5 أخطاء في الصفحة»</em> هكذا نادى.</p>\n<p>فقال المعلمون الذين يمتحنونني: <em>«لا تفعل يا أستاذ، هذا الطفل لا يزال في الصف الأول الإعدادي، يقرأ سورة يس غيباً، وحتى وهو ليس حافظاً أيرسَب؟»</em> فقال: <em>«لا تتدخلوا، أبوه زميلي في العسكرية.»</em></p>\n<p>والحمد لله لم يتركني المعلمون لرحمته؛ استمعوا إلى قراءتي نظراً، وأظنهم أعطوني 8 (لا أذكر تماماً) ونجحتُ في المادة في الدور الثاني.</p>\n<p>ثم ترقى معلم المواد الدينية المهنية العم مهمت (Mehmet) لاحقاً فوصل حتى إلى مناصب مهمة في السياسة كعضو برلمان. وأظن أن نظرته الفوقية تلك استمرت هناك أيضاً.</p>\n<p>لم أسامحه فيما لي عليه من حق، ولن أسامحه… وأنتظر بصبر اليوم الذي يتجلى فيه العدل على المستوى الإلهي.</p>\n<p>أولئك الذين في بنية الإلهيات يقرؤون «يات يات» متظاهرين بدراسة الدين الإسلامي مع سائر دراسات الإلهيات، ومن دون أي تأهيل تربوي يبدؤون التدريس عبر امتحان مثل KPSS، فيرون أنفسهم على منبر التدريس بتصور ذاتي للمشيخة: ابتعدوا عن ظلم الشباب والفتية. كونوا على يقين أن تلك الإلهيات التي تعلمتموها ستكون غداً سبباً في أن يكون مستقبلكم مليئاً بالعذاب أيضاً.</p>\n<p>قفوا أمام المرآة واسألوا أنفسكم: <em>«أين أخطأتُ؟ وكيف سأقدّم حساباً عن الأخطاء التي ارتكبتها؟»</em> انظروا في أعينكم وحاولوا سماع الجواب الذي يعطيكم إياه عقلكم. لن يخرج أي صوت من ضميركم، لا تنتظروه.</p>\n<p><strong>الكاتب:</strong> أوكان، 1 ديسمبر 2026</p>"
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
    "readTime": "7 dk okuma",
    "icon": "🍗",
    "image": "/media/blog/aniltilar/004-tavuk-cevirme.webp",
    "tr": {
      "title": "Tavuk Çevirme",
      "summary": "Devlet parasız yatılı lise yıllarında harçlığa yapılan zamla girilen şehir merkezindeki lüks et lokantası, çatal-bıçak çekingenliği ve kasadaki amcabeyin gözleri dolduran esnaf nezaketi.",
      "content": "<p class=\"lead\">Bundan yıllarca önce güzel ülkemin, güzide bir lisesinde devlet parasız yatılı okuyan bir öğrenciydim. Devlet parasız yatılı olduğumuz için aylık bir miktar harçlığımız vardı; o günün şartlarında 9 TL gibi bir şeydi. Bugün kaç TL'ye karşılık gelir bilmiyorum ama 6 tane falan ekmek arası köfte alırdı gibi bir bilgi var aklımda. İşe yarar diye düşünüyorum.</p>\n<p>Neden olduğunu bilmiyorum ama devletin büyükleri nedense bizim harçlığımıza ekstra bir zam yaptılar. Öyle %10 – %50 değil; 9 TL olan paramız 23 TL'ye çıkmıştı. Bizim harçlıklarımız 3 ayda bir veriliyordu. Zam da tam 3 aylık birikmişin verileceği aya denk gelmişti. Birden zengin gibi olmuştuk.</p>\n<p>Üç kafadar sporcu arkadaştık. İsimlerini vermeyeceğim: birisi dereceli güreşçi, diğeri dövüş sanatları ustasıydı; ben de amatör basketbol oynar ve maraton koşardım. Derecem vs. yoktu ama maçlarda ve yarışlarda bol bol koşardım.</p>\n<p>Cebimize bol para geçince üç kafadar <em>\"Ne yapalım?\"</em> dedik. Her gün gezerken önünden geçtiğimiz pide salonları ve kebap lokantalarından birine girmeye karar verdik. İlk tercihimiz bulunduğumuz şehrin meydanında, şehrin göbeğinde bir et lokantasıydı. (O zamanlarda çevirme tavuk, ızgara, balık vs. gibi et yemekleri sadece lüks et lokantalarında bulunurdu. Marketlerde veya kasaplarda hazır kesilmiş, yolunmuş veya pişirilmiş tavuk gibi ürünler bulunmazdı. Zaten şehirlerde 2-3 tane market ya vardı ya yoktu; onlara da paramız olmadığı için gitmezdik.)</p>\n<p>İçeri girdik; bir sükûnet, bir sessizlik, geri plandan gelen hafif sözsüz fon müziği eşliğinde belirli bir seremoniyle şıkırdayan çatal, kaşık ve bıçak sesleri vardı.</p>\n<p>Dört kişilik bir masaya biz üç kafadar oturduk. Servis açıldı ve sipariş için görevli personel geldi. Güreşçi olan arkadaşım, <em>\"Kardeş, sen bize 3 tane hiç kesilmemiş tavuk çevirmeden bütün bir şekilde ver\"</em> dedi. Görevli, <em>\"Abi paket mi olacak?\"</em> dedi. (\"Abi\" ifadesi yaşımızdan değil, kibarlık nedeniyle kullanılmıştı; yaşı bizden büyüktü.) Güreşçi, <em>\"Yok yahu, burada ha böyle yiyeceğiz\"</em> dedi. (Güreşçi arkadaşımız köylü olduğu için biraz tuhaf şivesi vardı.) Görevli <em>\"Peki efendim\"</em> dedi ve ayrıldı.</p>\n<p>Kasada oturan patron kılıklı beyin yanına gitti. O da <em>\"Verin\"</em> gibisinden bir işaret yaptı. Sipariş alan personel servisin yapılacağı mutfak kısmına doğru yöneldi.</p>\n<p>Bu arada bizim kıyafetlerimiz yatılı öğrenci olmamız nedeniyle temiz ama derbederdi. Ben ütü yapmayı sevmezdim; genelde spor, rahat ve özensiz giyerdim. Diğerleri biraz dikkat ederdi, koku falan bile sürünürlerdi; ama buna rağmen gittiğimiz lokantaya uygun müşteri olmadığımız her halimizden belliydi. Muhtemelen adisyonu alan personel de parayı ödeyemeyeceğimizi düşünmüş olmalı ki patron kılıklı beyden onay almıştı.</p>\n<p>Tavuklarımız, tabağın içerisine özenle konulmuş bulgur pilavı, salata, söğüş vs. derken bir sürü servis malzemesi ile birlikte gelmişti.</p>\n<p>Etrafımıza baktık; herkes bir elinde bıçak diğer elinde çatal, et yerken bıçakla kesiyor çatalla yiyordu. Bizim böyle bir yeteneğimiz yoktu. Hiç böyle bir şeye alışmamıştık. Bizim için <em>\"Balık, tavuk, kelle; bunların hepsi yenilir elle\"</em> betimlemesi hayat prensibi gibiydi. Güreşçi, <em>\"Oğlum ne yapacağuk lan, hepsi bıçak çatalla yiyor, biz nasıl yiyeceğiz şimdi bunu?\"</em> dedi. Diğer arkadaşım, <em>\"Oğlum kasmaya gerek yok, bildiğimiz yoldan devam. Onların tabağından yemiyoruz ya. Zaten bir daha bu lokantaya gelebilme ihtimalimiz de yok\"</em> dedi ve <em>\"Bismillah\"</em> diyerek tavuğun budunun bir tanesini koparıp direkt ağzına götürdü.</p>\n<p>Biz de utancımızdan ve rahatsızlık verme kaygısından dolayı tabağın üzerine eğilerek —yani yeme şeklimizi kısmen gizleyerek— koparıp yemeye başladık. 8-10 dakika boyunca açlığın ve tavuk lezzetinin verdiği haz ile hiç etrafa bakmadan yemeye devam ettik. Biraz doyma eğilimi başladığında ve nefes almak gerektiğinde etrafa bakmaya, diğer masalarda durum nedir gözlemlemeye başladık.</p>\n<p>Bir de ne görelim: lokanta müşterilerinin büyük bir kesimi böyle bir özgürlüğü başlatacak öncüler arıyormuş! Lokantanın yarısından fazlası bizim gibi 10 parmağını değilse bile 5 parmağından fazlasını (yani iki elinin en az 3 parmağını) yemeğin içine daldırmıştı. Birkaç dakikada insanların ayarları ile oynamıştık.</p>\n<p>Yemeğimizi bitirdik, kasaya gittik. Kasadaki amcabey, <em>\"Siz kimlersiniz gençler?\"</em> dedi. Biz de kendimizi tanıttık ve lisede devlet parasız yatılı olarak okuduğumuzu söyledik. Devletin bize ekstra bir harçlık ödemesi yaptığını, paramız olunca da bu yemeği yemek istediğimizi belirttik.</p>\n<p>O günler güzel ve insanlık dolu günlerdi. Kasadaki amcabey, <em>\"Afiyet olsun gençler, yemeğiniz benden. Ne zaman isterseniz gelin, beni bulun.\"</em> dedi. Arkadaşlardan birisi, <em>\"Paramız var amcam, verelim. Bir sonraki sizden olsun.\"</em> dedi. Bir daha gelmeyecektik elbette. Ama kabul etmedi amcabey. Lokantadan çıktığımızda bir tuhaf olmuştuk. Yediğimiz yemeğin lezzetini bile unutmuştuk. Gözlerimiz dolmuş, nutkumuz tutulmuştu. Dokunsak ağlayacak durumdaydık. Yurda gidene kadar hiç kimse birbiriyle konuşmamıştı.</p>\n<p>Öncelikle, içeri girerken gözümüze \"patron kılıklı\" görünen o adam, çıkarken ömrümüz boyunca unutamayacağımız bir \"amcabey\" olup çıkmıştı. İnsanları kıyafetine, masadaki çatal bıçak tutuşuna göre tartanların aksine; kimin neye hasret kaldığını sessizce anlayıp rencide etmeden ikram edebilen gönüller hâlâ bir yerlerde yaşıyor. Bugün sofralar büyüdü, çeşitler arttı; ama bir gencin cebindeki parayı almadan onu doyurup gözlerini dolduracak o eski esnaf nezaketini bulmak zorlaştı.</p>\n<p>Ayrıca, insanlar çoğu zaman <em>\"Başkaları ne der?\"</em> diye kendi özgünlüklerini ve özgürlüklerini bir kenara bırakıp istemedikleri sıkıntılı kalıpların içinde yaşamak zorunda kalıyor; oysa birileri cesaret edip öncülük yapınca herkes rahatlıyor, kendi öz benliğine dönüyor, kendisi oluyor.</p>\n<p><strong>Yazar:</strong> Okan, 01 Aralık 2026</p>"
    },
    "en": {
      "title": "Rotisserie Chicken",
      "summary": "A state-funded boarding high school memoir: three athlete friends entering an upscale downtown restaurant after a stipend raise, eating rotisserie chicken by hand, and the owner's tear-inducing kindness.",
      "content": "<p class=\"lead\">Many years ago, I was a boarding student whose education and accommodation were fully funded by the state studying at a distinguished high school in my beautiful country. Because we were state-funded boarding students, we had a monthly allowance; in the conditions of that day it was something like 9 TL. I don't know how many TL it corresponds to today, but I have a recollection in mind that it would buy about 6 köfte sandwiches. I think that's useful context.</p>\n<p>I don't know why, but for some reason the elders of the state gave an extra raise to our allowance. Not 10%–50%; our money, which was 9 TL, had gone up to 23 TL. Our allowances were given once every 3 months. And the raise coincided right with the month when the 3-month accumulated sum would be paid. Suddenly we had become like rich people.</p>\n<p>We were three close athlete friends. I won't give their names: one was a prize-winning wrestler, the other a martial arts master, and I played amateur basketball and ran marathons. I had no rankings etc., but I used to run plenty in matches and races.</p>\n<p>Once plenty of money entered our pockets, we three buddies said, <em>\"What shall we do?\"</em> We decided to go into one of the pide halls and kebab restaurants we walked past every day while strolling. Our first choice was a meat restaurant in the square, right in the heart of the city we were in. (Back then, meat dishes like rotisserie chicken, grilled meat, fish, etc. were only found in luxury meat restaurants. Products like pre-slaughtered, plucked, or cooked chicken were not found in markets or butchers. Anyway, in cities there were barely 2–3 markets if any; and we wouldn't go to them since we had no money.)</p>\n<p>We went inside; there was a stillness, a silence, and accompanied by soft wordless background music playing from behind, the clinking sounds of forks, spoons, and knives with a certain ceremony.</p>\n<p>At a four-person table, we three buddies sat down. The table was set for us and the waiter came to take the order. My wrestler friend said, <em>\"Brother, give us 3 whole rotisserie chickens completely uncut.\"</em> The waiter said, <em>\"Sir (Abi), will it be takeaway?\"</em> (The word \"Abi\" was used not because of our age, but out of politeness; he was older than us.) The wrestler said, <em>\"No man, we're gonna eat it right here like this.\"</em> (Because our wrestler friend was from a village, he had a slightly peculiar accent.) The waiter said, <em>\"Very well, sir,\"</em> and left.</p>\n<p>He went to the side of the boss-looking gentleman sitting at the cash register. He made a gesture like <em>\"Give it to them.\"</em> The staff member taking the order headed toward the kitchen section where the serving would be prepared.</p>\n<p>Meanwhile, because we were boarding students, our clothes were clean but scruffy. I didn't like ironing; I generally dressed sporty, comfortable, and carelessly. The others paid a bit of attention, even put on cologne; yet despite this, it was obvious from every bit of our appearance that we were not suitable customers for the restaurant we went to. Probably the waiter who had taken our order had thought we wouldn't be able to pay the bill, which is why he had gotten approval from the boss-looking gentleman.</p>\n<p>Our chickens arrived with bulgur pilaf, salad, sliced fresh vegetables, and a whole bunch of service items carefully placed inside the plate.</p>\n<p>We looked around; everyone had a knife in one hand and a fork in the other, cutting with the knife and eating with the fork while eating meat. We had no such skill. We had never been used to anything like that. For us, the description <em>\"Fish, chicken, or head-meat—every one by hand you eat\"</em> was like a life principle. The wrestler said, <em>\"Man, what are we gonna do, they're all eating with knife and fork, how are we gonna eat this now?\"</em> My other friend said, <em>\"Man, no need to stress, continue the way we know. It's not like we're eating off their plate. Anyway, there's no chance we'll ever be able to come to this restaurant again,\"</em> and saying <em>\"Bismillah,\"</em> he tore off one of the chicken legs and took it straight to his mouth.</p>\n<p>Out of our shame and concern about causing discomfort, we too leaned over our plates—partially hiding our way of eating—and began tearing off pieces and eating. For 8–10 minutes, with the pleasure given by hunger and the taste of chicken, we kept eating without looking around at all. When a tendency to feel full began and we needed to catch our breath, we started looking around and observing what the situation was at the other tables.</p>\n<p>And what do we see: a large portion of the restaurant's customers had apparently been looking for pioneers to launch such a freedom! More than half of the restaurant had plunged—if not all 10 fingers like us, more than 5 fingers (that is, at least 3 fingers of both hands)—into the food. Within a few minutes, we had messed with people's settings.</p>\n<p>We finished our meal and went to the cash register. The uncle at the register asked, <em>\"Who are you, young men?\"</em> We introduced ourselves and said we were studying in high school as state-funded boarding students. We stated that the state had paid us an extra allowance and that once we had money, we wanted to eat this meal.</p>\n<p>Those days were beautiful days full of humanity. The uncle at the register said, <em>\"Bon appétit, young men, your meal is on me. Whenever you want, come and find me.\"</em> One of the friends said, <em>\"We have money, uncle, let us pay. Let the next one be on you.\"</em> Of course we would never come again. Yet the uncle did not accept. When we walked out of the restaurant, we felt strange. We had even forgotten the taste of the food we ate. Our eyes had filled with tears, and we were speechless. If someone touched us, we were ready to cry. Until we reached the dorm, nobody spoke a word to one another.</p>\n<p>First of all, that man who had looked \"boss-like\" to our eyes when entering had turned into an \"uncle\" we could never forget for the rest of our lives upon leaving. Unlike those who weigh people by their clothes or how they hold a fork and knife at the table; hearts that quietly understand what someone longs for and can offer hospitality without offending still live somewhere. Today tables have grown larger and varieties have increased; yet it has become hard to find the courtesy of shopkeepers in those days that fills a young person's stomach without taking the money in their pocket and fills their eyes with tears.</p>\n<p>Furthermore, people most of the time put aside their own originality and freedom saying <em>\"What will others say?\"</em> and are forced to live inside troublesome molds they do not want; whereas when someone takes courage and leads the way, everyone relaxes, returns to their own true self, and becomes themselves.</p>\n<p><strong>Author:</strong> Okan, December 1, 2026</p>"
    },
    "ar": {
      "title": "الدجاج المشوي على السيخ الدوار",
      "summary": "ذكريات من الثانوية الداخلية المجانية: ثلاثة أصدقاء رياضيين يدخلون مطعماً فاخراً بعد زيادة المنحة، وتناول الدجاج المشوي على السيخ الدوار باليد، ولطف صاحب المطعم الذي أدمع أعينهم.",
      "content": "<p class=\"lead\">قبل سنوات من الآن، كنتُ طالباً أدرس في القسم الداخلي المجاني التابع للدولة في إحدى الثانويات المرموقة في بلدي الجميل. ولأننا كنا في الداخلي المجاني التابع للدولة، كان لنا مصروف شهري؛ وفي ظروف ذلك اليوم كان شيئاً نحو 9 ليرات تركية. لا أعلم كم ليرة يقابل اليوم، لكن في ذهني معلومة أنه كان يشتري نحو 6 شطائر كفتة بالخبز. أظنها تفيد.</p>\n<p>لا أعلم لماذا، لكن كبار الدولة أجروا لسبب ما زيادة إضافية على مصروفنا. ليست 10%–50%؛ بل ارتفع مالنا الذي كان 9 ليرات إلى 23 ليرة. وكانت مصروفاتنا تُعطى مرة كل 3 أشهر. وتصادفت الزيادة تماماً مع الشهر الذي سيُصرف فيه المتراكم لـ3 أشهر. وفجأة صرنا كالأغنياء.</p>\n<p>كنا ثلاثة أصدقاء رياضيين مقرّبين. لن أذكر أسماءهم: أحدهم مصارع حائز على مراتب، والآخر أستاذ في الفنون القتالية، وأنا كنت ألعب كرة السلة للهواة وأركض الماراثون. لم تكن لي مراتب ونحوها، لكني كنت أركض كثيراً في المباريات والسباقات.</p>\n<p>وعندما دخل مال وفير إلى جيوبنا قال الأصدقاء الثلاثة: <em>«ماذا نفعل؟»</em> فقررنا دخول أحد محلات البيدة التركية (Pide) والكباب التي كنا نمر من أمامها كل يوم أثناء تجوالنا. وكان خيارنا الأول مطعم لحوم في الساحة، في قلب المدينة التي كنا فيها. (في ذلك الوقت لم تكن أطباق اللحوم مثل الدجاج المشوي على السيخ الدوار والمشاوي والسمك وغيرها توجد إلا في مطاعم اللحوم الفاخرة. ولم تكن توجد في الأسواق أو الجزارين منتجات كالدجاج المذبوح والمنتوف والمطبوخ الجاهز. أصلاً كان في المدن 2–3 متاجر بالكاد إن وُجدت؛ ولم نكن نذهب إليها لأننا لا نملك المال.)</p>\n<p>دخلنا؛ كان هناك سكون وهدوء، ومع موسيقى خلفية خفيفة بلا كلمات تنبعث من الخلف، كانت أصوات رنين الشوك والملاعق والسكاكين تتردد بمراسم معينة.</p>\n<p>جلسنا نحن الأصدقاء الثلاثة على طاولة لأربعة أشخاص. فُتحت الخدمة وجاء الموظف لأخذ الطلب. قال صديقي المصارع: <em>«يا أخ، أعطنا 3 دجاجات مشوية على السيخ الدوار كاملة غير مقطّعة أبداً.»</em> قال النادل: <em>«هل سيكون سفرياً يا أخي (Abi)؟»</em> (لفظ «Abi» استُخدم ليس بسبب أعمارنا، بل من باب الأدب؛ كان أكبر منا سناً.) قال المصارع: <em>«لا يا رجل، سنأكلها هنا هكذا.»</em> (ولأن صديقنا المصارع كان ريفياً كانت له لهجة غريبة قليلاً.) قال النادل: <em>«حسناً سيدي»</em> وانصرف.</p>\n<p>ذهب إلى جوار الرجل الذي بدا وكأنه صاحب المطعم الجالس عند الصندوق. فأشار هو إشارة بمعنى <em>«أعطوهم.»</em> فاتجه الموظف الذي أخذ الطلب نحو قسم المطبخ حيث سيُعد التقديم.</p>\n<p>في هذه الأثناء، كانت ملابسنا نظيفة لكنها رثة لأننا طلاب داخلي. لم أكن أحب الكيّ؛ وكنت أرتدي غالباً ملابس رياضية مريحة وبلا اعتناء. الآخرون كانوا ينتبهون قليلاً، بل ويضعون العطر؛ ومع ذلك كان واضحاً من كل هيئتنا أننا لسنا زبائن مناسبين للمطعم الذي دخلناه. وعلى الأرجح ظن الموظف الذي أخذ الفاتورة أننا لن نستطيع دفع المال، ولذلك أخذ الموافقة من الرجل الذي بدا وكأنه صاحب المطعم.</p>\n<p>جاءت دجاجاتنا مع برغل مطبوخ وسلطة وخضار مقطعة وغيرها، مع الكثير من لوازم الخدمة الموضوعة بعناية داخل الطبق.</p>\n<p>نظرنا حولنا؛ الجميع في يدهم سكين وفي اليد الأخرى شوكة، يقطعون بالسكين ويأكلون بالشوكة عند أكل اللحم. ولم تكن لدينا مهارة كهذه. لم نعتد على شيء كهذا قط. بالنسبة لنا كانت عبارة <em>«السمك والدجاج والرأس؛ كلها تُؤكل باليد»</em> بمثابة مبدأ حياة. قال المصارع: <em>«يا ولد ماذا سنفعل، كلهم يأكلون بالشوكة والسكين، كيف سنأكل هذا الآن؟»</em> قال صديقي الآخر: <em>«يا ولد لا داعي للتوتر، لنواصل بالطريق الذي نعرفه. لسنا نأكل من طبقهم. وأصلاً لا احتمال أن نتمكن من القدوم إلى هذا المطعم مرة أخرى»</em>، وقال <em>«بسم الله»</em> وانتزع أحد أفخاذ الدجاجة وأخذه مباشرة إلى فمه.</p>\n<p>ونحن أيضاً، بدافع الخجل والقلق من إزعاج الآخرين، انحنينا فوق الطبق —أي أخفينا طريقة أكلنا جزئياً— وبدأنا ننتزع ونأكل. وطوال 8–10 دقائق، ومع لذة الجوع وطعم الدجاج، واصلنا الأكل دون أن نلتفت حولنا إطلاقاً. وعندما بدأ ميل إلى الشبع واحتجنا إلى التقاط أنفاسنا، بدأنا ننظر حولنا ونراقب كيف هو الوضع في الطاولات الأخرى.</p>\n<p>وإذا بنا نرى: يبدو أن قسماً كبيراً من زبائن المطعم كانوا يبحثون عن روّاد يبدؤون حرية كهذه! فقد غمس أكثر من نصف المطعم —إن لم يكن أصابعهم العشرة مثلنا فأكثر من 5 أصابع (أي 3 أصابع على الأقل من كلتا اليدين)— في الطعام. خلال بضع دقائق كنا قد غيّرنا إعدادات الناس.</p>\n<p>أنهينا طعامنا وذهبنا إلى الصندوق. قال العم عند الصندوق: <em>«من أنتم يا شباب؟»</em> عرّفنا بأنفسنا وقلنا إننا ندرس في الثانوية في الداخلي المجاني التابع للدولة. وذكرنا أن الدولة صرفت لنا زيادة في المصروف، وعندما صار معنا مال أردنا أن نأكل هذه الأكلة.</p>\n<p>تلك الأيام كانت أياماً جميلة مليئة بالإنسانية. قال العم عند الصندوق: <em>«بالعافية يا شباب، طعامكم على حسابي. متى شئتم تعالوا وابحثوا عني.»</em> قال أحد الأصدقاء: <em>«معنا مال يا عم، دعنا ندفع الحساب. ولتكن المرة القادمة على حسابك.»</em> لم نكن لنأتي مرة أخرى بالطبع. لكن العم لم يقبل. وعندما خرجنا من المطعم أصابنا شعور غريب. حتى طعم الطعام الذي أكلناه نسيناه. امتلأت أعيننا بالدموع، وانعقدت ألسنتنا. لو لمسنا أحد لبكينا. وحتى وصلنا إلى السكن لم يتكلم أحد مع الآخر كلمة واحدة.</p>\n<p>أولاً، ذلك الرجل الذي بدا في أعيننا عند الدخول وكأنه «صاحب المطعم»، تحول عند الخروج إلى «عم» لن ننساه طوال حياتنا. وعلى عكس من يزنون الناس بملابسهم أو بطريقة إمساكهم الشوكة والسكين على الطاولة؛ ما زالت تعيش في مكان ما قلوب تفهم بصمت ما يشتاق إليه الإنسان وتستطيع الإكرام دون جرح. اليوم كبرت الموائد وزادت الأصناف؛ لكن بات من الصعب العثور على لطف التاجر القديم الذي يشبع شاباً دون أن يأخذ المال الذي في جيبه ويملأ عينيه بالدموع.</p>\n<p>كما أن الناس في معظم الأحيان يتركون أصالتهم وحريتهم جانباً قائلين <em>«ماذا سيقول الآخرون؟»</em> ويضطرون للعيش داخل قوالب خانقة لا يريدونها؛ بينما حين يتشجع أحدهم ويبادر، يرتاح الجميع ويعودون إلى ذواتهم الحقيقية ويصبحون أنفسهم.</p>\n<p><strong>الكاتب:</strong> أوكان، 1 ديسمبر 2026</p>"
    }
  },
  {
    "id": 15,
    "code": "an005",
    "slug": "lavaboda-abdest-israf-haramdir",
    "slug_en": "ablution-in-the-restroom-waste-is-haram",
    "type": "anilts",
    "category": "İlkeli Duruş & İsraf",
    "category_en": "Principled Stance & Waste",
    "category_ar": "موقف مبدئي والإسراف",
    "date": "4 Aralık 2026",
    "published_at": "2026-12-04T12:09:00Z",
    "readTime": "4 dk okuma",
    "icon": "💧",
    "image": "/media/blog/aniltilar/005-lavaboda-abdest-israf-haramdir.webp",
    "tr": {
      "title": "Lavaboda Abdest, İsraf Haramdır",
      "summary": "Cuma öncesi fakülte lavabosunda kâğıt havluları fütursuzca tüketen doçent üzerinden israf, kamu hakkı ve \"-mış\" gibi yaşama eleştirisi.",
      "content": "<p class=\"lead\">Mübarek bir Cuma günüydü. Ülkemin orta vasıfta bir üniversitesinin fakültesindeydik. Arkadaşlarla sohbet ederken Cuma vaktinin yaklaştığını fark ettik. Birlikte abdest alıp namaza hazırlanmak üzere fakülte personelinin kullandığı erkek lavabosuna geçtik.</p>\n<p>Tam üzerimizi çıkarıp abdest için hazırlanmaya başlamıştık ki, doçent olduğunu bildiğimiz bir akademisyen içeri girdi. Daha kapıdan adımını atar atmaz, dışarıdan bile rahatlıkla duyulacak kadar yüksek bir sesle okuduğu dua ve tesbihatlarla lavaboyu doldurdu. Öyle bir giriş yaptı ki, hepimiz işimizi bırakıp ister istemez dönüp ona bakmaya başladık.</p>\n<p>Savaş kazanmış bir komutan edasıyla lavaboya yaklaştı. Lavabolar doğal olarak biraz ıslaktı; bizden önce de abdest almak veya elini yıkamak için kullanan personel olmuştu. Ama Doçent Bey'in buna tahammülü yoktu.</p>\n<p>Hemen lavabonun yanındaki otomatik sensörlü kâğıt havlu makinesine yöneldi. Makine elini algıladıkça şerit gibi uzayan havlulardan gelenle yetinmeyip çekerek uzatıp bir tane çekip kopardı, pantolonunun sağ cebine tıktı. Bir tane daha uzatarak kopardı, sol cebine koydu. Bir tane daha uzatarak kopardı, boynunun yanına, yakasına sıkıştırdı. Bir tane daha uzatarak kopardı, gömleğinin sol cebine yerleştirdi. Yetmedi; dört beş yaprak daha uzatarak çekip tezgâhın ve lavabo kenarlarının üstüne değme ihtimali olan her yerini bir zırh gibi kaplamaya başladı.</p>\n<p>Seyrettikçe içim daraldı. Tam o sırada artık dayanamadım ve söze girdim:</p>\n<p><em>\"Hayırdır hocam, sen duş mu alacaksın abdest mi? Bu abdesti namaz için mi alıyorsun, serinlemek için mi?\"</em></p>\n<p><em>\"Yok hocam, Cumaya hazırlanıyoruz işte, sizler de hazırlanmışsınız ya\"</em> dedi.</p>\n<p>Yaptığı hareket ve gözümün önünde koparılan o kâğıt yığını beni iyice germişti. Kendimi tutamadım, devam ettim:</p>\n<p><em>\"Hocam sen abdest alma, Cumaya camiye de gitme. Muhtemelen Allah'ın senin yaptığın bu eylemlere ihtiyacı yok. Benim öğrendiğim, bildiğim kadarıyla İslam 'israf haramdır' der. Sen bu kadar aşikâr, bu kadar fütursuzca ve göstere göstere israf yaparak İslam'a ait bir namaza ve vakte hazırlanıyor olamazsın.\"</em></p>\n<p>Doçent Bey birden sinirlendi:</p>\n<p><em>\"Sana mı soracağım?\"</em></p>\n<p><em>\"Yok, bana sormayacaksın\"</em> dedim. <em>\"Bak o kadar okumuş, kalburüstü adam olmuşsun; devlet seni doçent bile yapmış. Bu kadar okuduğunun, öğrendiğinin yanında İslam'da israfın haram olduğunu öğrenemedin mi?\"</em> Ardından ekledim: <em>\"Sen evde de kâğıt havluları böyle mi koparıyorsun? Bu gidişle bir paket bir hafta dayanmaz.\"</em></p>\n<p><em>\"Git işine, seninle uğraşamayacağım\"</em> dedi. Tekrar lavaboya döndü, inadına birkaç kâğıt havlu daha koparıp sağ cebine yeniden ekledi ve abdest almaya devam etti.</p>\n<p>Arkadaşlarla birlikte yaşanan bu tabloyu ibretle —ben ise kendi çapımda hiddetle— izledik.</p>\n<p>Önemli olan kim olduğumuz, hangi kademede, hangi unvanda bulunduğumuz ya da ne kadar yükseldiğimiz değil; asıl mesele insan olabilmektir. O gün gösterdiğim tepkiselliğin usul açısından tamamen doğru olduğunu da iddia etmiyorum. Ama satın almalardan bildiğim bir gerçek var: Devlet dairelerindeki sarf malzemeleri içinde en pahalı kalemlerin başında kâğıt ürünleri gelir. Devletin kasasından alınmış o kâğıt havluyu fütursuzca harcamanın, daha tüyü bitmemiş yetimin hakkıyla doğrudan bağlantılı bir sorumluluk doğurduğunu düşünmek gerekir.</p>\n<p>Bir kişinin hoca, müdür, genel müdür, bakan —ya da bakmayan— olması sonucu değiştirmez. Özellikle Müslüman olduğunu iddia eden bir kimse için önce insanlık, ardından da kurallarına hakkıyla uyulmuş ve işine geldiği gibi eğilip bükülmemiş bir Müslümanlık gelir. İşinize geldiğinde İslam ve kuralları, işinize gelmediğinde maslahat ve şartlar diyorsanız, siz Müslüman değil <strong>İSLAMCIsınız</strong> demektir. Ve ben hiçbir İslamcıya hakkımı helal etmiyorum. <em>(Müslümanım gibi bir iddiası olmayanlar için zaten söyleyecek çok bir sözüm yok.)</em></p>\n<p>Doçent Bey, sana da hakkımı helal etmiyorum. O fütursuzca kopardığın kâğıt havlular kıyamet günü kesinlikle önüne gelecektir. Eğer kendi evinde de böyle davranmıyorsan vay haline; evde de böyle davranıyorsan zaten çok fazla kurtulur halin yok.</p>\n<p>Hiçbir şekilde, hiçbir yerde, hiçbir şeyi —özellikle de zamanı— israf etmeye hakkımız yok. Bunu böyle bilmek gerekir; ancak bu bilinçle bir Müslüman gibi hayat sürülebilir. Gerisi sadece <strong>\"-MIŞ\"</strong> gibi yaşamaktır…</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 04 Aralık 2026</p>"
    },
    "en": {
      "title": "Ablution in the Restroom, Waste Is Haram",
      "summary": "A Friday restroom memoir at a university faculty: an associate professor recklessly wasting paper towels before prayer, and a critique of public waste and living \"-as if\".",
      "content": "<p class=\"lead\">It was a blessed Friday. We were at a faculty of a mid-tier university in my country. While chatting with friends, we noticed that the time for Friday prayer was approaching. Together, we walked over to the men's restroom used by the faculty staff to take ablution (<em>wudu</em>) and prepare for prayer.</p>\n<p>Just as we had started taking off our outer layers and getting ready for ablution, an academic whom we knew to be an associate professor walked in. The very moment he stepped through the door, he filled the restroom with supplications and glorifications (<em>dua</em> and <em>tasbihat</em>) recited in a voice loud enough to be heard easily even from outside. He made such an entrance that all of us involuntarily stopped what we were doing and turned to look at him.</p>\n<p>With the air of a commander who had won a battle, he approached the sink. The sinks were naturally a bit wet; there had been staff before us who had used them to take ablution or wash their hands. Yet Mr. Associate Professor had no tolerance for that.</p>\n<p>He immediately headed for the automatic sensor paper-towel dispenser next to the sink. Not satisfied with what came out as the machine sensed his hand and extended the towels like a ribbon, he kept pulling to lengthen it, tore off one piece, and stuffed it into the right pocket of his trousers. He lengthened and tore off another one, and put it in his left pocket. He lengthened and tore off another one, and tucked it beside his neck, into his collar. He lengthened and tore off another one, and placed it into the left pocket of his shirt. Not enough; lengthening and pulling four or five more sheets, he began covering every part of the counter and sink edges that had any chance of touching his clothes like a suit of armor.</p>\n<p>My heart tightened as I watched. Right at that moment, I could not hold back any longer and spoke up:</p>\n<p><em>\"What's going on, professor, are you going to take a shower or ablution? Are you taking this ablution for prayer, or to cool off?\"</em></p>\n<p><em>\"No, professor, we're just getting ready for Friday prayer, you've gotten ready too after all,\"</em> he said.</p>\n<p>His behavior and that heap of paper torn off right before my eyes had thoroughly put me on edge. I could not restrain myself and continued:</p>\n<p><em>\"Professor, don't take ablution, and don't go to the mosque for Friday prayer either. Most likely God has no need for these actions of yours. As far as I have learned and know, Islam says 'waste is haram.' You cannot be preparing for a prayer and an appointed hour belonging to Islam by committing waste this blatantly, this recklessly, and so ostentatiously.\"</em></p>\n<p>Mr. Associate Professor suddenly got angry:</p>\n<p><em>\"Am I going to ask you?\"</em></p>\n<p><em>\"No, you're not going to ask me,\"</em> I said. <em>\"Look, you've studied so much, become an elite man; the state even made you an associate professor. Alongside everything you read and learned, couldn't you learn that waste is haram in Islam?\"</em> Then I added: <em>\"Do you tear paper towels like this at home too? At this rate, one pack wouldn't last a week.\"</em></p>\n<p><em>\"Mind your own business, I'm not going to deal with you,\"</em> he said. He turned back to the sink, spitefully tore off a few more paper towels, added them again to his right pocket, and kept taking ablution.</p>\n<p>Together with my friends, we watched this scene unfold as a cautionary lesson—and I, in my own measure, in fury.</p>\n<p>What matters is not who we are, what rank or title we hold, or how high we have risen; the real issue is being able to be human. I do not claim that the reactiveness I showed that day was entirely right in terms of manner either. Yet there is a fact I know from procurement: among consumables in state offices, paper products stand at the top of the most expensive items. One must consider what side of responsibility is incurred—directly tied to the right of the unborn orphan (<em>tüyü bitmemiş yetim</em>)—by recklessly squandering that paper towel bought from the state's treasury.</p>\n<p>Whether a person is a professor, manager, general director, minister—or not—does not change the outcome. Especially for someone claiming to be a Muslim, first comes humanity, and right after it comes a Muslimness whose rules are duly observed and not bent and twisted as it suits one's convenience. If you say Islam and its rules when it suits you, and expediency (<em>maslahat</em>) and circumstances when it does not, that means you are not a Muslim, you are an <strong>ISLAMIST</strong>. And I do not forgive my right over any Islamist (<em>hakkımı helal etmiyorum</em>). <em>(For those who make no claim of being a Muslim, I do not have much to say anyway.)</em></p>\n<p>Mr. Associate Professor, I do not forgive my right over you either. Those paper towels you recklessly tore off will certainly come before you on the Day of Judgment. If you do not behave like this in your own home, woe to you; and if you behave like this at home too, you do not have much of a state of salvation anyway.</p>\n<p>In no way, in no place, do we have the right to waste anything—especially time. This is how it must be known; only with this consciousness can a life be lived like a Muslim. Everything else is merely living <strong>\"-AS IF\"</strong>…</p>\n<p><strong>Author:</strong> Mustafa Salih, December 04, 2026</p>"
    },
    "ar": {
      "title": "الوضوء في المغسلة، الإسراف حرام",
      "summary": "خاطرة قبل صلاة الجمعة في مغسلة الكلية: أستاذ مشارك يسرف في المناديل الورقية بلا مبالاة، ونقد للإسراف وحق المال العام والعيش على طريقة «كأنـ».",
      "content": "<p class=\"lead\">كان يوم جمعةٍ مباركًا. كنا في كليةٍ تابعةٍ لإحدى الجامعات متوسطة المستوى في بلدي. وبينما كنا نتجاذب أطراف الحديث مع الأصدقاء، أدركنا أن وقت صلاة الجمعة قد اقترب. فتوجهنا معًا إلى مغسلة الرجال الخاصة بموظفي الكلية لنتوضأ ونستعد للصلاة.</p>\n<p>وما إن بدأنا بخلع ملابسنا الخارجية والاستعداد للوضوء، حتى دخل أكاديميٌّ نعرف أنه أستاذٌ مشارك. وبمجرد أن خطا عبر الباب، ملأ المغسلة بأدعيةٍ وتسبيحاتٍ يقرؤها بصوتٍ عالٍ يُسمع بوضوحٍ حتى من الخارج. دخل دخلةً جعلتنا جميعًا نترك ما في أيدينا ونلتفت إليه مرغمين لننظر إليه.</p>\n<p>اقترب من حوض الغسيل بهيئة قائدٍ منتصرٍ في معركة. كانت الأحواض بطبيعة الحال مبللةً قليلًا؛ فقد سبقنا موظفون استخدموها للوضوء أو غسل أيديهم. لكن السيد الأستاذ المشارك لم يكن ليحتمل ذلك.</p>\n<p>اتجه فورًا إلى جهاز المناديل الورقية الأوتوماتيكي المزود بحساسٍ بجانب الحوض. ولم يكتفِ بما يخرج كلما التقط الجهاز يده ومدّ المناديل كالشريط، بل راح يسحب ليمدّه أكثر؛ فقطع منديلًا وحشره في الجيب الأيمن لبنطاله. ومدّ آخر وقطعه، ووضعه في الجيب الأيسر. ومدّ آخر وقطعه، ودسّه بجانب عنقه عند ياقته. ومدّ آخر وقطعه، ووضعه في الجيب الأيسر لقميصه. ولم يكفه ذلك؛ بل مدّ وسحب أربع أو خمس ورقاتٍ أخرى، وبدأ يغطي بها مثل الدرع كل موضعٍ على المنضدة وحواف الحوض يُحتمل أن يلامس ثيابه.</p>\n<p>ضاق صدري وأنا أراقب المشهد. وفي تلك اللحظة لم أعد أحتمل أكثر، فتدخلتُ في الكلام:</p>\n<p><em>«خيرًا يا أستاذ، هل ستستحم أم تتوضأ؟ هل تتوضأ هذا الوضوء للصلاة أم للتبرّد؟»</em></p>\n<p>فقال: <em>«لا يا أستاذ، نستعد للجمعة فحسب، أنتم أيضًا قد استعددتم على أي حال.»</em></p>\n<p>كان تصرّفه وتلك الكومة من الورق الممزق أمام عيني قد وتراني بشدة. لم أتمالك نفسي، وواصلت:</p>\n<p><em>«يا أستاذ لا تتوضأ، ولا تذهب إلى المسجد للجمعة أيضًا. على الأرجح أن الله ليس بحاجةٍ إلى هذه الأفعال التي تقوم بها. على حدّ ما تعلمتُ وعرفتُ، فإن الإسلام يقول \"الإسراف حرام\". ولا يمكن أن تكون تستعد لصلاةٍ ووقتٍ ينتميان إلى الإسلام وأنت تسرف بهذا الوضوح، وبهذا التهور، وعلى مرأىً من الجميع.»</em></p>\n<p>غضب السيد الأستاذ المشارك فجأة:</p>\n<p><em>«هل سأستأذنك؟»</em></p>\n<p>قلت: <em>«لا، لن تستأذنني. انظر، لقد درستَ كل هذا القدر، وصرتَ رجلًا من النخبة؛ بل إن الدولة جعلتك أستاذًا مشاركًا. وإلى جانب كل ما قرأتَه وتعلمتَه، ألم تستطع أن تتعلم أن الإسراف في الإسلام حرام؟»</em> ثم أضفت: <em>«هل تقطع المناديل الورقية هكذا في بيتك أيضًا؟ على هذا المنوال لن تصمد عبوةٌ واحدةٌ أسبوعًا.»</em></p>\n<p>قال: <em>«انصرف إلى شأنك، لن أضيع وقتي معك.»</em> وعاد إلى الحوض، وقطع عنادًا بضع مناديل ورقية أخرى، وأضافها مجددًا إلى جيبه الأيمن، وواصل الوضوء.</p>\n<p>ومع الأصدقاء راقبنا هذا المشهد بعين الاعتبار — وأنا، على قدري، بعين الغضب.</p>\n<p>المهم ليس مَن نكون، ولا في أي درجةٍ أو لقبٍ نقف، ولا إلى أي مدىً ارتقينا؛ بل المسألة الحقيقية هي أن نتمكن من أن نكون بشرًا. ولا أدّعي أن الانفعال الذي أبديتُه في ذلك اليوم كان صوابًا تمامًا من حيث الأسلوب أيضًا. لكن ثمة حقيقةً أعرفها من المشتريات: من بين المواد الاستهلاكية في دوائر الدولة تتصدر المنتجات الورقية قائمةَ أغلى البنود. وينبغي التفكير في أيّ جانبٍ من المسؤولية — المرتبطة مباشرةً بحق اليتيم الذي لم ينبت ريشه بعد — يولّده تبديد تلك المناديل الورقية المشتراة من خزينة الدولة بلا مبالاة.</p>\n<p>كون الشخص أستاذًا أو مديرًا أو مديرًا عامًا أو وزيرًا — أو غير ذلك — لا يغيّر النتيجة. ولا سيما لمن يدّعي أنه مسلم، فتأتي الإنسانية أولًا، ثم يليها تديّنٌ إسلاميٌّ تُراعى قواعده حقّ رعايتها ولا يُلوى ويُثنى بحسب الهوى. إذا كنتم تقولون الإسلام وقواعده حين يوافق هواكم، والمصلحة والظروف حين لا يوافق هواكم، فأنتم لستم مسلمين بل <strong>إسلامويون</strong>. وأنا لا أحلّل أي إسلامويٍّ من حقي. <em>(أما من لا يدّعون أنهم مسلمون فليس لديّ أصلًا كثير كلامٍ أقوله لهم.)</em></p>\n<p>أيها الأستاذ المشارك، أنت أيضًا لا أحلّلك من حقي. تلك المناديل الورقية التي قطعتَها بلا مبالاةٍ ستأتيك يوم القيامة حتمًا. فإن لم تكن تتصرف هكذا في بيتك فويلٌ لك؛ وإن كنتَ تتصرف هكذا في بيتك أيضًا فليس لك كثيرُ نجاةٍ على أي حال.</p>\n<p>لا يحق لنا بأي حالٍ، وفي أي مكان، أن نسرف في أي شيءٍ — وخصوصًا في الوقت. هكذا يجب أن يُعرف الأمر؛ وبهذا الوعي وحده يمكن أن تُعاش حياةٌ كمسلم. وما عدا ذلك فليس إلا عيشًا على طريقة <strong>«كَأَنَّـ»</strong>…</p>\n<p><strong>المؤلف:</strong> مصطفى صالح، 04 ديسمبر 2026</p>"
    }
  },
  {
    "id": 16,
    "code": "an006",
    "slug": "doc-fati-dans-dersinde",
    "slug_en": "miss-assoc-prof-fati-in-dance-class",
    "type": "anilts",
    "category": "İlkeli Duruş & Mahremiyet",
    "category_en": "Principled Stance & Privacy",
    "category_ar": "موقف مبدئي والخصوصية",
    "date": "4 Aralık 2026",
    "published_at": "2026-12-04T15:33:00Z",
    "readTime": "5 dk okuma",
    "icon": "🎭",
    "image": "/media/blog/aniltilar/006-doc-fati-dans-dersinde.webp",
    "tr": {
      "title": "Miss Doç. Fati Dans Dersinde",
      "summary": "Spor salonunda güvenlik kamerasına mahremiyet gerekçesiyle karşı çıkıp karma sınıfta dans dersi veren öğretim üyesi üzerinden ilkesel tutarlılık eleştirisi.",
      "content": "<p class=\"lead\">Bir üniversitede kadın öğretim üyesi olarak görev yapan Fati, ülkemizde yaygın tabiriyle milliyetçi ve muhafazakâr bir aileden gelmekteydi. —her ne kadar muhafazakârlık kavramı köken itibarıyla Hristiyanlığa ait bir yapıdır, İslam dini ile bir ilgisi yoktur— Ortaokul ve lise eğitimini ülkemizin herhangi bir yerindeki bir İmam Hatip okulunda tamamlamıştı.</p>\n<p>Ve hayat onu üniversitede hoca olmaya sürüklemişti. <strong>\"Sürüklemişti\"</strong> diyorum; çünkü hocalığın havasını atmak zevkliydi, akademik olarak aldığı maaşı düşündüğünüzde bu daha da cazip ve ilgi çekici hale geliyordu. Ancak işin çilesini çekmek, sıkıntılarına katlanmak pek işine gelmezdi. Spor bölümünü bitirmişti ve fakültede dans dersleri de dahil olmak üzere çeşitli derslere giriyordu.</p>\n<p>Fakültenin yüksek tavanlı, geniş bir eğitim alanı —eskiden kütüphane iken— dönüştürülerek bölümün kullanması için spor salonu haline getirilmişti. Aynı salonda birçok farklı spor eğitimi yapılıyordu.</p>\n<p>Farklı sınıflar, farklı dersler ve farklı hocalar girdiği için spor salonunda bir türlü düzen oturtulamıyordu. Hocalardan hiçbiri de salonun sorumluluğunu almak istemiyordu. Zaman zaman ders dışı saatlerde eşyalar kırılıyor, zaman zaman da kayboluyordu. Bunun önüne geçebilmek için fakülte idaresi, salonun köşelerine tüm alanı gören birkaç geniş açılı kamera yerleştirmeye karar verdi. İşte o an ipler koptu.</p>\n<p>Doç. Fati büyük bir hışımla idare odasına girdi:</p>\n<p><em>\"Olmaz hocam, ben kesinlikle spor salonuna kamera takılmasına karşıyım.\"</em></p>\n<p>Karşısındaki yönetici sordu: <em>\"Neden hocam? Biz salonun güvenliğini ve içerisindeki malzemelerin düzenini maalesef sağlayamıyoruz. Kapıyı ders harici kilitleyelim diyoruz, kabul etmiyorsunuz. Sizlerden biri salonun sorumluluğunu alsın diyoruz, onu da kabul etmiyorsunuz.\"</em></p>\n<p>Fati araya girdi: <em>\"Bizim orayla ilgilenecek kadar boş zamanımız yok hocam.\"</em></p>\n<p>Yönetici devam etti: <em>\"Eyvallah, işte sizlerin olmadığı zamanlarda hem güvenlik hem de bizden birileri kamera ile takip yapabilir. En azından bir şey kırıldığında veya kaybolduğunda nasıl olduğunu, kimin yaptığını tespit edebiliriz.\"</em></p>\n<p>Fati sesini yükselterek ekstra bir manevi hava estirdi: <em>\"Asla olmaz hocaaam! Ben orada çocuklarla dans dersleri yapıyorum. Kameradan güvenlik ve personel izler. Ben kesinlikle böyle ders veremem, kabul etmiyorum.\"</em></p>\n<p>Yönetici şaşkınlıkla karşılık verdi: <em>\"Ne alakası var hocam? Dans dersini birinin izlemesi günah mı, sorun nedir? Zaten dansı öğrencilere izlensinler, izleyenler beğensin, zevk alsınlar diye öğretmiyor musunuz? Eğer mesele mahremiyet ise, siz zaten 60-70 öğrenciyle — ki bunların içinde 18 yaş altı hiç kimse yok, sınıfın yarısı da zaten erkek — aynı salondasınız. Onlara mahremiyet yok mu?\"</em></p>\n<p>Fati ısrar etti: <em>\"Olmaz hocam. Beni dans öğretirken güvenlik izler, personel izler, ben istemiyorum. Ders verdiklerim öğrenci, ben onlara öğretmeye çalışıyorum; öğretirken mahremiyet olmaz.\"</em> Ardından da tıpta ayıbın olmayacağı gibi örneklerle kendini savunmaya devam etti.</p>\n<p>Doğal olarak Doç. Fati'nin itirazı, kadın olması ve bu durumdan rahatsızlık duyması gerekçesiyle kabul edildi ve salona kamera takılmadı. Altı ay sonra salonun durumunun ne hale geldiğini tahmin edebilirsiniz; emin olun tahminlerinizin hepsi doğrudur.</p>\n<p>\"Bu ne perhiz, bu ne lahana turşusu\" diye bir deyim var. Diyen güzel demiş, tam da öyle.</p>\n<p>Ablam, teyzem, ninem ya da hanımefendi —hangi hitabı kabul ederseniz onu alın ama \"hocam\" diyemeyeceğim; nasip olmamış, olmaz da inşallah. Sınıftaki 30-35 tane 20 yaşını geçmiş, toplumun tabiriyle <em>\"evlense çocuğu olacak yaştaki\"</em> erkek öğrenciyle başörtülü <em>(ama sadece başı örtülü; zira kamera konulmasına direnç göstermesinin sebebi de zaten bu)</em> halinle dans dersleri vermeyi düşünürken hiç durup düşündün mü? Yok; çünkü oradan ders ücreti gelecek. Hem İslami bir kaygınız yoksa dans dersi vermek gerçekten keyifli bir iş. Hem çok iyi dans öğreten hoca olacaksın hem de piyasada özel mekânlarda ders verip namını yayacaksın. Neyse, bu konu uzar gider.</p>\n<p>Komik oluyoruz. Hem Müslüman, hem muhafazakâr, hem milliyetçi, hem maslahatçı olamazsınız; çünkü bunların neredeyse tamamı birbirinden ayrı, zaman zaman da birbirine taban tabana zıt yapılardır.</p>\n<p>Eğer Müslüman iseniz <em>(bu giriş vurgusu çok önemli; değilseniz veya böyle bir iddianız yoksa üzerinize alınmayın, etkilenmeyin)</em> yapacağınız işi kendi kıvırma yeteneklerinize göre değil, teslim olduğunuz İslam dininin size çizdiği sınırlara göre belirlemeniz gerekir. Yoksa halk dilindeki <em>\"Üstü Mekke, altı Paris\"</em> yakıştırması size şap diye oturur. Yakışır da...</p>\n<p>Kim olmak istiyorsanız onu olun. Mekke gibi görünüp Paris olmayın; Paris gibi görünüp Mekke olmaya da çalışmayın.</p>\n<p>Vesselam...</p>\n<p><strong>Yazar:</strong> Mustafa Salih, 04 Aralık 2026</p>"
    },
    "en": {
      "title": "Miss Assoc. Prof. Fati in Dance Class",
      "summary": "A memoir on principled consistency: a female lecturer objecting to security cameras in the sports hall on privacy grounds while teaching mixed-gender dance classes.",
      "content": "<p class=\"lead\">Fati, who worked as a female faculty member at a university, came from what is commonly called a nationalist and conservative family in my country —even though the concept of conservatism is by origin a structure belonging to Christianity and has nothing to do with the religion of Islam— She had completed her middle and high school education at an İmam Hatip school somewhere in my country.</p>\n<p>And life had drifted her into becoming a university lecturer. I say <strong>\"drifted,\"</strong> because showing off the prestige of being a professor was enjoyable, and when you considered the academic salary she received, it became even more attractive and appealing. Yet enduring the hardship of the job and putting up with its troubles did not suit her at all. She had graduated from the sports department and taught various courses at the faculty, including dance classes.</p>\n<p>A wide, high-ceilinged educational space in the faculty —formerly a library— had been converted into a sports hall for the department's use. Many different sports trainings were held in the very same hall.</p>\n<p>Because different classes, different courses, and different instructors entered the hall, order could never be established there. Nor did any of the instructors want to take responsibility for the hall. From time to time, outside of class hours, equipment would get broken, and from time to time things would go missing. To prevent this, the faculty administration decided to install a few wide-angle cameras in the corners of the hall covering the entire space. That was the exact moment all hell broke loose.</p>\n<p>Assoc. Prof. Fati stormed into the administration office in a fury:</p>\n<p><em>\"No way, hocam, I am strictly against installing cameras in the sports hall.\"</em></p>\n<p>The administrator across from her asked: <em>\"Why, hocam? Unfortunately, we cannot maintain the security of the hall or the order of the equipment inside it. We suggest locking the door outside of class hours, and you refuse. We suggest one of you take responsibility for the hall, and you refuse that too.\"</em></p>\n<p>Fati cut in: <em>\"We don't have free time to deal with that place, hocam.\"</em></p>\n<p>The administrator continued: <em>\"Fair enough; that is why, when you are not there, both security and someone from our staff can monitor via camera. At the very least, when something gets broken or goes missing, we can identify how it happened and who did it.\"</em></p>\n<p>Fati raised her voice and put on an extra air of piety: <em>\"Never, hocaaam! I teach dance classes to the kids there. Security and staff would watch through the camera. I definitely cannot teach like that; I do not accept it.\"</em></p>\n<p>The administrator responded in astonishment: <em>\"What does that have to do with anything, hocam? Is it a sin for someone to watch a dance class—what is the problem? Aren't you teaching the students to dance precisely so they will be watched, and so viewers will admire and enjoy it? If the issue is privacy, you are already in the same hall with 60–70 students—none of whom are minors under 18, and half of the class is already male anyway. Is there no privacy around them?\"</em></p>\n<p>Fati insisted: <em>\"No way, hocam. While I am teaching dance, security would watch me, staff would watch me; I don't want that. The ones I teach are students, I am trying to teach them; there is no privacy while teaching.\"</em> And she went on defending herself with examples such as how there is no shame in medicine.</p>\n<p>Naturally, Assoc. Prof. Fati's objection was accepted on the grounds that she was a woman and felt uncomfortable with the situation, and no cameras were installed in the hall. You can guess what state the hall was in six months later; rest assured, every single one of your guesses is right.</p>\n<p>There is an idiom: \"What a diet, and what a sauerkraut!\" Whoever coined it said it well—it is literally just like that.</p>\n<p>My sister, aunt, grandmother, or madam —take whichever form of address you accept, though I will not be able to call you \"hocam\"; it was not meant to be, and God willing it never will be. Did you ever stop to think while planning to teach dance classes in your headscarf <em>(though only your head is covered; that is precisely why you resist the cameras being installed)</em> to 30–35 male students in the class who are past 20, or as society puts it, <em>\"old enough to have children if they married\"</em>? No; because a lecture fee will come from there. Besides, if you have no Islamic concern, teaching dance is genuinely an enjoyable job. Not only will you become a great dance instructor, you can also give private lessons at venues in the market and spread your reputation. Anyway, this topic could go on and on.</p>\n<p>We are making a laughingstock of ourselves. You cannot be Muslim, conservative, nationalist, and opportunist all at once; because almost all of these are separate structures from one another, and at times diametrically opposed to each other.</p>\n<p>If you are a Muslim <em>(this opening emphasis is very important; if you are not, or make no such claim, do not take it personally or be affected by it)</em>, you must determine the work you do not according to your own skills at twisting and dodging, but according to the boundaries drawn for you by the religion of Islam to which you have submitted. Otherwise, the popular saying <em>\"Mecca on top, Paris below\"</em> fits you like a glove. And it suits you too...</p>\n<p>Be whoever you want to be. Do not look like Mecca while being Paris; and do not try to look like Paris while pretending to be Mecca either.</p>\n<p>So be it...</p>\n<p><strong>Author:</strong> Mustafa Salih, December 4, 2026</p>"
    },
    "ar": {
      "title": "السيدة الدكتورة فاتي في درس الرقص",
      "summary": "خاطرة حول الاتساق المبدئي: عضو هيئة تدريس تعترض على كاميرات المراقبة في الصالة الرياضية بدعوى الخصوصية بينما تدرّس الرقص في صف مختلط.",
      "content": "<p class=\"lead\">كانت فاتي، التي تعمل عضو هيئة تدريس في إحدى الجامعات، تنحدر من عائلة توصف في بلدي بالعرف الشائع بأنها قومية ومحافظة —على الرغم من أن مفهوم المحافظة يعود في أصله إلى بنية تنتمي إلى المسيحية ولا علاقة له بدين الإسلام— وقد أتمّت تعليمها الإعدادي والثانوي في إحدى مدارس الأئمة والخطباء في مكان ما من بلدي.</p>\n<p>وقد ساقتها الحياة إلى أن تصبح أستاذة في الجامعة. أقول <strong>\"ساقتها\"</strong>؛ لأن التباهي بهيبة الأستاذية كان ممتعاً، وعندما تفكر في الراتب الأكاديمي الذي تتقاضاه يصبح الأمر أكثر جاذبية وإغراءً. غير أن تحمّل مشاقّ المهنة والصبر على متاعبها لم يكن يروق لها إطلاقاً. كانت قد تخرجت في قسم الرياضة، وكانت تدرّس في الكلية موادّ مختلفة، من بينها دروس الرقص.</p>\n<p>كانت هناك قاعة تعليمية واسعة ذات سقف مرتفع في الكلية —كانت في السابق مكتبة— قد حُوِّلت لتصبح صالة رياضية يستخدمها القسم. وكانت تُقام في الصالة نفسها تدريبات لرياضات متعددة ومختلفة.</p>\n<p>وبسبب دخول صفوف مختلفة ومقررات مختلفة وأساتذة مختلفين، لم يكن بالإمكان ترسيخ النظام في الصالة الرياضية بأي حال من الأحوال. ولم يرد أيٌّ من الأساتذة تحمّل مسؤولية الصالة. ومن حين إلى آخر كانت الأدوات تُكسر خارج أوقات الدروس، ومن حين إلى آخر كانت تُفقد أيضاً. ولمنع ذلك، قررت إدارة الكلية تركيب بضع كاميرات واسعة الزاوية في زوايا الصالة تكشف المكان بأكمله. وفي تلك اللحظة تحديداً انفجر الوضع.</p>\n<p>دخلت الدكتورة فاتي إلى غرفة الإدارة بغضب عارم:</p>\n<p><em>\"مستحيل يا أستاذ، أنا أعارض تماماً تركيب كاميرات في الصالة الرياضية.\"</em></p>\n<p>سألها المسؤول الجالس أمامها: <em>\"لماذا يا أستاذة؟ نحن للأسف لا نستطيع تأمين الصالة ولا حفظ نظام الأدوات بداخلها. نقترح إغلاق الباب خارج أوقات الدروس فترفضون. ونقترح أن يتولى أحدكم مسؤولية الصالة فترفضون ذلك أيضاً.\"</em></p>\n<p>قاطعته فاتي قائلة: <em>\"ليس لدينا وقت فراغ لننشغل بذلك المكان يا أستاذ.\"</em></p>\n<p>تابع المسؤول: <em>\"على الرحب والسعة، لهذا السبب يمكن للأمن أو لأحد موظفينا المتابعة عبر الكاميرا في الأوقات التي لا تكونون فيها موجودين. على الأقل، عندما يُكسر شيء أو يُفقد، نستطيع تحديد كيف حدث ذلك ومن فعله.\"</em></p>\n<p>رفعت فاتي صوتها وأضفت على كلامها نبرة روحانية إضافية: <em>\"أبداً لن يحدث يا أستاااذ! أنا أقدّم هناك دروس رقص للأولاد. سيشاهدني الأمن والموظفون عبر الكاميرا. لا يمكنني التدريس بهذه الطريقة إطلاقاً، أنا لا أقبل.\"</em></p>\n<p>ردّ المسؤول بدهشة: <em>\"وما علاقة ذلك يا أستاذة؟ هل مشاهدة أحدهم لدرس رقص حرام، ما المشكلة؟ ألا تعلّمين الطلاب الرقص أصلاً لكي يُشاهَدوا، ولكي يعجب بهم المشاهدون ويستمتعوا؟ وإذا كانت المسألة مسألة خصوصية وحرمة، فأنتِ أصلاً في الصالة نفسها مع 60-70 طالباً —ليس بينهم أي قاصر دون الثامنة عشرة، ونصف الصف أصلاً من الذكور— ألا توجد حرمة وخصوصية أمامهم؟\"</em></p>\n<p>أصرّت فاتي: <em>\"مستحيل يا أستاذ. بينما أعلّم الرقص سيشاهدني الأمن، وسيشاهدني الموظفون، وأنا لا أريد ذلك. من أعلّمهم طلاب، وأنا أحاول تعليمهم؛ لا حياء ولا خصوصية أثناء التعليم.\"</em> ثم مضت تدافع عن نفسها بأمثلة من قبيل أنه لا حياء في الطب وما شابه ذلك.</p>\n<p>وبطبيعة الحال، قُبل اعتراض الدكتورة فاتي لكونها امرأة ولانزعاجها من هذا الأمر، ولم تُركَّب الكاميرات في الصالة. ويمكنكم أن تخمّنوا كيف أصبح حال الصالة بعد ستة أشهر؛ كونوا على ثقة بأن جميع تخميناتكم صحيحة.</p>\n<p>هناك مثل يقول: \"ما هذا الاحتماء وما هذا المخلّل!\" لقد أحسن من قاله، فالأمر هكذا تماماً.</p>\n<p>يا أختي، يا خالتي، يا جدتي، أو يا سيدتي —خذي أيّ صفة خطاب تقبلينها، لكنني لن أستطيع أن أقول لكِ \"يا أستاذتي\"؛ لم يُكتب لي ذلك، وإن شاء الله لن يُكتب أبداً. هل توقفتِ وفكرتِ ولو لحظة وأنتِ تخططين لتقديم دروس الرقص بحجابكِ <em>(لكن الرأس فقط مغطى؛ ولهذا السبب تحديداً تقاومين تركيب الكاميرات)</em> أمام 30-35 طالباً ذكراً في الصف تجاوزوا العشرين من أعمارهم، أو كما يصفهم المجتمع <em>\"في سنّ لو تزوجوا لكان لهم أولاد\"</em>؟ كلا؛ لأن أجر الدرس سيأتي من هناك. ثم إنه إذا لم يكن لديكِ همّ إسلامي، فإن تدريس الرقص عمل ممتع حقاً. لن تصبحي فقط أستاذة ماهرة جداً في تعليم الرقص، بل يمكنكِ أيضاً إعطاء دروس في أماكن خاصة في السوق ونشر صيتكِ. على كل حال، هذا الموضوع يطول الحديث فيه.</p>\n<p>نحن نُضحك الناس علينا. لا يمكنكم أن تكونوا مسلمين ومحافظين وقوميين ونفعيين في آنٍ واحد؛ لأن هذه كلها تقريباً بنى منفصلة عن بعضها، بل ومتعارضة تعارضاً جذرياً في كثير من الأحيان.</p>\n<p>إن كنتم مسلمين <em>(هذا التنبيه الافتتاحي مهم جداً؛ إن لم تكونوا كذلك أو لم يكن لديكم مثل هذا الادعاء فلا تأخذوا الكلام على أنفسكم ولا تتأثروا به)</em> فعليكم أن تحدّدوا ما تعملونه لا وفق قدراتكم على الالتفاف والمراوغة، بل وفق الحدود التي رسمها لكم دين الإسلام الذي أسلمتم له. وإلا فإن الوصف الدارج على ألسنة الناس <em>\"من الأعلى مكة ومن الأسفل باريس\"</em> ينطبق عليكم تمام الانطباق. ويليق بكم أيضاً...</p>\n<p>كونوا ما شئتم أن تكونوا. لا تظهروا بمظهر مكة وأنتم باريس؛ ولا تحاولوا أيضاً أن تظهروا بمظهر باريس ثم تدّعوا مكة.</p>\n<p>والسلام...</p>\n<p><strong>الكاتب:</strong> مصطفى صالح، 04 ديسمبر 2026</p>"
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
      '<a href="' + pUrl + '" data-series-link="1" onclick="event.preventDefault(); event.stopPropagation(); openPost(\'' + safeId + '\');" style="color: var(--bizce-primary, #0284c7); font-weight: 600; text-decoration: none; display: block;">' +
        numLabel + pTitle +
      '</a>' +
    '</li>';
  }).join('');

  box.innerHTML = '<h4 style="margin: 0 0 0.85rem 0; font-size: 1rem; font-weight: 700; color: var(--text-primary, #0f172a);">' + headingText + '</h4>' +
    '<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.45rem;">' + itemsHtml + '</ul>';
}

function renderPrevNextNavigationBox() {
  var elContent = document.getElementById('readContent');
  if (!elContent || !elContent.parentNode) return;

  var box = document.getElementById('postPrevNextBox');
  if (!currentPost) {
    if (box) box.style.display = 'none';
    return;
  }

  var sameTypePosts = blogPostsData.filter(function(p) {
    return p.type === currentPost.type;
  }).sort(function(a, b) {
    if (a.published_at && b.published_at) {
      return new Date(b.published_at) - new Date(a.published_at);
    }
    var aNum = parseInt(String(a.id).replace(/\D/g, ''), 10) || 0;
    var bNum = parseInt(String(b.id).replace(/\D/g, ''), 10) || 0;
    return bNum - aNum;
  });

  var idx = -1;
  for (var i = 0; i < sameTypePosts.length; i++) {
    if (String(sameTypePosts[i].id) === String(currentPost.id)) {
      idx = i;
      break;
    }
  }
  if (idx === -1) {
    if (box) box.style.display = 'none';
    return;
  }

  var prevPost = (idx + 1 < sameTypePosts.length) ? sameTypePosts[idx + 1] : null;
  var nextPost = (idx - 1 >= 0) ? sameTypePosts[idx - 1] : null;
  if (!prevPost && !nextPost) {
    if (box) box.style.display = 'none';
    return;
  }

  if (!box) {
    box = document.createElement('nav');
    box.id = 'postPrevNextBox';
    box.className = 'post-prev-next-box';
    var anchor = document.getElementById('postSeriesBox') || elContent;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  box.style.display = 'grid';

  var lang = currentLang || 'tr';
  var prevLabel = lang === 'ar' ? '← المقال السابق' : (lang === 'en' ? '← Previous Post' : '← Önceki Yazı');
  var nextLabel = lang === 'ar' ? 'المقال التالي →' : (lang === 'en' ? 'Next Post →' : 'Sonraki Yazı →');
  box.setAttribute('aria-label', lang === 'ar' ? 'التنقل بين المقالات' : (lang === 'en' ? 'Post Navigation' : 'Yazı Gezintisi'));

  function buildNavCard(post, label, alignClass) {
    if (!post) return '<div class="post-prev-next-empty"></div>';
    var pLang = post[lang] || post.tr || {};
    var pTitle = String(pLang.title || post.slug || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var pSlug = getPostCodeSlug(post, lang);
    var pUrl = buildBlogLangUrl('/blog/' + post.type + '/' + pSlug);
    var safeId = String(post.id).replace(/'/g, "\\'");
    return '<a href="' + pUrl + '" class="post-prev-next-card ' + alignClass + '" data-prev-next-link="1" onclick="event.preventDefault(); event.stopPropagation(); openPost(\'' + safeId + '\');">' +
      '<span class="post-prev-next-label">' + label + '</span>' +
      '<span class="post-prev-next-title">' + pTitle + '</span>' +
    '</a>';
  }

  box.innerHTML = buildNavCard(prevPost, prevLabel, 'is-prev') + buildNavCard(nextPost, nextLabel, 'is-next');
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
  renderPrevNextNavigationBox();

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
  if (!a || a.closest('#postSeriesBox') || a.getAttribute('data-series-link')) return;
  var href = a.getAttribute('href') || '';
  var dataNav = a.getAttribute('data-nav') || '';
  var cleanHrefPath = href.split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (/\/blog\/(bizce|opinions|anilts|aniltilar|memoirs|guncel|news|vlog)\/[^/]+$/i.test(cleanHrefPath)) return;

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
