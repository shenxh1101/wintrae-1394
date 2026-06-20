import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const RegistrationManagePage: React.FC = () => {
  const handleManage = () => {
    console.log('[RegistrationManage] 管理报名');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.icon}>👥</Text>
      <Text className={styles.title}>报名管理</Text>
      <Text className={styles.desc}>
        组织者可在此审核报名、调整候补顺序、发送行前通知
      </Text>
      <Button className={styles.btn} onClick={handleManage}>
        查看报名列表
      </Button>
    </View>
  );
};

export default RegistrationManagePage;
