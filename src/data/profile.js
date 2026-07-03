// 个人简历数据 —— 预览版示例数据，可直接替换

export const profile = {
  name: '枫某人',
  title: '教育学 · 本科在读',
  school: '山西农业大学',
  tagline: '用耐心与专业，点亮每个学生的成长之路',

  about: '山西农业大学教育学专业在读，拥有丰富的家教经验。善于根据学生特点制定个性化教学方案，注重培养学生的学习兴趣和独立思考能力。性格开朗，沟通能力强，能与学生建立良好的师生关系，深受家长信赖。',

  contact: {
    phone: '18888888888',
    email: 'feng@example.com',
    wechat: 'feng_mou_ren',
    location: '山西省',
  },

  projects: [
    {
      id: 1,
      subject: '初中数学',
      student: '初三学生',
      duration: '2024.03 — 至今',
      description: '针对初三学生进行中考数学冲刺辅导，重点突破函数与几何综合题。通过系统知识梳理配合真题训练，帮助学生在模拟考试中提升30分以上。',
      highlights: ['中考冲刺', '函数几何', '提分30+'],
      tag: '理科',
    },
    {
      id: 2,
      subject: '小学英语',
      student: '五年级学生',
      duration: '2023.09 — 2024.01',
      description: '为零基础小学生提供英语启蒙教学，采用游戏化教学法，结合绘本阅读和情景对话。一学期后学生可独立完成日常英语对话，词汇量从0增长至300+。',
      highlights: ['零基础启蒙', '游戏化教学', '词汇300+'],
      tag: '语言',
    },
  ],

  strengths: [
    { icon: 'Brain', label: '学科专长', desc: '数学、英语双学科扎实功底，熟悉K12教学大纲' },
    { icon: 'MessageCircle', label: '沟通表达', desc: '善于将复杂知识转化为学生能理解的语言' },
    { icon: 'Target', label: '因材施教', desc: '根据学生性格和学习风格定制教学方案' },
    { icon: 'Clock', label: '耐心负责', desc: '对每位学生保持充分耐心，跟踪学习进度及时反馈' },
    { icon: 'Sparkles', label: '趣味引导', desc: '用游戏化和故事化方式激发学习兴趣' },
    { icon: 'TrendingUp', label: '成果导向', desc: '关注可量化的学习成果，定期向家长汇报进展' },
  ],
}
