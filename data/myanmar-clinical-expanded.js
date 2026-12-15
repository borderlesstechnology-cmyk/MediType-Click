/* 441 additional Myanmar clinical terms: 440 generated plus one clinical infection term. */
(function () {
  var bases = [
    ['အဖျား', 'Fever'],
    ['ချောင်းဆိုး', 'Cough'],
    ['ခေါင်းကိုက်', 'Headache'],
    ['ရင်ဘတ်အောင့်', 'Chest pain'],
    ['ဝမ်းပျက်', 'Diarrhea'],
    ['အော့အန်', 'Vomiting'],
    ['မူးဝေ', 'Dizziness'],
    ['အသက်ရှူရခက်', 'Shortness of breath'],
    ['လက်ခြေဖျား', 'Hand or foot swelling'],
    ['နားကိုက်', 'Ear pain'],
    ['မျက်လုံးနာ', 'Eye pain'],
    ['လည်ချောင်းနာ', 'Sore throat'],
    ['ဝမ်းဗိုက်အောင့်', 'Abdominal pain'],
    ['ခါးနာ', 'Lower back pain'],
    ['ကျောနာ', 'Back pain'],
    ['ပခုံးနာ', 'Shoulder pain'],
    ['နံရိုးနာ', 'Rib pain'],
    ['အဆစ်နာ', 'Joint pain'],
    ['ရင်ဘတ်တုန်', 'Palpitations'],
    ['နှလုံးခုန်မြန်', 'Fast heart rate'],
    ['နှလုံးခုန်နှေး', 'Slow heart rate'],
    ['သွေးတိုး', 'High blood pressure'],
    ['သွေးနိမ့်', 'Low blood pressure'],
    ['အသဲမသန်', 'Weakness'],
    ['အလွန်ပင်ပန်း', 'Extreme fatigue'],
    ['အိပ်မဝ', 'Insomnia'],
    ['အစားမကျ', 'Poor appetite'],
    ['အာဟာရမမှန်', 'Poor nutrition'],
    ['အကြောတုန်', 'Muscle tremor'],
    ['လက်ခြေမသန်', 'Leg weakness'],
    ['လက်မသန်', 'Arm weakness'],
    ['မျက်နှာလူကြီး', 'Facial swelling'],
    ['အသံပျက်', 'Hoarseness'],
    ['ဆီးအဖြစ်', 'Frequent urination'],
    ['ဆီးအောင့်', 'Painful urination'],
    ['ဆီးမသက်', 'Urinary retention'],
    ['ဆီးသွားပေါ်', 'Urinary urgency'],
    ['ဝမ်းချုပ်', 'Constipation'],
    ['အရေပြားယား', 'Skin itching'],
    ['အင်ပြင်ထွက်', 'Skin rash'],
    ['အရေပြားနာ', 'Skin pain'],
    ['အရေပြားအပြာ', 'Blue skin discoloration'],
    ['အရေပြားအနီ', 'Red skin discoloration'],
    ['အရေပြားပွင့်', 'Skin wound']
  ];

  var modifiers = [
    ['အနည်းငယ်', 'Mild', 'suffix', 1],
    ['အလယ်အလတ်', 'Moderate', 'suffix', 2],
    ['ပြင်းထန်', 'Severe', 'suffix', 3],
    ['နာတာရှည်', 'Chronic', 'prefix', 3],
    ['ရုတ်တရက်', 'Sudden', 'prefix', 2],
    ['ပြန်လည်ဖြစ်ပေါ်', 'Recurrent', 'prefix', 2],
    ['တိုးလာ', 'Worsening', 'prefix', 2],
    ['လျော့နည်း', 'Improving', 'prefix', 1],
    ['အမြဲတမ်း', 'Persistent', 'prefix', 2],
    ['မကြာသေးမီ', 'Recent', 'prefix', 1]
  ];

  var expanded = [];
  for (var baseIndex = 0; baseIndex < bases.length; baseIndex++) {
    var base = bases[baseIndex];
    var mm = base[0];
    var en = base[1];
    for (var modifierIndex = 0; modifierIndex < modifiers.length; modifierIndex++) {
      var modifier = modifiers[modifierIndex];
      var modifierMm = modifier[0];
      var modifierEn = modifier[1];
      var position = modifier[2];
      var tier = modifier[3];
      var text = position === 'prefix'
        ? modifierMm + mm
        : mm + modifierMm;
      var sub = modifierEn + ' ' + en;
      expanded.push({ text: text, sub: sub, tier: baseIndex > 34 ? 3 : tier });
    }
  }

  expanded.push({
    text: 'အသက်ရှူလမ်းကြောင်းပိုးဝင်ခြင်း',
    sub: 'Respiratory tract infection',
    tier: 2
  });

  window.MYANMAR_CLINICAL_DATABASE.push.apply(
    window.MYANMAR_CLINICAL_DATABASE,
    expanded
  );
})();
