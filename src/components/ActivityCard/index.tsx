import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';
import { Activity } from '@/types';
import styles from './index.module.scss';

interface ActivityCardProps {
  activity: Activity;
  onClick?: () => void;
}

const statusTextMap: Record<string, string> = {
  upcoming: '报名中',
  full: '已满员',
  ongoing: '进行中',
  ended: '已结束'
};

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/activity-detail/index?id=${activity.id}`
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.coverWrapper}>
        <Image
          className={styles.cover}
          src={activity.cover}
          mode="aspectFill"
        />
        <View className={styles.tags}>
          {activity.tags.slice(0, 2).map((tag, index) => (
            <View key={index} className={styles.tag}>
              {tag}
            </View>
          ))}
        </View>
        <View className={classNames(styles.statusTag, styles[activity.status])}>
          {statusTextMap[activity.status]}
        </View>
      </View>

      <View className={styles.content}>
        <Text className={styles.title}>{activity.title}</Text>
        <View className={styles.infoRow}>
          <Text className={styles.infoText}>⏰ {activity.startTime}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoText}>📍 {activity.location}</Text>
        </View>
        <View className={styles.infoRow}>
          <Text className={styles.infoText}>👶 适龄：{activity.ageRange}</Text>
        </View>
      </View>

      <View className={styles.bottom}>
        <View className={styles.priceWrapper}>
          <Text className={styles.price}>¥{activity.price}</Text>
          <Text className={styles.priceUnit}>/人</Text>
          {activity.originalPrice && (
            <Text className={styles.originalPrice}>¥{activity.originalPrice}</Text>
          )}
        </View>
        <Text className={styles.slotInfo}>
          已报 {activity.registeredCount}/{activity.totalSlots} 人
        </Text>
      </View>
    </View>
  );
};

export default ActivityCard;
