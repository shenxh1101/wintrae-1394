import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { mockCurrentUser, mockMyRegistrations, mockFeedbacks } from '@/data/mock';
import styles from './index.module.scss';

interface MenuItem {
  icon: string;
  text: string;
  badge?: number;
  path?: string;
}

const MinePage: React.FC = () => {
  const [stats, setStats] = useState({
    registrationCount: 0,
    feedbackCount: 0,
    favoriteCount: 0
  });

  useEffect(() => {
    console.log('[Mine] 加载个人中心数据');
    setStats({
      registrationCount: mockMyRegistrations.length,
      feedbackCount: mockFeedbacks.length,
      favoriteCount: 5
    });
  }, []);

  const menuGroups: MenuItem[][] = [
    [
      { icon: '📋', text: '我的报名', path: '/pages/my-registrations/index' },
      { icon: '⭐', text: '我的收藏', badge: 5 },
      { icon: '📸', text: '我的照片' },
      { icon: '💬', text: '我的评价' }
    ],
    [
      { icon: '👨‍👩‍👧', text: '家庭成员管理' },
      { icon: '📱', text: '联系客服' },
      { icon: '📖', text: '帮助中心' }
    ],
    [
      { icon: '⚙️', text: '设置' },
      { icon: '🔒', text: '隐私政策' },
      { icon: 'ℹ️', text: '关于我们' }
    ]
  ];

  const handleMenuClick = (item: MenuItem) => {
    console.log('[Mine] 点击菜单项:', item.text);
    if (item.path) {
      Taro.switchTab({
        url: item.path,
        fail: () => {
          Taro.navigateTo({
            url: item.path as string,
            fail: () => {
              Taro.showToast({ title: '功能开发中', icon: 'none' });
            }
          });
        }
      });
    } else {
      Taro.showToast({ title: '功能开发中', icon: 'none' });
    }
  };

  const handleEditProfile = () => {
    console.log('[Mine] 编辑资料');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <View className={styles.userSection}>
          <Image
            className={styles.avatar}
            src={mockCurrentUser.avatar}
            mode="aspectFill"
          />
          <View className={styles.userInfo}>
            <Text className={styles.userName}>{mockCurrentUser.name}</Text>
            <Text className={styles.userDesc}>
              {mockCurrentUser.isOrganizer ? '🏆 认证组织者' : '亲子露营爱好者'}
            </Text>
          </View>
          <Button
            className={styles.editBtn}
            onClick={handleEditProfile}
          >
            编辑
          </Button>
        </View>
      </View>

      <View className={styles.statsCard}>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.registrationCount}</Text>
          <Text className={styles.statLabel}>报名活动</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.feedbackCount}</Text>
          <Text className={styles.statLabel}>发布评价</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.favoriteCount}</Text>
          <Text className={styles.statLabel}>收藏活动</Text>
        </View>
      </View>

      <ScrollView scrollY className={styles.menuSection}>
        {menuGroups.map((group, groupIndex) => (
          <View key={groupIndex} className={styles.menuGroup}>
            {group.map((item, itemIndex) => (
              <View
                key={itemIndex}
                className={styles.menuItem}
                onClick={() => handleMenuClick(item)}
              >
                <Text className={styles.menuIcon}>{item.icon}</Text>
                <Text className={styles.menuText}>{item.text}</Text>
                {item.badge && item.badge > 0 && (
                  <View className={styles.menuBadge}>
                    {item.badge > 99 ? '99+' : item.badge}
                  </View>
                )}
                <Text className={styles.menuArrow}>›</Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default MinePage;
