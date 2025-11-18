const worldScenarios = {
  'world-xiangfu': {
    title: '暮春·丞相府巷口',
    intro: '巷口夜色里暗流涌动，秦卫士与慕容轩的气场拉扯着整条街。',
    initialBackground: '/assets/xiangfu-spring.png',
    entries: [
      {
        type: 'background',
        background: '/assets/xiangfu-spring.png',
        text: '暮春的巷口仍带着雨后的湿冷，老槐树阴影里留着尚未干透的血线。',
      },
      {
        type: 'narration',
        text: '秦卫士借着槐树喘息，玄色官袍被箭伤染透，眼神比夜色更冷。',
      },
      {
        type: 'dialogue',
        speaker: '秦卫士',
        persona: '冷峻丞相',
        mood: 'guarded',
        text: '别靠近，这点伤不至于要命。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '冰块终究会融化，只要靠得够近。',
      },
      {
        type: 'dialogue',
        speaker: '慕容轩',
        persona: '风雅商贾',
        mood: 'teasing',
        text: '啧，秦大人也会允许陌生姑娘碰伤口？',
      },
      {
        type: 'narration',
        text: '药香与血腥交织，脚步声在巷尾回荡。',
      },
      {
        type: 'prompt',
        prompt: '你会如何挑动两位少主的神经？',
        hint: '试试夸奖或调侃他们的默契。',
      },
      {
        type: 'dialogue',
        speaker: '秦府侍卫',
        persona: '忠诚护卫',
        mood: 'report',
        text: '大人，暗卫已经清理街口，随时可以撤离。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '越是紧绷的局，越需要我来松绑。',
      },
      {
        type: 'narration',
        text: '远处马蹄声渐近，这场棋局才刚开始。',
      },
    ],
    insertResponses: [
      {
        speaker: '秦卫士',
        persona: '冷峻丞相',
        mood: 'guarded',
        template: '秦卫士沉声回应：“{{input}}？别逾矩。”他虽然嘴硬，却没再推开你。',
      },
      {
        speaker: '慕容轩',
        persona: '风雅商贾',
        mood: 'teasing',
        template: '慕容轩轻笑：“{{input}}——好一句大胆的预言，本侯等着看。”',
      },
      {
        speaker: '秦府侍卫',
        persona: '忠诚护卫',
        mood: 'whisper',
        template: '侍卫忍不住小声嘀咕：“{{input}}……姑娘真是不怕死。”',
      },
    ],
  },
  'world-yuhua': {
    title: '盛夏·御花园危机',
    intro: '火光与夜风交缠，皇城危机让每个角色都暴露本性。',
    initialBackground: '/assets/御花园危机.png',
    entries: [
      {
        type: 'background',
        background: '/assets/御花园危机.png',
        text: '盛夏的御花园热浪翻涌，火光把长廊照得通红。',
      },
      {
        type: 'narration',
        text: '潜影刺客踩着石径，剑光在花影间游走。',
      },
      {
        type: 'dialogue',
        speaker: '潜影刺客',
        persona: '黑袍潜行',
        mood: 'threat',
        text: '交出丞相，今晚皇城就不会失火。',
      },
      {
        type: 'dialogue',
        speaker: '秦卫士·动摇',
        persona: '崩裂冷面',
        mood: 'anxious',
        text: '你们退到回廊内，不准冒头。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '明明是钢铁般的人，此刻却握紧刀柄发抖。',
      },
      {
        type: 'narration',
        text: '御花园的风被火烫起，宫女的惊叫越传越远。',
      },
      {
        type: 'prompt',
        prompt: '此刻插话，会守护谁的心绪？',
        hint: '可以鼓励或命令其中一人。',
      },
      {
        type: 'dialogue',
        speaker: '宫廷记事官',
        persona: '旁观者',
        mood: 'record',
        text: '……史官留笔：夏夜花影间，有人挡在剑锋之前。',
      },
      {
        type: 'narration',
        text: '火光里，秦卫士重新稳住呼吸，视线落回你身上。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '记事官的羽笔已经写下今晚的结局。',
      },
    ],
    insertResponses: [
      {
        speaker: '秦卫士·动摇',
        persona: '崩裂冷面',
        mood: 'anxious',
        template: '秦卫士低声道：“{{input}}……我会记在心上。”他的嗓音依旧清冷，却带着一丝动摇。',
      },
      {
        speaker: '潜影刺客',
        persona: '黑袍潜行',
        mood: 'threat',
        template: '刺客冷笑：“{{input}}？有胆子，就别躲在他身后。”',
      },
      {
        speaker: '宫廷记事官',
        persona: '旁观者',
        mood: 'record',
        template: '记事官抬起头：“{{input}}——这句插话，会被写进史册吗？”',
      },
    ],
  },
  'world-courtyard': {
    title: '半月后·庭院晚灯',
    intro: '风停在石阶，老槐树下有人准备告白。',
    initialBackground: '/assets/庭院晚灯.png',
    entries: [
      {
        type: 'background',
        background: '/assets/庭院晚灯.png',
        text: '晚灯映在青石上，微风带来桂花香。',
      },
      {
        type: 'narration',
        text: '半月后的庭院，秦卫士换上常服，在灯下打磨佩剑。',
      },
      {
        type: 'dialogue',
        speaker: '秦卫士·告白前',
        persona: '守诺骑士',
        mood: 'soft',
        text: '药膏用完了？若再受伤，记得先来我这。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '他总是用命令的语气说关怀。',
      },
      {
        type: 'dialogue',
        speaker: '苏晚晚·等待',
        persona: '医馆小姐',
        mood: 'gentle',
        text: '今晚风凉，别再逞强。',
      },
      {
        type: 'narration',
        text: '灯火把两人的影子拉得很长，提灯小厮躲在廊角偷听。',
      },
      {
        type: 'dialogue',
        speaker: '提灯小厮',
        persona: '八卦见证',
        mood: 'playful',
        text: '我什么都没听到！但要是有喜事，记得给我糖。',
      },
      {
        type: 'prompt',
        prompt: '要不要顺势推进这场暧昧？',
        hint: '试着表明心意，或调侃他的紧张。',
      },
      {
        type: 'narration',
        text: '风吹动灯火，秦卫士终于抬眼直视你。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '这一次，轮到他不能躲开了。',
      },
    ],
    insertResponses: [
      {
        speaker: '秦卫士·告白前',
        persona: '守诺骑士',
        mood: 'soft',
        template: '秦卫士握紧剑柄：“{{input}}……若你愿意，就留在我身边。”',
      },
      {
        speaker: '苏晚晚·等待',
        persona: '医馆小姐',
        mood: 'gentle',
        template: '苏晚晚轻声笑：“{{input}} 也是我想说的答案。”',
      },
      {
        speaker: '提灯小厮',
        persona: '八卦见证',
        mood: 'playful',
        template: '提灯小厮差点跳起来：“{{input}}？我去烧喜糖！”',
      },
    ],
  },
  'world-cards': {
    title: '角色卡牌馆',
    intro: '十位崽崽聚集于光轨之上，等待被选中的那一刻。',
    initialBackground: '/assets/庭院晚灯.png',
    entries: [
      {
        type: 'background',
        background: '/assets/庭院晚灯.png',
        text: '卡牌馆的灯箱逐一亮起，每一面墙都映着不同世界的剪影。',
      },
      {
        type: 'narration',
        text: '你踏入卡牌馆，脚下光轨延伸向十位崽崽。',
      },
      {
        type: 'dialogue',
        speaker: '傅承煜',
        persona: '清隽少主',
        mood: 'elegant',
        text: '若你愿听，我可以讲一段关于家族的旧事。',
      },
      {
        type: 'dialogue',
        speaker: '顾凛川',
        persona: '雪夜侯府',
        mood: 'cool',
        text: '别把我当展品。若要挑战，就堂堂正正。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '这不是普通的展览，像是一场挑选同伴的面试。',
      },
      {
        type: 'narration',
        text: '每经过一张卡牌，数据面板都会亮起新的性格标签。',
      },
      {
        type: 'prompt',
        prompt: '挑一位令你心动的崽崽，留下评语？',
        hint: '写下你喜欢的特质，或设想与 TA 的初见。',
      },
      {
        type: 'dialogue',
        speaker: '苏慕言',
        persona: '戏楼名伶',
        mood: 'flirt',
        text: '姑娘的眼神比绛红帘子还勾人，说说你的故事？',
      },
      {
        type: 'narration',
        text: '光轨聚拢成圆环，所有人的视线都落向你。',
      },
      {
        type: 'inner',
        speaker: '苏晚晚 · 内心',
        text: '或许，我该为他们安排一场跨世界同居实验。',
      },
    ],
    insertResponses: [
      {
        speaker: '谢清弦',
        persona: '琴音公子',
        mood: 'gentle',
        template: '谢清弦指尖落在琴弦上：“{{input}}——听起来像一首新曲，我愿为你谱写。”',
      },
      {
        speaker: '顾凛川',
        persona: '雪夜侯府',
        mood: 'cool',
        template: '顾凛川挑眉：“{{input}}？可别后悔，雪夜侯府的试炼可不轻松。”',
      },
      {
        speaker: '苏慕言',
        persona: '戏楼名伶',
        mood: 'flirt',
        template: '苏慕言半笑不笑：“{{input}} 这句夸奖，我收下了，换你来看我下一出戏？”',
      },
    ],
  },
}

export default worldScenarios
