import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, Image, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { Activity } from '@/types';
import { mockOrganizerActivities, mockCurrentUser } from '@/data/mock';
import { useAppStore } from '@/store';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

interface QuickAction {
  icon: string;
  text: string;
  path: string;
  params?: string;
}

const OrganizerPage: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const storeActivities = useAppStore((state) => state.activities);
  const registrations = useAppStore((state) => state.registrations);

  const stats = useMemo(() => {
    return {
      activityCount: storeActivities.length,
      registrationCount: registrations.length,
      pendingCount: registrations.filter((r) => r.status === 'pending').length,
      waitlistCount: registrations.filter((r) => r.status === 'waitlist').length
    };
  }, [storeActivities, registrations]);

  const loadData = () => {
    console.log('[Organizer] 刷新管理中心数据');
    setActivities(storeActivities.slice(0, 5));
  };

  useDidShow(() => {
    loadData();
  });

  useEffect(() => {
    loadData();
  }, [storeActivities, registrations]);

  const quickActions: QuickAction[] = [
    { icon: '📝', text: '发布活动', path: '/pages/activity-publish/index' },
    { icon: '👥', text: '报名管理', path: '/pages/registration-manage/index', params: '?activityId=1' },
    { icon: '✅', text: '签到核销', path: '/pages/checkin/index', params: '?activityId=1' },
    { icon: '📸', text: '照片回收', path: '/pages/photo-upload/index', params: '?activityId=1' },
    { icon: '💬', text: '评价查看', path: '/pages/feedback/index', params: '?activityId=1' },
    { icon: '📢', text: '行前通知', path: '/pages/registration-manage/index', params: '?activityId=1' },
    { icon: '📊', text: '数据统计', path: '/pages/organizer/index' },
    { icon: '⚙️', text: '更多设置', path: '/pages/mine/index' }
  ];

  const handleActionClick = (action: QuickAction) => {
    console.log('[Organizer] 点击快捷操作:', action.text);
    if (action.path) {
      const url = action.params ? `${action.path}${action.params}` : action.path;
      Taro.navigateTo({
        url,
        fail: (err) => {
          console.error('[Organizer] 跳转失败:', err);
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        }
      });
    }
  };

  const handleActivityClick = (activity: Activity) => {
    console.log('[Organizer] 点击活动:', activity.id);
    Taro.navigateTo({
      url: `/pages/activity-detail/index?id=${activity.id}`
    });
  };

  const handleManageActivity = (activityId: string) => {
    console.log('[Organizer] 管理活动:', activityId);
    Taro.navigateTo({
      url: `/pages/registration-manage/index?activityId=${activityId}`
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <Image
            className={styles.avatar}
            src={mockCurrentUser.avatar}
            mode="aspectFill"
          />
          <View className={styles.userText}>
            <Text className={styles.userName}>{mockCurrentUser.name}</Text>
            <Text className={styles.userRole}>组织者身份 🏆</Text>
          </View>
        </View>
      </View>

      <View className={styles.statsCard}>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.activityCount}</Text>
          <Text className={styles.statLabel}>活动总数</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.registrationCount}</Text>
          <Text className={styles.statLabel}>报名总数</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.pendingCount}</Text>
          <Text className={styles.statLabel}>待审核</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statNumber}>{stats.waitlistCount}</Text>
          <Text className={styles.statLabel}>候补中</Text>
        </View>
      </View>

      <ScrollView scrollY>
        <View className={styles.quickActions}>
          <Text className={styles.sectionTitle}>快捷操作</Text>
          <View className={styles.actionGrid}>
            {quickActions.map((action, index) => (
              <View
                key={index}
                className={styles.actionItem}
                onClick={() => handleActionClick(action)}
              >
                <Text className={styles.actionIcon}>{action.icon}</Text>
                <Text className={styles.actionText}>{action.text}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.activitySection}>
          <View className={styles.activityHeader}>
            <Text className={styles.sectionTitle}>我的活动</Text>
            <Text className={styles.moreLink}>查看全部 →</Text>
          </View>

          {activities.length > 0 ? (
            activities.map((activity) => (
              <View
                key={activity.id}
                className={styles.activityCard}
                onClick={() => handleActivityClick(activity)}
              >
                <Text className={styles.activityTitle}>{activity.title}</Text>
                <View className={styles.activityMeta}>
                  <Text className={styles.metaItem}>⏰ {activity.startTime}</Text>
                  <Text className={styles.metaItem}>📍 {activity.location}</Text>
                </View>
                <View className={styles.activityStats}>
                  <View className={styles.statBadge}>
                    <Text className={styles.statBadgeValue}>{activity.registeredCount}</Text>
                    已报名
                  </View>
                  <View className={styles.statBadge}>
                    <Text className={styles.statBadgeValue}>{activity.totalSlots}</Text>
                    总名额
                  </View>
                  <View className={styles.statBadge}>
                    <Text className={styles.statBadgeValue}>{activity.waitlistCount}</Text>
                    候补
                  </View>
                  <Button
                    className={styles.statBadge}
                    onClick={(e) => {
                      e.stopPropagation?.();
                      handleManageActivity(activity.id);
                    }}
                  >
                    <Text className={styles.statBadgeValue}>管理</Text>
                    报名
                  </Button>
                </View>
              </View>
            ))
          ) : (
            <EmptyState text="暂无活动" icon="📋" />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default OrganizerPage;
