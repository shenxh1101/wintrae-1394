import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const CheckinPage: React.FC = () => {
  const handleScan = () => {
    console.log('[Checkin] 扫码签到');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📱</Text>
      <Text className={styles.title}>签到核销</Text>
      <Text className={styles.desc}>
        组织者可在此页面扫码或手动核销到场家庭
      </Text>
      <Button className={styles.btn} onClick={handleScan}>
        扫码签到
      </Button>
    </View>
  );
};

export default CheckinPage;
