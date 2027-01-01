/* ديوان: شرح الألعاب (كيف تلعب) — يُستخدم في ديوان وداخل الألعاب */
(function(){
  const G = {
    wllf: {
      name: 'ولّف ✨', bg: '#1B1035', a: '#F5B83D', b: '#FFF3DC',
      idea: 'مسابقة سريعة الكل ضد الكل: نفس السؤال يطلع للجميع، واللي يجاوب صح أسرع ياخذ نقاط أكثر.',
      need: 'من ٢ لاعبين وفوق، كل لاعب بجواله. المنظم يلعب معهم.',
      start: [
        'المنظم يفتح ولّف من ديوان، يكتب اسمه، ويسوي غرفة.',
        'يطلع كود الغرفة والباركود. اللاعبين يصورون الباركود أو يكتبون الكود، ويكتبون أسماءهم.',
        'المنظم يختار التصنيفات، وعدد الأسئلة (١٠ أو ٢٠)، ووقت كل سؤال.',
        'كل لاعب يضغط «جاهز»، وبعدها المنظم يضغط «ابدأ».'
      ],
      rules: [
        'اكتب الجواب بكلمة أو رقم قبل ما يخلص الوقت.',
        'الجواب الصح الأسرع ياخذ نقاط أكثر.',
        'بعد كل سؤال يطلع ترتيب الكل، ومعه مسيرة السدو لكل لاعب',
        'الكل يضغط «جاهز» عشان ينتقلون للسؤال اللي بعده.',
        'في الآخر تطلع لوحة النتائج والفائز 🏆'
      ],
      free: 'النسخة المجانية: ٢٠ سؤال ثابتة.',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، ويفتح لك بنك الأسئلة كامل (قرابة ٢٠٠٠ سؤال) في ١٧ فئة، وما تتكرر عليك.'
    },
    hjn: {
      name: 'حيوان جماد نبات 🐪', bg: '#16291b', a: '#F28C28', b: '#FFF3DC',
      idea: 'اللعبة اللي كنا نلعبها بالورق: حرف واحد، وكل واحد يكتب إنسان وحيوان ونبات وجماد وبلاد تبدأ فيه.',
      need: 'منظّم يلعب معكم ويحكم، ولاعبين بدون حد للعدد، كل واحد بجواله.',
      start: [
        'افتح حيوان جماد نبات من ديوان.',
        'المنظّم يضغط «أنشئ غرفة» ويكتب اسمه، واللاعبين يصورون الباركود ويكتبون أسماءهم.',
        'اختر عدد الجولات وأقصى وقت للجولة، واضغط «ابدأ».'
      ],
      rules: [
        'العجلة تدور وتوقف على حرف 🎡',
        'اكتب كلمة تبدأ بالحرف في كل خانة.',
        'أول واحد يعبّي الخانات كلها يضغط «وقّف!»، والكتابة تنقفل عند الكل على طول ✋',
        'الجهاز يصحح من القاموس، والمنظّم يحكم: صح ولا غلط، والصح فريد ولا متكرر ⚖️',
        'الكلمة الصحيحة الفريدة = ١٠ نقاط، والمتكررة (كتبها أحد معك) = ٥.',
        'بعد كل جولة يشوف الكل وش كتب الثاني 👀'
      ],
      free: 'اللعبة مجانية بالكامل 🆓',
      paid: ''
    },
    ajza: {
      name: 'رحلة الأجزاء 📖', bg: '#0F5D4A', a: '#C9962E', b: '#FBF6EA',
      idea: 'رحلة أسئلة قرآنية من جزء «عمّ» إلى جزء «الم»: كل جزء مرحلة، وأسئلتها عن السور والقصص اللي فيه.',
      need: 'تلعبها لحالك من جوالك، وتقدّمك ينحفظ في حسابك.',
      start: [
        'افتح رحلة الأجزاء من ديوان.',
        'اضغط على المرحلة الذهبية «أنت هنا».',
        'جاوب على ٧ أسئلة، كل سؤال فيه ٤ اختيارات.'
      ],
      rules: [
        'بدون أخطاء = ⭐⭐⭐، وخطأ أو خطأين = ⭐⭐، و٣ أخطاء = ⭐',
        'أكثر من ٣ أخطاء ما تعدّي المرحلة، وتعيدها.',
        'كل مرحلة تعدّيها تفتح الجزء اللي بعدها 🔓',
        'تقدر تعيد أي مرحلة عشان تكمّل نجومها، والمجموع من ٩٠ نجمة.',
        'لو شفت خطأ في سؤال اضغط 🚩 وبلّغ عنه.'
      ],
      free: 'اللعبة مجانية بالكامل 🆓',
      paid: ''
    },
    rtb: {
      name: 'رتّبها 🏆', bg: '#0d1b33', a: '#F5C542', b: '#FFF3DC',
      idea: 'مسابقة بين فريقين: كل سؤال فيه قائمة «أعلى ٥» مخفية، والفريق يحاول يكشفها.',
      need: 'فريقين، وجوال المنظّم بس. الأحلى تعرضونه على شاشة كبيرة.',
      start: [
        'المنظم يفتح رتّبها من ديوان، ويضغط «لعبة جديدة».',
        'يكتب أسماء الفريقين، ويختار عدد الأسئلة ووقت السؤال (٣٠ أو ٦٠ أو ٩٠ ثانية).',
        'تبون توزيع عادل؟ اضغطوا «🎡 وزّعونا بالروليت»، واكتبوا أسماءكم.',
        'يضغط «ابدأ»، ويطلع أول سؤال.'
      ],
      rules: [
        'الفريق يقول جوابه، والمنظّم يكتبه ويضغط «تحقق».',
        'كل جواب صح يكشف خانته: الأولى ١٠٠ نقطة، والخامسة ٥٠٠ 💰',
        'الجواب الغلط = ❌، و٣ أخطاء تنقل الدور للفريق الثاني.',
        'إذا خلص الوقت اللعبة تنتظر المنظّم ⏰: يكمل كتابة الجواب اللي قالوه، أو يضغط «التالي».',
        'لو كتب جواب وضغط «التالي»، ينحسب الجواب أول، والضغطة الثانية تنقل.',
        'الفريق الثاني عنده محاولة وحدة خلال ١٥ ثانية: إذا صحّت ياخذ نقاط هالجواب بس 🔥',
        'الإجابات مخفية حتى عن المنظّم، يعني يقدر يلعب مع فريقه. وإذا انتهى السؤال، ما تنكشف الباقية إلا بضغطة منه.',
        'الفريقين يتبادلون البداية كل سؤال، واللي يجمع أكثر يفوز 🏆'
      ],
      free: 'النسخة المجانية: ١٠ أسئلة ثابتة.',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، وتنفتح لك كل الأسئلة (+٢٠٠)، وكل الأسئلة الجديدة.'
    },
    lbb: {
      name: 'اللبيب 🧠', bg: '#5a1016', a: '#E2B655', b: '#F6EBD3',
      idea: 'فريقين، وكل فريق له قائد يشوف كلماته. القائد يلمّح بكلمة وحدة ورقم، والفريق يخمّن. والجيّد يفهمها وهي طايرة!',
      need: 'فريقين (الأزرق والأخضر)، وكل لاعب بجواله. كل فريق يحتاج قائد ولاعب واحد على الأقل.',
      start: [
        'المنظّم يفتح اللبيب من ديوان، ويكتب اسمه ويضغط «أنشئ غرفة».',
        'اللاعبين يصوّرون الباركود ويكتبون أسماءهم، وكل واحد يختار فريقه.',
        'تبون توزيع عادل؟ اضغطوا «🎡 وزّعونا بالروليت»، والمنظّم يوزّع الداخلين بالقرعة. واللي يبي يغيّر فريقه بعدها يقدر.',
        'في كل فريق واحد يضغط «👑 أنا القائد».',
        'المنظّم يختار مع مؤقت أو بدون، ويضغط «ابدأ اللعبة».'
      ],
      rules: [
        'في اللوحة ٢٥ كلمة: كلمات للأزرق، وكلمات للأخضر، وكلمات محايدة، وكلمة قاتلة وحدة ☠️',
        'القائد بس يشوف ألوان الكلمات، ويكتب تلميح: كلمة وحدة ورقم. مثلاً «بحر ٢» يعني فيه كلمتين لكم لها علاقة بالبحر.',
        'الفريق يأشّر على الكلمات من جوالاتهم، والكل يشوف تأشير الثاني، وبعدها واحد يضغط «اكشف».',
        'كلمة لكم ✅ تكملون، ولكم محاولات بعدد الرقم + محاولة زيادة. كلمة محايدة أو للخصم ينتهي دوركم.',
        'اللي يكشف الكلمة القاتلة ☠️ يخسر على طول!',
        'أول فريق يكشف كل كلماته يفوز 🏆',
        'مع المؤقت: التلميح ٦٠ ثانية، والتخمين ٣٠ أو ٦٠ أو ٩٠ ثانية حسب اختيار المنظّم.'
      ],
      free: 'النسخة المجانية: تلعب بلا حدود، بس الكلمات تتكرر.',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، وتنفتح لك كل الكلمات (+٥٠٠)، وكل الكلمات الجديدة.'
    },
    bsl: {
      name: 'البوصلة 🧭', bg: '#0f5b63', a: '#e8b04a', b: '#0c2233',
      idea: 'تطلع لك خريطة العالم بدون أسماء، وتتلوّن دولة عشوائية بالأحمر. اكتب اسمها!',
      need: 'جوالك بس، تلعبها لحالك وتنافس أصحابك على لوحة الأبطال.',
      start: [
        'افتح البوصلة من ديوان واضغط «العب».',
        'الخريطة تقرّب على الدولة الملوّنة، وتقدر تضغط «🌍 العالم» تشوف الخريطة كاملة.',
        'اكتب اسم الدولة واضغط «جاوب».'
      ],
      rules: [
        'عندك ٣ أرواح ❤️، كل جواب غلط ينقص روح وتحاول مرة ثانية على نفس الدولة، وتنتهي الجولة إذا خلصت.',
        'الجواب ما يطلع لك أبداً، لا إذا غلطت ولا إذا تخطّيت 🤫',
        'كل دولة صح بنقطة.',
        'عندك ٣ تخطّيات مجانية ⏭️، وبعدها التخطي ياخذ روح.',
        'ما يهم الهمزات ولا «ال»، والغلطة الإملائية البسيطة تنحسب صح.',
        'إذا جاوبت صح يطلع لك علم الدولة وعاصمتها ومعلومة عنها.',
        'إذا كنت مسجّل في ديوان، أعلى نتيجة لك تدخل لوحة الأبطال، وتشوف ترتيبك مع ديوانيتك.'
      ],
      free: 'البوصلة مجانية للكل، بكل الدول.',
      paid: ''
    },
    byq: {
      name: 'البيرق 🚩', bg: '#C2531B', a: '#F6EBD3', b: '#FBF4E4',
      idea: 'مسابقة بين فريقين على لوحة فيها ٦ فئات، وكل فئة فيها أسئلة ٢٠٠ و٤٠٠ و٦٠٠. جاوبوا صح واجمعوا النقاط، والفائز يرفع البيرق!',
      need: 'مقدّم معه جوال يدير اللعبة، وفريقين كل فريق معه جوال واحد يختار منه الفئات.',
      start: [
        'المقدّم يفتح البيرق من ديوان ويضغط «أنشئ غرفة».',
        'تبون توزيع عادل؟ اضغطوا «🎡 وزّعونا بالروليت»، واكتبوا أسماءكم.',
        'كل فريق يصوّر الباركود بجواله، ويختار فريقه ويكتب اسمه.',
        'كل فريق يختار ٣ فئات من جواله، أو يضغط «اختار لي عشوائي». والمقدّم يقدر يختار عنهم.',
        'المقدّم يختار وقت السؤال (بدون، ٣٠، ٦٠ ثانية) ويضغط «ابدأ اللعبة».'
      ],
      rules: [
        'الفريقين يتناوبون، وكل فريق في دوره يقول للمقدّم الفئة والنقاط اللي يبيها.',
        'المقدّم يقرأ السؤال، والجواب مخفي عنده لين يضغط «اكشف الجواب».',
        'المقدّم يحكم ✅ أو ❌: الصح ياخذ النقاط، والغلط يروح السؤال بدون نقاط.',
        'لكل فريق ٣ مساعدات، كل وحدة مرة: ضعف النقاط ×٢، تبديل السؤال 🔄، وتلميح 💡 يطلع ٣ خيارات.',
        'إذا خلصت اللوحة، الفريق الأعلى نقاط يرفع البيرق 🚩'
      ],
      free: 'النسخة المجانية: ٦ فئات مجانية دايم (معلومات عامة، جغرافيا، إسلامية، السعودية، حيوانات، ألغاز).',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، وتنفتح لك كل الفئات الـ١٨ (أكثر من ١٠٠٠ سؤال)، وكل الأسئلة الجديدة.'
    },
    sff: {
      name: 'صفّها 🧵', bg: '#1d120c', a: '#b3261e', b: '#efe2c6',
      idea: 'فريقين على زوليّة وحدة فيها ٣٦ خانة. كل جواب صح ينسج خانة بلونكم، وأول فريق يصفّ أربع خانات جنب بعض يفوز.',
      need: 'مقدّم معه جوال يقرأ الأسئلة ويحكم، وفريقين كل فريق معه جوال واحد. وتقدرون تلعبونها بجوال المقدّم بس.',
      start: [
        'المقدّم يفتح صفّها من ديوان ويضغط «أنشئ غرفة».',
        'تبون توزيع عادل؟ اضغطوا «🎡 وزّعونا بالروليت»، واكتبوا أسماءكم.',
        'كل فريق يصوّر الباركود بجواله، ويختار لونه ويكتب اسمه.',
        'المقدّم يختار وقت السؤال (بدون، ٣٠، ٦٠ ثانية) ويضغط «ابدأ اللعبة».'
      ],
      rules: [
        'الفريق اللي عليه الدور يختار أي خانة من جواله، ويطلع سؤالها عند المقدّم.',
        'جواب صح: الخانة تنحاك بلونكم. جواب غلط: الخانة تبقى فاضية بسؤال جديد، والدور يروح للخصم.',
        'أول فريق يصفّ أربع خانات يفوز على طول: عرض، أو طول، أو مايل.',
        'لكل فريق ٣ مساعدات، كل وحدة مرة: 🔒 تسكّر خانة على خصمك دور واحد، 🔄 تبدّل السؤال، 💡 تلميح بثلاث خيارات.',
        'الأسئلة الصعبة أغلبها قريبة من الوسط، لأنه أقوى مكان.',
        'إذا امتلت الزوليّة وما أحد صفّ أربع، يفوز الأعلى نقاط.'
      ],
      free: 'النسخة المجانية: تلعب بلا حدود، بس الأسئلة تتكرر.',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، وتنفتح لك كل الأسئلة (٧٢٠ سؤال في ١٢ فئة)، وكل الأسئلة الجديدة.'
    },
    letters: {
      name: 'سباق الحروف 🔤', bg: '#15102f', a: '#FFC94A', b: '#FFF6E5',
      idea: 'مسابقة فرق على لوحة فيها ٢٨ حرف: كل فريق يختار حرف ومستوى، وجواب السؤال يبدأ بهالحرف. الحرف اللي تجاوبونه صح يتلوّن بلونكم.',
      need: 'من ٢ إلى ٤ فرق، وكل فريق معه جوال واحد. المنظم يقرأ الأسئلة من جواله، ويقدر يعرض جواله على الشاشة.',
      start: [
        'المنظم يفتح سباق الحروف من ديوان، ويكتب أسماء الفرق ويختار وقت الجواب.',
        'تبون توزيع عادل؟ اضغطوا «🎡 وزّعونا بالروليت»، واكتبوا أسماءكم.',
        'كل فريق يصوّر الباركود ويضغط على اسم فريقه.',
        'المنظم يضغط «ابدأ اللعبة».'
      ],
      rules: [
        'الفريق اللي دوره يختار حرف من جواله، ويختار المستوى: سهل ١٠٠، صعب ٣٠٠، مستحيل ٥٠٠.',
        'المنظم يقرأ السؤال ويشغّل الوقت، ولما يجاوب الفريق يضغط «جاوبوا». الجواب مخفي عن الكل حتى المنظم.',
        'ينفتح الجرس 🔔 ٥ ثواني للفرق الثانية (اللي عندها ٥٠ نقطة أو أكثر): تشوفون الجواب غلط؟ اعترضوا، والأسرع يقول جوابه هو.',
        'بعدها ينكشف الجواب للكل مرة وحدة: إذا الأول صح ياخذ الحرف ونقاطه ✅، وإذا المعترض هو الصح ياخذ الحرف ونص النقاط.',
        'إذا الفريق ما جاوب، المنظم يضغط «ما جاوبوا» وينفتح الجرس للسرقة على طول.',
        'المعترض ينقص عليه ٥٠ إذا كان الأول صح أو كان جوابه هو غلط. وإذا كلهم غلط، الحرف ينحرق 🔥',
        'كل فريق له مرة وحدة: ✖️٢ مضاعفة النقاط، و🔄 تغيير السؤال، والنقاط تنخصم على طول.',
        'تخلص اللعبة لما تخلص الحروف، واللي يجمع أكثر يفوز 🏆'
      ],
      free: 'النسخة المجانية: تلعب بلا حدود، بس الأسئلة تتكرر.',
      paid: 'اشتراك مدى الحياة ♾️: تدفع مرة وحدة، ويفتح لك بنك الأسئلة كامل (أكثر من ٢٠٠٠ سؤال)، وما تتكرر عليك.'
    }
  };

  const css = `
  .dh-back{position:fixed;inset:0;background:rgba(20,12,8,.55);z-index:100000;opacity:0;transition:opacity .25s}
  .dh-back.on{opacity:1}
  .dh-sheet{position:fixed;left:0;right:0;bottom:0;z-index:100001;max-height:88vh;overflow:auto;direction:rtl;
    background:#f4ecdc;color:#3b2414;border-radius:22px 22px 0 0;font-family:'Tajawal',system-ui,sans-serif;
    transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1);box-shadow:0 -10px 30px rgba(0,0,0,.3)}
  .dh-sheet.on{transform:none}
  .dh-band{height:22px;border-radius:22px 22px 0 0;background-repeat:repeat-x;background-size:auto 22px}
  .dh-in{padding:16px 20px 28px;max-width:560px;margin:0 auto}
  .dh-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
  .dh-top h2{font-size:24px;font-weight:800;margin:0}
  .dh-x{border:none;background:#e9dcc3;color:#5b3a22;width:36px;height:36px;border-radius:50%;font-size:18px;font-weight:800;cursor:pointer}
  .dh-idea{font-size:16px;line-height:1.8;margin:4px 0 12px}
  .dh-h{display:flex;align-items:center;gap:8px;font-weight:800;font-size:17px;margin:16px 0 8px;color:#5b3a22}
  .dh-h::before{content:"";width:9px;height:9px;transform:rotate(45deg);background:#a3211f}
  .dh-p{font-size:15px;line-height:1.8;margin:0}
  .dh-ol{margin:0;padding:0;list-style:none;counter-reset:d}
  .dh-ol li{counter-increment:d;display:flex;gap:10px;font-size:15px;line-height:1.8;padding:4px 0}
  .dh-ol li::before{content:counter(d);flex-shrink:0;width:24px;height:24px;border-radius:7px;color:#fff;font-weight:800;font-size:13px;
    display:flex;align-items:center;justify-content:center;margin-top:3px;background:var(--dh-c,#a3211f)}
  .dh-ul{margin:0;padding:0 18px 0 0}
  .dh-ul li{font-size:15px;line-height:1.8;padding:2px 0}
  .dh-plan{margin-top:16px;border-radius:14px;overflow:hidden;border:1.5px solid #d6c3a0}
  .dh-plan div{padding:10px 14px;font-size:14px;line-height:1.7}
  .dh-plan .f{background:#fffaf0}
  .dh-plan .s{background:#5b3a22;color:#f4ecdc}`;

  function band(g){
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='34'><rect width='40' height='34' fill='${g.bg}'/><rect width='40' height='3' fill='${g.a}'/><rect y='31' width='40' height='3' fill='${g.a}'/><polygon points='0,27 10,7 20,27' fill='${g.a}'/><polygon points='20,27 30,7 40,27' fill='${g.b}'/><polygon points='10,21 13,17 16,21 13,25' fill='${g.b}'/><polygon points='24,21 27,17 30,21 27,25' fill='${g.bg}'/></svg>`;
    return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")";
  }

  let back, sheet;
  function close(){
    if (!sheet) return;
    sheet.classList.remove('on'); back.classList.remove('on');
    const s = sheet, b = back; sheet = back = null;
    setTimeout(() => { s.remove(); b.remove(); }, 330);
  }
  function open(id){
    const g = G[id]; if (!g) return;
    if (!document.getElementById('dh-css')){
      const st = document.createElement('style'); st.id = 'dh-css'; st.textContent = css; document.head.appendChild(st);
    }
    close();
    back = document.createElement('div'); back.className = 'dh-back'; back.onclick = close;
    sheet = document.createElement('div'); sheet.className = 'dh-sheet'; sheet.style.setProperty('--dh-c', g.bg);
    sheet.innerHTML = `<div class="dh-band"></div>
      <div class="dh-in">
        <div class="dh-top"><h2>كيف تلعب ${g.name}</h2><button class="dh-x" type="button" aria-label="إغلاق">✕</button></div>
        <p class="dh-idea">${g.idea}</p>
        <div class="dh-h">وش تحتاجون</div><p class="dh-p">${g.need}</p>
        <div class="dh-h">كيف تبدأ</div><ol class="dh-ol">${g.start.map(x => `<li><span>${x}</span></li>`).join('')}</ol>
        <div class="dh-h">القوانين</div><ul class="dh-ul">${g.rules.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="dh-plan"><div class="f">🎁 ${g.free}</div>${g.paid ? `<div class="s">⭐ ${g.paid}</div>` : ""}</div>
      </div>`;
    sheet.querySelector('.dh-band').style.backgroundImage = band(g);
    sheet.querySelector('.dh-x').onclick = close;
    document.body.appendChild(back); document.body.appendChild(sheet);
    requestAnimationFrame(() => { back.classList.add('on'); sheet.classList.add('on'); });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* بطاقة «أعجبتك اللعبة؟» للضيوف بعد ما تخلص اللعبة: تحوّلهم لديوان */
  const gcss = `
  .dg-card{margin:18px auto 6px;max-width:420px;width:100%;box-sizing:border-box;border-radius:18px;overflow:hidden;direction:rtl;text-align:center;
    background:#f4ecdc;color:#3b2414;font-family:'Tajawal',system-ui,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.25);border:2px solid var(--dg-a)}
  .dg-band{height:18px;background-repeat:repeat-x;background-size:auto 18px}
  .dg-in{padding:14px 16px 16px}
  .dg-t{font-size:19px;font-weight:800;margin:0 0 4px;color:#3b2414}
  .dg-p{font-size:14.5px;line-height:1.7;margin:0 0 12px;color:#5b3a22}
  .dg-btn{display:block;text-decoration:none;border-radius:14px;padding:13px 10px;font-weight:800;font-size:17px;
    background:#5b3a22;color:#f4ecdc;box-shadow:0 4px 0 #3b2414}
  .dg-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #3b2414}`;
  function guest(id, box){
    const g = G[id]; if (!g || !box || box.querySelector('.dg-card')) return;
    if (!document.getElementById('dg-css')){
      const st = document.createElement('style'); st.id = 'dg-css'; st.textContent = gcss; document.head.appendChild(st);
    }
    const c = document.createElement('div'); c.className = 'dg-card'; c.style.setProperty('--dg-a', g.a);
    c.innerHTML = `<div class="dg-band"></div><div class="dg-in">
      <p class="dg-t">أعجبتك اللعبة؟ 😍</p>
      <p class="dg-p">${g.name.replace(/\s*\S+$/u, '')} وحدة من ألعاب كثيرة في ديوان. تعال شوفها، وسوّ غرفتك والعب مع شلتك.</p>
      <a class="dg-btn" href="../index.html?from=${id}">اكتشف ديوان ☕</a></div>`;
    c.querySelector('.dg-band').style.backgroundImage = band(g);
    box.appendChild(c);
  }
  /* الزائر ضغط على شي يحتاج حساب: نقول له سجّل دخول، وبعدها يرجع لنفس اللعبة */
  function login(path, title){
    if (document.getElementById('dl-back')) return;
    const b = document.createElement('div'); b.id = 'dl-back';
    b.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px;direction:rtl;font-family:'Tajawal',system-ui,sans-serif";
    b.innerHTML = `<div role="dialog" aria-modal="true" style="background:#f4ecdc;color:#3b2414;border:2px solid #5b3a22;border-radius:20px;max-width:360px;width:100%;padding:22px 18px 16px;text-align:center;box-shadow:0 12px 34px rgba(0,0,0,.45)">
      <div style="font-size:42px;line-height:1.2">🔑</div>
      <p style="font-size:22px;font-weight:800;margin:6px 0 4px;color:#3b2414">سجّل دخول</p>
      <p style="font-size:15.5px;line-height:1.7;margin:0 0 16px;color:#5b3a22">${title || 'عشان تفتح غرفتك وتلعب مع أصحابك. الحساب مجاني وياخذ دقيقة.'}</p>
      <a data-go href="../#login" style="display:block;text-decoration:none;border-radius:14px;padding:13px 10px;font-weight:800;font-size:18px;background:#5b3a22;color:#f4ecdc;box-shadow:0 4px 0 #3b2414">سجّل دخول</a>
      <button type="button" data-x style="margin-top:12px;border:none;background:none;color:#5b3a22;font:700 15px 'Tajawal',system-ui,sans-serif;padding:8px 16px;cursor:pointer">رجوع</button></div>`;
    b.querySelector('[data-go]').onclick = () => { try { sessionStorage.setItem('diwan_go', path); } catch(e){} };
    b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
    document.body.appendChild(b);
  }
  window.DiwanHelp = { open, close, guest, login };
})();
