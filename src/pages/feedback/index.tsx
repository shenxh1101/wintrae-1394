import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const FeedbackPage: React.FC = () => {
  const handleFeedback = () => {
    console.log('[Feedback] 提交评价');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.icon}>💬</Text>
      <Text className={styles.title}>评价反馈</Text>
      <Text className={styles.desc}>
        活动结束后，可在此对活动进行评价和反馈，帮助我们改进
      </Text>
      <Button className={styles.btn} onClick={handleFeedback}>
        去评价
      </Button>
    </View>
  );
};

export default FeedbackPage;
