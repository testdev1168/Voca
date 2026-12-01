import { Chapter } from '../types';

export const chapter05Data: Chapter = {
  id: 'chapter-05',
  chapterNumber: 5,
  title: 'to부정사',
  part: 'PART 3 동사의 변신, 준동사',
  description: '동사 앞에 to를 붙여 명사, 형용사, 부사로 자유자재로 변신하는 영어 최고의 만능 엔터테이너 to부정사를 정복합니다.',
  quote: 'to부정사는 정해지지 않았기에(부정 不定) 무엇이든 될 수 있는 동사의 무한한 가능성입니다.',
  overviewTable: [
    { form: '명사적 용법', pattern: 'to + 동사원형 (~하는 것, 주/목/보)', coreMeaning: '행위 자체를 명사화', keyVerbs: 'want to, plan to, hope to' },
    { form: '형용사적 용법', pattern: '명사 + to + 동사원형 (~할 명사)', coreMeaning: '앞 명사 수식', keyVerbs: 'time to sleep, books to read' },
    { form: '부사적 용법', pattern: 'to + 동사원형 (~하기 위해, ~해서)', coreMeaning: '목적, 감정의 원인, 결과', keyVerbs: 'in order to, glad to see' },
    { form: '의미상 주어', pattern: 'for / of + 목적격 + to V', coreMeaning: 'to부정사의 진짜 주인공', keyVerbs: 'easy for me, kind of you' },
    { form: '주요 구문', pattern: 'too...to V / enough to V', coreMeaning: '너무 ~해서 ...못하다 / ...할 만큼 충분히 ~하다', keyVerbs: 'too tired to walk' }
  ],
  units: [
    {
      id: 'unit-20',
      unitNumber: 20,
      title: '명사적 용법',
      pattern: '주어·목적어·보어 (~하는 것)',
      subtitle: '동사가 문장의 핵심 삼총사(주어, 목적어, 보어) 자리로 진출하는 비법',
      coreConcept: 'to부정사가 문장에서 "~하는 것", "~하기"로 해석되며 주어, 목적어, 보어 자리에 쓰이는 것을 명사적 용법이라고 합니다. 주어로 쓰일 때는 가주어 It을 앞에 세우고 진짜 주어 to부정사는 뒤로 보내는 것이 자연스럽습니다.',
      detailedPoints: [
        {
          title: '1. 주어·보어·목적어 역할',
          description: '· 주어: To learn foreign languages is exciting. → 가주어 구문: It is exciting to learn foreign languages.\n· 보어: My dream is to become an astronaut.\n· 목적어: She decided to study abroad next year. (want, hope, wish, plan, promise, decide 등 미래지향 동사는 to부정사만을 목적어로 취함).',
          examples: [
            'It is essential to get adequate sleep every night.',
            'He promised to keep our little secret safe.'
          ]
        },
        {
          title: '2. [의문사 + to부정사] 명사구',
          description: 'what to do(무엇을 할지), where to go(어디로 갈지), how to do(어떻게 할지/하는 방법) 등은 명사구로서 주어, 목적어, 보어로 쓰입니다.',
          examples: [
            'I don\'t know what to wear for the formal ceremony.',
            'Could you teach me how to operate this camera?'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'want to', meaning: '~하기를 원하다', note: '미래 지향 목적어' },
        { verb: 'decide to', meaning: '~하기로 결심하다', note: 'to부정사만 목적어로' },
        { verb: 'how to', meaning: '~하는 방법', note: '의문사 + to V' }
      ],
      sentences: [
        {
          id: 's-ch05-01',
          unitId: 'unit-20',
          sentence: 'It is very important for teenagers to develop healthy daily habits.',
          korean: '십 대 청소년들이 건강한 일상 습관을 기르는 것은 대단히 중요합니다.',
          explanation: '가주어 It을 문두에 두고 진주어 [to develop healthy daily habits]를 뒤로 보낸 자연스러운 명사적 용법입니다.',
          breakdown: { subject: 'It (가주어) ... to develop healthy daily habits (진주어)', verb: 'is', complement: 'very important', modifier: 'for teenagers' },
          tips: 'to부정사 주어가 길면 It ~ to V 가주어 진주어!'
        },
        {
          id: 's-ch05-02',
          unitId: 'unit-20',
          sentence: 'She decided to study environmental engineering at the national university.',
          korean: '그녀는 국립대학교에서 환경공학을 전공하기로 결심했습니다.',
          explanation: 'decide는 미래 지향적 동사이므로 목적어로 to부정사(to study)만을 취합니다.',
          breakdown: { subject: 'She', verb: 'decided', object: 'to study environmental engineering at the national university' },
          tips: 'decide, hope, plan, promise + to부정사!'
        }
,
        {
          id: 'u20-s3',
          unitId: 'unit-20',
          sentence: 'I want to go home.',
          korean: '집에 가고 싶어.',
          explanation: 'to부정사 명사적: want to V = ~하고 싶다',
          breakdown: { subject: 'I', verb: 'want to go', modifier: 'home' }
        },
        {
          id: 'u20-s4',
          unitId: 'unit-20',
          sentence: 'She likes to read books.',
          korean: '그녀는 책 읽는 것을 좋아해.',
          explanation: 'to부정사 명사적: like to V',
          breakdown: { subject: 'She', verb: 'likes to read', object: 'books' }
        },
        {
          id: 'u20-s5',
          unitId: 'unit-20',
          sentence: 'He decided to study abroad.',
          korean: '그는 유학 가기로 결정했다.',
          explanation: 'to부정사 명사적: decide to V',
          breakdown: { subject: 'He', verb: 'decided to study', modifier: 'abroad' }
        },
        {
          id: 'u20-s6',
          unitId: 'unit-20',
          sentence: 'I need to buy milk.',
          korean: '우유 사야 해.',
          explanation: 'to부정사 명사적: need to V',
          breakdown: { subject: 'I', verb: 'need to buy', object: 'milk' }
        },
        {
          id: 'u20-s7',
          unitId: 'unit-20',
          sentence: 'They plan to get married next year.',
          korean: '그들은 내년에 결혼할 계획이야.',
          explanation: 'to부정사 명사적: plan to V',
          breakdown: { subject: 'They', verb: 'plan to get married', modifier: 'next year' }
        },
        {
          id: 'u20-s8',
          unitId: 'unit-20',
          sentence: 'She promised to call me.',
          korean: '그녀는 나에게 전화하기로 약속했다.',
          explanation: 'to부정사 명사적: promise to V',
          breakdown: { subject: 'She', verb: 'promised to call', object: 'me' }
        },
        {
          id: 'u20-s9',
          unitId: 'unit-20',
          sentence: 'I hope to see you soon.',
          korean: '곧 뵙기를 바라요.',
          explanation: 'to부정사 명사적: hope to V',
          breakdown: { subject: 'I', verb: 'hope to see', object: 'you', modifier: 'soon' }
        },
        {
          id: 'u20-s10',
          unitId: 'unit-20',
          sentence: 'He refused to answer the question.',
          korean: '그는 질문에 답하기를 거부했다.',
          explanation: 'to부정사 명사적: refuse to V',
          breakdown: { subject: 'He', verb: 'refused to answer', object: 'the question' }
        },
        {
          id: 'u20-s11',
          unitId: 'unit-20',
          sentence: 'We agreed to meet at 3 PM.',
          korean: '우리는 오후 3시에 만나기로 합의했다.',
          explanation: 'to부정사 명사적: agree to V',
          breakdown: { subject: 'We', verb: 'agreed to meet', modifier: 'at 3 PM' }
        }
            ],
      quizzes: [
        {
          id: 'q-ch05-01',
          unitId: 'unit-20',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 형태는? "My lifelong dream is _____ a warm novel that inspires people."',
          options: ['write', 'writing', 'to write', 'wrote'],
          answer: 'to write',
          explanation: '주격 보어 자리에서 \'소설을 쓰는 것\'이라는 미래의 꿈을 나타내므로 to부정사 to write가 알맞습니다.'
        }
,
        {
          id: 'u20-q2',
          unitId: 'unit-20',
          type: 'fill-in',
          question: '"I want _____ (go) home." (to부정사)',
          options: ['to go', 'go', 'going', 'went'],
          answer: 'to go',
          explanation: 'want to V 형태입니다.'
        },
        {
          id: 'u20-q3',
          unitId: 'unit-20',
          type: 'multiple-choice',
          question: '명사적 용법이 아닌 것?',
          options: ['I want to eat.', 'To study is important.', 'She likes to swim.', 'He went to Seoul.'],
          answer: 'He went to Seoul.',
          explanation: '전치사 to + 명사 = ~에 (명사적 용법 아님)'
        },
        {
          id: 'u20-q4',
          unitId: 'unit-20',
          type: 'fill-in',
          question: '"She decided _____ (leave) early." (to부정사)',
          options: ['to leave', 'leave', 'leaving', 'left'],
          answer: 'to leave',
          explanation: 'decide to V 형태입니다.'
        }
            ]
    },
    {
      id: 'unit-21',
      unitNumber: 21,
      title: '형용사적 용법',
      pattern: '명사 수식 (~할 명사)',
      subtitle: '명사 바로 뒤에 붙어 뒤에서 앞으로 명사를 세련되게 꾸며주기',
      coreConcept: 'to부정사가 명사 바로 뒤에 붙어 "~할", "~하는"의 의미로 명사를 꾸며주는 것을 형용사적 용법이라고 합니다. 특히 전치사가 필요한 동사구(a chair to sit on)의 전치사 탈락에 각별히 유의해야 합니다.',
      detailedPoints: [
        {
          title: '1. 명사 수식 기본 구조',
          description: 'I need some cold water to drink. (마실 시원한 물)\nGive me something sweet to eat. (-thing, -one으로 끝나는 대명사는 형용사가 먼저 꾸미고 to부정사가 그 뒤에 붙음).',
          examples: [
            'Do you have any questions to ask the teacher?',
            'He has a lot of interesting stories to tell.'
          ]
        },
        {
          title: '2. 전치사를 수반하는 형용사적 용법 (시험 1순위)',
          description: 'to부정사의 동사가 자동사여서 전치사가 꼭 필요한 경우, 전치사를 빠뜨리면 절대 안 됩니다!\n· a chair to sit on (sit on the chair이므로 on 필수!)\n· a pen to write with (write with a pen이므로 with 필수!)\n· a friend to talk with/to (talk with a friend이므로 with 필수!).',
          examples: [
            'She needs a piece of paper to write on.',
            'We are looking for a cozy house to live in.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'time to', meaning: '~할 시간', note: 'time to go' },
        { verb: 'water to drink', meaning: '마실 물', note: '명사 수식' },
        { verb: 'to sit on', meaning: '앉을 (전치사 필수)', note: 'sit on a chair' },
        { verb: 'to write with', meaning: '가지고 쓸 (전치사 필수)', note: 'write with a pen' }
      ],
      sentences: [
        {
          id: 's-ch05-03',
          unitId: 'unit-21',
          sentence: 'I brought a soft and comfortable cushion to sit on during the concert.',
          korean: '나는 콘서트 시간 동안 앉을 부드럽고 편안한 방석을 가져왔습니다.',
          explanation: 'cushion을 꾸며주는 to sit 뒤에 \'방석 위에 앉다(sit on a cushion)\'의 관계를 완성하는 전치사 on이 필수입니다.',
          breakdown: { subject: 'I', verb: 'brought', object: 'a soft and comfortable cushion (to sit on)', modifier: 'during the concert' },
          tips: 'sit on a cushion이므로 끝에 on을 빼놓으면 안 돼요!'
        },
        {
          id: 's-ch05-04',
          unitId: 'unit-21',
          sentence: 'Do you have something warm to drink on this chilly winter night?',
          korean: '이 쌀쌀한 겨울밤에 마실 따뜻한 어떤 것 좀 있나요?',
          explanation: '-thing 대명사 뒤에 형용사(warm)가 먼저 오고 to부정사(to drink)가 그 뒤를 잇는 [something + 형 + to V] 어순입니다.',
          breakdown: { verb: 'Do have', subject: 'you', object: 'something warm to drink', modifier: 'on this chilly winter night' },
          tips: 'something + 형용사 + to부정사 어순 암기!'
        }
,
        {
          id: 'u21-s3',
          unitId: 'unit-21',
          sentence: 'I need a pen to write with.',
          korean: '쓸 펜이 필요해.',
          explanation: 'to부정사 형용사적: 명사 + to V = ~할 명사',
          breakdown: { subject: 'I', verb: 'need', object: 'a pen', modifier: 'to write with' }
        },
        {
          id: 'u21-s4',
          unitId: 'unit-21',
          sentence: 'She has a lot of work to do.',
          korean: '그녀는 할 일이 많아.',
          explanation: '형용사적 용법: work to do',
          breakdown: { subject: 'She', verb: 'has', object: 'a lot of work', modifier: 'to do' }
        },
        {
          id: 'u21-s5',
          unitId: 'unit-21',
          sentence: 'He bought a new car to drive.',
          korean: '그는 운전할 새 차를 샀어.',
          explanation: '형용사적 용법: car to drive',
          breakdown: { subject: 'He', verb: 'bought', object: 'a new car', modifier: 'to drive' }
        },
        {
          id: 'u21-s6',
          unitId: 'unit-21',
          sentence: 'I need someone to help me.',
          korean: '도와줄 사람이 필요해.',
          explanation: '형용사적 용법: someone to V',
          breakdown: { subject: 'I', verb: 'need', object: 'someone', modifier: 'to help me' }
        },
        {
          id: 'u21-s7',
          unitId: 'unit-21',
          sentence: 'She has no time to waste.',
          korean: '그녀는 낭비할 시간이 없어.',
          explanation: '형용사적 용법: time to waste',
          breakdown: { subject: 'She', verb: 'has', object: 'no time', modifier: 'to waste' }
        },
        {
          id: 'u21-s8',
          unitId: 'unit-21',
          sentence: 'This is a good place to eat.',
          korean: '여기는 밥 먹기 좋은 곳이야.',
          explanation: '형용사적 용법: place to V',
          breakdown: { subject: 'This', verb: 'is', object: 'a good place', modifier: 'to eat' }
        },
        {
          id: 'u21-s9',
          unitId: 'unit-21',
          sentence: 'He gave me a book to read.',
          korean: '그는 읽을 책을 줬어.',
          explanation: '형용사적 용법: book to read',
          breakdown: { subject: 'He', verb: 'gave me', object: 'a book', modifier: 'to read' }
        },
        {
          id: 'u21-s10',
          unitId: 'unit-21',
          sentence: 'I want something to drink.',
          korean: '마실 것 좀 주세요.',
          explanation: '형용사적 용법: something to V',
          breakdown: { subject: 'I', verb: 'want', object: 'something', modifier: 'to drink' }
        },
        {
          id: 'u21-s11',
          unitId: 'unit-21',
          sentence: 'There is nothing to worry about.',
          korean: '걱정할 것 없어.',
          explanation: '형용사적 용법: nothing to V',
          breakdown: { subject: 'There', verb: 'is', object: 'nothing', modifier: 'to worry about' }
        }
            ],
      quizzes: [
        {
          id: 'q-ch05-02',
          unitId: 'unit-21',
          type: 'multiple-choice',
          question: '어법상 알맞은 문장은?',
          options: [
            'I need a pen to write.',
            'I need a pen to write with.',
            'I need a pen writing.',
            'I need a pen to write on.'
          ],
          answer: 'I need a pen to write with.',
          explanation: '\'펜을 가지고 쓰다(write with a pen)\'의 관계이므로 전치사 with가 반드시 붙어 있어야 올바른 형용사적 용법입니다.'
        }
,
        {
          id: 'u21-q2',
          unitId: 'unit-21',
          type: 'fill-in',
          question: '"I need a pen _____ write." (to부정사 형용사적)',
          options: ['to', 'for', 'with', 'by'],
          answer: 'to',
          explanation: '명사 + to V = ~할 명사'
        },
        {
          id: 'u21-q3',
          unitId: 'unit-21',
          type: 'multiple-choice',
          question: '형용사적 용법은?',
          options: ['a book to read', 'I go to school.', 'to eat rice', 'He wants to sleep.'],
          answer: 'a book to read',
          explanation: '명사 뒤 to부정사가 명사를 수식 = 형용사적 용법'
        },
        {
          id: 'u21-q4',
          unitId: 'unit-21',
          type: 'fill-in',
          question: '"She has work _____ do." (to부정사)',
          options: ['to', 'for', 'of', 'by'],
          answer: 'to',
          explanation: 'work to do = 할 일'
        }
            ]
    },
    {
      id: 'unit-22',
      unitNumber: 22,
      title: '부사적 용법',
      pattern: '목적·원인·결과 (~하기 위해)',
      subtitle: '목적(~하기 위해), 감정의 원인(~해서), 판단의 근거, 결과의 다채로운 해석',
      coreConcept: 'to부정사가 동사, 형용사, 부사를 수식하며 문장의 뉘앙스를 풍성하게 해주는 것을 부사적 용법이라고 합니다. 가장 흔한 것은 "목적(~하기 위해)"이며, in order to나 so as to로 바꾸어 쓸 수 있습니다.',
      detailedPoints: [
        {
          title: '1. 부사적 용법의 주요 의미 4가지',
          description: '① 목적 (~하기 위해): He woke up early to catch the first train. (= in order to catch)\n② 감정의 원인 (~해서 ...하다): I am glad to meet you. (만나서 기쁘다)\n③ 판단의 근거 (~하다니): He must be smart to solve that tricky riddle.\n④ 결과 (~해서 결국 ...되다): He grew up to be a world-famous pianist.',
          examples: [
            'She ran fast in order to catch the departing bus.',
            'We were deeply surprised to hear the shocking news.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'in order to', meaning: '~하기 위하여 (목적)', note: 'so as to' },
        { verb: 'glad to', meaning: '~해서 기쁜 (감정의 원인)', note: 'nice to meet' },
        { verb: 'grow up to be', meaning: '자라서 ~가 되다 (결과)', note: '결과 용법' }
      ],
      sentences: [
        {
          id: 's-ch05-05',
          unitId: 'unit-22',
          sentence: 'She exercised diligently every morning in order to stay healthy and energetic.',
          korean: '그녀는 건강하고 활기찬 상태를 유지하기 위하여 매일 아침 부지런히 운동했습니다.',
          explanation: '운동한 \'목적\'을 명확히 밝히기 위해 in order to stay(= to stay)를 사용했습니다.',
          breakdown: { subject: 'She', verb: 'exercised', modifier: 'diligently, every morning, in order to stay healthy and energetic' },
          tips: '~하기 위해(목적)는 to V = in order to V = so as to V!'
        },
        {
          id: 's-ch05-06',
          unitId: 'unit-22',
          sentence: 'The devoted boy grew up to become a compassionate medical doctor.',
          korean: '그 헌신적인 소년은 자라서 결국 따뜻한 마음을 지닌 의사가 되었습니다.',
          explanation: 'grow up to become은 대표적인 to부정사의 \'결과\' 용법으로 \'자라서 결국 ~가 되다\'로 해석합니다.',
          breakdown: { subject: 'The devoted boy', verb: 'grew up', modifier: 'to become a compassionate medical doctor' },
          tips: 'grew up to be는 목적이 아니라 순차적인 결과!'
        }
,
        {
          id: 'u22-s3',
          unitId: 'unit-22',
          sentence: 'I study hard to pass the exam.',
          korean: '시험에 합격하려고 열심히 공부해.',
          explanation: 'to부정사 부사적(목적): to V = ~하기 위해',
          breakdown: { subject: 'I', verb: 'study hard', modifier: 'to pass the exam' }
        },
        {
          id: 'u22-s4',
          unitId: 'unit-22',
          sentence: 'She woke up early to catch the bus.',
          korean: '버스 타려고 일찍 일어났어.',
          explanation: '부사적 용법(목적)',
          breakdown: { subject: 'She', verb: 'woke up early', modifier: 'to catch the bus' }
        },
        {
          id: 'u22-s5',
          unitId: 'unit-22',
          sentence: 'He went to the store to buy bread.',
          korean: '빵 사러 가게에 갔어.',
          explanation: '부사적 용법(목적)',
          breakdown: { subject: 'He', verb: 'went to the store', modifier: 'to buy bread' }
        },
        {
          id: 'u22-s6',
          unitId: 'unit-22',
          sentence: 'I was happy to hear the news.',
          korean: '그 소식 들으니 기뻤어.',
          explanation: '부사적 용법(원인/감정): to V = ~라서',
          breakdown: { subject: 'I', verb: 'was happy', modifier: 'to hear the news' }
        },
        {
          id: 'u22-s7',
          unitId: 'unit-22',
          sentence: 'She is too young to drive.',
          korean: '그녀는 운전하기에 너무 어려.',
          explanation: 'too ~ to V = 너무 ~해서 ~할 수 없다',
          breakdown: { subject: 'She', verb: 'is too young', modifier: 'to drive' }
        },
        {
          id: 'u22-s8',
          unitId: 'unit-22',
          sentence: 'He is rich enough to buy a house.',
          korean: '그는 집 살 만큼 부자야.',
          explanation: 'enough to V = ~할 만큼 충분히',
          breakdown: { subject: 'He', verb: 'is rich enough', modifier: 'to buy a house' }
        },
        {
          id: 'u22-s9',
          unitId: 'unit-22',
          sentence: 'I got up early in order to study.',
          korean: '공부하려고 일찍 일어났어.',
          explanation: 'in order to V = ~하기 위해 (공식적)',
          breakdown: { subject: 'I', verb: 'got up early', modifier: 'in order to study' }
        },
        {
          id: 'u22-s10',
          unitId: 'unit-22',
          sentence: 'She was sad to see the movie ending.',
          korean: '영화 결말 보고 슬펐어.',
          explanation: '부사적 용법(원인)',
          breakdown: { subject: 'She', verb: 'was sad', modifier: 'to see the movie ending' }
        },
        {
          id: 'u22-s11',
          unitId: 'unit-22',
          sentence: 'They left early so as not to miss the train.',
          korean: '기차 놓치지 않으려고 일찍 출발했어.',
          explanation: 'so as not to V = ~하지 않기 위해',
          breakdown: { subject: 'They', verb: 'left early', modifier: 'so as not to miss the train' }
        }
            ],
      quizzes: [
        {
          id: 'q-ch05-03',
          unitId: 'unit-22',
          type: 'multiple-choice',
          question: '밑줄 친 to부정사의 용법이 나머지와 다른 것은?',
          options: [
            'He went to the library to study math.',
            'I saved money to buy a new laptop.',
            'She was excited to win the first prize.',
            'They ran fast to catch the express bus.'
          ],
          answer: 'She was excited to win the first prize.',
          explanation: '1, 2, 4번은 모두 \'~하기 위해\'(목적)이지만, 3번은 1등 상을 타서 신이 났다는 \'감정의 원인\' 용법입니다.'
        }
,
        {
          id: 'u22-q2',
          unitId: 'unit-22',
          type: 'fill-in',
          question: '"I study hard _____ pass the exam." (목적)',
          options: ['to', 'for', 'in', 'at'],
          answer: 'to',
          explanation: 'to V = ~하기 위해 (목적)'
        },
        {
          id: 'u22-q3',
          unitId: 'unit-22',
          type: 'multiple-choice',
          question: 'too ~ to V의 의미는?',
          options: ['너무 ~해서 ~할 수 없다', '~하기에 충분하다', '~하기를 원한다', '~할予定이다'],
          answer: '너무 ~해서 ~할 수 없다',
          explanation: 'too young to drive = 너무 어려서 운전 못 함'
        },
        {
          id: 'u22-q4',
          unitId: 'unit-22',
          type: 'fill-in',
          question: '"He is rich _____ to buy a yacht." (enough)',
          options: ['enough', 'too', 'so', 'very'],
          answer: 'enough',
          explanation: 'enough to V = ~할 만큼 충분히'
        }
            ]
    },
    {
      id: 'unit-23',
      unitNumber: 23,
      title: '의미상 주어와 주요 구문',
      pattern: 'for/of 목적격, too...to, enough to',
      subtitle: 'to부정사의 주인공을 밝히는 방법과 너무나 유명한 관용구문 2총사',
      coreConcept: 'to부정사의 동작을 문장의 주어가 아닌 다른 사람이 할 때는 to 앞에 [for + 목적격]으로 의미상 주어를 밝혀줍니다. 단, 사람의 성격이나 인성을 나타내는 형용사 뒤에서는 for 대신 [of + 목적격]을 씁니다. too...to(너무 ~해서 ...못함)와 enough to(...할 만큼 충분히 ~함)는 영작 필수입니다.',
      detailedPoints: [
        {
          title: '1. 의미상 주어: for vs of',
          description: '· 일반 형용사: It is easy for me to read this book. (for + 목적격)\n· 사람의 성격/태도 형용사 (kind, nice, foolish, polite, careless, generous): It was very kind of you to help me. (of + 목적격).',
          examples: [
            'It is difficult for beginners to speak fluently.',
            'It was careless of him to lose his key again.'
          ]
        },
        {
          title: '2. too ~ to V vs ~ enough to V',
          description: '① too + 형/부 + to V: 너무 ~해서 ...할 수 없다 (= so ~ that S cannot ...)\n② 형/부 + enough + to V: ...할 만큼 충분히 ~하다 (= so ~ that S can ...).',
          examples: [
            'He was too tired to walk another step. (= so tired that he could not walk)',
            'She is brave enough to speak up. (= so brave that she can speak up)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'for me to', meaning: '내가 ~하는 것 (의미상 주어)', note: '일반 형용사' },
        { verb: 'of you to', meaning: '네가 ~하다니 (인성 형용사)', note: 'kind, nice of you' },
        { verb: 'too...to', meaning: '너무 ~해서 ...못하다', note: 'so...that cannot' },
        { verb: 'enough to', meaning: '~할 만큼 충분히 ...하다', note: 'so...that can' }
      ],
      sentences: [
        {
          id: 's-ch05-07',
          unitId: 'unit-23',
          sentence: 'It was extremely generous of the wealthy man to donate all his fortune to charity.',
          korean: '그 부유한 남자가 자신의 전 재산을 자선단체에 기부하다니 대단히 관대했습니다.',
          explanation: 'generous(관대한)는 사람의 훌륭한 인성과 성격을 나타내는 형용사이므로 의미상 주어 앞에 for가 아닌 of를 씁니다.',
          breakdown: { subject: 'It (가주어) ... to donate all his fortune to charity (진주어)', verb: 'was', complement: 'extremely generous', modifier: 'of the wealthy man' },
          tips: 'kind, nice, generous, careless 뒤 의미상 주어는 of + 목적격!'
        },
        {
          id: 's-ch05-08',
          unitId: 'unit-23',
          sentence: 'The little boy was too short to reach the high book shelf.',
          korean: '그 어린 소년은 키가 너무 작아서 높은 책꽂이에 손이 닿을 수 없었습니다.',
          explanation: '\'too + 형용사 + to부정사\' 구문으로 [so short that he could not reach...]와 같은 부정의 뜻을 가집니다.',
          breakdown: { subject: 'The little boy', verb: 'was', complement: 'too short', modifier: 'to reach the high book shelf' },
          tips: 'too 형용사 to V = 너무 ~해서 ...할 수 없다!'
        }
,
        {
          id: 'u23-s3',
          unitId: 'unit-23',
          sentence: 'This is a gift for you to enjoy.',
          korean: '이건 네가 즐기라고 주는 선물이야.',
          explanation: 'for + 명사(의무주) + to V',
          breakdown: { subject: 'This', verb: 'is', object: 'a gift', modifier: 'for you to enjoy' }
        },
        {
          id: 'u23-s4',
          unitId: 'unit-23',
          sentence: 'I have a question for you to answer.',
          korean: '네가 답할 질문이 있어.',
          explanation: 'for + 목적격 + to V',
          breakdown: { subject: 'I', verb: 'have', object: 'a question', modifier: 'for you to answer' }
        },
        {
          id: 'u23-s5',
          unitId: 'unit-23',
          sentence: 'It\'s time for us to leave.',
          korean: '우리 갈 시간이야.',
          explanation: 'It\'s time for + 목적격 + to V',
          breakdown: { subject: 'It', verb: 'is time', modifier: 'for us to leave' }
        },
        {
          id: 'u23-s6',
          unitId: 'unit-23',
          sentence: 'The movie was too boring to watch.',
          korean: '영화가 너무 지루해서 못 보겠더라.',
          explanation: 'too ~ to V',
          breakdown: { subject: 'The movie', verb: 'was too boring', modifier: 'to watch' }
        },
        {
          id: 'u23-s7',
          unitId: 'unit-23',
          sentence: 'He is old enough to know better.',
          korean: '그는 분별할 만큼 나이가 들었어.',
          explanation: 'enough to V',
          breakdown: { subject: 'He', verb: 'is old enough', modifier: 'to know better' }
        },
        {
          id: 'u23-s8',
          unitId: 'unit-23',
          sentence: 'This coffee is too hot to drink.',
          korean: '이 커피는 너무 뜨거워서 못 마셔.',
          explanation: 'too ~ to V',
          breakdown: { subject: 'This coffee', verb: 'is too hot', modifier: 'to drink' }
        },
        {
          id: 'u23-s9',
          unitId: 'unit-23',
          sentence: 'She is smart enough to solve the problem.',
          korean: '그녀는 문제를 풀 만큼 똑똑해.',
          explanation: 'enough to V',
          breakdown: { subject: 'She', verb: 'is smart enough', modifier: 'to solve the problem' }
        },
        {
          id: 'u23-s10',
          unitId: 'unit-23',
          sentence: 'It\'s important for students to study hard.',
          korean: '학생들이 열심히 공부하는 게 중요해.',
          explanation: 'for + 목적격 + to V',
          breakdown: { subject: 'It', verb: 'is important', modifier: 'for students to study hard' }
        },
        {
          id: 'u23-s11',
          unitId: 'unit-23',
          sentence: 'The book was interesting enough to read twice.',
          korean: '그 책은 두 번 읽을 만큼 재미있었어.',
          explanation: 'enough to V',
          breakdown: { subject: 'The book', verb: 'was interesting enough', modifier: 'to read twice' }
        }
            ],
      quizzes: [
        {
          id: 'q-ch05-04',
          unitId: 'unit-23',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 전치사는? "It is very polite _____ her to bow to the elders."',
          options: ['for', 'of', 'to', 'with'],
          answer: 'of',
          explanation: 'polite(공손한)는 사람의 인성과 태도를 나타내는 형용사이므로 의미상 주어 앞에 of를 씁니다.'
        }
,
        {
          id: 'u23-q2',
          unitId: 'unit-23',
          type: 'fill-in',
          question: '"It\'s time _____ us to go." (for + 목적격)',
          options: ['for', 'to', 'of', 'by'],
          answer: 'for',
          explanation: 'It\'s time for + 목적격 + to V'
        },
        {
          id: 'u23-q3',
          unitId: 'unit-23',
          type: 'multiple-choice',
          question: 'too ~ to V와 반대 의미는?',
          options: ['enough to V', 'so ~ that', 'in order to', 'so as to'],
          answer: 'enough to V',
          explanation: 'enough to V = ~할 만큼 충분히 (긍정)'
        },
        {
          id: 'u23-q4',
          unitId: 'unit-23',
          type: 'fill-in',
          question: '"This is too difficult _____ me to understand." (for)',
          options: ['for', 'to', 'of', 'by'],
          answer: 'for',
          explanation: 'for + 목적격 + to V = ~가 ~하기에'
        }
            ]
    }
  ]
};
