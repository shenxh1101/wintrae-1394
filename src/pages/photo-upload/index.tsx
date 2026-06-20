import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';

const PhotoUploadPage: React.FC = () => {
  const handleUpload = () => {
    console.log('[PhotoUpload] 上传照片');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.icon}>📸</Text>
      <Text className={styles.title}>照片回收</Text>
      <Text className={styles.desc}>
        活动后可在此上传照片，与其他家庭分享美好回忆
      </Text>
      <Button className={styles.btn} onClick={handleUpload}>
        上传照片
      </Button>
    </View>
  );
};

export default PhotoUploadPage;
