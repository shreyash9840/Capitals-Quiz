(function(){
  // difficulty: "easy" = widely known, "hard" = commonly missed / tricky
  const DATA = [
    // ---- easy ----
    ["France","Paris","easy"],["Japan","Tokyo","easy"],["Egypt","Cairo","easy"],
    ["Canada","Ottawa","easy"],["Australia","Canberra","easy"],["Brazil","Brasília","easy"],
    ["Germany","Berlin","easy"],["India","New Delhi","easy"],["Italy","Rome","easy"],
    ["Kenya","Nairobi","easy"],["Norway","Oslo","easy"],["Mexico","Mexico City","easy"],
    ["Thailand","Bangkok","easy"],["Turkey","Ankara","easy"],["Spain","Madrid","easy"],
    ["Nepal","Kathmandu","easy"],["Argentina","Buenos Aires","easy"],["South Korea","Seoul","easy"],
    ["Portugal","Lisbon","easy"],["Greece","Athens","easy"],["Sweden","Stockholm","easy"],
    ["Netherlands","Amsterdam","easy"],["Switzerland","Bern","easy"],["Poland","Warsaw","easy"],
    ["Vietnam","Hanoi","easy"],["Chile","Santiago","easy"],["Nigeria","Abuja","easy"],
    ["New Zealand","Wellington","easy"],["Morocco","Rabat","easy"],["Iceland","Reykjavík","easy"],
    ["China","Beijing","easy"],["Russia","Moscow","easy"],["United Kingdom","London","easy"],
    ["United States","Washington, D.C.","easy"],["South Africa","Pretoria","easy"],
    ["Saudi Arabia","Riyadh","easy"],["Indonesia","Jakarta","easy"],["Philippines","Manila","easy"],
    ["Malaysia","Kuala Lumpur","easy"],["Israel","Jerusalem","easy"],["Ukraine","Kyiv","easy"],
    ["Cuba","Havana","easy"],["Colombia","Bogotá","easy"],["Peru","Lima","easy"],
    ["Ireland","Dublin","easy"],["Austria","Vienna","easy"],["Denmark","Copenhagen","easy"],
    ["Finland","Helsinki","easy"],["Belgium","Brussels","easy"],["Czechia","Prague","easy"],
    ["Hungary","Budapest","easy"],
    // ---- hard (frequently missed / tricky) ----
    ["Myanmar","Naypyidaw","hard"],["Sri Lanka","Sri Jayawardenepura Kotte","hard"],
    ["Ivory Coast","Yamoussoukro","hard"],["Brunei","Bandar Seri Begawan","hard"],
    ["Tonga","Nuku'alofa","hard"],["Palau","Ngerulmud","hard"],
    ["Marshall Islands","Majuro","hard"],["Nauru","Yaren","hard"],
    ["Bolivia","Sucre","hard"],["Eswatini","Mbabane","hard"],
    ["Lesotho","Maseru","hard"],["Comoros","Moroni","hard"],
    ["Seychelles","Victoria","hard"],["Mauritius","Port Louis","hard"],
    ["Djibouti","Djibouti","hard"],["Eritrea","Asmara","hard"],
    ["Burkina Faso","Ouagadougou","hard"],["Mali","Bamako","hard"],
    ["Niger","Niamey","hard"],["Chad","N'Djamena","hard"],
    ["Central African Republic","Bangui","hard"],["Equatorial Guinea","Malabo","hard"],
    ["Gabon","Libreville","hard"],["Republic of the Congo","Brazzaville","hard"],
    ["DR Congo","Kinshasa","hard"],["Rwanda","Kigali","hard"],
    ["Burundi","Gitega","hard"],["Malawi","Lilongwe","hard"],
    ["Namibia","Windhoek","hard"],["Botswana","Gaborone","hard"],
    ["Cameroon","Yaoundé","hard"],["Togo","Lomé","hard"],
    ["Benin","Porto-Novo","hard"],["Mauritania","Nouakchott","hard"],
    ["Cape Verde","Praia","hard"],["Guinea-Bissau","Bissau","hard"],
    ["Mongolia","Ulaanbaatar","hard"],["Kazakhstan","Astana","hard"],
    ["Turkmenistan","Ashgabat","hard"],["Tajikistan","Dushanbe","hard"],
    ["Kyrgyzstan","Bishkek","hard"],["Azerbaijan","Baku","hard"],
    ["Bhutan","Thimphu","hard"],["Laos","Vientiane","hard"],
    ["Timor-Leste","Dili","hard"],["Yemen","Sana'a","hard"],
    ["Oman","Muscat","hard"],["Qatar","Doha","hard"],
    ["Kuwait","Kuwait City","hard"],["Bahrain","Manama","hard"],
    ["Moldova","Chișinău","hard"],["North Macedonia","Skopje","hard"],
    ["Montenegro","Podgorica","hard"],["Slovakia","Bratislava","hard"],
    ["Liechtenstein","Vaduz","hard"],["San Marino","San Marino","hard"],
    ["Andorra","Andorra la Vella","hard"],["Suriname","Paramaribo","hard"],
    ["Guyana","Georgetown","hard"],["Belize","Belmopan","hard"],
    ["Maldives","Malé","hard"],["Tuvalu","Funafuti","hard"],
    ["Kiribati","South Tarawa","hard"],["Micronesia","Palikir","hard"],
    ["Vanuatu","Port Vila","hard"],["Solomon Islands","Honiara","hard"]
  ];

  const ROUND_LEN = 10;
  const HARD_PER_ROUND = 4; // guarantee this many tricky capitals show up each round
  let deck = [];
  let qi = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let locked = false;

  const el = {
    qIndex: document.getElementById('qIndex'),
    qTotal: document.getElementById('qTotal'),
    countryName: document.getElementById('countryName'),
    difficultyBadge: document.getElementById('difficultyBadge'),
    options: document.getElementById('options'),
    scoreStat: document.getElementById('scoreStat'),
    streakStat: document.getElementById('streakStat'),
    progressFill: document.getElementById('progressFill'),
    stamp: document.getElementById('stamp'),
    compass: document.getElementById('compass'),
    quizView: document.getElementById('quizView'),
    endView: document.getElementById('endView'),
    endRank: document.getElementById('endRank'),
    endScore: document.getElementById('endScore'),
    endTotal: document.getElementById('endTotal'),
    endStreak: document.getElementById('endStreak'),
    againBtn: document.getElementById('againBtn')
  };

  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function startRound(){
    const hardPool = shuffle(DATA.filter(d => d[2] === 'hard'));
    const easyPool = shuffle(DATA.filter(d => d[2] === 'easy'));
    const hardPicks = hardPool.slice(0, HARD_PER_ROUND);
    const easyPicks = easyPool.slice(0, ROUND_LEN - hardPicks.length);
    deck = shuffle([...hardPicks, ...easyPicks]);

    qi = 0; score = 0; streak = 0; bestStreak = 0;

    el.qTotal.textContent = 'of ' + ROUND_LEN;
    el.endTotal.textContent = ROUND_LEN;

    el.quizView.hidden = false;
    el.endView.hidden = true;

    updateStats();
    renderQuestion();
  }

  function updateStats(){
    el.scoreStat.textContent = score;
    el.streakStat.textContent = streak;
    el.progressFill.style.width = (qi/ROUND_LEN*100) + '%';
  }

  function renderQuestion(){
    locked = false;
    const [country, capital, difficulty] = deck[qi];
    el.qIndex.textContent = 'Q ' + String(qi+1).padStart(2,'0');
    el.countryName.textContent = country;

    if(el.difficultyBadge){
      el.difficultyBadge.textContent = difficulty === 'hard' ? 'Tricky' : 'Classic';
      el.difficultyBadge.className = 'diff-badge ' + difficulty;
    }

    const wrongPool = shuffle(DATA.filter(d => d[1] !== capital)).slice(0,3).map(d=>d[1]);
    const choices = shuffle([capital, ...wrongPool]);
    const keys = ['A','B','C','D'];

    el.options.innerHTML = '';
    choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'opt';
      btn.innerHTML = '<span class="k">' + keys[idx] + '</span><span>' + choice + '</span>';
      btn.addEventListener('click', () => handleAnswer(btn, choice, capital));
      el.options.appendChild(btn);
    });

    updateStats();
  }

  function handleAnswer(btn, chosen, correctAnswer){
    if(locked) return;
    locked = true;

    const buttons = el.options.querySelectorAll('.opt');
    buttons.forEach(b => b.disabled = true);

    const isCorrect = chosen === correctAnswer;

    buttons.forEach(b => {
      const label = b.querySelector('span:last-child').textContent;
      if(label === correctAnswer) b.classList.add('correct');
      else if(b === btn) b.classList.add('wrong');
    });

    if(isCorrect){
      score++; streak++;
      if(streak > bestStreak) bestStreak = streak;
      showStamp('Correct', 'correct');
    } else {
      streak = 0;
      showStamp('Missed', 'wrong');
    }

    el.compass.classList.add('spin');
    setTimeout(()=> el.compass.classList.remove('spin'), 520);

    updateStats();

    setTimeout(() => {
      qi++;
      if(qi >= ROUND_LEN){
        showEnd();
      } else {
        renderQuestion();
      }
    }, 950);
  }

  function showStamp(text, cls){
    el.stamp.textContent = text;
    el.stamp.className = 'stamp show ' + cls;
    setTimeout(() => { el.stamp.classList.remove('show'); }, 780);
  }

  function rankFor(score){
    if(score === ROUND_LEN) return 'World Cartographer';
    if(score >= ROUND_LEN*0.8) return 'Seasoned Navigator';
    if(score >= ROUND_LEN*0.5) return 'Frequent Flyer';
    return 'First-Time Traveler';
  }

  function showEnd(){
    el.quizView.hidden = true;
    el.endView.hidden = false;

    el.endRank.textContent = rankFor(score);
    el.endScore.textContent = score;
    el.endStreak.textContent = 'best streak this journey: ' + bestStreak;
  }

  el.againBtn.addEventListener('click', startRound);

  startRound();
})();
