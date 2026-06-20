import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const ActivityPublishPage: React.FC = () => {
  const handlePublish = () => {
    console.log('[ActivityPublish] 发布活动');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📝</Text>
      <Text className={styles.title}>发布活动</Text>
      <Text className={styles.desc}>
        组织者可在此发布新的亲子露营活动
      </Text>
      <Button className={styles.btn} onClick={handlePublish}>
        创建新活动
      </Button>
    </View>
  );
};

export default ActivityPublishPage;
