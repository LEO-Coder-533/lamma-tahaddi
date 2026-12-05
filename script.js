const QUESTIONS = [{"category":"معلومات عامة","question":"كم عدد ألوان قوس قزح؟","answer":"7 ألوان","points":200,"id":"q4f078175"},{"category":"معلومات عامة","question":"ما الحيوان المعروف بسفينة الصحراء؟","answer":"الجمل","points":200,"id":"qda9fbd56"},{"category":"معلومات عامة","question":"كم ضلعاً للمثلث؟","answer":"3 أضلاع","points":200,"id":"q29ecd235"},{"category":"معلومات عامة","question":"ما اسم صغير الأسد؟","answer":"الشبل","points":200,"id":"q2421fbf8"},{"category":"معلومات عامة","question":"ما الكوكب المعروف بالكوكب الأحمر؟","answer":"المريخ","points":200,"id":"q9cbd540a"},{"category":"معلومات عامة","question":"كم يوماً في الأسبوع؟","answer":"7 أيام","points":200,"id":"q83191f58"},{"category":"معلومات عامة","question":"ما لون السماء في يوم صافٍ؟","answer":"الأزرق","points":200,"id":"q9e62373d"},{"category":"معلومات عامة","question":"ما الحيوان الذي نحصل منه على الصوف؟","answer":"الخروف","points":200,"id":"qa1e971f2"},{"category":"معلومات عامة","question":"ما عاصمة اليابان؟","answer":"طوكيو","points":400,"id":"q562ae483"},{"category":"معلومات عامة","question":"ما عاصمة إيطاليا؟","answer":"روما","points":400,"id":"q1af0f3d3"},{"category":"معلومات عامة","question":"ما اسم بيت النحل؟","answer":"الخلية","points":400,"id":"q6ac4eebd"},{"category":"معلومات عامة","question":"كم دقيقة في ساعتين؟","answer":"120 دقيقة","points":400,"id":"q34030892"},{"category":"معلومات عامة","question":"ما الجهاز المستخدم لمعرفة الاتجاهات؟","answer":"البوصلة","points":400,"id":"q0748bcaa"},{"category":"معلومات عامة","question":"كم حرفاً في الأبجدية الإنجليزية؟","answer":"26 حرفاً","points":400,"id":"qd94c1e02"},{"category":"معلومات عامة","question":"ما أكبر حيوان في العالم؟","answer":"الحوت الأزرق","points":400,"id":"qf80e2ab9"},{"category":"معلومات عامة","question":"كم عدد أسنان الإنسان البالغ عادةً؟","answer":"32 سناً","points":400,"id":"qa0d69115"},{"category":"معلومات عامة","question":"ما عاصمة أستراليا؟","answer":"كانبرا","points":600,"id":"qca5ea100"},{"category":"معلومات عامة","question":"ما المعدن السائل في درجة حرارة الغرفة؟","answer":"الزئبق","points":600,"id":"q3c2191e6"},{"category":"معلومات عامة","question":"ما أكبر عضو في جسم الإنسان؟","answer":"الجلد","points":600,"id":"qd7add2fe"},{"category":"معلومات عامة","question":"ما عاصمة كندا؟","answer":"أوتاوا","points":600,"id":"qc17a25fc"},{"category":"معلومات عامة","question":"كم عدد عظام جسم الإنسان البالغ تقريباً؟","answer":"206 عظمة","points":600,"id":"qf23f688c"},{"category":"معلومات عامة","question":"ما أصغر دولة في العالم مساحةً؟","answer":"الفاتيكان","points":600,"id":"qbe01eec0"},{"category":"معلومات عامة","question":"ما اسم الجهاز الذي يقيس الزلازل؟","answer":"السيزموغراف","points":600,"id":"q53b8bfa9"},{"category":"معلومات عامة","question":"ما أكبر صحراء حارة في العالم؟","answer":"الصحراء الكبرى في أفريقيا","points":600,"id":"q89c32e68"},{"category":"معلومات عامة","question":"ما أكبر بحيرة في أفريقيا من حيث المساحة؟","answer":"بحيرة فيكتوريا","points":800,"id":"qf300a311"},{"category":"معلومات عامة","question":"ما عاصمة البرازيل؟","answer":"برازيليا","points":800,"id":"q4a0a14f2"},{"category":"معلومات عامة","question":"ما اسم أعمق نقطة في محيطات العالم؟","answer":"خندق ماريانا","points":800,"id":"q7c623f39"},{"category":"معلومات عامة","question":"ما عاصمة سويسرا؟","answer":"برن","points":800,"id":"q7c2db9a3"},{"category":"معلومات عامة","question":"ما أصغر عظمة في جسم الإنسان؟","answer":"الركاب (في الأذن)","points":800,"id":"q31702044"},{"category":"معلومات عامة","question":"ما أطول سلسلة جبال على اليابسة؟","answer":"جبال الأنديز","points":800,"id":"q7c17c5dd"},{"category":"معلومات عامة","question":"ما أكبر مسطح مائي مغلق في العالم؟","answer":"بحر قزوين","points":800,"id":"q2724c9a8"},{"category":"معلومات عامة","question":"ما اسم عملة الهند؟","answer":"الروبية","points":800,"id":"qb04a9229"},{"category":"معلومات عامة","question":"ما العنصر الأكثر وفرة في القشرة الأرضية؟","answer":"الأكسجين","points":1000,"id":"qb9958ad9"},{"category":"معلومات عامة","question":"ما اسم أعلى شلال في العالم؟","answer":"شلال أنجل (فنزويلا)","points":1000,"id":"q57d86d03"},{"category":"معلومات عامة","question":"ما عاصمة نيوزيلندا؟","answer":"ويلينغتون","points":1000,"id":"q0f97d690"},{"category":"معلومات عامة","question":"ما العاصمة الإدارية لجنوب أفريقيا؟","answer":"بريتوريا","points":1000,"id":"qa2414fdd"},{"category":"معلومات عامة","question":"ما أكبر دولة في أفريقيا من حيث المساحة؟","answer":"الجزائر","points":1000,"id":"q57cbdbb2"},{"category":"معلومات عامة","question":"ما اللغة الأكثر انتشاراً كلغة أم في العالم؟","answer":"الصينية (الماندرين)","points":1000,"id":"q76479e86"},{"category":"معلومات عامة","question":"ما عاصمة فنلندا؟","answer":"هلسنكي","points":1000,"id":"qb74c6853"},{"category":"معلومات عامة","question":"ما أعمق بحيرة في العالم؟","answer":"بحيرة بايكال","points":1000,"id":"q6a12eff7"},{"category":"تكنولوجيا وتطبيقات","question":"ما المتصفح الذي تطوره Google؟","answer":"Google Chrome","points":200,"id":"qbaaa4beb"},{"category":"تكنولوجيا وتطبيقات","question":"ما التطبيق المعروف بمقاطع الفيديو القصيرة؟","answer":"TikTok","points":200,"id":"q2ffb9654"},{"category":"تكنولوجيا وتطبيقات","question":"ما التطبيق الشهير للمراسلة الفورية التابع لشركة Meta؟","answer":"WhatsApp","points":200,"id":"qaa446c78"},{"category":"تكنولوجيا وتطبيقات","question":"ما وظيفة محرك البحث؟","answer":"العثور على معلومات وصفحات على الإنترنت","points":200,"id":"q2503df73"},{"category":"تكنولوجيا وتطبيقات","question":"ما التطبيق الشهير للاجتماعات المرئية من Google؟","answer":"Google Meet","points":200,"id":"q0468a13c"},{"category":"تكنولوجيا وتطبيقات","question":"ما الشركة المطورة لهواتف iPhone؟","answer":"Apple","points":200,"id":"q9a51a4ce"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم اللوحة التي نكتب بها على الحاسوب؟","answer":"لوحة المفاتيح","points":200,"id":"qed482ae5"},{"category":"تكنولوجيا وتطبيقات","question":"ما الجهاز الذي نحرك به المؤشر على الشاشة؟","answer":"الماوس","points":200,"id":"q75e0035f"},{"category":"تكنولوجيا وتطبيقات","question":"ما الشركة المطورة لنظام أندرويد؟","answer":"Google","points":400,"id":"qfbb8d44a"},{"category":"تكنولوجيا وتطبيقات","question":"ما الامتداد الشائع لملفات صفحات الويب؟","answer":".html","points":400,"id":"qb31dba84"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا تعني WWW؟","answer":"الشبكة العالمية","points":400,"id":"qd1c7eb07"},{"category":"تكنولوجيا وتطبيقات","question":"ما الشركة المالكة لتطبيق Instagram؟","answer":"Meta","points":400,"id":"qe3713290"},{"category":"تكنولوجيا وتطبيقات","question":"ما الجهاز الذي يوزع الاتصال بالإنترنت داخل المنزل؟","answer":"الراوتر","points":400,"id":"qaa0c59ce"},{"category":"تكنولوجيا وتطبيقات","question":"ما نظام التشغيل الذي تطوره Microsoft؟","answer":"Windows","points":400,"id":"q030afb05"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم منصة الفيديو الأشهر التي شعارها أحمر؟","answer":"YouTube","points":400,"id":"q1240b1f6"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني Download؟","answer":"تنزيل ملف من الإنترنت إلى جهازك","points":400,"id":"q2e5fe4e1"},{"category":"تكنولوجيا وتطبيقات","question":"ما المنصة الأشهر لاستضافة مستودعات الأكواد Git؟","answer":"GitHub","points":600,"id":"q8d48a6d4"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني الاختصار PDF؟","answer":"Portable Document Format","points":600,"id":"q8bf6f7f7"},{"category":"تكنولوجيا وتطبيقات","question":"ما المقصود بالتخزين السحابي؟","answer":"حفظ الملفات على خوادم عبر الإنترنت","points":600,"id":"qfa4fc0f4"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم مساعد Apple الصوتي؟","answer":"Siri","points":600,"id":"q442be3ae"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم الشركة التي طورت ChatGPT؟","answer":"OpenAI","points":600,"id":"q958ae753"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني الاختصار USB؟","answer":"Universal Serial Bus","points":600,"id":"qad89b88b"},{"category":"تكنولوجيا وتطبيقات","question":"ما اللغة المستخدمة لتنسيق وتزيين صفحات الويب؟","answer":"CSS","points":600,"id":"q629e9f13"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا نسمي الخطأ في البرنامج؟","answer":"Bug","points":600,"id":"q17151044"},{"category":"تكنولوجيا وتطبيقات","question":"ما وظيفة RAM الأساسية؟","answer":"تخزين البيانات مؤقتاً أثناء تشغيل البرامج","points":800,"id":"qb002689b"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم لغة الاستعلام المستخدمة مع قواعد البيانات؟","answer":"SQL","points":800,"id":"qe768f38f"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم نظام التشغيل المفتوح المصدر الذي بدأه لينوس تورفالدز؟","answer":"Linux","points":800,"id":"q84d550b7"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني IP في عنوان IP؟","answer":"Internet Protocol","points":800,"id":"q7b632075"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم وحدة معالجة الرسومات المختصرة؟","answer":"GPU","points":800,"id":"q0d038062"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني الحرف S في HTTPS؟","answer":"Secure (آمن)","points":800,"id":"q2b0044bc"},{"category":"تكنولوجيا وتطبيقات","question":"ما نظام الأرقام الذي يعتمد على 0 و1 فقط؟","answer":"النظام الثنائي","points":800,"id":"q66016f84"},{"category":"تكنولوجيا وتطبيقات","question":"ما الوحدة الأكبر: الميغابايت أم الغيغابايت؟","answer":"الغيغابايت","points":800,"id":"q518e532e"},{"category":"تكنولوجيا وتطبيقات","question":"كم بت في البايت الواحد؟","answer":"8 بتات","points":1000,"id":"q1b03e73c"},{"category":"تكنولوجيا وتطبيقات","question":"من ابتكر لغة Python؟","answer":"غيدو فان روسوم","points":1000,"id":"qe5d5ad34"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني DNS ولماذا نستخدمه؟","answer":"نظام أسماء النطاقات، يحول أسماء المواقع إلى عناوين IP","points":1000,"id":"qd032e8e2"},{"category":"تكنولوجيا وتطبيقات","question":"من مخترع الشبكة العالمية WWW؟","answer":"تيم بيرنرز لي","points":1000,"id":"q6bc88760"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني الاختصار URL؟","answer":"Uniform Resource Locator (عنوان الصفحة)","points":1000,"id":"q8b1b5f0a"},{"category":"تكنولوجيا وتطبيقات","question":"ما اسم الاحتيال الذي يخدعك لتكتب بياناتك في موقع مزيف؟","answer":"التصيّد (Phishing)","points":1000,"id":"q5698d07a"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني الاختصار HTML؟","answer":"HyperText Markup Language","points":1000,"id":"q0430a1ce"},{"category":"تكنولوجيا وتطبيقات","question":"ماذا يعني أن البرنامج Open Source؟","answer":"كوده المصدري متاح للجميع","points":1000,"id":"q2e4926ed"},{"category":"كرة القدم والرياضة","question":"كم لاعباً يبدأ بهم فريق كرة القدم داخل الملعب؟","answer":"11 لاعباً","points":200,"id":"q0e354844"},{"category":"كرة القدم والرياضة","question":"كم دقيقة زمن المباراة الرسمية دون الوقت بدل الضائع؟","answer":"90 دقيقة","points":200,"id":"q42e72743"},{"category":"كرة القدم والرياضة","question":"ما الدولة التي فازت بكأس العالم 2022؟","answer":"الأرجنتين","points":200,"id":"q46ddafd4"},{"category":"كرة القدم والرياضة","question":"كم نقطة يحصل عليها الفريق عند الفوز في الدوري غالباً؟","answer":"3 نقاط","points":200,"id":"qc796c747"},{"category":"كرة القدم والرياضة","question":"ما لون البطاقة التي تعني الطرد؟","answer":"الحمراء","points":200,"id":"qb7b80faf"},{"category":"كرة القدم والرياضة","question":"ما لون البطاقة التي تعني الإنذار؟","answer":"الصفراء","points":200,"id":"qce16085e"},{"category":"كرة القدم والرياضة","question":"من لاعب منتخب مصر الذي لعب في ليفربول ولقبه الملك المصري؟","answer":"محمد صلاح","points":200,"id":"qb8070bfd"},{"category":"كرة القدم والرياضة","question":"ما الرياضة التي تُلعب بالقفازات داخل حلبة؟","answer":"الملاكمة","points":200,"id":"qa51da403"},{"category":"كرة القدم والرياضة","question":"ما اسم البطولة الأوروبية الأشهر للأندية؟","answer":"دوري أبطال أوروبا","points":400,"id":"qa7607d30"},{"category":"كرة القدم والرياضة","question":"كم شوطاً في مباراة كرة القدم؟","answer":"شوطان","points":400,"id":"qa7de91e4"},{"category":"كرة القدم والرياضة","question":"كم حلقة في شعار الألعاب الأولمبية؟","answer":"5 حلقات","points":400,"id":"q1a0a4712"},{"category":"كرة القدم والرياضة","question":"في أي رياضة تُستخدم السلة؟","answer":"كرة السلة","points":400,"id":"q1ed7a2d1"},{"category":"كرة القدم والرياضة","question":"كم لاعباً من كل فريق يكون داخل الملعب في كرة السلة؟","answer":"5 لاعبين","points":400,"id":"qb9935e88"},{"category":"كرة القدم والرياضة","question":"ما اسم البطولة العالمية لكرة القدم كل أربع سنوات؟","answer":"كأس العالم","points":400,"id":"q99146efe"},{"category":"كرة القدم والرياضة","question":"ما النادي المصري الملقب بالنادي الأحمر؟","answer":"الأهلي","points":400,"id":"q11c53b3a"},{"category":"كرة القدم والرياضة","question":"ما اسم الركلة التي تُعطى بعد مخالفة داخل منطقة الجزاء؟","answer":"ركلة الجزاء","points":400,"id":"q9f0e96c8"},{"category":"كرة القدم والرياضة","question":"ما النادي الإنجليزي الملقب بالريدز؟","answer":"ليفربول","points":600,"id":"q6022c348"},{"category":"كرة القدم والرياضة","question":"ما الرياضة التي تستخدم فيها مضارب وريشة؟","answer":"الريشة الطائرة","points":600,"id":"qdf5d17eb"},{"category":"كرة القدم والرياضة","question":"كم مرة فازت مصر بكأس الأمم الأفريقية؟","answer":"7 مرات","points":600,"id":"q7f5b7098"},{"category":"كرة القدم والرياضة","question":"ما الدولة التي استضافت كأس العالم 2022؟","answer":"قطر","points":600,"id":"q3898459d"},{"category":"كرة القدم والرياضة","question":"كم لاعباً داخل الملعب في فريق كرة اليد؟","answer":"7 لاعبين","points":600,"id":"q2453bd40"},{"category":"كرة القدم والرياضة","question":"في أي رياضة يُستخدم مصطلح إيس (Ace)؟","answer":"التنس","points":600,"id":"q5f8a81d6"},{"category":"كرة القدم والرياضة","question":"ما اسم ملعب نادي برشلونة الشهير؟","answer":"كامب نو","points":600,"id":"q6961e309"},{"category":"كرة القدم والرياضة","question":"ما المنتخب الذي فاز بكأس العالم 2018؟","answer":"فرنسا","points":600,"id":"q428340dc"},{"category":"كرة القدم والرياضة","question":"كم مرة فازت البرازيل بكأس العالم؟","answer":"5 مرات","points":800,"id":"qce45059d"},{"category":"كرة القدم والرياضة","question":"كم مرة فاز ميسي بالكرة الذهبية؟","answer":"8 مرات","points":800,"id":"q2b81d7df"},{"category":"كرة القدم والرياضة","question":"من هداف كأس العالم التاريخي؟","answer":"ميروسلاف كلوزه (16 هدفاً)","points":800,"id":"qbd6eaa80"},{"category":"كرة القدم والرياضة","question":"في أي عام أقيم أول كأس عالم؟","answer":"1930","points":800,"id":"q8347c921"},{"category":"كرة القدم والرياضة","question":"ما الدولة التي استضافت أول كأس عالم؟","answer":"أوروغواي","points":800,"id":"q131679a1"},{"category":"كرة القدم والرياضة","question":"كم كيلومتراً تقريباً طول سباق الماراثون؟","answer":"42 كيلومتراً (42.195)","points":800,"id":"q748f2012"},{"category":"كرة القدم والرياضة","question":"ما أكثر منتخب فوزاً بكأس الأمم الأفريقية؟","answer":"مصر","points":800,"id":"q3fc9e53c"},{"category":"كرة القدم والرياضة","question":"في أي دولة أقيمت أولمبياد 2016؟","answer":"البرازيل (ريو دي جانيرو)","points":800,"id":"q2591a472"},{"category":"كرة القدم والرياضة","question":"من اللاعب الذي سجل هدف يد الله في كأس العالم 1986؟","answer":"دييغو مارادونا","points":1000,"id":"qb73a0883"},{"category":"كرة القدم والرياضة","question":"من الهداف التاريخي للدوري الإنجليزي الممتاز؟","answer":"آلان شيرر","points":1000,"id":"qccc1ff6b"},{"category":"كرة القدم والرياضة","question":"من أول لاعب أفريقي فاز بالكرة الذهبية؟","answer":"جورج ويا","points":1000,"id":"qafa85020"},{"category":"كرة القدم والرياضة","question":"ما المنتخب الذي فاز بكأس العالم 2010؟","answer":"إسبانيا","points":1000,"id":"q78407592"},{"category":"كرة القدم والرياضة","question":"في أي مدينة أقيمت أولمبياد 2008؟","answer":"بكين","points":1000,"id":"q098427e1"},{"category":"كرة القدم والرياضة","question":"كم مرة فاز روجر فيدرر ببطولة ويمبلدون للرجال؟","answer":"8 مرات","points":1000,"id":"qc2d01f97"},{"category":"كرة القدم والرياضة","question":"ما اسم الملعب الذي أقيم فيه نهائي كأس العالم 2022؟","answer":"استاد لوسيل","points":1000,"id":"q75910342"},{"category":"كرة القدم والرياضة","question":"من اللاعب الذي سجل في نهائي كأس العالم 1958 وعمره 17 عاماً؟","answer":"بيليه","points":1000,"id":"qf87bfce4"},{"category":"مصر والعالم العربي","question":"ما عاصمة مصر؟","answer":"القاهرة","points":200,"id":"qb1eabe67"},{"category":"مصر والعالم العربي","question":"في أي محافظة تقع مدينة الأقصر؟","answer":"محافظة الأقصر","points":200,"id":"qbe12a28e"},{"category":"مصر والعالم العربي","question":"ما النهر الذي يمر بمصر؟","answer":"نهر النيل","points":200,"id":"q536597a3"},{"category":"مصر والعالم العربي","question":"ما اسم أشهر هرم في الجيزة؟","answer":"هرم خوفو الأكبر","points":200,"id":"q1278ba90"},{"category":"مصر والعالم العربي","question":"ما البحر الذي يقع شرق مصر؟","answer":"البحر الأحمر","points":200,"id":"qbe176800"},{"category":"مصر والعالم العربي","question":"ما العملة الرسمية في مصر؟","answer":"الجنيه المصري","points":200,"id":"q87dc6638"},{"category":"مصر والعالم العربي","question":"ما شكل تمثال أبو الهول؟","answer":"جسم أسد ورأس إنسان","points":200,"id":"q6642e80e"},{"category":"مصر والعالم العربي","question":"ما ألوان علم مصر؟","answer":"الأحمر والأبيض والأسود","points":200,"id":"q5459f2c7"},{"category":"مصر والعالم العربي","question":"ما اسم الميناء المصري الكبير على البحر المتوسط؟","answer":"الإسكندرية","points":400,"id":"q01a3214c"},{"category":"مصر والعالم العربي","question":"ما عاصمة المملكة العربية السعودية؟","answer":"الرياض","points":400,"id":"qc0e70343"},{"category":"مصر والعالم العربي","question":"ما اسم القناة التي تصل البحر المتوسط بالبحر الأحمر؟","answer":"قناة السويس","points":400,"id":"q94d908ae"},{"category":"مصر والعالم العربي","question":"في أي مدينة يوجد معبد الكرنك؟","answer":"الأقصر","points":400,"id":"qc4763343"},{"category":"مصر والعالم العربي","question":"ما اسم السد الكبير جنوب مصر؟","answer":"السد العالي","points":400,"id":"qda2fa8ba"},{"category":"مصر والعالم العربي","question":"ما عاصمة تونس؟","answer":"تونس","points":400,"id":"q8a2e7599"},{"category":"مصر والعالم العربي","question":"ما عاصمة المغرب؟","answer":"الرباط","points":400,"id":"q50b75d03"},{"category":"مصر والعالم العربي","question":"ما عاصمة الأردن؟","answer":"عمّان","points":400,"id":"qaeacdbd7"},{"category":"مصر والعالم العربي","question":"ما عاصمة الإمارات؟","answer":"أبوظبي","points":600,"id":"q202c056e"},{"category":"مصر والعالم العربي","question":"ما عاصمة الجزائر؟","answer":"الجزائر","points":600,"id":"q129a5f6d"},{"category":"مصر والعالم العربي","question":"ما عاصمة لبنان؟","answer":"بيروت","points":600,"id":"qd946a921"},{"category":"مصر والعالم العربي","question":"ما عاصمة العراق؟","answer":"بغداد","points":600,"id":"q4d476873"},{"category":"مصر والعالم العربي","question":"ما عاصمة سلطنة عمان؟","answer":"مسقط","points":600,"id":"q312a5147"},{"category":"مصر والعالم العربي","question":"ما عاصمة السودان؟","answer":"الخرطوم","points":600,"id":"q4de3fe4e"},{"category":"مصر والعالم العربي","question":"في أي محافظة يقع معبد أبو سمبل؟","answer":"أسوان","points":600,"id":"q08c6e962"},{"category":"مصر والعالم العربي","question":"ما عاصمة ليبيا؟","answer":"طرابلس","points":600,"id":"q86572145"},{"category":"مصر والعالم العربي","question":"ما عاصمة قطر؟","answer":"الدوحة","points":800,"id":"q44cbff6f"},{"category":"مصر والعالم العربي","question":"ما عاصمة الكويت؟","answer":"مدينة الكويت","points":800,"id":"q7afd6897"},{"category":"مصر والعالم العربي","question":"ما الدولة العربية التي تقع في قارتين آسيا وأفريقيا؟","answer":"مصر","points":800,"id":"q49e91ce0"},{"category":"مصر والعالم العربي","question":"ما عاصمة موريتانيا؟","answer":"نواكشوط","points":800,"id":"q6d6c898c"},{"category":"مصر والعالم العربي","question":"ما عاصمة اليمن؟","answer":"صنعاء","points":800,"id":"q09dd0919"},{"category":"مصر والعالم العربي","question":"ما اسم المضيق الذي يصل البحر الأحمر بخليج عدن؟","answer":"باب المندب","points":800,"id":"q0b8f5710"},{"category":"مصر والعالم العربي","question":"ما أعلى جبل في مصر؟","answer":"جبل كاترين","points":800,"id":"q0bcda274"},{"category":"مصر والعالم العربي","question":"ما عاصمة الصومال؟","answer":"مقديشو","points":800,"id":"q18402c6a"},{"category":"مصر والعالم العربي","question":"ما اسم الحجر الذي ساعد على فك رموز الهيروغليفية؟","answer":"حجر رشيد","points":1000,"id":"qf4dd1f1f"},{"category":"مصر والعالم العربي","question":"من العالم الفرنسي الذي فك رموز الهيروغليفية؟","answer":"شامبليون","points":1000,"id":"q0efb69be"},{"category":"مصر والعالم العربي","question":"ما اسم الملكة المصرية القديمة صاحبة التمثال النصفي الشهير؟","answer":"نفرتيتي","points":1000,"id":"q30566849"},{"category":"مصر والعالم العربي","question":"ما اسم الواحة المصرية في الصحراء الغربية القريبة من ليبيا؟","answer":"سيوة","points":1000,"id":"qb87c8025"},{"category":"مصر والعالم العربي","question":"ما أكبر دولة عربية من حيث المساحة؟","answer":"الجزائر","points":1000,"id":"q16b4ae4d"},{"category":"مصر والعالم العربي","question":"ما الملك الفرعوني الذي بنى معبد أبو سمبل؟","answer":"رمسيس الثاني","points":1000,"id":"q59181101"},{"category":"مصر والعالم العربي","question":"من الملك الذي وحّد مصر العليا والسفلى؟","answer":"مينا (نعرمر)","points":1000,"id":"q8af1c42c"},{"category":"مصر والعالم العربي","question":"ما أعلى برج في العالم وفي أي مدينة؟","answer":"برج خليفة في دبي","points":1000,"id":"q3c682ce4"},{"category":"علوم وفضاء","question":"ما الغاز الذي تمتصه النباتات في عملية البناء الضوئي؟","answer":"ثاني أكسيد الكربون","points":200,"id":"qd1a58aa2"},{"category":"علوم وفضاء","question":"ما أقرب نجم إلى الأرض؟","answer":"الشمس","points":200,"id":"qfad7f3f2"},{"category":"علوم وفضاء","question":"ما القوة التي تجذب الأجسام نحو الأرض؟","answer":"الجاذبية","points":200,"id":"q6eb45408"},{"category":"علوم وفضاء","question":"ما العضو الذي يضخ الدم في جسم الإنسان؟","answer":"القلب","points":200,"id":"qb95d9da6"},{"category":"علوم وفضاء","question":"ما الصيغة الكيميائية للماء؟","answer":"H₂O","points":200,"id":"q3bc4101a"},{"category":"علوم وفضاء","question":"ما الغاز الضروري لمعظم عمليات الاحتراق؟","answer":"الأكسجين","points":200,"id":"qe3f2a96d"},{"category":"علوم وفضاء","question":"ما التابع الطبيعي للأرض؟","answer":"القمر","points":200,"id":"qc2978ef3"},{"category":"علوم وفضاء","question":"ما الحاسة المرتبطة بالأنف؟","answer":"الشم","points":200,"id":"q27a453a4"},{"category":"علوم وفضاء","question":"ما الكوكب الأقرب إلى الشمس؟","answer":"عطارد","points":400,"id":"qbcce9033"},{"category":"علوم وفضاء","question":"كم عدد كواكب المجموعة الشمسية؟","answer":"8 كواكب","points":400,"id":"q8990cdc7"},{"category":"علوم وفضاء","question":"ما الجزء المسؤول عن التحكم في أنشطة الجسم؟","answer":"المخ","points":400,"id":"q552f8c8e"},{"category":"علوم وفضاء","question":"ما اسم تحول المادة من صلب إلى سائل؟","answer":"الانصهار","points":400,"id":"qe2670f24"},{"category":"علوم وفضاء","question":"ما أصغر وحدة بنائية للكائن الحي؟","answer":"الخلية","points":400,"id":"qf104564c"},{"category":"علوم وفضاء","question":"ما أكبر كوكب في المجموعة الشمسية؟","answer":"المشتري","points":400,"id":"qc3d8e077"},{"category":"علوم وفضاء","question":"ما الأداة المستخدمة لرؤية الأجسام الدقيقة جداً؟","answer":"المجهر","points":400,"id":"qa9715157"},{"category":"علوم وفضاء","question":"ما الكوكب المشهور بحلقاته الواضحة؟","answer":"زحل","points":400,"id":"qb22d7480"},{"category":"علوم وفضاء","question":"ما اسم مركز الذرة؟","answer":"النواة","points":600,"id":"qff442118"},{"category":"علوم وفضاء","question":"ما الرمز الكيميائي للذهب؟","answer":"Au","points":600,"id":"qc0f856cb"},{"category":"علوم وفضاء","question":"ما الرمز الكيميائي للأكسجين؟","answer":"O","points":600,"id":"q75ac0fb3"},{"category":"علوم وفضاء","question":"ما الجهاز الذي يقيس الضغط الجوي؟","answer":"البارومتر","points":600,"id":"qc0366f96"},{"category":"علوم وفضاء","question":"ما اسم المجرة التي تضم المجموعة الشمسية؟","answer":"درب التبانة","points":600,"id":"qc5767ab3"},{"category":"علوم وفضاء","question":"ما أصغر كوكب في المجموعة الشمسية؟","answer":"عطارد","points":600,"id":"q018bfedb"},{"category":"علوم وفضاء","question":"ما اسم تحول الماء من سائل إلى غاز؟","answer":"التبخر","points":600,"id":"qd5cf399d"},{"category":"علوم وفضاء","question":"ما الكوكب الملقب بتوأم الأرض؟","answer":"الزهرة","points":600,"id":"q92ff9d78"},{"category":"علوم وفضاء","question":"ما الفيتامين الذي يساعد الجسم على امتصاص الكالسيوم؟","answer":"فيتامين د","points":800,"id":"q2261db15"},{"category":"علوم وفضاء","question":"ما الرمز الكيميائي للصوديوم؟","answer":"Na","points":800,"id":"q4cad9a4e"},{"category":"علوم وفضاء","question":"ما الرمز الكيميائي للحديد؟","answer":"Fe","points":800,"id":"q66d4bb38"},{"category":"علوم وفضاء","question":"ما أخف الغازات؟","answer":"الهيدروجين","points":800,"id":"q03c73bc8"},{"category":"علوم وفضاء","question":"ما أكبر قمر لكوكب زحل؟","answer":"تيتان","points":800,"id":"q0d899702"},{"category":"علوم وفضاء","question":"ما أسخن كوكب في المجموعة الشمسية؟","answer":"الزهرة","points":800,"id":"qab1593fb"},{"category":"علوم وفضاء","question":"كم عدد غرف قلب الإنسان؟","answer":"4 غرف","points":800,"id":"qd2fd6e5b"},{"category":"علوم وفضاء","question":"ما وحدة قياس القوة؟","answer":"النيوتن","points":800,"id":"q159894df"},{"category":"علوم وفضاء","question":"ما سرعة الضوء التقريبية في الفراغ؟","answer":"300 ألف كيلومتر في الثانية","points":1000,"id":"q8feabcd8"},{"category":"علوم وفضاء","question":"ما الغاز الأكثر وفرة في الغلاف الجوي للأرض؟","answer":"النيتروجين","points":1000,"id":"q2095f1b6"},{"category":"علوم وفضاء","question":"ما الحمض الموجود في المعدة؟","answer":"حمض الهيدروكلوريك","points":1000,"id":"q15418566"},{"category":"علوم وفضاء","question":"ما اسم الجسيم سالب الشحنة في الذرة؟","answer":"الإلكترون","points":1000,"id":"q92989efc"},{"category":"علوم وفضاء","question":"من أول إنسان وطئت قدماه القمر؟","answer":"نيل أرمسترونغ","points":1000,"id":"q55d2e13b"},{"category":"علوم وفضاء","question":"من أول إنسان سافر إلى الفضاء؟","answer":"يوري غاغارين","points":1000,"id":"q2cb3ecdc"},{"category":"علوم وفضاء","question":"ما الكوكب الذي يدور تقريباً على جانبه؟","answer":"أورانوس","points":1000,"id":"q68e430fb"},{"category":"علوم وفضاء","question":"ما أكثر المعادن وفرة في القشرة الأرضية؟","answer":"الألومنيوم","points":1000,"id":"qe6252148"},{"category":"أفلام ومسلسلات","question":"ما اسم الساحر بطل سلسلة أفلام شهيرة يحمل ندبة على جبهته؟","answer":"هاري بوتر","points":200,"id":"q672b6e99"},{"category":"أفلام ومسلسلات","question":"ما اسم الأسد بطل فيلم The Lion King؟","answer":"سيمبا","points":200,"id":"q62fb0616"},{"category":"أفلام ومسلسلات","question":"ما اسم المدينة الخيالية التي يحميها باتمان؟","answer":"غوثام","points":200,"id":"q92cd947d"},{"category":"أفلام ومسلسلات","question":"ما اسم عائلة المسلسل الكرتوني The Simpsons؟","answer":"عائلة سيمبسون","points":200,"id":"qe9d23db8"},{"category":"أفلام ومسلسلات","question":"ما اسم البطل الخارق المعروف بدرع يحمل نجمة؟","answer":"كابتن أمريكا","points":200,"id":"q885d3669"},{"category":"أفلام ومسلسلات","question":"ما اسم الرجل الحديدي في عالم مارفل؟","answer":"توني ستارك","points":200,"id":"q9acc2e53"},{"category":"أفلام ومسلسلات","question":"ما اسم الكاوبوي في فيلم Toy Story؟","answer":"وودي","points":200,"id":"qdb2c6e34"},{"category":"أفلام ومسلسلات","question":"ما اسم الشخصية الكرتونية التي تعيش في قاع البحر داخل أناناسة؟","answer":"سبونج بوب","points":200,"id":"qa023e69c"},{"category":"أفلام ومسلسلات","question":"ما اسم المدرسة التي يدرس فيها هاري بوتر؟","answer":"هوجورتس","points":400,"id":"qde59949f"},{"category":"أفلام ومسلسلات","question":"ما اسم شخصية الفأر الشهيرة من ديزني؟","answer":"ميكي ماوس","points":400,"id":"q2fa636de"},{"category":"أفلام ومسلسلات","question":"ما اسم بطل سلسلة أفلام Pirates of the Caribbean؟","answer":"جاك سبارو","points":400,"id":"qf13241f6"},{"category":"أفلام ومسلسلات","question":"ما اسم الأميرة في فيلم Frozen ذات قوى الجليد؟","answer":"إلسا","points":400,"id":"q7a7ab967"},{"category":"أفلام ومسلسلات","question":"ما اسم المسلسل الكرتوني الذي يضم قطاً وفأراً يتشاجران؟","answer":"توم وجيري","points":400,"id":"q810dbbe6"},{"category":"أفلام ومسلسلات","question":"ما اسم الفيلم الذي تدور أحداثه حول سمكة صغيرة تائهة؟","answer":"البحث عن نيمو","points":400,"id":"qde63460c"},{"category":"أفلام ومسلسلات","question":"ما اسم الأسد الشرير في The Lion King؟","answer":"سكار","points":400,"id":"q3af1bd65"},{"category":"أفلام ومسلسلات","question":"ما اسم صديق هاري بوتر ذو الشعر الأحمر؟","answer":"رون ويزلي","points":400,"id":"q0b6ebd50"},{"category":"أفلام ومسلسلات","question":"ما اسم الروبوت الصغير في فيلم WALL-E؟","answer":"وول-إي","points":600,"id":"q43c47491"},{"category":"أفلام ومسلسلات","question":"ما اسم رجل الثلج في فيلم Frozen؟","answer":"أولاف","points":600,"id":"qf57e98d1"},{"category":"أفلام ومسلسلات","question":"ما اسم المحقق الشهير الذي ابتكره آرثر كونان دويل؟","answer":"شيرلوك هولمز","points":600,"id":"q901e6460"},{"category":"أفلام ومسلسلات","question":"ما اسم الديناصور الأخضر في Toy Story؟","answer":"ريكس","points":600,"id":"qebf2822d"},{"category":"أفلام ومسلسلات","question":"ما اسم الشخصية الرئيسية في سلسلة Kung Fu Panda؟","answer":"بو","points":600,"id":"q4ae898b3"},{"category":"أفلام ومسلسلات","question":"ما اسم الشرير الذي جمع حجارة اللانهاية في Avengers؟","answer":"ثانوس","points":600,"id":"q671b3ab5"},{"category":"أفلام ومسلسلات","question":"ما اسم الحمار الثرثار صديق شريك؟","answer":"دونكي","points":600,"id":"q7d05fdb5"},{"category":"أفلام ومسلسلات","question":"ما اسم الفتاة التي تبحر في المحيط في فيلم ديزني الذي يحمل اسمها؟","answer":"موانا","points":600,"id":"qb49bbe57"},{"category":"أفلام ومسلسلات","question":"ما اسم الكوكب الذي يعيش عليه شعب Na'vi في Avatar؟","answer":"باندورا","points":800,"id":"q6919ac17"},{"category":"أفلام ومسلسلات","question":"ما اسم بطل سلسلة أفلام Mission: Impossible؟","answer":"إيثان هانت","points":800,"id":"q40cda15a"},{"category":"أفلام ومسلسلات","question":"من مخرج فيلم Inception؟","answer":"كريستوفر نولان","points":800,"id":"q20397e24"},{"category":"أفلام ومسلسلات","question":"من الممثل الذي لعب دور جاك في فيلم Titanic؟","answer":"ليوناردو دي كابريو","points":800,"id":"qb4d42ae9"},{"category":"أفلام ومسلسلات","question":"ما اسم استوديو الرسوم الذي أنتج Toy Story؟","answer":"بيكسار","points":800,"id":"qfa5aab0c"},{"category":"أفلام ومسلسلات","question":"ما أول فيلم رسوم متحركة طويل أنتجته ديزني؟","answer":"سنو وايت والأقزام السبعة","points":800,"id":"qe762ccd0"},{"category":"أفلام ومسلسلات","question":"من الممثل الذي يؤدي دور الرجل الحديدي؟","answer":"روبرت داوني جونيور","points":800,"id":"qd4ed8d2e"},{"category":"أفلام ومسلسلات","question":"من مخرج فيلم Titanic؟","answer":"جيمس كاميرون","points":800,"id":"qf021f813"},{"category":"أفلام ومسلسلات","question":"ما أول فيلم غير ناطق بالإنجليزية يفوز بأوسكار أفضل فيلم؟","answer":"Parasite (الطفيلي)","points":1000,"id":"q389888d3"},{"category":"أفلام ومسلسلات","question":"ما اسم سفينة هان سولو في Star Wars؟","answer":"الصقر الألفي (Millennium Falcon)","points":1000,"id":"qc1b75398"},{"category":"أفلام ومسلسلات","question":"من والد لوك سكاي ووكر في Star Wars؟","answer":"دارث فيدر","points":1000,"id":"q699a59c5"},{"category":"أفلام ومسلسلات","question":"من الممثل الذي لعب دور الجوكر في The Dark Knight؟","answer":"هيث ليدجر","points":1000,"id":"q295aeb32"},{"category":"أفلام ومسلسلات","question":"ما اسم المنطقة الريفية التي يعيش فيها الهوبيت في سيد الخواتم؟","answer":"الشاير","points":1000,"id":"q4efa3639"},{"category":"أفلام ومسلسلات","question":"من الممثل الذي جسّد شخصية جاك سبارو؟","answer":"جوني ديب","points":1000,"id":"qedd60cd9"},{"category":"أفلام ومسلسلات","question":"من مخرج الفيلم المصري الشهير المومياء (1969)؟","answer":"شادي عبد السلام","points":1000,"id":"q0bc78eb9"},{"category":"أفلام ومسلسلات","question":"من الممثل الذي جسّد جيمس بوند في Skyfall؟","answer":"دانيال كريغ","points":1000,"id":"qb02f75b7"},{"category":"ألعاب فيديو","question":"ما اسم العالم الذي تُبنى فيه لعبة Minecraft؟","answer":"عالم مكوّن من مكعبات","points":200,"id":"q7fa54235"},{"category":"ألعاب فيديو","question":"ما اسم نمط اللعب الذي يضم آخر لاعب أو فريق صامد؟","answer":"Battle Royale","points":200,"id":"qdea66c9b"},{"category":"ألعاب فيديو","question":"ما اسم شخصية Nintendo الشهيرة ذات القبعة الحمراء؟","answer":"ماريو","points":200,"id":"q6fc24555"},{"category":"ألعاب فيديو","question":"ما اسم الشركة المصنعة لأجهزة PlayStation؟","answer":"Sony","points":200,"id":"q6601002b"},{"category":"ألعاب فيديو","question":"ما اسم جهاز الألعاب من Microsoft؟","answer":"Xbox","points":200,"id":"qd9f812d2"},{"category":"ألعاب فيديو","question":"ما اسم لعبة الطيور الغاضبة الشهيرة على الهاتف؟","answer":"Angry Birds","points":200,"id":"qa0b4423d"},{"category":"ألعاب فيديو","question":"ما لون بيكاتشو؟","answer":"أصفر","points":200,"id":"q37dada63"},{"category":"ألعاب فيديو","question":"ما اسم أشهر لعبة بناء عوالم مكعبة؟","answer":"Minecraft","points":200,"id":"qf6ebb1c5"},{"category":"ألعاب فيديو","question":"ما اسم بطل لعبة Minecraft الافتراضي الشائع؟","answer":"Steve","points":400,"id":"qde8d8276"},{"category":"ألعاب فيديو","question":"ما اسم الشركة المطورة لسلسلة GTA؟","answer":"Rockstar Games","points":400,"id":"qe5803a65"},{"category":"ألعاب فيديو","question":"ما اسم سلسلة كرة القدم التي كانت تُعرف باسم PES؟","answer":"eFootball","points":400,"id":"qab009ab5"},{"category":"ألعاب فيديو","question":"ما الشركة المطورة لسلسلة FIFA/EA Sports FC؟","answer":"EA Sports","points":400,"id":"q279f7db8"},{"category":"ألعاب فيديو","question":"ما اسم شقيق ماريو؟","answer":"لويجي","points":400,"id":"qb579e195"},{"category":"ألعاب فيديو","question":"ما اسم الشخصية الرئيسية في لعبة Pac-Man؟","answer":"باك مان","points":400,"id":"q25c721d7"},{"category":"ألعاب فيديو","question":"ما اسم الكائن الأخضر الذي ينفجر في Minecraft؟","answer":"كريبر","points":400,"id":"q041cb670"},{"category":"ألعاب فيديو","question":"ما اسم لعبة الباتل رويال الشهيرة التي فيها البناء والرقصات؟","answer":"Fortnite","points":400,"id":"q97f969b4"},{"category":"ألعاب فيديو","question":"ما اسم لعبة سباقات السيارات التي تضم مطاردات الشرطة؟","answer":"Need for Speed","points":600,"id":"q01472f1b"},{"category":"ألعاب فيديو","question":"ما اسم بطلة لعبة Tomb Raider؟","answer":"لارا كروفت","points":600,"id":"qeb28c58d"},{"category":"ألعاب فيديو","question":"ما اسم بطل سلسلة God of War؟","answer":"كريتوس","points":600,"id":"qfeca6552"},{"category":"ألعاب فيديو","question":"ما اسم اللعبة التي تضم شخصيات مثل Scorpion وSub-Zero؟","answer":"Mortal Kombat","points":600,"id":"q563fc65f"},{"category":"ألعاب فيديو","question":"ما اسم بطل سلسلة Sonic؟","answer":"سونيك","points":600,"id":"qdf63534a"},{"category":"ألعاب فيديو","question":"ما اسم الشركة المطورة لـ Fortnite؟","answer":"Epic Games","points":600,"id":"q008d0bf3"},{"category":"ألعاب فيديو","question":"ما اسم الشركة التي طورت Minecraft في الأصل؟","answer":"Mojang","points":600,"id":"q3c76d726"},{"category":"ألعاب فيديو","question":"ما اسم البوكيمون الذي يتطور منه بيكاتشو؟","answer":"بيتشو","points":600,"id":"qd03e42fe"},{"category":"ألعاب فيديو","question":"في أي مدينة تدور أحداث GTA: Vice City؟","answer":"فايس سيتي","points":800,"id":"q1c861f28"},{"category":"ألعاب فيديو","question":"ما اسم لعبة كرة القدم بالسيارات؟","answer":"Rocket League","points":800,"id":"q09d574bf"},{"category":"ألعاب فيديو","question":"ما اسم شركة تطوير لعبة Free Fire؟","answer":"Garena","points":800,"id":"q377bec11"},{"category":"ألعاب فيديو","question":"ما اسم لعبة المغامرات التي بطلها Link؟","answer":"The Legend of Zelda","points":800,"id":"qbe680b6d"},{"category":"ألعاب فيديو","question":"ما اسم لعبة سباق الكارتينج الشهيرة من Nintendo؟","answer":"Mario Kart","points":800,"id":"q33a93771"},{"category":"ألعاب فيديو","question":"ما اسم الجزيرة الأصلية في لعبة PUBG؟","answer":"Erangel","points":800,"id":"qb8e81e0d"},{"category":"ألعاب فيديو","question":"في أي مدينة تدور أحداث GTA V؟","answer":"لوس سانتوس","points":800,"id":"q6e34571f"},{"category":"ألعاب فيديو","question":"من مبتكر لعبة Minecraft الأصلي؟","answer":"ماركوس بيرسون (نوتش)","points":800,"id":"qced5569b"},{"category":"ألعاب فيديو","question":"ما اسم المحرك الذي طورته Epic وتعمل به Fortnite؟","answer":"Unreal Engine","points":1000,"id":"qda39bf71"},{"category":"ألعاب فيديو","question":"ما اسم الشركة المطورة لـ The Witcher 3؟","answer":"CD Projekt Red","points":1000,"id":"q2bc5b38a"},{"category":"ألعاب فيديو","question":"من ابتكر لعبة Tetris؟","answer":"أليكسي باجيتنوف","points":1000,"id":"q10500462"},{"category":"ألعاب فيديو","question":"ما اسم لعبة Valve التي بطلها جوردون فريمان؟","answer":"Half-Life","points":1000,"id":"q1277a7de"},{"category":"ألعاب فيديو","question":"ما اسم جهاز Nintendo الذي يعمل على التلفزيون ومحمول؟","answer":"Nintendo Switch","points":1000,"id":"qeb7a41ff"},{"category":"ألعاب فيديو","question":"ما اسم لعبة محاكاة الحياة من EA؟","answer":"The Sims","points":1000,"id":"q2794c781"},{"category":"ألعاب فيديو","question":"ما اسم أول لعبة فيديو تجارية شهيرة تحاكي تنس الطاولة من Atari؟","answer":"Pong","points":1000,"id":"qcfbc0b02"},{"category":"ألعاب فيديو","question":"ما اسم سلسلة ألعاب التصويب التي تضم شخصية Master Chief؟","answer":"Halo","points":1000,"id":"q9cc8de53"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة فرنسا؟","answer":"باريس","points":200,"id":"q06415946"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة ألمانيا؟","answer":"برلين","points":200,"id":"q81072788"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة إسبانيا؟","answer":"مدريد","points":200,"id":"q1c569dca"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة تركيا؟","answer":"أنقرة","points":200,"id":"q931a2c34"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة الصين؟","answer":"بكين","points":200,"id":"q7c9b3f08"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة الهند؟","answer":"نيودلهي","points":200,"id":"q4a7ec61e"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة بريطانيا؟","answer":"لندن","points":200,"id":"qef28fdb9"},{"category":"تاريخ وجغرافيا","question":"ما أكبر قارة في العالم؟","answer":"آسيا","points":200,"id":"q30087ea3"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة الولايات المتحدة؟","answer":"واشنطن العاصمة","points":400,"id":"q78df1704"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة روسيا؟","answer":"موسكو","points":400,"id":"q88a9dfa7"},{"category":"تاريخ وجغرافيا","question":"ما أعلى جبل في العالم فوق مستوى سطح البحر؟","answer":"جبل إيفرست","points":400,"id":"qc9a73497"},{"category":"تاريخ وجغرافيا","question":"ما أكبر دولة في العالم من حيث المساحة؟","answer":"روسيا","points":400,"id":"qa6bd84e2"},{"category":"تاريخ وجغرافيا","question":"في أي قارة تقع الأرجنتين؟","answer":"أمريكا الجنوبية","points":400,"id":"q73453752"},{"category":"تاريخ وجغرافيا","question":"في أي قارة تقع كينيا؟","answer":"أفريقيا","points":400,"id":"qb681b4d1"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة كوريا الجنوبية؟","answer":"سول","points":400,"id":"q43f02adc"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة اليونان؟","answer":"أثينا","points":400,"id":"q4c31e11d"},{"category":"تاريخ وجغرافيا","question":"ما المحيط الواقع بين أفريقيا وأستراليا؟","answer":"المحيط الهندي","points":600,"id":"qa2f25663"},{"category":"تاريخ وجغرافيا","question":"ما الخط الوهمي الذي يقسم الأرض إلى نصفين شمالي وجنوبي؟","answer":"خط الاستواء","points":600,"id":"q5998df90"},{"category":"تاريخ وجغرافيا","question":"ما عاصمة النرويج؟","answer":"أوسلو","points":600,"id":"q957255d2"},{"category":"تاريخ وجغرافيا","question":"ما الحضارة التي بنت مدينة ماتشو بيتشو؟","answer":"حضارة الإنكا","points":600,"id":"q16b2e576"},{"category":"تاريخ وجغرافيا","question":"في أي دولة يقع سور الصين العظيم؟","answer":"الصين","points":600,"id":"q2abc1f21"},{"category":"تاريخ وجغرافيا","question":"ما أطول نهر في أمريكا الجنوبية؟","answer":"الأمازون","points":600,"id":"q668d87e4"},{"category":"تاريخ وجغرافيا","question":"ما أكبر محيط في العالم؟","answer":"المحيط الهادئ","points":600,"id":"q5a9c12cc"},{"category":"تاريخ وجغرافيا","question":"ما البحر الواقع بين أوروبا وأفريقيا؟","answer":"البحر المتوسط","points":600,"id":"q4efde156"},{"category":"تاريخ وجغرافيا","question":"في أي عام انتهت الحرب العالمية الثانية؟","answer":"1945","points":800,"id":"qe3260716"},{"category":"تاريخ وجغرافيا","question":"في أي عام بدأت الحرب العالمية الأولى؟","answer":"1914","points":800,"id":"qbe76a5e8"},{"category":"تاريخ وجغرافيا","question":"ما المدينة التي كانت عاصمة الإمبراطورية البيزنطية؟","answer":"القسطنطينية","points":800,"id":"qb05b83df"},{"category":"تاريخ وجغرافيا","question":"من القائد المقدوني الذي أسس إمبراطورية واسعة؟","answer":"الإسكندر الأكبر","points":800,"id":"q4b1fb2dc"},{"category":"تاريخ وجغرافيا","question":"في أي عام سقط جدار برلين؟","answer":"1989","points":800,"id":"qec804f3b"},{"category":"تاريخ وجغرافيا","question":"من القائد العثماني الذي فتح القسطنطينية؟","answer":"السلطان محمد الفاتح","points":800,"id":"q8cddb984"},{"category":"تاريخ وجغرافيا","question":"في أي عام قامت ثورة 23 يوليو في مصر؟","answer":"1952","points":800,"id":"qc70b62dc"},{"category":"تاريخ وجغرافيا","question":"من القائد الذي فتح مصر في العهد الراشدي؟","answer":"عمرو بن العاص","points":800,"id":"qaa828753"},{"category":"تاريخ وجغرافيا","question":"ما اسم الرحالة المغربي الشهير في العصور الوسطى؟","answer":"ابن بطوطة","points":1000,"id":"q2dbb6acb"},{"category":"تاريخ وجغرافيا","question":"ما اسم طريق التجارة القديم بين الصين والغرب؟","answer":"طريق الحرير","points":1000,"id":"qe26cf8bd"},{"category":"تاريخ وجغرافيا","question":"في أي معركة هزم صلاح الدين الصليبيين عام 1187؟","answer":"معركة حطين","points":1000,"id":"qc54f4a25"},{"category":"تاريخ وجغرافيا","question":"في أي معركة هزم المماليك المغول عام 1260؟","answer":"معركة عين جالوت","points":1000,"id":"q32091c7d"},{"category":"تاريخ وجغرافيا","question":"من القائد الفرنسي الذي غزا مصر عام 1798؟","answer":"نابليون بونابرت","points":1000,"id":"q5728f819"},{"category":"تاريخ وجغرافيا","question":"في أي عام افتُتحت قناة السويس للملاحة؟","answer":"1869","points":1000,"id":"q3d734121"},{"category":"تاريخ وجغرافيا","question":"ما الجزيرة التي مات فيها نابليون في المنفى؟","answer":"سانت هيلانة","points":1000,"id":"q921d7211"},{"category":"تاريخ وجغرافيا","question":"ما اسم المضيق الذي يفصل آسيا عن أمريكا الشمالية؟","answer":"مضيق بيرينغ","points":1000,"id":"qb405a59e"},{"category":"لغة وأدب وألغاز","question":"ما جمع كلمة كتاب؟","answer":"كتب","points":200,"id":"q83ec05e9"},{"category":"لغة وأدب وألغاز","question":"ما مضاد كلمة شجاع؟","answer":"جبان","points":200,"id":"q0414c11e"},{"category":"لغة وأدب وألغاز","question":"ما مرادف كلمة سريع؟","answer":"عاجل أو خاطف","points":200,"id":"q9eb022e5"},{"category":"لغة وأدب وألغاز","question":"ما نوع كلمة يكتب؟","answer":"فعل مضارع","points":200,"id":"qa53e0e09"},{"category":"لغة وأدب وألغاز","question":"ما علامة رفع المبتدأ الأصلية؟","answer":"الضمة","points":200,"id":"qb9ff4d5f"},{"category":"لغة وأدب وألغاز","question":"ما جمع كلمة مدينة؟","answer":"مدن","points":200,"id":"q9a0133a4"},{"category":"لغة وأدب وألغاز","question":"ما مضاد كلمة طويل؟","answer":"قصير","points":200,"id":"q83216fec"},{"category":"لغة وأدب وألغاز","question":"ما جمع كلمة ولد؟","answer":"أولاد","points":200,"id":"qf8198600"},{"category":"لغة وأدب وألغاز","question":"ما مؤلف رواية البؤساء؟","answer":"فيكتور هوجو","points":400,"id":"q6d2f5728"},{"category":"لغة وأدب وألغاز","question":"من مؤلف مسرحية روميو وجولييت؟","answer":"ويليام شكسبير","points":400,"id":"q6364877c"},{"category":"لغة وأدب وألغاز","question":"من الشاعر الملقب بأمير الشعراء؟","answer":"أحمد شوقي","points":400,"id":"qee9513ce"},{"category":"لغة وأدب وألغاز","question":"من صاحب كتاب الأيام؟","answer":"طه حسين","points":400,"id":"q576750ca"},{"category":"لغة وأدب وألغاز","question":"ما اسم فن كتابة الحروف العربية بطريقة فنية؟","answer":"الخط العربي","points":400,"id":"q1fafa4ad"},{"category":"لغة وأدب وألغاز","question":"ما مفرد كلمة أقلام؟","answer":"قلم","points":400,"id":"q10783fb4"},{"category":"لغة وأدب وألغاز","question":"ما مثنى كلمة طالب؟","answer":"طالبان","points":400,"id":"q15289549"},{"category":"لغة وأدب وألغاز","question":"ما ضد كلمة نادر؟","answer":"شائع","points":400,"id":"qb60e8d18"},{"category":"لغة وأدب وألغاز","question":"ما اللغة التي كُتبت بها الإلياذة أصلاً؟","answer":"اليونانية القديمة","points":600,"id":"q7342092c"},{"category":"لغة وأدب وألغاز","question":"ما علامة نصب المفعول به الأصلية؟","answer":"الفتحة","points":600,"id":"qf128317e"},{"category":"لغة وأدب وألغاز","question":"ما اسم الجملة التي تبدأ بفعل؟","answer":"جملة فعلية","points":600,"id":"q8092c311"},{"category":"لغة وأدب وألغاز","question":"ما اسم الجملة التي تبدأ باسم؟","answer":"جملة اسمية","points":600,"id":"q9a3493c0"},{"category":"لغة وأدب وألغاز","question":"من كتب سلسلة هاري بوتر؟","answer":"ج. ك. رولينغ","points":600,"id":"q23801a5c"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية العجوز والبحر؟","answer":"إرنست همنغواي","points":600,"id":"q427b995a"},{"category":"لغة وأدب وألغاز","question":"من الشاعر الملقب بشاعر النيل؟","answer":"حافظ إبراهيم","points":600,"id":"q51aba36d"},{"category":"لغة وأدب وألغاز","question":"ما جمع كلمة صديق؟","answer":"أصدقاء","points":600,"id":"qef553773"},{"category":"لغة وأدب وألغاز","question":"ما اسم الكلمات التي تُقرأ من اليمين واليسار بالشكل نفسه، مثل «ليل»؟","answer":"الكلمات المتناظرة","points":800,"id":"qbe1151fd"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي له أسنان ولا يعض؟","answer":"المشط","points":800,"id":"qb40a61c6"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي كلما أخذت منه كبر؟","answer":"الحفرة","points":800,"id":"qb3cbd8c0"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي يمشي بلا أرجل ويبكي بلا عيون؟","answer":"السحاب","points":800,"id":"qd117b3c3"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي له مدن بلا بيوت وأنهار بلا ماء؟","answer":"الخريطة","points":800,"id":"q76940319"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي كلما زاد منه نقص؟","answer":"العمر","points":800,"id":"q7a9c4c6a"},{"category":"لغة وأدب وألغاز","question":"ما الشيء الذي يتبعك أينما ذهبت ولا يمكنك الإمساك به؟","answer":"الظل","points":800,"id":"q23b9fc8a"},{"category":"لغة وأدب وألغاز","question":"من الأديب المصري الحاصل على جائزة نوبل في الأدب عام 1988؟","answer":"نجيب محفوظ","points":800,"id":"qada292e9"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية 1984 ومزرعة الحيوان؟","answer":"جورج أورويل","points":1000,"id":"qc5438f1e"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية دون كيخوته؟","answer":"ميغيل دي ثيربانتس","points":1000,"id":"qc892a5d7"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية زينب التي تُعد من أوائل الروايات العربية الحديثة؟","answer":"محمد حسين هيكل","points":1000,"id":"qaf9a1cdf"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية الأمير الصغير؟","answer":"أنطوان دو سانت إكزوبيري","points":1000,"id":"qe8aba6c4"},{"category":"لغة وأدب وألغاز","question":"من الشاعر الملقب بشاعر الرسول؟","answer":"حسان بن ثابت","points":1000,"id":"qc58d4de5"},{"category":"لغة وأدب وألغاز","question":"من ترجم كتاب كليلة ودمنة إلى العربية؟","answer":"ابن المقفع","points":1000,"id":"q8d131dab"},{"category":"لغة وأدب وألغاز","question":"من مؤلف رواية عمارة يعقوبيان؟","answer":"علاء الأسواني","points":1000,"id":"qa0ec9d13"},{"category":"لغة وأدب وألغاز","question":"من صاحب معلقة قفا نبك؟","answer":"امرؤ القيس","points":1000,"id":"q9a3ff570"},{"category":"طعام وماركات وحياة يومية","question":"ما المكون الأساسي للحمص بطحينة؟","answer":"الحمص","points":200,"id":"q2adbfc30"},{"category":"طعام وماركات وحياة يومية","question":"ما البلد المشهور بطبق السوشي؟","answer":"اليابان","points":200,"id":"q92bb6d95"},{"category":"طعام وماركات وحياة يومية","question":"ما المكون الأساسي للخبز؟","answer":"الدقيق","points":200,"id":"q022aef63"},{"category":"طعام وماركات وحياة يومية","question":"ما الذي تصنع منه الجبنة غالباً؟","answer":"الحليب","points":200,"id":"q6b958f56"},{"category":"طعام وماركات وحياة يومية","question":"ما المكون الرئيسي للبطاطس المقلية؟","answer":"البطاطس","points":200,"id":"qc2dbafd3"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة صاحبة شعار التفاحة المقضومة؟","answer":"Apple","points":200,"id":"q713c2a66"},{"category":"طعام وماركات وحياة يومية","question":"ما الحشرة التي تصنع العسل؟","answer":"النحلة","points":200,"id":"q8bedf075"},{"category":"طعام وماركات وحياة يومية","question":"ما الفاكهة الصفراء المقوسة التي يحبها القرود؟","answer":"الموز","points":200,"id":"qdfa32be5"},{"category":"طعام وماركات وحياة يومية","question":"ما الفاكهة التي تُعرف بلقب ملك الفواكه في بعض البلدان؟","answer":"المانجو","points":400,"id":"qe1258931"},{"category":"طعام وماركات وحياة يومية","question":"ما المشروب الذي يُحضّر عادةً من أوراق الشاي؟","answer":"الشاي","points":400,"id":"q5633adc6"},{"category":"طعام وماركات وحياة يومية","question":"ما البلد الذي نشأت فيه البيتزا؟","answer":"إيطاليا","points":400,"id":"qee8a1546"},{"category":"طعام وماركات وحياة يومية","question":"ما اسم الوجبة المصرية المصنوعة من الأرز والعدس والمكرونة؟","answer":"الكشري","points":400,"id":"q930f3f48"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة صاحبة شعار حرف M الذهبي؟","answer":"McDonald's","points":400,"id":"qb920b6a2"},{"category":"طعام وماركات وحياة يومية","question":"ما العلامة التجارية المعروفة بهواتف Galaxy؟","answer":"Samsung","points":400,"id":"qec1d0370"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة المعروفة بالقهوة وشعارها الأخضر؟","answer":"Starbucks","points":400,"id":"q7e5609ed"},{"category":"طعام وماركات وحياة يومية","question":"ما الطبق المصري الشهير المصنوع من الفول المدمس والطعمية؟","answer":"الفول والطعمية","points":400,"id":"qacfe1c16"},{"category":"طعام وماركات وحياة يومية","question":"ما الفاكهة التي تحتوي على بذور صغيرة على سطحها الخارجي؟","answer":"الفراولة","points":600,"id":"q8554684a"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة المعروفة بسيارات Corolla؟","answer":"Toyota","points":600,"id":"q44c3d6c9"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة التي تصنع سيارات Civic؟","answer":"Honda","points":600,"id":"qc72b7e9c"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة المعروفة بأجهزة ThinkPad؟","answer":"Lenovo","points":600,"id":"qa15759f5"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة صاحبة شعار swoosh؟","answer":"Nike","points":600,"id":"qe75e2bd3"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة صاحبة شعار الخطوط الثلاثة؟","answer":"Adidas","points":600,"id":"qcabba796"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة Samsung؟","answer":"كوريا الجنوبية","points":600,"id":"q441b07f9"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة Sony؟","answer":"اليابان","points":600,"id":"qbd90f4a2"},{"category":"طعام وماركات وحياة يومية","question":"ما أغلى أنواع التوابل في العالم؟","answer":"الزعفران","points":800,"id":"qe561e523"},{"category":"طعام وماركات وحياة يومية","question":"ما الدولة التي يُعتقد أن القهوة نشأت فيها؟","answer":"إثيوبيا","points":800,"id":"q461704a2"},{"category":"طعام وماركات وحياة يومية","question":"ما الشركة التي تنتج شوكولاتة Nutella؟","answer":"Ferrero","points":800,"id":"q39188475"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة IKEA؟","answer":"السويد","points":800,"id":"q4b089fd4"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة Nestlé؟","answer":"سويسرا","points":800,"id":"qed4342d2"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة Lego؟","answer":"الدنمارك","points":800,"id":"qd2fe9227"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد سيارات Ferrari؟","answer":"إيطاليا","points":800,"id":"q4694f428"},{"category":"طعام وماركات وحياة يومية","question":"ما بلد شركة Adidas؟","answer":"ألمانيا","points":800,"id":"q04e54853"},{"category":"طعام وماركات وحياة يومية","question":"ما المكون الذي يجعل العجين ينتفخ؟","answer":"الخميرة","points":1000,"id":"q4184f6ae"},{"category":"طعام وماركات وحياة يومية","question":"ما الطبق الإسباني الشهير من الأرز والمأكولات البحرية؟","answer":"الباييلا","points":1000,"id":"q220009d2"},{"category":"طعام وماركات وحياة يومية","question":"في أي عام أُسست شركة Google؟","answer":"1998","points":1000,"id":"qdfb4c055"},{"category":"طعام وماركات وحياة يومية","question":"من مؤسس شركة Amazon؟","answer":"جيف بيزوس","points":1000,"id":"qaa8c5262"},{"category":"طعام وماركات وحياة يومية","question":"في أي مدينة أمريكية بدأت شركة Starbucks؟","answer":"سياتل","points":1000,"id":"qb619fbf6"},{"category":"طعام وماركات وحياة يومية","question":"ما الطبق الإيطالي الكريمي المصنوع من الأرز؟","answer":"الريزوتو","points":1000,"id":"qb4c371d3"},{"category":"طعام وماركات وحياة يومية","question":"ما الدولة الأصلية لطبق التاكو؟","answer":"المكسيك","points":1000,"id":"q56a2ec13"},{"category":"طعام وماركات وحياة يومية","question":"ما الدولة التي ينتمي إليها طبق الكيمتشي؟","answer":"كوريا","points":1000,"id":"q4c31b1fd"}];
const CATEGORIES=[...new Set(QUESTIONS.map(q=>q.category))];
const QUESTION_BY_ID=new Map(QUESTIONS.map(q=>[q.id,q]));
const LEVELS=[200,400,600,800,1000];
const TURN_SECONDS=25;
const SAVE_KEY='lammaBoardSaveV3';
const OLD_SAVE_KEY='lammaBoardSaveV2';
const USED_KEY='lammaUsedQuestionsV1';
const TEAM_COLORS=['#38bdf8','#c084fc'];
const $=id=>document.getElementById(id);

const CARD_DEFS=[
 {id:'double',name:'قلب الترابيزة',icon:'⚡',desc:'ضاعف نقاط السؤال ×2 لو فريقك كسب السؤال ده.'},
 {id:'sure',name:'إحنا جامدين',icon:'💰',desc:'خد نص نقاط السؤال من غير إجابة (أقصى حاجة 500 نقطة). مينفعش مع قلب الترابيزة في نفس السؤال.'}
];

let selectedCategories=[...CATEGORIES];
let state=null;
let currentQ=null;
let answeringTeam=0;
let timerInterval=null;
let sureArmed=false;

function esc(s){
 return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function toast(msg){
 let t=$('toastBox');
 if(!t){
  t=document.createElement('div');
  t.id='toastBox';
  t.className='toast';
  document.body.appendChild(t);
 }
 t.textContent=msg;
 t.classList.add('show');
 clearTimeout(toast._t);
 toast._t=setTimeout(()=>t.classList.remove('show'),3200);
}

function showBanner(elId,msg,isError){
 const el=$(elId);
 if(!el)return;
 if(!msg){
  el.textContent='';
  el.classList.add('hidden');
  el.classList.remove('error');
  return;
 }
 el.textContent=msg;
 el.classList.remove('hidden');
 el.classList.toggle('error',Boolean(isError));
}

/* ---------- إدارة الأسئلة المستخدمة ---------- */
function loadUsed(){
 try{
  const u=JSON.parse(localStorage.getItem(USED_KEY)||'[]');
  return Array.isArray(u)?[...new Set(u.filter(id=>typeof id==='string'))]:[];
 }catch(e){
  return [];
 }
}

function saveUsed(list){
 try{
  localStorage.setItem(USED_KEY,JSON.stringify([...new Set(list)]));
 }catch(e){}
}

function markUsed(id){
 if(!id)return;
 const u=loadUsed();
 if(!u.includes(id)){
  u.push(id);
  saveUsed(u);
 }
 updateUsedPill();
}

function getUnusedByCategory(cat,usedSet){
 const u=usedSet||new Set(loadUsed());
 return QUESTIONS.filter(q=>q.category===cat&&!u.has(q.id));
}

function updateUsedPill(){
 const n=loadUsed().filter(x=>QUESTION_BY_ID.has(x)).length;
 $('usedPill').textContent=`لعبتوا ${n} من ${QUESTIONS.length} سؤال`;
 $('bankPill').textContent=`${QUESTIONS.length} سؤال • ${CATEGORIES.length} أقسام • دليل المقدّم`;
}

/* ---------- اختيار الأقسام ---------- */
function renderCategoryPicker(){
 const usedSet=new Set(loadUsed());
 $('categoryPicker').innerHTML=CATEGORIES.map(cat=>{
  const avail=getUnusedByCategory(cat,usedSet).length;
  const total=QUESTIONS.filter(q=>q.category===cat).length;
  const badgeClass=avail===0?'empty':(avail<=10?'low':'');
  const badgeText=avail===0?'نفدت الأسئلة الجديدة':`${avail} من ${total} متاح`;
  return `<label class="category-option${avail===0?' exhausted':''}">
   <span class="category-option-main">
    <input type="checkbox" value="${esc(cat)}" ${selectedCategories.includes(cat)?'checked':''}>
    <span>${esc(cat)}</span>
   </span>
   <span class="cat-avail ${badgeClass}">${badgeText}</span>
  </label>`;
 }).join('');
 $('categoryPicker').querySelectorAll('input').forEach(i=>i.addEventListener('change',syncSelected));
 updateCount();
}

function syncSelected(){
 selectedCategories=[...$('categoryPicker').querySelectorAll('input:checked')].map(x=>x.value);
 showBanner('startNotice','');
 updateCount();
}

function updateCount(){
 $('selectedCount').textContent=selectedCategories.length
  ?`${selectedCategories.length} من ${CATEGORIES.length} أقسام مختارة`
  :'مفيش أقسام مختارة';
}

/* ---------- إنشاء وحفظ واستكمال المباراة ---------- */
function freshState(n1,n2,categories){
 const cats=(categories&&categories.length)?categories:[...CATEGORIES];
 const used=new Set(loadUsed());
 const matchQuestions=[];
 const exhaustedCategories=[];
 const partialCategories=[];

 cats.forEach(cat=>{
  let catQuestions=0;
  let missingLevels=0;
  LEVELS.forEach(level=>{
   const all=QUESTIONS.filter(q=>q.category===cat&&q.points===level);
   if(!all.length)return;
   const pool=all.filter(q=>!used.has(q.id));
   if(!pool.length){
    missingLevels++;
    return;
   }
   catQuestions++;
   matchQuestions.push(pool[Math.floor(Math.random()*pool.length)]);
  });
  if(catQuestions===0){
   exhaustedCategories.push(cat);
  }else if(missingLevels>0){
   partialCategories.push(cat);
  }
 });

 if(!matchQuestions.length){
  return {error:'no_questions',exhaustedCategories};
 }

 const activeCats=cats.filter(cat=>matchQuestions.some(q=>q.category===cat));
 return {
  schemaVersion:4,
  teams:[
   {name:n1||'الفريق الأول',score:0,used:[],color:TEAM_COLORS[0]},
   {name:n2||'الفريق الثاني',score:0,used:[],color:TEAM_COLORS[1]}
  ],
  turn:0,
  usedQuestions:[],
  categories:activeCats,
  requestedCategories:[...cats],
  exhaustedCategories,
  partialCategories,
  matchQuestions,
  history:[],
  pending:null,
  earlyWin:null,
  started:Date.now()
 };
}

function buildExhaustedNotice(exhausted,partial){
 const parts=[];
 if(exhausted&&exhausted.length){
  parts.push(`لا توجد أسئلة جديدة متبقية في قسم: ${exhausted.join('، ')}.`);
 }
 if(partial&&partial.length){
  parts.push(`بعض المستويات نفدت أسئلتها الجديدة في: ${partial.join('، ')}.`);
 }
 return parts.join(' ');
}

function saveState(silent){
 if(!state)return;
 try{
  if(currentQ){
   state.pending={
    id:currentQ.id,
    snap:currentQ.snap,
    double:Boolean(currentQ.doubleTeams[0]||currentQ.doubleTeams[1]),
    doubleTeams:[Boolean(currentQ.doubleTeams[0]),Boolean(currentQ.doubleTeams[1])],
    revealed:Boolean(currentQ.revealed),
    sureAwarded:currentQ.sureAwarded?Object.assign({},currentQ.sureAwarded):null,
    answeringTeam:answeringTeam,
    timer:Object.assign({},currentQ.timer)
   };
  }
  localStorage.setItem(SAVE_KEY,JSON.stringify(state));
  if(!silent){
   const p=$('saveStatus');
   if(p){
    p.textContent='✅ اتحفظت تلقائي';
    clearTimeout(saveState._t);
    saveState._t=setTimeout(()=>{p.textContent='💾 بيتحفظ تلقائي';},1800);
   }
  }
 }catch(e){}
}

function migrateSavedState(raw,fromLegacyKey){
 if(!raw||typeof raw!=='object')return null;
 if(!Array.isArray(raw.teams)||raw.teams.length!==2)return null;
 if(!Array.isArray(raw.matchQuestions)||!Array.isArray(raw.categories))return null;

 const isOldSchema=!raw.schemaVersion||raw.schemaVersion<4;
 const teams=raw.teams.map((t,idx)=>({
  name:(t&&typeof t.name==='string'&&t.name.trim())?t.name.trim():(idx===0?'الفريق الأول':'الفريق الثاني'),
  score:Number.isFinite(Number(t&&t.score))?Number(t.score):0,
  used:Array.isArray(t&&t.used)?[...new Set(t.used.filter(c=>c==='double'||c==='sure'))]:[],
  color:(t&&typeof t.color==='string'&&t.color)?t.color:TEAM_COLORS[idx]
 }));

 const turn=raw.turn===1?1:0;
 const usedQuestions=Array.isArray(raw.usedQuestions)?[...new Set(raw.usedQuestions)]:[];
 const categories=raw.categories.length?raw.categories:CATEGORIES;
 const history=Array.isArray(raw.history)?raw.history:[];

 if((isOldSchema||fromLegacyKey)&&usedQuestions.length){
  const u=loadUsed();
  let changed=false;
  usedQuestions.forEach(id=>{
   if(QUESTION_BY_ID.has(id)&&!u.includes(id)){
    u.push(id);
    changed=true;
   }
  });
  if(changed)saveUsed(u);
 }

 let pending=null;
 if(raw.pending&&typeof raw.pending==='object'&&raw.pending.id){
  const qObj=raw.matchQuestions.find(x=>x.id===raw.pending.id)||QUESTION_BY_ID.get(raw.pending.id);
  if(qObj&&!usedQuestions.includes(raw.pending.id)){
   const pendTeam=raw.pending.answeringTeam===1?1:(raw.pending.answeringTeam===0?0:turn);
   let doubleTeams=[false,false];
   if(Array.isArray(raw.pending.doubleTeams)&&raw.pending.doubleTeams.length===2){
    doubleTeams=[Boolean(raw.pending.doubleTeams[0]),Boolean(raw.pending.doubleTeams[1])];
   }else if(raw.pending.double){
    doubleTeams[pendTeam]=true;
   }
   const revealed=Boolean(raw.pending.revealed);
   const rawTimer=raw.pending.timer&&typeof raw.pending.timer==='object'?raw.pending.timer:null;
   let timer;
   if(rawTimer){
    const activeTeam=rawTimer.activeTeam===1?1:0;
    const firstTeam=rawTimer.firstTeam===1?1:0;
    const turnsTaken=Number.isFinite(Number(rawTimer.turnsTaken))?Math.max(0,Math.min(2,Number(rawTimer.turnsTaken))):0;
    const remaining=Number.isFinite(Number(rawTimer.remaining))?Math.max(0,Math.min(TURN_SECONDS,Number(rawTimer.remaining))):TURN_SECONDS;
    let status=rawTimer.status;
    if(revealed)status='stopped_revealed';
    else if(status!=='running'&&status!=='expired_both'&&status!=='stopped_revealed')status='running';
    timer={activeTeam,firstTeam,turnsTaken,remaining,status};
   }else{
    timer={
     activeTeam:pendTeam,
     firstTeam:turn,
     turnsTaken:0,
     remaining:TURN_SECONDS,
     status:revealed?'stopped_revealed':'running'
    };
   }
   const snap=raw.pending.snap&&Array.isArray(raw.pending.snap.score)?raw.pending.snap:{
    score:[teams[0].score,teams[1].score],
    cards:[[...teams[0].used],[...teams[1].used]],
    turn
   };
   const sureAwarded=(raw.pending.sureAwarded&&typeof raw.pending.sureAwarded==='object'&&(raw.pending.sureAwarded.team===0||raw.pending.sureAwarded.team===1))
    ?{team:raw.pending.sureAwarded.team,points:Number(raw.pending.sureAwarded.points)||0}
    :null;
   pending={
    id:qObj.id,
    snap,
    double:Boolean(doubleTeams[0]||doubleTeams[1]),
    doubleTeams,
    revealed:revealed||Boolean(sureAwarded),
    sureAwarded,
    answeringTeam:timer.activeTeam,
    timer
   };
  }
 }

 const migrated={
  schemaVersion:4,
  legacy:Boolean(raw.legacy||fromLegacyKey),
  teams,
  turn,
  usedQuestions,
  categories,
  requestedCategories:Array.isArray(raw.requestedCategories)?raw.requestedCategories:categories,
  exhaustedCategories:Array.isArray(raw.exhaustedCategories)?raw.exhaustedCategories:[],
  partialCategories:Array.isArray(raw.partialCategories)?raw.partialCategories:[],
  matchQuestions:raw.matchQuestions,
  history,
  pending,
  earlyWin:raw.earlyWin||null,
  started:raw.started||Date.now()
 };
 migrated.earlyWin=evaluateEarlyWin(migrated);
 return migrated;
}

function loadSaved(){
 try{
  const v3Raw=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');
  if(v3Raw){
   const migrated=migrateSavedState(v3Raw,false);
   if(migrated)return migrated;
  }
  const v2Raw=JSON.parse(localStorage.getItem(OLD_SAVE_KEY)||'null');
  if(v2Raw){
   const migrated=migrateSavedState(v2Raw,true);
   if(migrated)return migrated;
  }
  return null;
 }catch(e){
  return null;
 }
}

function resumeLabel(s){
 const left=(s.matchQuestions||[]).length-(s.usedQuestions||[]).length;
 const t=s.teams;
 if(s.earlyWin){
  return `🏆 حُسمت آخر مباراة مبكراً (${t[0].name} ${t[0].score} - ${t[1].score} ${t[1].name})`;
 }
 if(left<=0){
  return `📊 شوفوا نتيجة آخر مباراة (${t[0].score} - ${t[1].score})`;
 }
 if(s.pending){
  return `استكمال آخر مباراة (سؤال مفتوح): ${t[0].name} ${t[0].score} - ${t[1].score} ${t[1].name}`;
 }
 return `استكمال آخر مباراة: ${t[0].name} ${t[0].score} - ${t[1].score} ${t[1].name} • فاضل ${left} سؤال`;
}

function refreshResume(){
 const s=loadSaved();
 const ok=Boolean(s&&Array.isArray(s.matchQuestions)&&Array.isArray(s.categories)&&s.teams&&s.teams.length===2);
 $('resumeBtn').classList.toggle('hidden',!ok);
 if(ok)$('resumeBtn').textContent=resumeLabel(s);
}

function startGame(s){
 clearTimerInterval();
 clearSureArm();
 state=s;
 currentQ=null;
 if(!Array.isArray(state.history))state.history=[];
 $('startScreen').classList.add('hidden');
 $('gameScreen').classList.remove('hidden');
 showBanner('boardNotice',buildExhaustedNotice(state.exhaustedCategories,state.partialCategories),false);
 render();
 window.scrollTo({top:0,behavior:'smooth'});
}

function render(){
 const activeTurnEl=$('turnLabel');
 activeTurnEl.textContent='🎯 دور: '+state.teams[state.turn].name;
 activeTurnEl.className=`turn turn-team-${state.turn}`;

 $('scores').innerHTML=state.teams.map((t,i)=>{
  const dot=i===0?'🔵':'🟣';
  return `<div class="team team-${i}${i===state.turn?' active':''}">
   <div class="team-head">
    <h3>${dot} ${esc(t.name)}</h3>
    <span class="team-badge">${i===state.turn?'صاحب الدور الحالي':'في انتظار دوره'}</span>
   </div>
   <div class="score">${t.score.toLocaleString('en-US')}<span class="score-unit">نقطة</span></div>
   <div class="cards">${CARD_DEFS.map(c=>`<span class="power ${t.used.includes(c.id)?'used':''}">${c.icon} ${c.name}${t.used.includes(c.id)?' ✓':''}</span>`).join('')}</div>
  </div>`;
 }).join('');

 const cats=(state.categories&&state.categories.length)?state.categories:CATEGORIES;
 $('board').innerHTML=cats.map(cat=>{
  const tiles=LEVELS.map(level=>{
   const q=(state.matchQuestions||[]).find(x=>x.category===cat&&x.points===level);
   if(!q){
    return `<button type="button" class="tile exhausted" disabled title="${esc(cat)} — لا توجد أسئلة جديدة في مستوى ${level}">نفدت</button>`;
   }
   const available=!state.usedQuestions.includes(q.id);
   return `<button type="button" class="tile${available?'':' done'}" ${available?`data-qid="${q.id}"`:'disabled'} title="${esc(cat)} — ${level} نقطة">${available?level:'✓'}</button>`;
  }).join('');
  return `<div class="catblock"><div class="cat">${esc(cat)}</div><div class="tiles">${tiles}</div></div>`;
 }).join('');

 $('board').querySelectorAll('.tile[data-qid]').forEach(b=>b.addEventListener('click',()=>{
  const q=(state.matchQuestions||[]).find(x=>String(x.id)===b.dataset.qid);
  if(q)openQuestion(q,false);
 }));

 const total=(state.matchQuestions||[]).length;
 $('remainingLabel').textContent=`متبقي ${Math.max(0,total-state.usedQuestions.length)} سؤال`;
 $('undoBtn').disabled=!(state.history&&state.history.length);
 $('endUndoBtn').disabled=!(state.history&&state.history.length);
 saveState(false);
}

/* ---------- المؤقت (25 ثانية لكل فريق) ---------- */
function clearTimerInterval(){
 if(timerInterval!==null){
  clearInterval(timerInterval);
  timerInterval=null;
 }
}

function clearSureArm(){
 sureArmed=false;
 clearTimeout(useCard._t);
}

function startTimerInterval(){
 clearTimerInterval();
 if(!currentQ||currentQ.revealed||currentQ.timer.status!=='running')return;
 timerInterval=setInterval(onTimerTick,1000);
}

function onTimerTick(){
 if(!currentQ||!currentQ.timer||currentQ.revealed||currentQ.timer.status!=='running'){
  clearTimerInterval();
  return;
 }
 currentQ.timer.remaining=Math.max(0,currentQ.timer.remaining-1);
 if(currentQ.timer.remaining>0){
  renderTimerUI();
  saveState(true);
  return;
 }

 // انتهى وقت الفريق الحالي (25 ثانية)
 clearSureArm();
 if(currentQ.timer.turnsTaken===0){
  const prevTeamName=state.teams[currentQ.timer.activeTeam].name;
  currentQ.timer.turnsTaken=1;
  currentQ.timer.activeTeam=1-currentQ.timer.firstTeam;
  currentQ.timer.remaining=TURN_SECONDS;
  answeringTeam=currentQ.timer.activeTeam;
  renderQuestionMeta();
  renderTimerUI();
  renderCardControls();
  saveState(true);
  toast(`⏱️ انتهى وقت ${prevTeamName} — انتقل الدور إلى ${state.teams[answeringTeam].name}`);
 }else{
  clearTimerInterval();
  currentQ.timer.turnsTaken=2;
  currentQ.timer.status='expired_both';
  currentQ.timer.remaining=0;
  renderTimerUI();
  renderCardControls();
  saveState(true);
 }
}

function stopTimerForReveal(){
 clearTimerInterval();
 if(currentQ&&currentQ.timer){
  currentQ.timer.status='stopped_revealed';
 }
}

function renderTimerUI(){
 if(!currentQ||!currentQ.timer)return;
 const t=currentQ.timer;
 const panel=$('timerPanel');
 const teamEl=$('timerTeamLabel');
 const clockEl=$('timerClock');
 const barEl=$('timerBar');
 const statusEl=$('timerStatusMsg');

 panel.className='timer-panel';
 statusEl.className='timer-status hidden';
 statusEl.textContent='';

 if(currentQ.revealed||t.status==='stopped_revealed'){
  panel.classList.add('stopped');
  teamEl.innerHTML=`<span>⏹️</span> <span>توقف المؤقت</span>`;
  clockEl.textContent=`${t.remaining} ثانية`;
  barEl.style.width=`${Math.round((t.remaining/TURN_SECONDS)*100)}%`;
  statusEl.textContent='تم إيقاف المؤقت نهائياً بعد إظهار الإجابة — القرار الآن للمقدّم';
  statusEl.classList.remove('hidden');
  statusEl.classList.add('revealed-msg');
  return;
 }

 if(t.status==='expired_both'){
  panel.classList.add('stopped');
  teamEl.innerHTML=`<span>⏱️</span> <span>نهاية وقت التفكير</span>`;
  clockEl.textContent='0 ثانية';
  barEl.style.width='0%';
  statusEl.textContent='انتهى وقت التفكير للفريقين';
  statusEl.classList.remove('hidden');
  return;
 }

 const activeName=state.teams[t.activeTeam].name;
 const dot=t.activeTeam===0?'🔵':'🟣';
 panel.classList.add(`team-${t.activeTeam}`);
 if(t.remaining<=5)panel.classList.add('urgent');
 else if(t.remaining<=10)panel.classList.add('warn');

 teamEl.innerHTML=`<span>${dot}</span> <span>دور التفكير: ${esc(activeName)}</span>`;
 clockEl.textContent=`${t.remaining} ثانية`;
 barEl.style.width=`${Math.max(0,Math.min(100,Math.round((t.remaining/TURN_SECONDS)*100)))}%`;
}

/* ---------- نافذة السؤال والكروت ---------- */
function renderQuestionMeta(){
 if(!currentQ)return;
 const ptsBadge=$('qPointsBadge');
 const doubledBy=[];
 if(currentQ.doubleTeams[0])doubledBy.push(state.teams[0].name);
 if(currentQ.doubleTeams[1])doubledBy.push(state.teams[1].name);

 $('qCategoryBadge').textContent=currentQ.category;
 if(doubledBy.length){
  ptsBadge.textContent=`${currentQ.points} نقطة • ×2 (${doubledBy.join(' و ')})`;
  ptsBadge.classList.add('doubled');
 }else{
  ptsBadge.textContent=`${currentQ.points} نقطة`;
  ptsBadge.classList.remove('doubled');
 }
 $('qMeta').textContent=currentQ.sureAwarded
  ?`💰 استخدم ${state.teams[currentQ.sureAwarded.team].name} كارت «إحنا جامدين» (+${currentQ.sureAwarded.points} نقطة)`
  :(currentQ.revealed
   ?'تم إظهار الإجابة — اختر نتيجة السؤال'
   :`الدور الحالي للتفكير: ${state.teams[answeringTeam].name}`);
}

function openQuestion(q,isResume){
 clearTimerInterval();
 clearSureArm();

 const pend=state.pending&&state.pending.id===q.id?state.pending:null;
 if(isResume&&pend){
  currentQ=Object.assign({},q,{
   doubleTeams:[Boolean(pend.doubleTeams[0]),Boolean(pend.doubleTeams[1])],
   revealed:Boolean(pend.revealed),
   sureAwarded:pend.sureAwarded?Object.assign({},pend.sureAwarded):null,
   snap:pend.snap,
   timer:Object.assign({},pend.timer)
  });
  answeringTeam=pend.answeringTeam===1?1:0;
  if(QUESTION_BY_ID.has(q.id)){
   markUsed(q.id);
   renderCategoryPicker();
  }
 }else{
  const snap={
   score:[state.teams[0].score,state.teams[1].score],
   cards:[[...state.teams[0].used],[...state.teams[1].used]],
   turn:state.turn
  };
  currentQ=Object.assign({},q,{
   doubleTeams:[false,false],
   revealed:false,
   sureAwarded:null,
   snap,
   timer:{
    activeTeam:state.turn,
    firstTeam:state.turn,
    turnsTaken:0,
    remaining:TURN_SECONDS,
    status:'running'
   }
  });
  answeringTeam=state.turn;
  // يصبح السؤال مستخدماً بشكل دائم بمجرد فتحه
  if(QUESTION_BY_ID.has(q.id)){
   markUsed(q.id);
   renderCategoryPicker();
  }
 }

 $('questionModal').classList.remove('hidden');
 $('questionText').textContent=q.question;
 $('answerBox').textContent='الإجابة الصحيحة: '+q.answer;

 if(currentQ.revealed){
  $('answerBox').classList.remove('hidden');
  $('revealAnswerActions').classList.add('hidden');
  $('questionActions').classList.remove('hidden');
 }else{
  $('answerBox').classList.add('hidden');
  $('revealAnswerActions').classList.remove('hidden');
  $('questionActions').classList.add('hidden');
 }

 $('revealAnswerBtn').onclick=revealAnswer;

 renderQuestionMeta();
 renderTimerUI();
 renderQuestionActions();
 renderCardControls();
 saveState(true);

 if(!currentQ.revealed&&currentQ.timer.status==='running'){
  startTimerInterval();
 }
}

function revealAnswer(){
 if(!currentQ||currentQ.revealed)return;
 currentQ.revealed=true;
 clearSureArm();
 stopTimerForReveal();

 $('answerBox').classList.remove('hidden');
 $('revealAnswerActions').classList.add('hidden');
 $('questionActions').classList.remove('hidden');

 renderQuestionMeta();
 renderTimerUI();
 renderCardControls();
 saveState(true);
}

function renderQuestionActions(){
 const a=$('questionActions');
 if(currentQ&&currentQ.sureAwarded){
  const sa=currentQ.sureAwarded;
  a.classList.add('single-action');
  a.innerHTML=`<button type="button" class="primary" id="sureContinueBtn">✅ متابعة اللعب (${esc(state.teams[sa.team].name)} +${sa.points} نقطة)</button>`;
  $('sureContinueBtn').onclick=()=>finishQuestion(sa.team,sa.points);
  return;
 }
 a.classList.remove('single-action');
 a.innerHTML=`<button type="button" class="good" id="team1CorrectBtn">${esc(state.teams[0].name)} جاوب صح</button>
 <button type="button" class="good" id="team2CorrectBtn">${esc(state.teams[1].name)} جاوب صح</button>
 <button type="button" class="bad" id="bothWrongBtn">الاتنين غلط</button>
 <button type="button" class="secondary" id="skipBtn">تخطى السؤال</button>`;

 const ptsFor=team=>currentQ.points*(currentQ.doubleTeams[team]?2:1);
 $('team1CorrectBtn').onclick=()=>finishQuestion(0,ptsFor(0));
 $('team2CorrectBtn').onclick=()=>finishQuestion(1,ptsFor(1));
 $('bothWrongBtn').onclick=()=>finishQuestion(null,0);
 $('skipBtn').onclick=skipQuestion;
}

function renderCardControls(){
 const host=$('cardControls');
 if(!currentQ){
  host.innerHTML='';
  return;
 }
 const team=answeringTeam;
 const isLocked=Boolean(currentQ.revealed);
 host.classList.toggle('locked',isLocked);

 const buttons=CARD_DEFS.map(c=>{
  const alreadyUsed=state.teams[team].used.includes(c.id);
  const activeDoubleOnThisQ=c.id==='double'&&currentQ.doubleTeams[team];
  const incompatibleWithDouble=c.id==='sure'&&currentQ.doubleTeams[team];

  if(isLocked){
   let label=`${c.icon} ${c.name}`;
   if(activeDoubleOnThisQ)label+=' (مُفعّل)';
   else if(alreadyUsed)label+=' (مُستخدم ✓)';
   return `<button type="button" class="power modal-card-btn card-disabled" disabled aria-disabled="true">${label}</button>`;
  }

  if(activeDoubleOnThisQ){
   return `<button type="button" class="power modal-card-btn active-on-q" disabled aria-disabled="true">${c.icon} ${c.name} (مُفعّل ×2)</button>`;
  }

  if(alreadyUsed){
   return `<button type="button" class="power modal-card-btn used" disabled aria-disabled="true">${c.icon} ${c.name} ✓</button>`;
  }

  if(c.id==='sure'){
   const armedClass=sureArmed?' armed':'';
   const text=sureArmed
    ?`✅ تأكيد؟ خدوا ${sureValue()} نقطة`
    :`${c.icon} ${c.name} (+${sureValue()})`;
   return `<button type="button" class="power modal-card-btn${armedClass}" ${incompatibleWithDouble?'disabled aria-disabled="true" title="مينفعش مع قلب الترابيزة"':''} data-modal-card="sure" data-modal-team="${team}">${text}</button>`;
  }

  return `<button type="button" class="power modal-card-btn" data-modal-card="${c.id}" data-modal-team="${team}">${c.icon} ${c.name}</button>`;
 }).join('');

 const titleText=isLocked
  ?'تم تعطيل كروت المساعدة بعد إظهار الإجابة'
  :`كروت المساعدة المتاحة لـ ${esc(state.teams[team].name)}`;

 host.innerHTML=`<div class="card-controls-title">${titleText}</div>
  <div class="cards" style="justify-content:center">${buttons}</div>`;

 if(!isLocked){
  host.querySelectorAll('[data-modal-card]').forEach(b=>{
   b.onclick=()=>useCard(b.dataset.modalCard,Number(b.dataset.modalTeam));
  });
 }
}

function sureValue(){
 return currentQ?Math.min(500,currentQ.points/2):0;
}

function useCard(id,team){
 if(!currentQ)return;
 if(currentQ.revealed||(state.pending&&state.pending.revealed)){
  toast('تم تعطيل كروت المساعدة بعد إظهار الإجابة.');
  return;
 }
 if(team!==answeringTeam){
  toast('الكارت ده للفريق صاحب الدور الحالي بس.');
  return;
 }
 if(state.teams[team].used.includes(id))return;

 if(id==='double'){
  currentQ.doubleTeams[team]=true;
  state.teams[team].used.push('double');
  toast(`⚡ قلب الترابيزة اتفعّل لـ ${state.teams[team].name}! نقاط السؤال هتتضاعف لو جاوب صح.`);
  renderQuestionMeta();
  renderCardControls();
  render();
  return;
 }

 if(id==='sure'){
  if(currentQ.doubleTeams[team]){
   toast('مينفعش تستخدموا إحنا جامدين مع قلب الترابيزة في نفس السؤال.');
   return;
  }
  if(!sureArmed){
   sureArmed=true;
   renderCardControls();
   toast(`اضغطوا تاني للتأكيد: هتاخدوا ${sureValue()} نقطة من غير إجابة`);
   clearTimeout(useCard._t);
   useCard._t=setTimeout(()=>{
    sureArmed=false;
    renderCardControls();
   },4000);
   return;
  }
  clearSureArm();
  state.teams[team].used.push('sure');
  const points=sureValue();
  currentQ.revealed=true;
  currentQ.sureAwarded={team,points};
  stopTimerForReveal();

  $('answerBox').classList.remove('hidden');
  $('revealAnswerActions').classList.add('hidden');
  $('questionActions').classList.remove('hidden');

  renderQuestionMeta();
  renderTimerUI();
  renderQuestionActions();
  renderCardControls();
  render();
  toast(`💰 حصل ${state.teams[team].name} على ${points} نقطة — الإجابة ظاهرة الآن`);
 }
}

function skipQuestion(){
 if(!currentQ)return;
 clearTimerInterval();
 clearSureArm();

 const skippedQ=currentQ;
 const snap=skippedQ.snap;
 const usedSet=new Set(loadUsed());
 usedSet.add(skippedQ.id);
 const inBoardSet=new Set((state.matchQuestions||[]).map(x=>x.id));

 // استعادة الكروت قبل السؤال المتخطّى حتى لا تضيع بسبب استبدال السؤال
 state.teams[0].used=[...snap.cards[0]];
 state.teams[1].used=[...snap.cards[1]];

 const pool=QUESTIONS.filter(q=>
  q.category===skippedQ.category&&
  q.points===skippedQ.points&&
  !usedSet.has(q.id)&&
  !inBoardSet.has(q.id)
 );

 const slotIdx=(state.matchQuestions||[]).findIndex(x=>x.id===skippedQ.id);
 if(pool.length){
  const replacement=pool[Math.floor(Math.random()*pool.length)];
  if(slotIdx!==-1)state.matchQuestions[slotIdx]=replacement;
  else state.matchQuestions.push(replacement);
  state.pending=null;
  currentQ=null;
  render();
  openQuestion(replacement,false);
  toast(`🔄 تم استبدال السؤال بسؤال جديد — الدور ما زال لـ ${state.teams[state.turn].name}`);
  return;
 }

 if(slotIdx!==-1)state.matchQuestions.splice(slotIdx,1);
 state.history.push({
  id:skippedQ.id,
  snap,
  winner:null,
  points:0,
  removedQuestion:{
   category:skippedQ.category,
   question:skippedQ.question,
   answer:skippedQ.answer,
   points:skippedQ.points,
   id:skippedQ.id
  },
  slotIndex:slotIdx
 });
 state.pending=null;
 $('questionModal').classList.add('hidden');
 currentQ=null;

 const earlyWin=evaluateEarlyWin(state);
 state.earlyWin=earlyWin;
 render();
 toast(`⚠️ لا توجد أسئلة بديلة متبقية في هذا المستوى — الدور ما زال لـ ${state.teams[state.turn].name}`);
 if(earlyWin){
  showEnd(earlyWin);
 }else if(state.usedQuestions.length>=(state.matchQuestions||[]).length){
  showEnd(null);
 }
}

/* ---------- الكشف عن الحسم المبكر للمباراة ---------- */
function evaluateEarlyWin(gameState){
 if(!gameState||!Array.isArray(gameState.teams)||gameState.teams.length!==2)return null;
 const usedSet=new Set(gameState.usedQuestions||[]);
 const remaining=(gameState.matchQuestions||[]).filter(q=>!usedSet.has(q.id));
 if(!remaining.length)return null;

 const s0=Number(gameState.teams[0].score)||0;
 const s1=Number(gameState.teams[1].score)||0;
 if(s0===s1)return null;

 const leaderIdx=s0>s1?0:1;
 const trailerIdx=1-leaderIdx;
 const leaderScore=leaderIdx===0?s0:s1;
 const trailerScore=trailerIdx===0?s0:s1;
 const gap=leaderScore-trailerScore;

 const baseRemaining=remaining.reduce((sum,q)=>sum+(Number(q.points)||0),0);
 const maxTile=remaining.reduce((mx,q)=>Math.max(mx,Number(q.points)||0),0);
 const trailerUsed=Array.isArray(gameState.teams[trailerIdx].used)?gameState.teams[trailerIdx].used:[];
 const trailerHasDouble=!trailerUsed.includes('double');

 // كارت «قلب الترابيزة» يضاعف أعلى سؤال متاح، أما «إحنا جامدين» فيعطي نصف نقاط السؤال فقط ولا يُجمع مع قلب الترابيزة
 const maxPossibleGain=baseRemaining+(trailerHasDouble?maxTile:0);

 // إذا كان التعادل أو التفوق لا يزال ممكناً حسابياً، لا تُنهِ المباراة
 if(trailerScore+maxPossibleGain>=leaderScore){
  return null;
 }

 return {
  leaderIdx,
  trailerIdx,
  leaderScore,
  trailerScore,
  gap,
  maxPossibleGain,
  remainingCount:remaining.length
 };
}

function finishQuestion(winner,points){
 if(!currentQ)return;
 clearTimerInterval();
 clearSureArm();

 const id=currentQ.id;
 state.history.push({id,snap:currentQ.snap,winner,points});
 if(winner!==null)state.teams[winner].score+=points;
 if(!state.usedQuestions.includes(id))state.usedQuestions.push(id);
 if(QUESTION_BY_ID.has(id))markUsed(id);

 state.pending=null;
 $('questionModal').classList.add('hidden');
 currentQ=null;
 state.turn=1-state.turn;

 const earlyWin=evaluateEarlyWin(state);
 state.earlyWin=earlyWin;
 render();

 if(earlyWin){
  const leaderName=state.teams[earlyWin.leaderIdx].name;
  const trailerName=state.teams[earlyWin.trailerIdx].name;
  toast(`🏁 حُسمت المباراة مبكراً! لا يمكن لـ ${trailerName} اللحاق بـ ${leaderName}`);
  showEnd(earlyWin);
 }else if(state.usedQuestions.length>=(state.matchQuestions||[]).length){
  showEnd(null);
 }
}

function undoLast(){
 if(!state||!state.history||!state.history.length){
  toast('مفيش سؤال نتراجع عنه.');
  return;
 }
 if(currentQ){
  toast('خلصوا السؤال المفتوح الأول.');
  return;
 }
 clearTimerInterval();
 clearSureArm();

 const h=state.history.pop();
 state.teams[0].score=h.snap.score[0];
 state.teams[1].score=h.snap.score[1];
 state.teams[0].used=[...h.snap.cards[0]];
 state.teams[1].used=[...h.snap.cards[1]];
 state.turn=h.snap.turn;
 state.usedQuestions=state.usedQuestions.filter(x=>x!==h.id);
 if(h.removedQuestion&&!state.matchQuestions.some(x=>x.id===h.removedQuestion.id)){
  const idx=Number.isInteger(h.slotIndex)&&h.slotIndex>=0&&h.slotIndex<=state.matchQuestions.length?h.slotIndex:state.matchQuestions.length;
  state.matchQuestions.splice(idx,0,h.removedQuestion);
 }
 state.pending=null;
 state.earlyWin=null;

 $('endModal').classList.add('hidden');
 if($('confetti'))$('confetti').remove();
 render();
 toast('↩️ اتراجعنا عن آخر سؤال، والسؤال رجع على اللوحة.');
}

/* ---------- نهاية المباراة ---------- */
function showEnd(earlyWin){
 clearTimerInterval();
 clearSureArm();
 const a=state.teams[0],b=state.teams[1];
 const tie=a.score===b.score;

 $('endEmoji').textContent=tie?'🤝':'🏆';
 $('winnerText').textContent=tie?'تعادل مثير!':`${a.score>b.score?a.name:b.name} كسبوا! 🎉`;

 const banner=$('earlyWinBanner');
 if(earlyWin){
  const leaderName=state.teams[earlyWin.leaderIdx].name;
  const trailerName=state.teams[earlyWin.trailerIdx].name;
  banner.innerHTML=`<strong>🏁 حسم مبكر للمباراة — الفوز محسوم حسابياً</strong>
   لا يمكن لفريق <b>${esc(trailerName)}</b> اللحاق بفريق <b>${esc(leaderName)}</b>؛ الفارق الحالي ${earlyWin.gap.toLocaleString('en-US')} نقطة، بينما أقصى نقاط يمكن تحقيقها من الـ ${earlyWin.remainingCount} أسئلة المتبقية (مع احتساب الكروت المتاحة) هي ${earlyWin.maxPossibleGain.toLocaleString('en-US')} نقطة فقط.`;
  banner.classList.remove('hidden');
 }else{
  banner.innerHTML='';
  banner.classList.add('hidden');
 }

 const max=Math.max(a.score,b.score,1);
 $('finalScores').innerHTML=[a,b].map((t,i)=>`<div class="scoreline">
  <div class="sln"><span>${i===0?'🔵':'🟣'} ${esc(t.name)}</span><b>${t.score.toLocaleString('en-US')} نقطة</b></div>
  <div class="bar${i===1?' b2':''}"><i style="width:${Math.max(4,Math.round(t.score/max*100))}%"></i></div>
 </div>`).join('');

 $('endModal').classList.remove('hidden');
 if(!$('confetti')){
  const c=document.createElement('div');
  c.id='confetti';
  const emo=['🎉','✨','🎊','⭐','🏆','💫'];
  c.innerHTML=Array.from({length:16},(_,i)=>`<span style="left:${Math.round(Math.random()*96)}%;animation-duration:${(2+Math.random()*1.8).toFixed(2)}s;animation-delay:${(Math.random()*0.9).toFixed(2)}s">${emo[i%emo.length]}</span>`).join('');
  document.body.appendChild(c);
  setTimeout(()=>{if($('confetti'))$('confetti').remove();},4600);
 }
}

/* ---------- الأزرار والأحداث ---------- */
$('selectAllBtn').onclick=()=>{selectedCategories=[...CATEGORIES];renderCategoryPicker();showBanner('startNotice','');};
$('clearAllBtn').onclick=()=>{selectedCategories=[];renderCategoryPicker();showBanner('startNotice','');};
$('randomCatsBtn').onclick=()=>{
 const pool=[...CATEGORIES];
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [pool[i],pool[j]]=[pool[j],pool[i]];
 }
 selectedCategories=pool.slice(0,Math.min(5,pool.length));
 renderCategoryPicker();
 showBanner('startNotice','');
};

$('newGameBtn').onclick=()=>{
 if(!selectedCategories.length){
  toast('اختاروا قسم واحد على الأقل عشان نبدأ!');
  showBanner('startNotice','اختاروا قسماً واحداً على الأقل لبدء المباراة.',true);
  return;
 }
 const created=freshState($('team1Input').value.trim(),$('team2Input').value.trim(),selectedCategories);
 if(created.error==='no_questions'){
  const msg=`لا توجد أسئلة جديدة متبقية في الأقسام المختارة (${created.exhaustedCategories.join('، ')}). اختاروا أقساماً أخرى أو اضغطوا على «تصفير الأسئلة المستخدمة».`;
  showBanner('startNotice',msg,true);
  toast('لا توجد أسئلة جديدة في الأقسام المختارة!');
  return;
 }
 showBanner('startNotice','');
 startGame(created);
 if(created.exhaustedCategories.length){
  toast(`تنبيه: نفدت الأسئلة الجديدة في: ${created.exhaustedCategories.join('، ')}`);
 }
};

$('resumeBtn').onclick=()=>{
 const s=loadSaved();
 if(s&&Array.isArray(s.matchQuestions)&&Array.isArray(s.categories)){
  startGame(s);
  if(s.earlyWin){
   showEnd(s.earlyWin);
  }else if(s.usedQuestions.length>=s.matchQuestions.length){
   showEnd(null);
  }else if(s.pending){
   const q=s.matchQuestions.find(x=>x.id===s.pending.id)||QUESTION_BY_ID.get(s.pending.id);
   if(q)openQuestion(q,true);
  }
 }else{
  toast('الحفظ القديم مش متوافق. ابدأوا مباراة جديدة.');
 }
};

$('undoBtn').onclick=undoLast;
$('endUndoBtn').onclick=undoLast;

$('resetUsedBtn').onclick=()=>{
 if(!loadUsed().length){
  toast('مفيش أسئلة مستخدمة أصلاً.');
  return;
 }
 if(!$('resetUsedBtn').dataset.armed){
  $('resetUsedBtn').dataset.armed='1';
  $('resetUsedBtn').textContent='✅ اضغط تاني للتأكيد';
  clearTimeout($('resetUsedBtn')._t);
  $('resetUsedBtn')._t=setTimeout(()=>{
   delete $('resetUsedBtn').dataset.armed;
   $('resetUsedBtn').textContent='🔄 تصفير الأسئلة المستخدمة';
  },4000);
  return;
 }
 clearTimeout($('resetUsedBtn')._t);
 saveUsed([]);
 delete $('resetUsedBtn').dataset.armed;
 $('resetUsedBtn').textContent='🔄 تصفير الأسئلة المستخدمة';
 updateUsedPill();
 renderCategoryPicker();
 showBanner('startNotice','');
 toast('اتصفّرت الأسئلة المستخدمة، كل الأسئلة رجعت متاحة 🔄');
};

$('homeBtn').onclick=()=>{
 clearTimerInterval();
 clearSureArm();
 saveState(false);
 currentQ=null;
 $('questionModal').classList.add('hidden');
 refreshResume();
 renderCategoryPicker();
 $('gameScreen').classList.add('hidden');
 $('startScreen').classList.remove('hidden');
};

$('playAgainBtn').onclick=()=>{
 clearTimerInterval();
 clearSureArm();
 $('endModal').classList.add('hidden');
 if($('confetti'))$('confetti').remove();
 const cats=(state&&state.requestedCategories&&state.requestedCategories.length)?state.requestedCategories:state.categories;
 const created=freshState($('team1Input').value.trim()||state.teams[0].name,$('team2Input').value.trim()||state.teams[1].name,cats);
 if(created.error==='no_questions'){
  refreshResume();
  renderCategoryPicker();
  $('gameScreen').classList.add('hidden');
  $('startScreen').classList.remove('hidden');
  showBanner('startNotice','انتهت كل الأسئلة الجديدة في أقسام هذه المباراة! اختاروا أقساماً أخرى أو صفّروا الأسئلة المستخدمة.',true);
  toast('لا توجد أسئلة جديدة متبقية في هذه الأقسام.');
  return;
 }
 startGame(created);
 if(created.exhaustedCategories.length){
  toast(`تنبيه: نفدت الأسئلة الجديدة في: ${created.exhaustedCategories.join('، ')}`);
 }
};

$('endHomeBtn').onclick=()=>{
 clearTimerInterval();
 clearSureArm();
 $('endModal').classList.add('hidden');
 if($('confetti'))$('confetti').remove();
 refreshResume();
 renderCategoryPicker();
 $('gameScreen').classList.add('hidden');
 $('startScreen').classList.remove('hidden');
};

document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  $('cardModal').classList.add('hidden');
 }
});

renderCategoryPicker();
updateUsedPill();
refreshResume();
window.addEventListener('beforeunload',()=>saveState(true));
window.addEventListener('pagehide',()=>saveState(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveState(true);});
