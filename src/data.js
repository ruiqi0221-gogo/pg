var DIMENSIONS = {
  outward: "人群充电",
  inward: "独处回血",
  expressive: "即时表达",
  delayed: "延迟消化",
  attached: "情感依恋",
  independent: "自我空间",
  ordered: "秩序掌控",
  improvising: "即兴流动",
  sensitive: "高敏捕捉",
  resilient: "高复原力",
  past: "回望过去",
  future: "面向未来"
};

var AXES = {
  energy: ["outward", "inward"],
  emotion: ["expressive", "delayed"],
  relation: ["attached", "independent"],
  strategy: ["ordered", "improvising"],
  sensitivity: ["sensitive", "resilient"],
  time: ["past", "future"]
};

var QUESTIONS = [
  {
    id: "q01",
    text: "聚会结束后，你最像哪种状态？",
    options: [
      { id: "a", text: "还想续一摊，气氛刚刚热起来。", scores: ["outward", "expressive", "improvising"] },
      { id: "b", text: "回家路上才开始回味刚才的某句话。", scores: ["inward", "delayed", "sensitive"] },
      { id: "c", text: "很满足，但需要一个人安静回血。", scores: ["inward", "delayed", "ordered"] },
      { id: "d", text: "看情况，谁有趣就继续，没气氛就回家。", scores: ["outward", "independent", "improvising"] }
    ]
  },
  {
    id: "q02",
    text: "你更容易被哪种歌词气质击中？",
    options: [
      { id: "a", text: "时间、成长、后来才懂。", scores: ["delayed", "ordered", "future"] },
      { id: "b", text: "旧人、离开、体面但没放下。", scores: ["attached", "sensitive", "past"] },
      { id: "c", text: "自由、出走、不想被安排。", scores: ["independent", "improvising", "future"] },
      { id: "d", text: "当下、重启、今天先过好。", scores: ["resilient", "expressive", "future"] }
    ]
  },
  {
    id: "q03",
    text: "面对喜欢的人，你通常会？",
    options: [
      { id: "a", text: "直接释放信号，希望对方接得住。", scores: ["expressive", "attached", "sensitive"] },
      { id: "b", text: "先观察很久，确认安全才靠近。", scores: ["inward", "delayed", "ordered"] },
      { id: "c", text: "自然相处，不想太早定义关系。", scores: ["independent", "improvising", "resilient"] },
      { id: "d", text: "表面轻松，心里已经排练很多遍。", scores: ["outward", "delayed", "sensitive"] }
    ]
  },
  {
    id: "q04",
    text: "朋友说你最近不像自己，你第一反应是？",
    options: [
      { id: "a", text: "立刻聊聊，顺便把情绪倒出来。", scores: ["expressive", "attached", "outward"] },
      { id: "b", text: "先说没事，之后一个人慢慢想。", scores: ["delayed", "inward", "sensitive"] },
      { id: "c", text: "觉得状态不好也会过去，先照常生活。", scores: ["resilient", "future", "independent"] },
      { id: "d", text: "开玩笑带过，不想让场面太重。", scores: ["outward", "delayed", "independent"] }
    ]
  },
  {
    id: "q05",
    text: "做重要决定时，你更相信？",
    options: [
      { id: "a", text: "规划、风险和可控性。", scores: ["ordered", "delayed", "future"] },
      { id: "b", text: "直觉、时机和当下的心跳。", scores: ["improvising", "expressive", "sensitive"] },
      { id: "c", text: "自己是否还能保持自由。", scores: ["independent", "improvising", "future"] },
      { id: "d", text: "这件事会不会伤到重要的人。", scores: ["attached", "sensitive", "past"] }
    ]
  },
  {
    id: "q06",
    text: "你最怕别人误会你什么？",
    options: [
      { id: "a", text: "以为我不在乎。", scores: ["attached", "delayed", "sensitive"] },
      { id: "b", text: "以为我只是爱演。", scores: ["outward", "expressive", "sensitive"] },
      { id: "c", text: "以为我冷漠，其实我只是需要空间。", scores: ["independent", "inward", "delayed"] },
      { id: "d", text: "以为我很稳定，所以不需要被照顾。", scores: ["ordered", "delayed", "sensitive"] }
    ]
  },
  {
    id: "q07",
    text: "如果人生突然空出一个月，你会？",
    options: [
      { id: "a", text: "去旅行，或者换个城市待一阵。", scores: ["independent", "improvising", "future"] },
      { id: "b", text: "整理生活，把欠自己的秩序补回来。", scores: ["ordered", "inward", "future"] },
      { id: "c", text: "找朋友、看演出，把日子过热闹。", scores: ["outward", "expressive", "resilient"] },
      { id: "d", text: "重听旧歌，顺便想清楚一些人和事。", scores: ["inward", "past", "sensitive"] }
    ]
  },
  {
    id: "q08",
    text: "你处理失落的方式是？",
    options: [
      { id: "a", text: "找人聊，讲出来就松一点。", scores: ["expressive", "attached", "outward"] },
      { id: "b", text: "不太讲，但会反复想。", scores: ["delayed", "inward", "past"] },
      { id: "c", text: "先做事，把自己拉回现实。", scores: ["ordered", "resilient", "future"] },
      { id: "d", text: "找点新的刺激，把情绪换个频道。", scores: ["improvising", "outward", "resilient"] }
    ]
  },
  {
    id: "q09",
    text: "你心中理想的亲密关系更像？",
    options: [
      { id: "a", text: "彼此懂得很多没说出口的事。", scores: ["attached", "sensitive", "delayed"] },
      { id: "b", text: "各自独立，但愿意并肩。", scores: ["independent", "ordered", "future"] },
      { id: "c", text: "有火花、有回应、有鲜明存在感。", scores: ["expressive", "outward", "attached"] },
      { id: "d", text: "不必解释太多，但气氛和节奏对。", scores: ["improvising", "inward", "sensitive"] }
    ]
  },
  {
    id: "q10",
    text: "被压力推着走时，你会变成？",
    options: [
      { id: "a", text: "更自律，甚至有点过度紧绷。", scores: ["ordered", "delayed", "sensitive"] },
      { id: "b", text: "更沉默，等自己慢慢恢复。", scores: ["inward", "delayed", "resilient"] },
      { id: "c", text: "更想逃离，换个地方重新呼吸。", scores: ["independent", "improvising", "future"] },
      { id: "d", text: "更夸张地表达，至少不要闷死。", scores: ["outward", "expressive", "sensitive"] }
    ]
  },
  {
    id: "q11",
    text: "你更欣赏哪种成熟？",
    options: [
      { id: "a", text: "吃过苦以后，仍然愿意温和。", scores: ["resilient", "delayed", "future"] },
      { id: "b", text: "明明很想要，却知道不能强求。", scores: ["attached", "ordered", "past"] },
      { id: "c", text: "被世界催促，仍然保留自己的路线。", scores: ["independent", "improvising", "future"] },
      { id: "d", text: "看穿场面，但还能把场面经营好。", scores: ["outward", "ordered", "sensitive"] }
    ]
  },
  {
    id: "q12",
    text: "当别人夸你“很懂事”时，你会？",
    options: [
      { id: "a", text: "有点累，因为那不一定是夸奖。", scores: ["ordered", "delayed", "sensitive"] },
      { id: "b", text: "觉得还好，能处理好事情也是能力。", scores: ["ordered", "resilient", "future"] },
      { id: "c", text: "想反问：那我不懂事的时候呢？", scores: ["expressive", "attached", "sensitive"] },
      { id: "d", text: "笑一下，不想把话题变沉重。", scores: ["outward", "delayed", "independent"] }
    ]
  },
  {
    id: "q13",
    text: "你和旧关系的相处方式更像？",
    options: [
      { id: "a", text: "不常联系，但某些瞬间还是会想起。", scores: ["past", "delayed", "attached"] },
      { id: "b", text: "过去就过去，重要的是下一步。", scores: ["future", "resilient", "independent"] },
      { id: "c", text: "如果还能好好说话，我愿意留一点体面。", scores: ["ordered", "attached", "sensitive"] },
      { id: "d", text: "不一定留恋人，但留恋当时的自己。", scores: ["inward", "past", "sensitive"] }
    ]
  },
  {
    id: "q14",
    text: "你在一群人里通常负责？",
    options: [
      { id: "a", text: "把气氛点起来。", scores: ["outward", "expressive", "resilient"] },
      { id: "b", text: "观察谁不自在，然后悄悄照顾。", scores: ["sensitive", "attached", "inward"] },
      { id: "c", text: "控节奏、做安排、保证别出问题。", scores: ["ordered", "outward", "future"] },
      { id: "d", text: "找到舒服的小角落，只和对的人聊。", scores: ["inward", "independent", "sensitive"] }
    ]
  },
  {
    id: "q15",
    text: "你最不喜欢哪种状态？",
    options: [
      { id: "a", text: "被固定成某种人设。", scores: ["independent", "improvising", "future"] },
      { id: "b", text: "情绪无人回应。", scores: ["expressive", "attached", "sensitive"] },
      { id: "c", text: "时间被浪费，事情失控。", scores: ["ordered", "delayed", "sensitive"] },
      { id: "d", text: "明明还在意，却只能装作没事。", scores: ["attached", "past", "sensitive"] }
    ]
  },
  {
    id: "q16",
    text: "你更像哪种听歌习惯？",
    options: [
      { id: "a", text: "单曲循环，直到把某种情绪听完。", scores: ["inward", "delayed", "sensitive"] },
      { id: "b", text: "按场景切歌，走路、工作、夜晚都不一样。", scores: ["ordered", "independent", "future"] },
      { id: "c", text: "喜欢现场版，气氛和人声反应很重要。", scores: ["outward", "expressive", "attached"] },
      { id: "d", text: "随机播放，撞上哪首算哪首。", scores: ["improvising", "resilient", "future"] }
    ]
  },
  {
    id: "q17",
    text: "如果你要道歉，你更可能？",
    options: [
      { id: "a", text: "很认真地讲清楚前因后果。", scores: ["ordered", "attached", "delayed"] },
      { id: "b", text: "先用行动补偿，话不一定很多。", scores: ["delayed", "ordered", "attached"] },
      { id: "c", text: "直接说，对不起就是对不起。", scores: ["expressive", "resilient", "future"] },
      { id: "d", text: "需要一点时间，等自己真的想明白。", scores: ["inward", "delayed", "sensitive"] }
    ]
  },
  {
    id: "q18",
    text: "你最容易在哪个瞬间破防？",
    options: [
      { id: "a", text: "别人记得你随口说过的小事。", scores: ["attached", "sensitive", "past"] },
      { id: "b", text: "努力很久的事情终于有结果。", scores: ["ordered", "delayed", "future"] },
      { id: "c", text: "一个普通今天突然变得有希望。", scores: ["resilient", "expressive", "future"] },
      { id: "d", text: "夜里某个气氛对了，很多话不用说。", scores: ["inward", "improvising", "sensitive"] }
    ]
  },
  {
    id: "q19",
    text: "别人眼中的你和真实的你，差距在于？",
    options: [
      { id: "a", text: "他们觉得我自由，其实我也会害怕。", scores: ["independent", "improvising", "sensitive"] },
      { id: "b", text: "他们觉得我成熟，其实我只是习惯忍住。", scores: ["ordered", "delayed", "attached"] },
      { id: "c", text: "他们觉得我热闹，其实我很需要被认真看见。", scores: ["outward", "expressive", "sensitive"] },
      { id: "d", text: "他们觉得我放下了，其实只是体面。", scores: ["past", "delayed", "attached"] }
    ]
  },
  {
    id: "q20",
    text: "测完这个题，你最希望结果给你什么？",
    options: [
      { id: "a", text: "一个准确到有点好笑的标签。", scores: ["outward", "expressive", "resilient"] },
      { id: "b", text: "一段能解释我的人格分析。", scores: ["inward", "ordered", "sensitive"] },
      { id: "c", text: "一首适合现在的歌。", scores: ["attached", "past", "sensitive"] },
      { id: "d", text: "一个重新开始的理由。", scores: ["future", "resilient", "independent"] }
    ]
  }
];

var RESULTS = [
  {
    id: "grape-ripens",
    title: "《葡萄成熟时》型",
    keywords: ["慢热", "后劲", "耐心", "韧性"],
    lyricImage: "把没等到的答案交给时间，等苦涩慢慢变成后来的懂得。",
    personality: "你很少急着给人生下结论。你相信很多事情需要时间，喜欢在沉淀之后再确认自己的答案。",
    relationship: "你不是最热烈的那种人，但你会留下来，会记得，也会慢慢把在意变成行动。",
    blindSpot: "你有时会把“再等等”误认为成熟，其实只是还没准备好面对。",
    target: ["inward", "delayed", "attached", "ordered", "sensitive", "future"],
    shareText: "我是《葡萄成熟时》型：慢一点熟，但很难被替代。"
  },
  {
    id: "people-come-and-go",
    title: "《人来人往》型",
    keywords: ["体面", "怀旧", "关系敏感", "告别感"],
    lyricImage: "人群不断经过，真正留下来的，是某个位置空出来后的回声。",
    personality: "你很早就能察觉一段关系的变化。就算心里不舒服，也常常会把场面处理得好看。",
    relationship: "你重视关系里的分寸和余温。人可以走远，但那些细节会在你心里停很久。",
    blindSpot: "你容易把已经离开的人美化，给过去加太多滤镜。",
    target: ["inward", "delayed", "attached", "ordered", "sensitive", "past"],
    shareText: "我是《人来人往》型：人群会散，但空出来的位置我记得。"
  },
  {
    id: "tourbillon",
    title: "《陀飞轮》型",
    keywords: ["自律", "清醒", "时间焦虑", "责任感"],
    lyricImage: "把人生拧得很准，却发现越精密越像被时间推着走。",
    personality: "你很能扛事，也很擅长让自己保持运转。别人看到的是稳定，你自己感受到的可能是时间一直在追。",
    relationship: "你表达关心的方式偏实际：解决问题、承担责任、保持可靠。",
    blindSpot: "你容易把“有用”当成“被爱”，也容易把“没倒下”当成“没事”。",
    target: ["inward", "delayed", "independent", "ordered", "sensitive", "future"],
    shareText: "我是《陀飞轮》型：表面很稳，心里一直在赶时间。"
  },
  {
    id: "k-song-king-cantonese",
    title: "《K歌之王(粤)》型",
    keywords: ["表达型深情", "献唱感", "渴望回应", "自嘲"],
    lyricImage: "把真心唱得像玩笑，又希望某个人能听出里面不是玩笑。",
    personality: "你习惯用幽默、表演感或轻松语气包装认真。你不是没有真心，只是太怕真心落空，所以先把它唱成一首大家都能笑着听的歌。",
    relationship: "你想被某个具体的人听见。比起被全世界注意，你更在意那个人有没有听懂你藏在热闹里的认真。",
    blindSpot: "你可能把深情伪装得太熟练，导致对方真的以为你只是随口一唱。",
    target: ["outward", "expressive", "attached", "improvising", "sensitive", "past"],
    shareText: "我是《K歌之王(粤)》型：唱给所有人听，其实只等一个人懂。"
  },
  {
    id: "bicycle",
    title: "《单车》型",
    keywords: ["克制", "重情", "家庭感", "无声依恋"],
    lyricImage: "有些爱没有说出口，只藏在陪伴、沉默和很久以后才懂的细节里。",
    personality: "你容易被很小的照顾打动。比起热烈告白，你更相信那些没有被说出口、但确实发生过的陪伴。",
    relationship: "你不一定善于表达需求，但你会记得谁出现过、谁缺席过。",
    blindSpot: "你可能期待别人懂你没说出口的话，结果双方都委屈。",
    target: ["inward", "delayed", "attached", "ordered", "sensitive", "past"],
    shareText: "我是《单车》型：爱不常说，但会记很久。"
  },
  {
    id: "let-me-roam",
    title: "《任我行》型",
    keywords: ["自由", "自我路线", "反规训", "松弛感"],
    lyricImage: "就算世界有很多路线图，也还是想亲自走一段不被安排的路。",
    personality: "你不喜欢被安排成人生模板。你可以听建议，但最后一定要走一条自己认领的路。",
    relationship: "你可以很在乎一个人，但关系不能让你失去空气。",
    blindSpot: "你有时会把承诺误判成束缚，太快想逃。",
    target: ["outward", "expressive", "independent", "improvising", "resilient", "future"],
    shareText: "我是《任我行》型：可以同行，但别替我选路。"
  },
  {
    id: "salon",
    title: "《沙龙》型",
    keywords: ["审美", "观察", "社交智慧", "精致距离"],
    lyricImage: "人群像一场展览，真正动人的往往是姿态、灯光和没说破的心事。",
    personality: "你喜欢人群，但不是盲目热闹。你会观察细节、气氛、姿态和话外音，也懂得把自己呈现得刚刚好。",
    relationship: "你喜欢有质感的交流：半句玩笑、半句真话，一点余地，一点默契。",
    blindSpot: "你可能太擅长体面和修饰，导致别人看不出你什么时候真的需要关心。",
    target: ["outward", "delayed", "independent", "ordered", "sensitive", "past"],
    shareText: "我是《沙龙》型：每个细节都有滤镜，每个滤镜都有心事。"
  },
  {
    id: "bitter-melon",
    title: "《苦瓜》型",
    keywords: ["成熟", "消化力", "通透", "后知后觉的甜"],
    lyricImage: "苦味不会立刻变甜，但懂得咀嚼的人，会在后来尝到另一种回甘。",
    personality: "你不一定喜欢人生给的苦味，但你有能力把它慢慢消化成理解。",
    relationship: "你常常不是当场释怀，而是在看清全貌之后，愿意给自己和别人一个台阶。",
    blindSpot: "你可能太讲道理，忘了自己其实也可以生气。",
    target: ["inward", "delayed", "independent", "ordered", "resilient", "future"],
    shareText: "我是《苦瓜》型：一开始不容易入口，但后来会懂。"
  },
  {
    id: "naked",
    title: "《一丝不挂》型",
    keywords: ["坦诚", "亲密", "敏感", "情绪裸感"],
    lyricImage: "真正靠近时，所有体面都会变薄，只剩下藏不住的在意。",
    personality: "一旦真的被触动，你很难装作无所谓。你要的不是礼貌在线，而是真实到不能再真实的靠近。",
    relationship: "你渴望深度，也愿意把自己的真实交出去，只是这会让你更容易受伤。",
    blindSpot: "你可能太快要求对方给出同等程度的坦白。",
    target: ["inward", "expressive", "attached", "improvising", "sensitive", "past"],
    shareText: "我是《一丝不挂》型：外面可以装，心里装不了。"
  },
  {
    id: "today",
    title: "《今日》型",
    keywords: ["复原力", "行动", "重新开始", "现实感"],
    lyricImage: "昨天再乱也先放一放，今天能往前走一步，就已经算数。",
    personality: "你不需要一切都完美才开始。哪怕昨天很乱，你也有能力从今天重新接住自己。",
    relationship: "你更看重当下的诚意，而不是无限复盘过去谁对谁错。",
    blindSpot: "你有时走得太快，还没给某些情绪一个正式退场。",
    target: ["outward", "expressive", "independent", "ordered", "resilient", "future"],
    shareText: "我是《今日》型：先从今天开始，已经很好。"
  },
  {
    id: "under-mount-fuji",
    title: "《富士山下》型",
    keywords: ["克制", "放手", "深情", "优雅遗憾"],
    lyricImage: "很深的喜欢不一定要拥有，有时最体面的爱是把手慢慢放开。",
    personality: "你不是感觉少，而是太知道感觉不能解决一切。你能把很深的情绪放在心里，不把它变成对别人的要求。",
    relationship: "你会爱得认真，也会在该停的时候努力体面。",
    blindSpot: "你可能把自我克制变成自我擦除，好像只要不打扰就不算受伤。",
    target: ["inward", "delayed", "attached", "ordered", "sensitive", "past"],
    shareText: "我是《富士山下》型：可以抱住感觉，不一定抱住人。"
  },
  {
    id: "dance-in-the-dark",
    title: "《黑暗中漫舞》型",
    keywords: ["氛围感", "直觉", "夜色", "暧昧张力"],
    lyricImage: "在光还没亮的地方，身体先于语言，跟着气氛确认心跳。",
    personality: "你容易被说不清的东西吸引：气氛、节奏、眼神、某个刚刚好的瞬间。你相信有些感觉不必被解释得太亮。",
    relationship: "你通过默契和节奏靠近，不喜欢太早把关系摊开成说明书。",
    blindSpot: "你可能太享受不确定，直到自己也不知道该往哪里落地。",
    target: ["inward", "expressive", "independent", "improvising", "sensitive", "future"],
    shareText: "我是《黑暗中漫舞》型：灯还没亮，我已经跟着感觉走了。"
  }
];
