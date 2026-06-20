import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Button,
  Image,
  ScrollView,
  Picker
} from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { useAppStore } from '@/store';
import { Photo } from '@/types';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const SAMPLE_PHOTOS = [
  'https://picsum.photos/id/1018/400/300',
  'https://picsum.photos/id/1015/400/300',
  'https://picsum.photos/id/1019/400/300',
  'https://picsum.photos/id/1039/400/300',
  'https://picsum.photos/id/1036/400/300',
  'https://picsum.photos/id/1044/400/300',
  'https://picsum.photos/id/1043/400/300',
  'https://picsum.photos/id/1057/400/300'
];

const PhotoUploadPage: React.FC = () => {
  const router = useRouter();
  const activities = useAppStore((state) => state.activities);
  const allPhotos = useAppStore((state) => state.photos);
  const addPhoto = useAppStore((state) => state.addPhoto);
  const currentUserId = useAppStore((state) => state.currentUserId);

  const [selectedActivityId, setSelectedActivityId] = useState<string>(
    router.params.activityId || (activities.length > 0 ? activities[0].id : '')
  );
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);

  const activityPhotos = useMemo(() => {
    return allPhotos.filter((p) => p.activityId === selectedActivityId);
  }, [allPhotos, selectedActivityId]);

  const handleChooseImages = () => {
    console.log('[PhotoUpload] 选择照片');
    Taro.showLoading({ title: '加载照片...' });
    setTimeout(() => {
      Taro.hideLoading();
      const randomPhotos = SAMPLE_PHOTOS.sort(() => Math.random() - 0.5).slice(0, 3);
      const newSelected = [...selectedPhotos];
      randomPhotos.forEach((p) => {
        if (!newSelected.includes(p)) {
          newSelected.push(p);
        }
      });
      setSelectedPhotos(newSelected);
      Taro.showToast({
        title: `已选择 ${newSelected.length} 张`,
        icon: 'success'
      });
    }, 500);
  };

  const handleRemovePreview = (url: string) => {
    setSelectedPhotos(selectedPhotos.filter((p) => p !== url));
  };

  const handleUpload = () => {
    if (selectedPhotos.length === 0) {
      Taro.showToast({ title: '请先选择照片', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '上传中...' });
    setTimeout(() => {
      selectedPhotos.forEach((url) => {
        const newPhoto: Photo = {
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          activityId: selectedActivityId,
          userId: currentUserId,
          userName: '露营爱好者',
          url,
          createdAt: new Date().toLocaleString('zh-CN')
        };
        addPhoto(newPhoto);
      });
      setSelectedPhotos([]);
      Taro.hideLoading();
      Taro.showToast({ title: '上传成功', icon: 'success' });
    }, 1000);
  };

  const handlePreviewPhoto = (url: string) => {
    Taro.previewImage({
      current: url,
      urls: activityPhotos.map((p) => p.url)
    });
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
            {activities.find((a) => a.id === selectedActivityId)?.title ||
              '请选择活动'}{' '}
            ▾
          </View>
        </Picker>
      </View>

      <View className={styles.uploadSection}>
        <Text className={styles.uploadIcon}>📸</Text>
        <Text className={styles.uploadTitle}>上传活动照片</Text>
        <Text className={styles.uploadDesc}>
          分享您的精彩瞬间，让更多家庭看到美好的露营回忆
        </Text>
        <Button className={styles.uploadBtn} onClick={handleChooseImages}>
          选择照片
        </Button>

        {selectedPhotos.length > 0 && (
          <View>
            <View className={styles.previewList}>
              {selectedPhotos.map((url) => (
                <View key={url} className={styles.previewItem}>
                  <Image src={url} mode="aspectFill" />
                  <View
                    className={styles.photoRemove}
                    onClick={() => handleRemovePreview(url)}
                  >
                    ×
                  </View>
                </View>
              ))}
            </View>
            <Button
              className={styles.uploadBtn}
              style={{ marginTop: 24 }}
              onClick={handleUpload}
            >
              上传 {selectedPhotos.length} 张照片
            </Button>
          </View>
        )}
      </View>

      <View className={styles.sectionTitle}>
        照片墙
        <Text className={styles.sectionCount}>共 {activityPhotos.length} 张</Text>
      </View>

      <ScrollView scrollY>
        {activityPhotos.length > 0 ? (
          <View className={styles.photoWall}>
            {activityPhotos.map((photo) => (
              <View
                key={photo.id}
                className={styles.photoItem}
                onClick={() => handlePreviewPhoto(photo.url)}
              >
                <Image src={photo.url} mode="aspectFill" />
              </View>
            ))}
          </View>
        ) : (
          <EmptyState text="暂无照片，快来上传第一张吧" icon="📷" />
        )}
      </ScrollView>
    </View>
  );
};

export default PhotoUploadPage;
