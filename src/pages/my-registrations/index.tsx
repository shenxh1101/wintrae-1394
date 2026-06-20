import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, Button, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';
import { Registration, RegistrationStatus } from '@/types';
import { mockMyRegistrations } from '@/data/mock';
import StatusTag from '@/components/StatusTag';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const statusTabs: { key: string; label: string; status?: RegistrationStatus }[] = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待审核', status: 'pending' },
  { key: 'approved', label: '已通过', status: 'approved' },
  { key: 'waitlist', label: '候补中', status: 'waitlist' },
  { key: 'cancelled', label: '已取消', status: 'cancelled' }
];

const MyRegistrationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  useEffect(() => {
    console.log('[MyRegistrations] 加载我的报名');
    setRegistrations(mockMyRegistrations);
  }, []);

  const filteredRegistrations = useMemo(() => {
    if (activeTab === 'all') {
      return registrations;
    }
    return registrations.filter((item) => item.status === activeTab);
  }, [activeTab, registrations]);

  const handleViewDetail = (registration: Registration) => {
    console.log('[MyRegistrations] 查看报名详情:', registration.id);
    Taro.navigateTo({
      url: `/pages/activity-detail/index?id=${registration.activityId}`
    });
  };

  const handleCancel = (registration: Registration) => {
    console.log('[MyRegistrations] 取消报名:', registration.id);
    Taro.showModal({
      title: '确认取消',
      content: '确定要取消这个报名吗？',
      success: (res) => {
        if (res.confirm) {
          const updated = registrations.map((item) =>
            item.id === registration.id
              ? { ...item, status: 'cancelled' as RegistrationStatus }
              : item
          );
          setRegistrations(updated);
          Taro.showToast({ title: '已取消报名', icon: 'success' });
        }
      }
    });
  };

  const handleCheckin = (registration: Registration) => {
    console.log('[MyRegistrations] 前往签到:', registration.id);
    Taro.navigateTo({
      url: `/pages/checkin/index?activityId=${registration.activityId}`
    });
  };

  const handleFeedback = (registration: Registration) => {
    console.log('[MyRegistrations] 评价活动:', registration.id);
    Taro.navigateTo({
      url: `/pages/feedback/index?activityId=${registration.activityId}`
    });
  };

  const renderActions = (registration: Registration) => {
    switch (registration.status) {
      case 'pending':
        return (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.outline)}
              onClick={() => handleCancel(registration)}
            >
              取消报名
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleViewDetail(registration)}
            >
              查看详情
            </Button>
          </View>
        );
      case 'approved':
        return (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.secondary)}
              onClick={() => handleFeedback(registration)}
            >
              去评价
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleCheckin(registration)}
            >
              签到
            </Button>
          </View>
        );
      case 'waitlist':
        return (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.outline)}
              onClick={() => handleCancel(registration)}
            >
              退出候补
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleViewDetail(registration)}
            >
              查看详情
            </Button>
          </View>
        );
      case 'cancelled':
        return (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleViewDetail(registration)}
            >
              重新报名
            </Button>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View className={styles.container}>
      <View className={styles.tabs}>
        {statusTabs.map((tab) => (
          <View
            key={tab.key}
            className={classNames(
              styles.tabItem,
              activeTab === tab.key && styles.active
            )}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </View>
        ))}
      </View>

      <ScrollView
        scrollY
        className={styles.registrationList}
      >
        {filteredRegistrations.length > 0 ? (
          filteredRegistrations.map((registration) => (
            <View
              key={registration.id}
              className={styles.card}
              onClick={() => handleViewDetail(registration)}
            >
              <View className={styles.cardHeader}>
                <Text className={styles.activityTitle}>
                  {registration.activityTitle}
                </Text>
                <StatusTag status={registration.status} />
              </View>

              <View className={styles.cardContent}>
                <View className={styles.infoRow}>
                  <Text className={styles.infoLabel}>报名家庭</Text>
                  <Text className={styles.infoValue}>{registration.familyName}</Text>
                </View>
                <View className={styles.infoRow}>
                  <Text className={styles.infoLabel}>参与人数</Text>
                  <Text className={styles.infoValue}>
                    {registration.memberCount} 人
                    {registration.status === 'waitlist' &&
                      registration.waitlistPosition && (
                        <Text className={styles.waitlistBadge}>
                          候补第 {registration.waitlistPosition} 位
                        </Text>
                      )}
                  </Text>
                </View>
                <View className={styles.infoRow}>
                  <Text className={styles.infoLabel}>报名时间</Text>
                  <Text className={styles.infoValue}>{registration.createdAt}</Text>
                </View>
                {registration.specialRequirements && (
                  <View className={styles.infoRow}>
                    <Text className={styles.infoLabel}>特殊需求</Text>
                    <Text className={styles.infoValue}>
                      {registration.specialRequirements}
                    </Text>
                  </View>
                )}
              </View>

              <View className={styles.cardFooter}>
                <View>
                  <Text className={styles.price}>¥{registration.totalPrice}</Text>
                  <Text className={styles.priceUnit}>/共{registration.memberCount}人</Text>
                </View>
                {renderActions(registration)}
              </View>
            </View>
          ))
        ) : (
          <EmptyState text="暂无报名记录" icon="📋" />
        )}
      </ScrollView>
    </View>
  );
};

export default MyRegistrationsPage;
