export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/my-registrations/index',
    'pages/organizer/index',
    'pages/mine/index',
    'pages/activity-detail/index',
    'pages/registration/index',
    'pages/checkin/index',
    'pages/photo-upload/index',
    'pages/feedback/index',
    'pages/registration-manage/index',
    'pages/activity-publish/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#22C55E',
    navigationBarTitleText: '亲子露营',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F8FAF5'
  },
  tabBar: {
    color: '#9CA3AF',
    selectedColor: '#22C55E',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '🏕️ 活动'
      },
      {
        pagePath: 'pages/my-registrations/index',
        text: '📋 报名'
      },
      {
        pagePath: 'pages/organizer/index',
        text: '⚙️ 管理'
      },
      {
        pagePath: 'pages/mine/index',
        text: '👤 我的'
      }
    ]
  }
})
