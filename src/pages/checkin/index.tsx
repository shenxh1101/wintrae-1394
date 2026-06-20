import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Button,
  ScrollView,
  Picker
} from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import { useAppStore } from '@/store';
import { Registration } from '@/types';
import StatusTag from '@/components/StatusTag';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const CheckinPage: React.FC = () => {
  const router = useRouter();
  const activities = useAppStore((state) => state.activities);
  const allRegistrations = useAppStore((state) => state.registrations);
  const checkIn = useAppStore((state) => state.checkIn);

  const [selectedActivityId, setSelectedActivityId] = useState<string>(
    router.params.activityId || (activities.length > 0 ? activities[0].id : '')
  );
  const [activeTab, setActiveTab] = useState('pending'); // pending | checked

  const activityRegistrations = useMemo(() => {
    return allRegistrations.filter((r) => r.activityId === selectedActivityId);
  }, [allRegistrations, selectedActivityId]);

  const stats = useMemo(() => {
    const approved = activityRegistrations.filter(
      (r) => r.status === 'approved' || r.status === 'checked_in'
    );
    const checked = activityRegistrations.filter((r) => r.checkedIn);
    return {
      total: approved.length,
      checked: checked.length,
      pending: approved.length - checked.length
    };
  }, [activityRegistrations]);

  const filteredList = useMemo(() => {
    const approved = activityRegistrations.filter(
      (r) => r.status === 'approved' || r.status === 'checked_in'
    );
    if (activeTab === 'checked') {
      return approved.filter((r) => r.checkedIn);
    }
    return approved.filter((r) => !r.checkedIn);
  }, [activityRegistrations, activeTab]);

  const handleCheckIn = (reg: Registration) => {
    const success = checkIn(reg.id);
    if (success) {
      Taro.showToast({
        title: `${reg.familyName} 签到成功`,
        icon: 'success'
      });
    } else {
      Taro.showToast({
        title: '该家庭已签到，请勿重复签到',
        icon: 'none'
      });
    }
  };

  const handleScanCode = () => {
    console.log('[Checkin] 模拟扫码签到');
    const pendingList = activityRegistrations.filter(
      (r) => (r.status === 'approved' || r.status === 'checked_in') && !r.checkedIn
    );

    if (pendingList.length === 0) {
      Taro.showToast({ title: '全部家庭已签到', icon: 'success' });
      return;
    }

    Taro.showActionSheet({
      itemList: pendingList.map((r) => `${r.familyName} - ${r.memberCount}人`),
      success: (res) => {
        const target = pendingList[res.tapIndex];
        if (target) {
          handleCheckIn(target);
        }
      }
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.statsBar}>
        <Text className={styles.statsTitle}>签到统计</Text>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.total}</Text>
            <Text className={styles.statLabel}>应到</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.checked}</Text>
            <Text className={styles.statLabel}>已到</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.pending}</Text>
            <Text className={styles.statLabel}>未到</Text>
          </View>
        </View>
      </View>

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
            {activities.find((a) => a.id === selectedActivityId)?.title ||
              '请选择活动'}{' '}
            ▾
          </View>
        </Picker>
      </View>

      <View className={styles.scanSection}>
        <Text className={styles.scanIcon}>📷</Text>
        <Text className={styles.scanTitle}>扫码签到</Text>
        <Text className={styles.scanDesc}>
          点击下方按钮模拟扫码，选择对应家庭快速核销签到
        </Text>
        <Button className={styles.scanBtn} onClick={handleScanCode}>
          模拟扫码签到
        </Button>
      </View>

      <View className={styles.tabs}>
        <View
          className={classNames(
            styles.tabItem,
            activeTab === 'pending' && styles.active
          )}
          onClick={() => setActiveTab('pending')}
        >
          待签到
          {stats.pending > 0 && (
            <Text className={styles.tabCount}>{stats.pending}</Text>
          )}
        </View>
        <View
          className={classNames(
            styles.tabItem,
            activeTab === 'checked' && styles.active
          )}
          onClick={() => setActiveTab('checked')}
        >
          已签到
          {stats.checked > 0 && (
            <Text className={styles.tabCount}>{stats.checked}</Text>
          )}
        </View>
      </View>

      <ScrollView scrollY className={styles.list}>
        {filteredList.length > 0 ? (
          filteredList.map((reg) => (
            <View
              key={reg.id}
              className={classNames(styles.card, reg.checkedIn && styles.checked)}
            >
              <View className={styles.cardHeader}>
                <Text className={styles.familyName}>{reg.familyName}</Text>
                <View className={styles.checkInfo}>
                  <StatusTag status={reg.status} />
                  {reg.checkedIn && (
                    <Text className={styles.checkTime}>
                      {(reg as any).checkInTime || '-'}
                    </Text>
                  )}
                </View>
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

              {!reg.checkedIn && (
                <Button
                  className={styles.checkBtn}
                  onClick={() => handleCheckIn(reg)}
                >
                  确认签到
                </Button>
              )}
              {reg.checkedIn && (
                <Button className={classNames(styles.checkBtn, styles.done)} disabled>
                  ✓ 已签到
                </Button>
              )}
            </View>
          ))
        ) : (
          <EmptyState
            text={activeTab === 'pending' ? '没有待签到的家庭' : '暂无签到记录'}
            icon="✅"
          />
        )}
      </ScrollView>
    </View>
  );
};

export default CheckinPage;
