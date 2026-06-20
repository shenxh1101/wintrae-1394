import { Activity, Registration, User, Feedback, Photo } from '@/types';

// 活动 Mock 数据
export const mockActivities: Activity[] = [
  {
    id: '1',
    title: '星空下的亲子露营 · 第一期',
    cover: 'https://picsum.photos/id/1018/750/500',
    startTime: '2025-07-15 14:00',
    endTime: '2025-07-16 12:00',
    location: '北京·密云水库营地',
    address: '北京市密云区密云水库南岸露营基地',
    ageRange: '4-12岁',
    minAge: 4,
    maxAge: 12,
    price: 599,
    originalPrice: 799,
    totalSlots: 30,
    registeredCount: 25,
    waitlistCount: 5,
    status: 'upcoming',
    description: '远离城市喧嚣，与孩子一起感受大自然的美好。在星空下搭帐篷、烤篝火，享受亲子时光。',
    highlights: ['专业领队全程带队', '星空观测科普活动', '亲子手工制作', '篝火晚会'],
    itinerary: [
      { day: 1, time: '14:00', title: '营地集合签到', description: '到达营地，办理签到手续，领取装备' },
      { day: 1, time: '15:00', title: '帐篷搭建教学', description: '亲子合作搭建帐篷，学习野外生存技能' },
      { day: 1, time: '16:30', title: '自然探索', description: '跟随领队探索营地周边，认识植物昆虫' },
      { day: 1, time: '18:00', title: ' BBQ 晚餐', description: '家庭自助烧烤，享受美食时光' },
      { day: 1, time: '20:00', title: '篝火晚会', description: '围着篝火唱歌跳舞，分享故事' },
      { day: 1, time: '21:30', title: '星空观测', description: '专业天文望远镜观测星空' },
      { day: 2, time: '07:00', title: '晨间瑜伽', description: '在大自然中舒展身心' },
      { day: 2, time: '08:00', title: '营养早餐', description: '健康营养的早餐时间' },
      { day: 2, time: '09:30', title: '亲子手工', description: '一起制作自然手工艺品' },
      { day: 2, time: '11:00', title: '结营仪式', description: '合影留念，颁发纪念证书' }
    ],
    notices: [
      '请穿着舒适的运动服装和鞋子',
      '带好防晒用品和驱蚊液',
      '建议携带个人洗漱用品',
      '营地提供帐篷和睡袋，也可自带',
      '如有特殊饮食需求请提前告知'
    ],
    equipmentList: [
      '帐篷（营地提供）',
      '睡袋（营地提供）',
      '防潮垫（营地提供）',
      '露营灯',
      '折叠椅'
    ],
    organizer: {
      id: 'org1',
      name: '自然探索家',
      avatar: 'https://picsum.photos/id/1005/100/100',
      phone: '138****8888'
    },
    tags: ['热门', '亲子', '星空'],
    duration: '2天1夜'
  },
  {
    id: '2',
    title: '森林探秘 · 亲子露营之旅',
    cover: 'https://picsum.photos/id/1015/750/500',
    startTime: '2025-07-22 14:00',
    endTime: '2025-07-23 12:00',
    location: '北京·怀柔森林营地',
    address: '北京市怀柔区喇叭沟门原始森林公园',
    ageRange: '5-14岁',
    minAge: 5,
    maxAge: 14,
    price: 699,
    originalPrice: 899,
    totalSlots: 25,
    registeredCount: 25,
    waitlistCount: 8,
    status: 'full',
    description: '深入原始森林，探索自然奥秘。专业自然导师带队，让孩子在玩乐中学习自然知识。',
    highlights: ['原始森林徒步', '自然科普课堂', '亲子定向越野', '野炊体验'],
    itinerary: [
      { day: 1, time: '14:00', title: '营地集合', description: '森林入口集合，安全讲解' },
      { day: 1, time: '15:00', title: '森林徒步', description: '徒步穿越原始森林，认识动植物' },
      { day: 1, time: '17:00', title: '营地搭建', description: '学习搭建营地，野外生存' },
      { day: 1, time: '18:30', title: '野炊晚餐', description: '亲子合作制作晚餐' },
      { day: 1, time: '20:00', title: '夜间探索', description: '寻找夜行动物，观察星空' },
      { day: 2, time: '07:30', title: '森林晨跑', description: '在森林中呼吸新鲜空气' },
      { day: 2, time: '08:30', title: '早餐时间', description: '营养早餐补充能量' },
      { day: 2, time: '09:30', title: '定向越野', description: '亲子合作完成定向任务' },
      { day: 2, time: '11:00', title: '结营返程', description: '总结分享，满载而归' }
    ],
    notices: [
      '活动强度适中，适合大多数家庭',
      '请准备好防虫喷雾和防晒用品',
      '建议穿着长袖长裤，防止刮伤',
      '自带水杯，营地提供饮用水'
    ],
    equipmentList: [
      '帐篷',
      '睡袋',
      '登山杖',
      '头灯',
      '保温水壶'
    ],
    organizer: {
      id: 'org1',
      name: '自然探索家',
      avatar: 'https://picsum.photos/id/1005/100/100',
      phone: '138****8888'
    },
    tags: ['森林', '科普', '户外'],
    duration: '2天1夜'
  },
  {
    id: '3',
    title: '海边露营 · 亲子趣味运动会',
    cover: 'https://picsum.photos/id/1039/750/500',
    startTime: '2025-08-05 10:00',
    endTime: '2025-08-06 18:00',
    location: '青岛·金沙滩营地',
    address: '山东省青岛市黄岛区金沙滩旅游度假区',
    ageRange: '3-12岁',
    minAge: 3,
    maxAge: 12,
    price: 899,
    originalPrice: 1199,
    totalSlots: 40,
    registeredCount: 18,
    waitlistCount: 0,
    status: 'upcoming',
    description: '面朝大海，春暖花开。在金色沙滩上搭建帐篷，参加亲子趣味运动会，留下美好回忆。',
    highlights: ['沙滩露营', '亲子运动会', '海边烧烤', '日出观赏'],
    itinerary: [
      { day: 1, time: '10:00', title: '营地集合', description: '金沙滩集合签到' },
      { day: 1, time: '11:00', title: '沙滩搭建', description: '在沙滩上搭建帐篷' },
      { day: 1, time: '14:00', title: '亲子运动会', description: '沙滩趣味运动会' },
      { day: 1, time: '17:00', title: '自由活动', description: '海边自由游玩' },
      { day: 1, time: '18:30', title: ' BBQ 晚餐', description: '海边烧烤大餐' },
      { day: 1, time: '20:00', title: '篝火晚会', description: '沙滩篝火晚会' },
      { day: 2, time: '05:00', title: '海上日出', description: '早起观赏海上日出' },
      { day: 2, time: '08:00', title: '早餐', description: '营养早餐' },
      { day: 2, time: '09:30', title: '沙滩寻宝', description: '亲子沙滩寻宝活动' },
      { day: 2, time: '11:30', title: '收拾营地', description: '整理装备，环保离营' },
      { day: 2, time: '13:00', title: '海鲜午餐', description: '当地特色海鲜大餐' },
      { day: 2, time: '16:00', title: '返程', description: '满载美好回忆返程' }
    ],
    notices: [
      '海边早晚温差大，请带好外套',
      '建议多带一套换洗衣物',
      '做好防晒措施，戴好帽子墨镜',
      '注意安全，不要独自下海游泳'
    ],
    equipmentList: [
      '沙滩帐篷',
      '防潮垫',
      '沙滩椅',
      '遮阳伞',
      '游泳装备'
    ],
    organizer: {
      id: 'org2',
      name: '海边假日',
      avatar: 'https://picsum.photos/id/1012/100/100',
      phone: '139****6666'
    },
    tags: ['海边', '运动', '趣味'],
    duration: '2天1夜'
  },
  {
    id: '4',
    title: '秋日农场 · 亲子采摘露营',
    cover: 'https://picsum.photos/id/1036/750/500',
    startTime: '2025-09-15 09:00',
    endTime: '2025-09-16 16:00',
    location: '北京·昌平农场',
    address: '北京市昌平区小汤山镇生态农场',
    ageRange: '3-10岁',
    minAge: 3,
    maxAge: 10,
    price: 499,
    originalPrice: 699,
    totalSlots: 20,
    registeredCount: 12,
    waitlistCount: 0,
    status: 'upcoming',
    description: '走进农场，亲近自然。采摘新鲜果蔬，喂养小动物，体验田园生活的乐趣。',
    highlights: ['果蔬采摘', '动物喂养', '农事体验', '农场晚餐'],
    itinerary: [
      { day: 1, time: '09:00', title: '农场集合', description: '生态农场大门口集合' },
      { day: 1, time: '09:30', title: '农场参观', description: '参观农场，了解农作物' },
      { day: 1, time: '10:30', title: '果蔬采摘', description: '亲子采摘新鲜果蔬' },
      { day: 1, time: '12:00', title: '农家午餐', description: '品尝农场特色农家菜' },
      { day: 1, time: '14:00', title: '动物喂养', description: '喂养农场小动物' },
      { day: 1, time: '15:30', title: '营地搭建', description: '在农场草坪搭建帐篷' },
      { day: 1, time: '17:00', title: '农事体验', description: '体验种菜、磨豆浆等' },
      { day: 1, time: '18:30', title: '农场晚餐', description: '自助农场晚餐' },
      { day: 1, time: '20:00', title: '露天电影', description: '草坪露天电影' },
      { day: 2, time: '07:30', title: '农场早餐', description: '健康营养的农家早餐' },
      { day: 2, time: '09:00', title: '手工制作', description: '果蔬手工DIY' },
      { day: 2, time: '11:00', title: '分享收获', description: '分享两天的收获' },
      { day: 2, time: '14:00', title: '结营返程', description: '带着收获回家' }
    ],
    notices: [
      '穿着便于活动的衣物',
      '可自带小篮子装采摘的果蔬',
      '农场蚊虫较多，带好驱蚊用品',
      '采摘的果蔬按重量另外计费'
    ],
    equipmentList: [
      '露营帐篷',
      '防潮垫',
      '小夜灯',
      '野餐垫'
    ],
    organizer: {
      id: 'org3',
      name: '快乐农场',
      avatar: 'https://picsum.photos/id/1025/100/100',
      phone: '137****5555'
    },
    tags: ['农场', '采摘', '亲子'],
    duration: '2天1夜'
  },
  {
    id: '5',
    title: '湖畔星空 · 亲子摄影露营',
    cover: 'https://picsum.photos/id/1044/750/500',
    startTime: '2025-08-20 15:00',
    endTime: '2025-08-21 11:00',
    location: '杭州·千岛湖营地',
    address: '浙江省杭州市淳安县千岛湖景区',
    ageRange: '6-15岁',
    minAge: 6,
    maxAge: 15,
    price: 799,
    originalPrice: 999,
    totalSlots: 20,
    registeredCount: 15,
    waitlistCount: 3,
    status: 'upcoming',
    description: '在美丽的千岛湖畔，专业摄影师教您和孩子拍出美美的照片，记录美好亲子时光。',
    highlights: ['专业摄影教学', '湖畔美景', '星空摄影', '亲子写真'],
    itinerary: [
      { day: 1, time: '15:00', title: '营地集合', description: '千岛湖营地集合签到' },
      { day: 1, time: '15:30', title: '摄影小课堂', description: '基础摄影知识讲解' },
      { day: 1, time: '17:00', title: '湖畔采风', description: '湖边实践拍摄日落' },
      { day: 1, time: '18:30', title: '湖畔晚餐', description: '湖边自助晚餐' },
      { day: 1, time: '20:00', title: '星空摄影', description: '学习星空拍摄技巧' },
      { day: 2, time: '05:30', title: '日出拍摄', description: '早起拍摄湖上日出' },
      { day: 2, time: '07:30', title: '早餐', description: '营养早餐' },
      { day: 2, time: '09:00', title: '作品分享', description: '分享作品，导师点评' },
      { day: 2, time: '10:00', title: '结营仪式', description: '颁发摄影小达人证书' }
    ],
    notices: [
      '建议携带相机或拍照手机',
      '早晚温差大，带好保暖衣物',
      '注意保管好贵重摄影器材',
      '活动包含简易摄影教学'
    ],
    equipmentList: [
      '露营帐篷',
      '睡袋',
      '摄影器材（自备）',
      '三脚架（建议自带）'
    ],
    organizer: {
      id: 'org4',
      name: '光影记忆',
      avatar: 'https://picsum.photos/id/1074/100/100',
      phone: '136****4444'
    },
    tags: ['摄影', '湖畔', '星空'],
    duration: '2天1夜'
  },
  {
    id: '6',
    title: '沙漠探险 · 亲子露营体验',
    cover: 'https://picsum.photos/id/1016/750/500',
    startTime: '2025-10-01 08:00',
    endTime: '2025-10-03 18:00',
    location: '宁夏·腾格里沙漠',
    address: '宁夏中卫市腾格里沙漠营地',
    ageRange: '7-16岁',
    minAge: 7,
    maxAge: 16,
    price: 1999,
    originalPrice: 2599,
    totalSlots: 15,
    registeredCount: 15,
    waitlistCount: 10,
    status: 'full',
    description: '穿越腾格里沙漠，体验大漠孤烟直的壮美。专业领队保障安全，给孩子一个难忘的国庆假期。',
    highlights: ['沙漠徒步', '骆驼骑行', '沙漠日出', '篝火晚会'],
    itinerary: [
      { day: 1, time: '08:00', title: '集合出发', description: '中卫市区集合，乘大巴前往沙漠' },
      { day: 1, time: '10:00', title: '沙漠入门', description: '安全讲解，装备领取' },
      { day: 1, time: '11:00', title: '沙漠徒步', description: '轻装徒步，适应沙漠环境' },
      { day: 1, time: '14:00', title: '营地午休', description: '沙漠营地午餐休息' },
      { day: 1, time: '16:00', title: '骆驼骑行', description: '骑骆驼游览沙漠' },
      { day: 1, time: '18:00', title: '沙漠日落', description: '欣赏壮美沙漠日落' },
      { day: 1, time: '19:00', title: '沙漠晚宴', description: '特色沙漠晚餐' },
      { day: 1, time: '21:00', title: '星空观测', description: '沙漠星空观测' },
      { day: 2, time: '06:00', title: '沙漠日出', description: '早起看沙漠日出' },
      { day: 2, time: '07:30', title: '早餐', description: '沙漠早餐' },
      { day: 2, time: '09:00', title: '沙漠冲浪', description: '沙漠越野车冲浪' },
      { day: 2, time: '11:00', title: '滑沙体验', description: '刺激的滑沙运动' },
      { day: 2, time: '14:00', title: '沙漠植物园', description: '认识沙漠植物' },
      { day: 2, time: '16:00', title: '搭帐篷比赛', description: '亲子搭帐篷比赛' },
      { day: 2, time: '18:00', title: 'BBQ晚会', description: '沙漠烧烤晚会' },
      { day: 3, time: '07:00', title: '早餐', description: '最后一天早餐' },
      { day: 3, time: '09:00', title: '沙漠寻宝', description: '亲子沙漠寻宝活动' },
      { day: 3, time: '11:00', title: '结营仪式', description: '颁发沙漠勇士证书' },
      { day: 3, time: '14:00', title: '返程', description: '乘大巴返回市区' }
    ],
    notices: [
      '沙漠日照强烈，带好防晒用品',
      '准备充足的饮用水',
      '穿舒适的沙漠靴或运动鞋',
      '带好护目镜和头巾防风沙',
      '活动有专业领队和安全保障'
    ],
    equipmentList: [
      '沙漠帐篷',
      '睡袋（-5℃）',
      '防潮垫',
      '头灯',
      '登山杖'
    ],
    organizer: {
      id: 'org5',
      name: '沙漠探险家',
      avatar: 'https://picsum.photos/id/1079/100/100',
      phone: '135****3333'
    },
    tags: ['沙漠', '探险', '国庆'],
    duration: '3天2夜'
  }
];

// 我的报名 Mock 数据
export const mockMyRegistrations: Registration[] = [
  {
    id: 'reg1',
    activityId: '1',
    activityTitle: '星空下的亲子露营 · 第一期',
    familyName: '李明一家',
    contactPhone: '138****1234',
    members: [
      { id: 'm1', name: '李明', relationship: '爸爸', age: 35, gender: 'male' },
      { id: 'm2', name: '王芳', relationship: '妈妈', age: 33, gender: 'female' },
      { id: 'm3', name: '李小宝', relationship: '儿子', age: 6, gender: 'male' }
    ],
    memberCount: 3,
    equipmentList: ['帐篷（自带）', '睡袋（自带）'],
    specialRequirements: '孩子对坚果过敏，请帮忙留意',
    totalPrice: 1797,
    status: 'approved',
    createdAt: '2025-07-01 10:30',
    checkedIn: false
  },
  {
    id: 'reg2',
    activityId: '2',
    activityTitle: '森林探秘 · 亲子露营之旅',
    familyName: '张伟一家',
    contactPhone: '139****5678',
    members: [
      { id: 'm4', name: '张伟', relationship: '爸爸', age: 38, gender: 'male' },
      { id: 'm5', name: '张小美', relationship: '女儿', age: 8, gender: 'female' }
    ],
    memberCount: 2,
    equipmentList: [],
    specialRequirements: '',
    totalPrice: 1398,
    status: 'waitlist',
    waitlistPosition: 3,
    createdAt: '2025-07-10 14:20',
    checkedIn: false
  },
  {
    id: 'reg3',
    activityId: '5',
    activityTitle: '湖畔星空 · 亲子摄影露营',
    familyName: '王强一家',
    contactPhone: '137****9012',
    members: [
      { id: 'm6', name: '王强', relationship: '爸爸', age: 40, gender: 'male' },
      { id: 'm7', name: '刘红', relationship: '妈妈', age: 38, gender: 'female' },
      { id: 'm8', name: '王小雅', relationship: '女儿', age: 10, gender: 'female' }
    ],
    memberCount: 3,
    equipmentList: ['相机（自带）', '三脚架（自带）'],
    specialRequirements: '希望安排在视野好的位置',
    totalPrice: 2397,
    status: 'pending',
    createdAt: '2025-07-15 09:00',
    checkedIn: false
  }
];

// 当前用户 Mock 数据
export const mockCurrentUser: User = {
  id: 'user1',
  name: '露营爱好者',
  avatar: 'https://picsum.photos/id/1011/200/200',
  phone: '138****8888',
  isOrganizer: true
};

// 评价 Mock 数据
export const mockFeedbacks: Feedback[] = [
  {
    id: 'fb1',
    activityId: '1',
    userId: 'user2',
    userName: '阳光妈妈',
    rating: 5,
    content: '非常棒的一次露营体验！领队很专业，孩子玩得特别开心，星空观测环节太震撼了。下次还会参加！',
    createdAt: '2025-07-10 15:30'
  },
  {
    id: 'fb2',
    activityId: '1',
    userId: 'user3',
    userName: '爸爸去哪儿',
    rating: 4,
    content: '整体体验不错，篝火晚会孩子们都很喜欢。建议可以增加更多亲子互动环节。',
    createdAt: '2025-07-11 10:20'
  }
];

// 照片 Mock 数据
export const mockPhotos: Photo[] = [
  { id: 'p1', activityId: '1', userId: 'user2', url: 'https://picsum.photos/id/1018/400/300', createdAt: '2025-07-10 14:00' },
  { id: 'p2', activityId: '1', userId: 'user3', url: 'https://picsum.photos/id/1015/400/300', createdAt: '2025-07-10 15:30' },
  { id: 'p3', activityId: '1', userId: 'user4', url: 'https://picsum.photos/id/1036/400/300', createdAt: '2025-07-10 16:45' }
];

// 组织者管理的活动
export const mockOrganizerActivities = mockActivities.slice(0, 3);

// 组织者视角的报名列表
export const mockAllRegistrations: Registration[] = [
  ...mockMyRegistrations,
  {
    id: 'reg4',
    activityId: '1',
    activityTitle: '星空下的亲子露营 · 第一期',
    familyName: '陈刚一家',
    contactPhone: '136****3456',
    members: [
      { id: 'm9', name: '陈刚', relationship: '爸爸', age: 36, gender: 'male' },
      { id: 'm10', name: '陈小雨', relationship: '女儿', age: 7, gender: 'female' }
    ],
    memberCount: 2,
    equipmentList: [],
    specialRequirements: '',
    totalPrice: 1198,
    status: 'pending',
    createdAt: '2025-07-12 16:00',
    checkedIn: false
  },
  {
    id: 'reg5',
    activityId: '1',
    activityTitle: '星空下的亲子露营 · 第一期',
    familyName: '刘洋一家',
    contactPhone: '135****7890',
    members: [
      { id: 'm11', name: '刘洋', relationship: '爸爸', age: 34, gender: 'male' },
      { id: 'm12', name: '赵敏', relationship: '妈妈', age: 32, gender: 'female' },
      { id: 'm13', name: '刘小宝', relationship: '儿子', age: 5, gender: 'male' }
    ],
    memberCount: 3,
    equipmentList: [],
    specialRequirements: '需要靠近卫生间的位置',
    totalPrice: 1797,
    status: 'approved',
    createdAt: '2025-07-05 11:30',
    checkedIn: false
  },
  {
    id: 'reg6',
    activityId: '1',
    activityTitle: '星空下的亲子露营 · 第一期',
    familyName: '周杰一家',
    contactPhone: '137****2345',
    members: [
      { id: 'm14', name: '周杰', relationship: '爸爸', age: 39, gender: 'male' },
      { id: 'm15', name: '周小星', relationship: '儿子', age: 9, gender: 'male' }
    ],
    memberCount: 2,
    equipmentList: [],
    specialRequirements: '',
    totalPrice: 1198,
    status: 'approved',
    createdAt: '2025-07-03 09:00',
    checkedIn: false
  }
];
