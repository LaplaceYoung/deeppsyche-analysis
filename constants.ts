import { Dimension, Question, KinkCharacter } from './types';

export const DIMENSIONS: Dimension[] = [
  {
    id: 'dom_sub',
    name: { en: 'Power Dynamics', zh: '权力动态' },
    positiveLabel: { en: 'Dominant', zh: '支配者 (Dominant)' },
    negativeLabel: { en: 'Submissive', zh: '臣服者 (Submissive)' },
    description: {
      en: 'Measures the preference for control dynamics in relationships.',
      zh: '衡量关系中对控制权和权力交换的偏好。'
    },
    positiveDesc: {
      en: 'You naturally take the lead, finding satisfaction in guiding, protecting, or controlling others.',
      zh: '你天生倾向于主导，从引导、保护或控制他人中获得满足感。'
    },
    negativeDesc: {
      en: 'You find peace in surrendering control, trusting others to guide or command you.',
      zh: '你在交出控制权中找到平静，通过信任他人的引导或命令获得安宁。'
    }
  },
  {
    id: 'sad_mas',
    name: { en: 'Sensation Focus', zh: '感官聚焦' },
    positiveLabel: { en: 'Sadistic', zh: '施虐倾向 (Sadistic)' },
    negativeLabel: { en: 'Masochistic', zh: '受虐倾向 (Masochistic)' },
    description: {
      en: 'Measures the focus on giving versus receiving intense sensation.',
      zh: '衡量在强烈的感官体验中，更倾向于给予还是接受。'
    },
    positiveDesc: {
      en: 'You derive pleasure from inflicting sensation or intense experiences on others.',
      zh: '你从给予他人强烈的感官刺激或痛感中获得快感。'
    },
    negativeDesc: {
      en: 'You experience a heightened state of being through receiving intense sensation or pain.',
      zh: '你通过承受强烈的感官刺激或痛感进入更高的意识状态。'
    }
  },
  {
    id: 'voy_exh',
    name: { en: 'Visual Orientation', zh: '视觉取向' },
    positiveLabel: { en: 'Exhibitionist', zh: '表现欲 (Exhibitionist)' },
    negativeLabel: { en: 'Voyeur', zh: '窥探欲 (Voyeur)' },
    description: {
      en: 'Measures the desire to be seen versus the desire to observe.',
      zh: '衡量被注视的渴望与观察他人的渴望。'
    },
    positiveDesc: {
      en: 'You thrive on being the center of attention and displayed for admiration.',
      zh: '你享受成为注意力的中心，渴望被展示、被凝视和被欣赏。'
    },
    negativeDesc: {
      en: 'You find excitement in the act of observing others, often from the shadows.',
      zh: '你在观察他人中获得兴奋，往往喜欢作为旁观者或在暗处凝视。'
    }
  },
  {
    id: 'deg_pra',
    name: { en: 'Dignity Exchange', zh: '尊严交换' },
    positiveLabel: { en: 'Praise', zh: '尊崇 (Praise)' },
    negativeLabel: { en: 'Degradation', zh: '羞辱 (Degradation)' },
    description: {
      en: 'Measures preference for worship versus humiliation.',
      zh: '衡量对于崇拜赞美与羞辱贬低的情感偏好。'
    },
    positiveDesc: {
      en: 'You are motivated by adoration, worship, and elevating your partner.',
      zh: '你的动力来自于爱慕、崇拜以及提升伴侣的地位。'
    },
    negativeDesc: {
      en: 'You find eroticism in being objectified, used, or verbally lowered.',
      zh: '你在被物化、被使用或言语贬低中发现独特的情色张力。'
    }
  }
];

export const KINK_CHARACTERS: KinkCharacter[] = [
  { minScore: -1000, maxScore: -40, name: 'Bambi', percentile: '0.01th', description: { en: 'Pure innocence.', zh: '纯真无邪 (Bambi)' } },
  { minScore: -40, maxScore: -20, name: 'Samwise Gamgee', percentile: '0.03th', description: { en: 'Loyal and wholesome.', zh: '忠诚而健康 (Samwise Gamgee)' } },
  { minScore: -20, maxScore: 0, name: 'Captain America', percentile: '0.5th', description: { en: 'The standard of virtue.', zh: '美德的标杆 (Captain America)' } },
  { minScore: 0, maxScore: 10, name: 'Mother Theresa', percentile: '2nd', description: { en: 'Selfless and pure.', zh: '无私与纯洁 (Mother Theresa)' } },
  { minScore: 10, maxScore: 20, name: 'Harry Potter', percentile: '4th', description: { en: 'Curious but mild.', zh: '好奇但温和 (Harry Potter)' } },
  { minScore: 20, maxScore: 30, name: 'Jesus', percentile: '5th', description: { en: 'Transcendent.', zh: '超凡脱俗 (Jesus)' } },
  { minScore: 30, maxScore: 40, name: 'Barney the Dinosaur', percentile: '7th', description: { en: 'Love and hugs.', zh: '爱与拥抱 (Barney)' } },
  { minScore: 40, maxScore: 50, name: 'Goku', percentile: '10th', description: { en: 'Pure of heart, strong of will.', zh: '赤子之心 (Goku)' } },
  { minScore: 50, maxScore: 60, name: 'Queen Elizabeth II', percentile: '13th', description: { en: 'Traditional and reserved.', zh: '传统与矜持 (Queen Elizabeth II)' } },
  { minScore: 60, maxScore: 70, name: 'Olaf', percentile: '17th', description: { en: 'Warm hugs only.', zh: '只喜欢温暖的拥抱 (Olaf)' } },
  { minScore: 70, maxScore: 80, name: 'Michael Scott', percentile: '19th', description: { en: 'Awkwardly trying.', zh: '笨拙的尝试 (Michael Scott)' } },
  { minScore: 80, maxScore: 90, name: 'Spongebob', percentile: '21st', description: { en: 'Enthusiastic and porous.', zh: '热情多孔 (Spongebob)' } },
  { minScore: 90, maxScore: 100, name: 'Thanos', percentile: '25th', description: { en: 'Balanced, as all things should be.', zh: '平衡之道 (Thanos)' } },
  { minScore: 100, maxScore: 110, name: 'Santa Claus', percentile: '27th', description: { en: 'Jolly and giving.', zh: '快乐的给予者 (Santa Claus)' } },
  { minScore: 110, maxScore: 120, name: 'Darth Vader', percentile: '30th', description: { en: 'Deep breathing and control.', zh: '深呼吸与控制 (Darth Vader)' } },
  { minScore: 120, maxScore: 130, name: 'Ghandi', percentile: '33rd', description: { en: 'Passive resistance.', zh: '非暴力抵抗 (Ghandi)' } },
  { minScore: 130, maxScore: 140, name: 'Barbie', percentile: '35th', description: { en: 'Plastic perfection.', zh: '完美的塑胶 (Barbie)' } },
  { minScore: 140, maxScore: 150, name: 'Alice in Wonderland', percentile: '37th', description: { en: 'Curiouser and curiouser.', zh: '越发好奇 (Alice)' } },
  { minScore: 150, maxScore: 160, name: 'Rapunzel', percentile: '39th', description: { en: 'Tied up in knots.', zh: '纠结缠绕 (Rapunzel)' } },
  { minScore: 160, maxScore: 170, name: 'Chewbacca', percentile: '41st', description: { en: 'Hairy and loyal.', zh: '毛茸茸的忠诚 (Chewbacca)' } },
  { minScore: 170, maxScore: 180, name: 'Wonder Woman', percentile: '43rd', description: { en: 'Ropes of truth.', zh: '真言套索 (Wonder Woman)' } },
  { minScore: 180, maxScore: 190, name: 'Lucy (I Love Lucy)', percentile: '45th', description: { en: 'Some ’splaining to do.', zh: '有些事需要解释 (Lucy)' } },
  { minScore: 190, maxScore: 200, name: 'Charlie Chaplin', percentile: '47th', description: { en: 'Silent but expressive.', zh: '无声但富有表现力 (Charlie Chaplin)' } },
  { minScore: 200, maxScore: 210, name: 'Hitler', percentile: '50th', description: { en: 'Ideally, we don\'t talk about this one.', zh: '平均值 (Hitler)' } },
  { minScore: 210, maxScore: 220, name: 'Batman', percentile: '52nd', description: { en: 'Dark knight in latex.', zh: '乳胶黑暗骑士 (Batman)' } },
  { minScore: 220, maxScore: 230, name: 'Prince Humperdinck', percentile: '53rd', description: { en: 'To the pain.', zh: '直到痛苦 (Prince Humperdinck)' } },
  { minScore: 230, maxScore: 240, name: 'Belle', percentile: '56th', description: { en: 'Taming the beast.', zh: '驯服野兽 (Belle)' } },
  { minScore: 240, maxScore: 260, name: 'Voldemort', percentile: '57th', description: { en: 'He who must not be named.', zh: '不可提及之人 (Voldemort)' } },
  { minScore: 260, maxScore: 280, name: 'James Bond', percentile: '63rd', description: { en: 'Shaken, not stirred.', zh: '摇匀，不要搅拌 (James Bond)' } },
  { minScore: 280, maxScore: 300, name: 'Han Solo', percentile: '65th', description: { en: 'Scruffy looking nerf herder.', zh: '邋遢的牧人 (Han Solo)' } },
  { minScore: 300, maxScore: 320, name: 'Gollum', percentile: '67th', description: { en: 'My precious.', zh: '我的宝贝 (Gollum)' } },
  { minScore: 320, maxScore: 340, name: 'Tarzan', percentile: '68th', description: { en: 'Wild and primal.', zh: '原始野性 (Tarzan)' } },
  { minScore: 340, maxScore: 360, name: 'Donald Trump', percentile: '71st', description: { en: 'The best words.', zh: '最棒的词汇 (Donald Trump)' } },
  { minScore: 360, maxScore: 380, name: 'Marilyn Monroe', percentile: '73rd', description: { en: 'Some like it hot.', zh: '热情似火 (Marilyn Monroe)' } },
  { minScore: 380, maxScore: 400, name: 'Bugs Bunny', percentile: '74th', description: { en: 'What’s up, Doc?', zh: '出什么事了，大夫？ (Bugs Bunny)' } },
  { minScore: 400, maxScore: 420, name: 'Eric Cartman', percentile: '76th', description: { en: 'Respect my authoritah!', zh: '尊重我的权威！ (Eric Cartman)' } },
  { minScore: 420, maxScore: 440, name: 'The Grinch', percentile: '78th', description: { en: 'Naughty list champion.', zh: '淘气榜冠军 (The Grinch)' } },
  { minScore: 440, maxScore: 460, name: 'Genie', percentile: '79th', description: { en: 'Phenomenal cosmic power.', zh: '惊人的宇宙力量 (Genie)' } },
  { minScore: 460, maxScore: 480, name: 'Sherlock Holmes', percentile: '81st', description: { en: 'High functioning sociopath.', zh: '高功能反社会 (Sherlock Holmes)' } },
  { minScore: 480, maxScore: 500, name: 'Bowser', percentile: '83rd', description: { en: 'Kidnapping royalty.', zh: '绑架皇室 (Bowser)' } },
  { minScore: 500, maxScore: 550, name: 'House', percentile: '84th', description: { en: 'It’s never lupus.', zh: '绝不是狼疮 (House)' } },
  { minScore: 550, maxScore: 600, name: 'Michael Jackson', percentile: '86th', description: { en: 'Smooth criminal.', zh: '犯罪高手 (Michael Jackson)' } },
  { minScore: 600, maxScore: 650, name: 'Jabba the Hutt', percentile: '88th', description: { en: 'Bring me Solo.', zh: '把索罗带给我 (Jabba the Hutt)' } },
  { minScore: 650, maxScore: 700, name: 'The Joker', percentile: '90th', description: { en: 'Agent of chaos.', zh: '混乱代理人 (The Joker)' } },
  { minScore: 700, maxScore: 800, name: 'Hannibal Lecter', percentile: '93rd', description: { en: 'A distinct taste.', zh: '独特的品味 (Hannibal Lecter)' } },
  { minScore: 800, maxScore: 900, name: 'Catwoman', percentile: '94th', description: { en: 'Whips and leather.', zh: '皮鞭与皮革 (Catwoman)' } },
  { minScore: 900, maxScore: 1000, name: 'Deadpool', percentile: '95th', description: { en: 'Maximum effort.', zh: '最大努力 (Deadpool)' } },
  { minScore: 1000, maxScore: 1200, name: 'Willy Wonka', percentile: '96th', description: { en: 'A world of pure imagination.', zh: '纯粹的想象世界 (Willy Wonka)' } },
  { minScore: 1200, maxScore: 10000, name: 'The Void', percentile: '99th+', description: { en: 'Beyond comprehension.', zh: '无法理解的深渊 (The Void)' } }
];

export const QUESTIONS: Question[] = [
  // --- EXISTING BASE QUESTIONS (1-20) ---
  {
    id: 'q1',
    text: {
      en: 'I find a deep sense of calm when I do exactly as I am told.',
      zh: '当我完全按照指令行事时，我感到一种深深的平静。'
    },
    weights: { dom_sub: -1.0 }
  },
  {
    id: 'q2',
    text: {
      en: 'Seeing someone else in a vulnerable position excites me.',
      zh: '看到他人处于脆弱无助的状态会让我感到兴奋。'
    },
    weights: { dom_sub: 0.5, sad_mas: 0.5 }
  },
  {
    id: 'q3',
    text: {
      en: 'I enjoy being the object of everyone\'s gaze.',
      zh: '我享受成为所有人目光的焦点。'
    },
    weights: { voy_exh: 1.0 }
  },
  {
    id: 'q4',
    text: {
      en: 'Pain, when applied correctly, feels like a higher form of pleasure.',
      zh: '如果施加得当，痛感对我来说是一种更高级的快感。'
    },
    weights: { sad_mas: -1.0 }
  },
  {
    id: 'q5',
    text: {
      en: 'I prefer to decide what my partner wears or how they act.',
      zh: '我喜欢决定伴侣的穿着或行为举止。'
    },
    weights: { dom_sub: 1.0 }
  },
  {
    id: 'q6',
    text: {
      en: 'I feel most valuable when I am being praised for my service.',
      zh: '当我的服务受到赞赏时，我感到自己最有价值。'
    },
    weights: { deg_pra: 1.0, dom_sub: -0.2 }
  },
  {
    id: 'q7',
    text: {
      en: 'Being verbally humiliated or treated like an object is a turn-on.',
      zh: '被言语羞辱或像物品一样被对待让我感到兴奋。'
    },
    weights: { deg_pra: -1.0 }
  },
  {
    id: 'q8',
    text: {
      en: 'I like to watch intimate moments without participating directly.',
      zh: '我喜欢旁观亲密时刻而不直接参与其中。'
    },
    weights: { voy_exh: -1.0 }
  },
  {
    id: 'q9',
    text: {
      en: 'The sound of a whip or impact on skin is music to my ears.',
      zh: '鞭打或撞击皮肤的声音对我来说如同音乐般悦耳。'
    },
    weights: { sad_mas: 0.8 }
  },
  {
    id: 'q10',
    text: {
      en: 'I want to be completely exposed and vulnerable before others.',
      zh: '我渴望在他人面前彻底暴露，毫无防备。'
    },
    weights: { voy_exh: 0.5, dom_sub: -0.5 }
  },
  {
    id: 'q11',
    text: {
      en: 'I enjoy worshipping my partner like a deity.',
      zh: '我喜欢像崇拜神祗一样崇拜我的伴侣。'
    },
    weights: { deg_pra: 1.0, dom_sub: -0.5 }
  },
  {
    id: 'q12',
    text: {
      en: 'I feel powerful when I deny my partner something they want.',
      zh: '当我拒绝给予伴侣他们想要的东西时，我感到充满力量。'
    },
    weights: { dom_sub: 0.8, sad_mas: 0.3 }
  },
  {
    id: 'q13',
    text: {
      en: 'I fantasize about being tied up and unable to move.',
      zh: '我幻想被束缚住，完全无法动弹。'
    },
    weights: { dom_sub: -0.8, sad_mas: -0.2 }
  },
  {
    id: 'q14',
    text: {
      en: 'Leaving visible marks on my partner creates a sense of ownership.',
      zh: '在伴侣身上留下可见的痕迹让我有一种占有感。'
    },
    weights: { dom_sub: 0.6, sad_mas: 0.6 }
  },
  {
    id: 'q15',
    text: {
      en: 'I would enjoy engaging in intimacy while strangers watched.',
      zh: '如果有陌生人旁观，我会更享受亲密行为。'
    },
    weights: { voy_exh: 1.0 }
  },
  {
    id: 'q16',
    text: {
      en: 'The thought of being forced to do something shameful excites me.',
      zh: '想到被迫做一些羞耻的事情，我会感到兴奋。'
    },
    weights: { deg_pra: -0.8, dom_sub: -0.5 }
  },
  {
    id: 'q17',
    text: {
      en: 'I enjoy hearing my partner beg for permission.',
      zh: '我喜欢听伴侣乞求许可。'
    },
    weights: { dom_sub: 1.0 }
  },
  {
    id: 'q18',
    text: {
      en: 'I want to be used purely for someone else\'s pleasure.',
      zh: '我渴望被当作纯粹的工具，仅为他人的快乐而存在。'
    },
    weights: { deg_pra: -0.6, dom_sub: -0.8 }
  },
  {
    id: 'q19',
    text: {
      en: 'Capturing videos or photos of our intimacy is essential for me.',
      zh: '拍摄我们亲密时刻的视频或照片对我来说是必不可少的。'
    },
    weights: { voy_exh: 0.7 }
  },
  {
    id: 'q20',
    text: {
      en: 'I feel a rush when my partner cries out in intensity.',
      zh: '当伴侣因强烈的刺激而尖叫时，我会感到一阵快感。'
    },
    weights: { sad_mas: 0.9 }
  },

  // --- EXTENDED QUESTIONS (21-64) ---
  
  // Power & Protocol
  {
    id: 'q21',
    text: {
      en: 'I enjoy establishing strict rules and punishing any deviation.',
      zh: '我喜欢制定严格的规则，并惩罚任何违规行为。'
    },
    weights: { dom_sub: 1.0, sad_mas: 0.4 }
  },
  {
    id: 'q22',
    text: {
      en: 'Kneeling before someone makes me feel safe and secure.',
      zh: '在某人面前下跪让我感到安全和踏实。'
    },
    weights: { dom_sub: -1.0 }
  },
  {
    id: 'q23',
    text: {
      en: 'I want complete control over my partner’s orgasms.',
      zh: '我想要完全控制伴侣的高潮。'
    },
    weights: { dom_sub: 1.0, sad_mas: 0.2 }
  },
  {
    id: 'q24',
    text: {
      en: 'Being denied release for a long period builds intense desire in me.',
      zh: '被长时间剥夺高潮会让我产生强烈的渴望。'
    },
    weights: { dom_sub: -0.8, sad_mas: -0.3 }
  },
  {
    id: 'q25',
    text: {
      en: 'I fantasize about being owned, labeled, or branded.',
      zh: '我幻想被拥有、被标记或被烙印。'
    },
    weights: { dom_sub: -1.0, deg_pra: -0.5 }
  },
  {
    id: 'q26',
    text: {
      en: 'I prefer managing all financial and lifestyle decisions for my partner.',
      zh: '我倾向于管理伴侣的所有财务和生活决策。'
    },
    weights: { dom_sub: 0.9 }
  },

  // Sensation & Intensity
  {
    id: 'q27',
    text: {
      en: 'The sensation of hot wax or ice on skin is thrilling.',
      zh: '热蜡或冰块接触皮肤的感觉让我兴奋不已。'
    },
    weights: { sad_mas: -0.6 } // Leans masochistic/sensory receiving
  },
  {
    id: 'q28',
    text: {
      en: 'I enjoy using sensory deprivation (blindfolds, hoods) on my partner.',
      zh: '我喜欢对伴侣使用感官剥夺手段（如眼罩、头套）。'
    },
    weights: { dom_sub: 0.5, sad_mas: 0.5 }
  },
  {
    id: 'q29',
    text: {
      en: 'I like being bitten or scratched during intimacy.',
      zh: '我喜欢在亲密行为中被咬或被抓。'
    },
    weights: { sad_mas: -0.7 }
  },
  {
    id: 'q30',
    text: {
      en: 'Inflicting sharp, stinging pain is a turn-on for me.',
      zh: '施加尖锐、刺痛的感觉让我性奋。'
    },
    weights: { sad_mas: 1.0 }
  },
  {
    id: 'q31',
    text: {
      en: 'I enjoy the feeling of breathlessness or restricted breathing.',
      zh: '我享受窒息感或呼吸受限的感觉。'
    },
    weights: { sad_mas: -0.8, dom_sub: -0.4 }
  },
  {
    id: 'q32',
    text: {
      en: 'Seeing fear or apprehension in my partner’s eyes excites me.',
      zh: '看到伴侣眼中的恐惧或不安让我感到兴奋。'
    },
    weights: { sad_mas: 0.9, dom_sub: 0.7 }
  },

  // Visual & Public
  {
    id: 'q33',
    text: {
      en: 'Watching myself in a mirror during sex heightens the experience.',
      zh: '在性爱中通过镜子观察自己会增强体验。'
    },
    weights: { voy_exh: 0.6 }
  },
  {
    id: 'q34',
    text: {
      en: 'I get aroused by the risk of being caught in a public place.',
      zh: '在公共场所可能被发现的风险让我兴奋。'
    },
    weights: { voy_exh: 0.8 }
  },
  {
    id: 'q35',
    text: {
      en: 'I want to watch my partner have sex with someone else.',
      zh: '我想看我的伴侣和别人做爱。'
    },
    weights: { voy_exh: -1.0, deg_pra: -0.3 } // Voyeur + potentially cuck/deg
  },
  {
    id: 'q36',
    text: {
      en: 'I enjoy displaying my body or genitals to strangers online.',
      zh: '我喜欢在网上向陌生人展示我的身体或生殖器。'
    },
    weights: { voy_exh: 1.0 }
  },
  {
    id: 'q37',
    text: {
      en: 'I prefer to stay fully clothed while my partner is naked.',
      zh: '我更喜欢在伴侣裸体时保持衣着整齐。'
    },
    weights: { voy_exh: -0.4, dom_sub: 0.4 }
  },

  // Dignity & Roleplay
  {
    id: 'q38',
    text: {
      en: 'I enjoy acting like a pet or animal (e.g., wearing a collar, barking).',
      zh: '我喜欢扮演宠物或动物（如戴项圈、吠叫）。'
    },
    weights: { deg_pra: -0.9, dom_sub: -0.6 }
  },
  {
    id: 'q39',
    text: {
      en: 'I like treating my partner as furniture (e.g., a footrest).',
      zh: '我喜欢把伴侣当作家具使用（如脚垫）。'
    },
    weights: { deg_pra: -1.0, dom_sub: 0.8 } // Negative deg_pra means Degradation focus
  },
  {
    id: 'q40',
    text: {
      en: 'Being called degrading names (e.g., slut, pig, trash) arouses me.',
      zh: '被称呼侮辱性的名字（如荡妇、猪、垃圾）让我兴奋。'
    },
    weights: { deg_pra: -1.0 }
  },
  {
    id: 'q41',
    text: {
      en: 'I find deep satisfaction in kissing or licking my partner’s feet.',
      zh: '亲吻或舔舐伴侣的脚让我感到深深的满足。'
    },
    weights: { deg_pra: 1.0, dom_sub: -0.7 } // Praise/Worship focus
  },
  {
    id: 'q42',
    text: {
      en: 'I want to force my partner to wear embarrassing clothing.',
      zh: '我想强迫伴侣穿上令人尴尬的衣服。'
    },
    weights: { dom_sub: 0.7, deg_pra: -0.6 }
  },

  // Deep Psychology / Mixed
  {
    id: 'q43',
    text: {
      en: 'I enjoy the psychological aspect of breaking someone’s will.',
      zh: '我享受摧毁某人意志的心理过程。'
    },
    weights: { dom_sub: 1.0, sad_mas: 0.5 }
  },
  {
    id: 'q44',
    text: {
      en: 'Being physically restrained calms my mind completely.',
      zh: '身体被束缚让我内心完全平静。'
    },
    weights: { dom_sub: -0.9 }
  },
  {
    id: 'q45',
    text: {
      en: 'I like using medical equipment or clinical settings for play.',
      zh: '我喜欢使用医疗设备或在诊所场景中进行游戏。'
    },
    weights: { sad_mas: 0.6 }
  },
  {
    id: 'q46',
    text: {
      en: 'The idea of being "used" and then discarded is appealing.',
      zh: '被“使用”然后被抛弃的想法很吸引我。'
    },
    weights: { deg_pra: -0.8, dom_sub: -0.6 }
  },
  {
    id: 'q47',
    text: {
      en: 'I enjoy giving detailed reports of my day to a superior.',
      zh: '我喜欢向上级详细汇报我的一天。'
    },
    weights: { dom_sub: -0.7 }
  },
  {
    id: 'q48',
    text: {
      en: 'I want to control when, where, and how my partner speaks.',
      zh: '我想控制伴侣说话的时间、地点和方式。'
    },
    weights: { dom_sub: 1.0 }
  },
  {
    id: 'q49',
    text: {
      en: 'Hearing my partner whimper in pain is better than hearing them moan.',
      zh: '听到伴侣痛苦的呜咽比听到呻吟更让我享受。'
    },
    weights: { sad_mas: 1.0 }
  },
  {
    id: 'q50',
    text: {
      en: 'I fantasize about being hypnotized or mind-controlled.',
      zh: '我幻想被催眠或精神控制。'
    },
    weights: { dom_sub: -1.0 }
  },
  {
    id: 'q51',
    text: {
      en: 'I enjoy tasks that require endurance and standing still for hours.',
      zh: '我喜欢需要耐力和长时间站立不动的任务。'
    },
    weights: { sad_mas: -0.5, dom_sub: -0.5 }
  },
  {
    id: 'q52',
    text: {
      en: 'I want to be inspected or examined thoroughly.',
      zh: '我想被彻底地检查或体检。'
    },
    weights: { dom_sub: -0.6, deg_pra: -0.3 }
  },
  {
    id: 'q53',
    text: {
      en: 'I get pleasure from ignoring my partner’s sexual needs.',
      zh: '忽视伴侣的性需求让我获得快感。'
    },
    weights: { sad_mas: 0.4, dom_sub: 0.7 }
  },
  {
    id: 'q54',
    text: {
      en: 'I like wearing a collar or leash in private.',
      zh: '我喜欢在私下佩戴项圈或牵引绳。'
    },
    weights: { dom_sub: -0.8, deg_pra: -0.4 }
  },
  {
    id: 'q55',
    text: {
      en: 'The thought of selling my body or services excites me.',
      zh: '出卖身体或服务的想法让我兴奋。'
    },
    weights: { deg_pra: -0.7, voy_exh: 0.3 }
  },
  {
    id: 'q56',
    text: {
      en: 'I prefer to be the one taking photos rather than being in them.',
      zh: '我更喜欢做拍照的人，而不是被拍的人。'
    },
    weights: { voy_exh: -0.8 } // Voyeur
  },
  {
    id: 'q57',
    text: {
      en: 'I enjoy cleaning or serving my partner in domestic tasks.',
      zh: '我喜欢在家务中清洁或侍奉我的伴侣。'
    },
    weights: { dom_sub: -0.6, deg_pra: 0.4 } // Service Oriented
  },
  {
    id: 'q58',
    text: {
      en: 'I want to be disciplined with a cane or crop when I misbehave.',
      zh: '当我行为不端时，我想被藤条或马鞭惩罚。'
    },
    weights: { dom_sub: -0.7, sad_mas: -0.7 }
  },
  {
    id: 'q59',
    text: {
      en: 'I enjoy engaging in sexual acts while others are in the next room.',
      zh: '我喜欢在隔壁有人的情况下进行性行为。'
    },
    weights: { voy_exh: 0.6 }
  },
  {
    id: 'q60',
    text: {
      en: 'I feel a thrill when my partner touches others affectionately.',
      zh: '当伴侣深情地触摸他人时，我感到一种颤栗。'
    },
    weights: { voy_exh: -0.5, sad_mas: -0.3 } // Cuck/Mas/Voy mix
  },
  {
    id: 'q61',
    text: {
      en: 'I like to restrict my partner’s movement completely.',
      zh: '我喜欢完全限制伴侣的行动。'
    },
    weights: { dom_sub: 1.0 }
  },
  {
    id: 'q62',
    text: {
      en: 'I enjoy being gagged and unable to speak.',
      zh: '我喜欢被口球塞住，无法说话。'
    },
    weights: { dom_sub: -0.8, sad_mas: -0.3 }
  },
  {
    id: 'q63',
    text: {
      en: 'I get aroused by the sound of my partner being pleasured by others.',
      zh: '听到伴侣被他人取悦的声音让我兴奋。'
    },
    weights: { voy_exh: -0.9 }
  },
  {
    id: 'q64',
    text: {
      en: 'I want to be kept in a cage or small space.',
      zh: '我想被关在笼子或狭小的空间里。'
    },
    weights: { dom_sub: -0.9, deg_pra: -0.6 }
  }
];
