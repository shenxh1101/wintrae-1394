import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Button,
  ScrollView,
  Picker
} from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import classNames from 'classnames';
import { useAppStore } from '@/store';
import { Registration, RegistrationStatus } from '@/types';
import StatusTag from '@/components/StatusTag';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

interface TabConfig {
  key: string;
  label: string;
  status?: RegistrationStatus;
}

const tabs: TabConfig[] = [
  { key: 'pending', label: '待审核', status: 'pending' },
  { key: 'approved', label: '已通过', status: 'approved' },
  { key: 'waitlist', label: '候补中', status: 'waitlist' },
  { key: 'checked_in', label: '已签到', status: 'checked_in' },
  { key: 'rejected', label: '已拒绝', status: 'rejected' }
];

const RegistrationManagePage: React.FC = () => {
  const router = useRouter();
  const activities = useAppStore((state) => state.activities);
  const allRegistrations = useAppStore((state) => state.registrations);
  const updateRegistrationStatus = useAppStore((state) => state.updateRegistrationStatus);
  const moveWaitlist = useAppStore((state) => state.moveWaitlist);

  const [selectedActivityId, setSelectedActivityId] = useState<string>(
    router.params.activityId || (activities.length > 0 ? activities[0].id : '')
  );
  const [activeTab, setActiveTab] = useState('pending');

  useDidShow(() => {
    if (router.params.activityId && router.params.activityId !== selectedActivityId) {
      setSelectedActivityId(router.params.activityId);
    }
  });

  const currentActivity = useMemo(
    () => activities.find((a) => a.id === selectedActivityId),
    [activities, selectedActivityId]
  );

  const activityRegistrations = useMemo(() => {
    return allRegistrations.filter((r) => r.activityId === selectedActivityId);
  }, [allRegistrations, selectedActivityId]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    activityRegistrations.forEach((r) => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });
    return counts;
  }, [activityRegistrations]);

  const filteredList = useMemo(() => {
    let list = activityRegistrations;
    if (activeTab !== 'all') {
      list = list.filter((r) => r.status === activeTab);
    }
    if (activeTab === 'waitlist') {
      list = [...list].sort(
        (a, b) => (a.waitlistPosition || 0) - (b.waitlistPosition || 0)
      );
    }
    return list;
  }, [activityRegistrations, activeTab]);

  const handleApprove = (reg: Registration) => {
    Taro.showModal({
      title: '确认通过',
      content: `确定要通过 ${reg.familyName} 的报名申请吗？`,
      success: (res) => {
        if (res.confirm) {
          updateRegistrationStatus(reg.id, 'approved');
          Taro.showToast({ title: '已通过', icon: 'success' });
        }
      }
    });
  };

  const handleReject = (reg: Registration) => {
    Taro.showModal({
      title: '确认拒绝',
      content: `确定要拒绝 ${reg.familyName} 的报名申请吗？`,
      success: (res) => {
        if (res.confirm) {
          updateRegistrationStatus(reg.id, 'rejected');
          Taro.showToast({ title: '已拒绝', icon: 'none' });
        }
      }
    });
  };

  const handleMoveWaitlist = (reg: Registration, direction: 'up' | 'down') => {
    moveWaitlist(reg.id, direction);
    Taro.showToast({
      title: direction === 'up' ? '已上移' : '已下移',
      icon: 'success'
    });
  };

  const handleSendNotice = (reg: Registration) => {
    Taro.showModal({
      title: '发送行前通知',
      content: `确定要给 ${reg.familyName} 发送集合提醒吗？\n\n集合时间：${currentActivity?.startTime}\n集合地点：${currentActivity?.address}`,
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '通知已发送', icon: 'success' });
        }
      }
    });
  };

  const renderRegistrationCard = (reg: Registration) => {
    const isFirst =
      activeTab === 'waitlist' &&
      (reg.waitlistPosition || 0) === 1;
    const isLast =
      activeTab === 'waitlist' &&
      filteredList.length > 0 &&
      (reg.waitlistPosition || 0) === filteredList.length;

    return (
      <View key={reg.id} className={styles.card}>
        <View className={styles.cardHeader}>
          <View>
            <Text className={styles.familyName}>{reg.familyName}</Text>
            <View style={{ marginTop: 8 }}>
              <StatusTag status={reg.status} />
            </View>
            {reg.status === 'checked_in' && (
              <Text className={styles.checkedInTime}>
                签到时间：{(reg as any).checkInTime || '-'}
              </Text>
            )}
          </View>
          {reg.status === 'waitlist' && reg.waitlistPosition && (
            <Text className={styles.waitlistPosition}>
              第 {reg.waitlistPosition} 位
            </Text>
          )}
        </View>

        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>联系电话</Text>
          <Text className={styles.infoValue}>{reg.contactPhone}</Text>
        </View>

        <View className={styles.membersSection}>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>参与成员</Text>
            <Text className={styles.infoValue}>{reg.memberCount} 人</Text>
          </View>
          <View className={styles.membersList}>
            {reg.members.map((m, idx) => (
              <View key={idx} className={styles.memberItem}>
                <Text className={styles.memberName}>{m.name}</Text>
                <Text className={styles.memberMeta}>
                  {m.relationship} · {m.age}岁 · {m.gender === 'male' ? '男' : '女'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {reg.equipmentList && reg.equipmentList.length > 0 && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>自带装备</Text>
            <Text className={styles.infoValue}>
              {reg.equipmentList.join('、')}
            </Text>
          </View>
        )}

        {reg.specialRequirements && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>特殊需求</Text>
            <Text className={styles.infoValue}>{reg.specialRequirements}</Text>
          </View>
        )}

        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>报名时间</Text>
          <Text className={styles.infoValue}>{reg.createdAt}</Text>
        </View>

        <View className={styles.priceRow}>
          <Text className={styles.priceLabel}>费用</Text>
          <Text className={styles.priceValue}>¥{reg.totalPrice}</Text>
        </View>

        {reg.status === 'pending' && (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.danger)}
              onClick={() => handleReject(reg)}
            >
              拒绝
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleApprove(reg)}
            >
              通过
            </Button>
          </View>
        )}

        {reg.status === 'approved' && (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.info)}
              onClick={() => handleSendNotice(reg)}
            >
              发送通知
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.outline)}
              onClick={() =>
                Taro.navigateTo({
                  url: `/pages/checkin/index?activityId=${reg.activityId}`
                })
              }
            >
              去签到
            </Button>
          </View>
        )}

        {reg.status === 'waitlist' && (
          <View className={styles.sortActions}>
            <Button
              className={styles.sortBtn}
              disabled={isFirst}
              onClick={() => handleMoveWaitlist(reg, 'up')}
            >
              ↑ 上移
            </Button>
            <Button
              className={styles.sortBtn}
              disabled={isLast}
              onClick={() => handleMoveWaitlist(reg, 'down')}
            >
              ↓ 下移
            </Button>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleApprove(reg)}
            >
              通过候补
            </Button>
          </View>
        )}

        {reg.status === 'rejected' && (
          <View className={styles.actions}>
            <Button
              className={classNames(styles.actionBtn, styles.primary)}
              onClick={() => handleApprove(reg)}
            >
              重新审核
            </Button>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={styles.container}>
      <View className={styles.activityPicker}>
        <Text className={styles.pickerLabel}>选择活动</Text>
        <Picker
          mode="selector"
          range={activities.map((a) => a.title)}
          rangeKey="title"
          value={activities.findIndex((a) => a.id === selectedActivityId)}
          onChange={(e) => {
            setSelectedActivityId(activities[e.detail.value].id);
          }}
        >
          <View className={styles.pickerSelect}>
            {currentActivity?.title || '请选择活动'} ▾
          </View>
        </Picker>
      </View>

      <View className={styles.tabs}>
        {tabs.map((tab) => (
          <View
            key={tab.key}
            className={classNames(
              styles.tabItem,
              activeTab === tab.key && styles.active
            )}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            {tabCounts[tab.key] > 0 && (
              <Text className={styles.tabCount}>{tabCounts[tab.key]}</Text>
            )}
          </View>
        ))}
      </View>

      <ScrollView scrollY className={styles.list}>
        {filteredList.length > 0 ? (
          filteredList.map(renderRegistrationCard)
        ) : (
          <EmptyState
            text={
              activeTab === 'pending'
                ? '暂无待审核报名'
                : activeTab === 'approved'
                ? '暂无已通过报名'
                : activeTab === 'waitlist'
                ? '暂无候补家庭'
                : activeTab === 'checked_in'
                ? '暂无签到家庭'
                : '暂无已拒绝报名'
            }
            icon="📋"
          />
        )}
      </ScrollView>
    </View>
  );
};

export default RegistrationManagePage;
