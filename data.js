const quizData = [
  {
    "날짜": "6.01",
    "한글 해석(문제)": "저는 작은 마케팅 회사에서 일하고 있어요.",
    "내 문장(✖)": "I am a working at small company.",
    "교정된 문장(✔)": "I have been working for a small marketing company.",
    "핵심 포인트": "am a working at ➔ have been working for",
    "틀린 이유": "소속을 나타낼 땐 'work for'가 자연스럽습니다. 'work at'은 특정 장소에 초점을 맞춥니다. 또한, 과거부터 지금까지 계속 일하고 있으므로 현재완료진행(have been -ing)이 적합합니다.",
    "틀린 유형": "시제 / 전치사"
  },
  {
    "날짜": "6.01",
    "한글 해석(문제)": "외국인들과 대화하고 싶어요.",
    "내 문장(✖)": "I want to talk with foreginers.",
    "교정된 문장(✔)": "I want to communicate with foreigners while I travel abroad.",
    "핵심 포인트": "talk with ➔ communicate with",
    "틀린 이유": "'talk with'도 가능하지만, 언어 장벽을 넘어 원활하게 소통한다는 뉘앙스를 줄 때는 'communicate with'가 훨씬 정확한 표현입니다.",
    "틀린 유형": "어휘 / 뉘앙스"
  },
  {
    "날짜": "6.01",
    "한글 해석(문제)": "1~2시간 정도 야근해요.",
    "내 문장(✖)": "I work over 1 hour or 2 hours.",
    "교정된 문장(✔)": "I work overtime around once or twice a week.",
    "핵심 포인트": "work over ➔ work overtime",
    "틀린 이유": "야근이나 초과 근무를 뜻하는 정확한 명사는 'overtime'입니다. 'over'는 단순히 수치가 넘었다는 뜻으로 쓰입니다.",
    "틀린 유형": "어휘 / 표현"
  },
  {
    "날짜": "6.01",
    "한글 해석(문제)": "늦어도 저녁 8시까지만 일해요.",
    "내 문장(✖)": "I work to 8 PM.",
    "교정된 문장(✔)": "I only work until 8 PM at most.",
    "핵심 포인트": "work to ➔ work until",
    "틀린 이유": "동작이 계속 이어지다가 끝나는 시점을 말할 때는 'until(~까지)'을 씁니다. 'to'는 물리적인 도착점을 의미하여 어색합니다.",
    "틀린 유형": "전치사"
  },
  {
    "날짜": "6.01",
    "한글 해석(문제)": "공부하거나 운동할 시간이 충분해요.",
    "내 문장(✖)": "I have time for study or work out.",
    "교정된 문장(✔)": "I have enough time to study or work out.",
    "핵심 포인트": "for study ➔ to study",
    "틀린 이유": "'time' 뒤에서 어떤 행동을 할 시간인지 꾸며줄 때는 'to 부정사'를 씁니다. 전치사 'for' 뒤에는 동사원형이 올 수 없습니다.",
    "틀린 유형": "문법 (to부정사)"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "소리가 잘 안 들려요. (명확하지 않아요.)",
    "내 문장(✖)": "Sound is not clearly.",
    "교정된 문장(✔)": "It doesn’t sound clear.",
    "핵심 포인트": "is not clearly ➔ doesn't sound clear",
    "틀린 이유": "감각동사(sound) 뒤에는 부사(clearly)가 아닌 형용사(clear)가 와야 합니다.",
    "틀린 유형": "문법 (품사)"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "저도 잘 모르겠어요.",
    "내 문장(✖)": "Me too.",
    "교정된 문장(✔)": "Neither do I.",
    "핵심 포인트": "Me too ➔ Neither do I",
    "틀린 이유": "상대방이 말한 '부정문(I don't~)'에 나도 그렇다고 동의할 때는 'Me too'가 아니라 'Me neither' 또는 'Neither do I'를 씁니다.",
    "틀린 유형": "문장 구조"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "저는 습한 날씨를 안 좋아해요.",
    "내 문장(✖)": "I don’t like humidity weather.",
    "교정된 문장(✔)": "I don’t like the humid weather.",
    "핵심 포인트": "humidity weather ➔ humid weather",
    "틀린 이유": "명사(weather)를 꾸며주려면 형용사인 'humid(습한)'를 써야 합니다. 'humidity'는 습도라는 명사입니다.",
    "틀린 유형": "어휘 (품사)"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "저는 해외여행 가는 걸 아주 좋아해요.",
    "내 문장(✖)": "I love to travel go abroad.",
    "교정된 문장(✔)": "I love to travel abroad.",
    "핵심 포인트": "travel go ➔ travel",
    "틀린 이유": "travel'과 'go'라는 동사가 불필요하게 겹쳤습니다. 'abroad(해외로)' 자체가 부사이므로 바로 'travel abroad'로 연결합니다.",
    "틀린 유형": "문장 구조"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "레스토랑에서 음식을 주문해야 했을 때요.",
    "내 문장(✖)": "When I have to order some cuisine.",
    "교정된 문장(✔)": "When I had to order some food at a restaurant.",
    "핵심 포인트": "have to order some cuisine ➔ had to order some food",
    "틀린 이유": "과거 상황이므로 시제를 'had to'로 맞춰야 합니다. 'cuisine'은 특정 국가의 요리나 고급 요리법을 뜻하므로 일반적인 식사는 'food'가 맞습니다.",
    "틀린 유형": "시제 / 어휘"
  },
  {
    "날짜": "6.02",
    "한글 해석(문제)": "그들과 효과적으로 소통할 수 있을 거예요.",
    "내 문장(✖)": "You can communicate them.",
    "교정된 문장(✔)": "You might be able to communicate with them effectively.",
    "핵심 포인트": "communicate them ➔ communicate with them",
    "틀린 이유": "communicate'는 누구와 소통하는지 대상을 쓸 때 반드시 전치사 'with'가 필요한 자동사입니다.",
    "틀린 유형": "전치사"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "기다리게 해서 미안해요.",
    "내 문장(✖)": "Sorry to wait for me.",
    "교정된 문장(✔)": "Sorry for making you wait.",
    "핵심 포인트": "to wait for me ➔ for making you wait",
    "틀린 이유": "Sorry to wait'은 '내가 기다려서 미안하다'는 뜻이 됩니다. '당신을 기다리게 만들어서' 미안한 것이므로 사역동사 make를 씁니다.",
    "틀린 유형": "문법 (사역동사)"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "그냥 태블릿 PC로 기기를 바꾸고 싶어요.",
    "내 문장(✖)": "I want to change to phone to tablet.",
    "교정된 문장(✔)": "I just want to switch to my tablet PC.",
    "핵심 포인트": "change to ➔ switch to",
    "틀린 이유": "사용하던 기기나 서비스를 다른 것으로 바꿀 때는 'change'보다 'switch(전환하다)'가 훨씬 자연스러운 원어민 표현입니다.",
    "틀린 유형": "어휘"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "저는 지방 선거에 투표했어요.",
    "내 문장(✖)": "I voted election.",
    "교정된 문장(✔)": "I casted my vote for the local election.",
    "핵심 포인트": "voted election ➔ casted my vote for",
    "틀린 이유": "선거를 투표했다'가 아니라 '선거에서 투표했다'가 되어야 합니다. 'cast a vote for(~에 표를 던지다)' 표현이 적합합니다.",
    "틀린 유형": "어휘 / 전치사"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "그는 그 분야의 전문가는 아니에요.",
    "내 문장(✖)": "He is not a master of that.",
    "교정된 문장(✔)": "He is not an expert when it comes to that.",
    "핵심 포인트": "master of ➔ expert when it comes to",
    "틀린 이유": "master'는 무술이나 기술의 달인에 가깝습니다. 지식이나 전문 분야에 대한 전문가는 'expert'가 어울립니다.",
    "틀린 유형": "뉘앙스 / 표현"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "그건 밝게 빛난다는 뜻이에요.",
    "내 문장(✖)": "Brighting like that.",
    "교정된 문장(✔)": "It means to shine brightly.",
    "핵심 포인트": "Brighting ➔ shine brightly",
    "틀린 이유": "Brighting'이라는 단어는 없습니다. '밝게 빛나다'라는 완전한 의미를 전달하려면 동사 'shine'과 부사 'brightly'를 조합해야 합니다.",
    "틀린 유형": "어휘 / 문장 구조"
  },
  {
    "날짜": "6.04",
    "한글 해석(문제)": "그렇게 믿는 사람들이 많아요.",
    "내 문장(✖)": "There are a lot of people believe that.",
    "교정된 문장(✔)": "There are a lot of people who believe that.",
    "핵심 포인트": "people believe ➔ people who believe",
    "틀린 이유": "한 문장에 동사(are, believe)가 두 개 올 수 없습니다. 명사(people)를 꾸며주는 관계대명사 'who'를 넣어 문장을 연결해야 합니다.",
    "틀린 유형": "문법 (관계대명사)"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "소리가 저한테는 충분히 크지 않아요.",
    "내 문장(✖)": "The sound volume isn’t big.",
    "교정된 문장(✔)": "The sound isn’t loud enough for me.",
    "핵심 포인트": "volume isn't big ➔ sound isn't loud enough",
    "틀린 이유": "소리의 크기를 표현할 때는 'big/small'이 아니라 'loud(시끄러운, 소리가 큰)' 또는 'quiet'를 사용하는 것이 자연스럽습니다.",
    "틀린 유형": "어휘 / 뉘앙스"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "에어팟을 쓰면 쓸수록 더 따뜻해지는(발열이 있는) 것 같아요.",
    "내 문장(✖)": "Airpods warmer.",
    "교정된 문장(✔)": "I feel like my airpods get warmer, the more I use them.",
    "핵심 포인트": "Airpods warmer ➔ airpods get warmer",
    "틀린 이유": "주어(Airpods)와 형용사(warmer)만 있고 동사가 없습니다. '따뜻해지다'라는 상태 변화를 나타내는 동사 'get'을 넣어야 합니다.",
    "틀린 유형": "문장 구조"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "저는 이 브랜드에 대해 들어본 적이 없어요.",
    "내 문장(✖)": "I didn't heard this Friday.",
    "교정된 문장(✔)": "I have never heard about this brand.",
    "핵심 포인트": "didn't heard ➔ have never heard",
    "틀린 이유": "과거의 특정 시점이 아니라 과거부터 지금까지 들어본 적이 없다는 '경험'이므로 현재완료(have never heard)를 써야 합니다.",
    "틀린 유형": "시제"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "우리 진짜 오랜만에 만났네요.",
    "내 문장(✖)": "We didn't met for a long time.",
    "교정된 문장(✔)": "It has been a while since we last met.",
    "핵심 포인트": "didn't met ➔ has been a while since",
    "틀린 이유": "오랜만에 만났다'를 직역하면 어색합니다. 원어민들은 '우리가 마지막으로 만난 이후로 꽤 지났다(It has been a while since~)'라는 패턴을 씁니다.",
    "틀린 유형": "뉘앙스 / 시제"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "우리는 이름에 관해 얘기 나눴어요.",
    "내 문장(✖)": "We study names.",
    "교정된 문장(✔)": "We talked about names.",
    "핵심 포인트": "study names ➔ talked about names",
    "틀린 이유": "학문적으로 이름을 '연구'한 것이 아니라, 이름에 관해 가볍게 '이야기를 나눈' 상황이므로 'talk about'이 맥락상 적합합니다.",
    "틀린 유형": "어휘 / 뉘앙스"
  },
  {
    "날짜": "6.05",
    "한글 해석(문제)": "그들은 자신들이 누구인지 알 수 있어요.",
    "내 문장(✖)": "They can know who are they.",
    "교정된 문장(✔)": "They can know who they are.",
    "핵심 포인트": "who are they ➔ who they are",
    "틀린 이유": "문장 중간에 의문문이 들어가는 '간접의문문'의 어순은 평서문처럼 [의문사 + 주어 + 동사]가 되어야 합니다.",
    "틀린 유형": "문장 구조"
  }
];

globalThis.quizData = quizData;
