import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, Image, Button, ScrollView } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import classNames from 'classnames';
import { Activity } from '@/types';
import { useAppStore } from '@/store';
import styles from './index.module.scss';

const ActivityDetailPage: React.FC = () => {
  const router = useRouter();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const getActivityById = useAppStore((state) => state.getActivityById);
  const allPhotos = useAppStore((state) => state.photos);
  const allFeedbacks = useAppStore((state) => state.feedbacks);

  const activityId = useMemo(() => router.params.id || '1', [router.params.id]);

  const photos = useMemo(
    () => allPhotos.filter((p) => p.activityId === activityId),
    [allPhotos, activityId]
  );

  const feedbacks = useMemo(
    () => allFeedbacks.filter((f) => f.activityId === activityId),
    [allFeedbacks, activityId]
  );

  const avgRating = useMemo(() => {
    if (feedbacks.length === 0) return 0;
    const sum = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  const loadData = () => {
    console.log('[ActivityDetail] 加载活动详情，活动ID:', activityId);
    const found = getActivityById(activityId);
    if (found) {
      setActivity(found);
      Taro.setNavigationBarTitle({ title: found.title });
    } else {
      Taro.showToast({ title: '活动不存在', icon: 'none' });
    }
  };

  useDidShow(() => {
    loadData();
  });

  useEffect(() => {
    loadData();
  }, [activityId, getActivityById]);

  const handleFavorite = () => {
    console.log('[ActivityDetail] 收藏活动');
    setIsFavorite(!isFavorite);
    Taro.showToast({
      title: isFavorite ? '已取消收藏' : '收藏成功',
      icon: 'success'
    });
  };

  const handleBook = () => {
    if (!activity) return;
    console.log('[ActivityDetail] 立即报名:', activity.id);
    if (activity.status === 'full') {
      Taro.navigateTo({
        url: `/pages/registration/index?activityId=${activity.id}&waitlist=1`
      });
    } else {
      Taro.navigateTo({
        url: `/pages/registration/index?activityId=${activity.id}`
      });
    }
  };

  const handleContactOrganizer = () => {
    console.log('[ActivityDetail] 联系组织者');
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  if (!activity) {
    return (
      <View className={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  const isFull = activity.status === 'full';
  const isEnded = activity.status === 'ended';
  const canBook = !isEnded;

  return (
    <View className={styles.container}>
      <ScrollView scrollY>
        <View className={styles.cover}>
          <Image
            className={styles.coverImage}
            src={activity.cover}
            mode="aspectFill"
          />
          <View className={styles.coverOverlay} />
          <Text className={styles.coverTitle}>{activity.title}</Text>
        </View>

        <View className={styles.content}>
          <View className={styles.infoCard}>
            <View className={styles.priceRow}>
              <Text className={styles.price}>¥{activity.price}</Text>
              <Text className={styles.priceUnit}>/人</Text>
              {activity.originalPrice && (
                <Text className={styles.originalPrice}>
                  ¥{activity.originalPrice}
                </Text>
              )}
              <Text className={styles.slotInfo}>
                已报 {activity.registeredCount}/{activity.totalSlots} 人
              </Text>
            </View>
            <View className={styles.infoGrid}>
              <View className={styles.infoItem}>
                <Text className={styles.infoIcon}>⏰</Text>
                <View>
                  <Text className={styles.infoValue}>{activity.startTime}</Text>
                  <Text className={styles.infoValue}>{activity.duration}</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoIcon}>📍</Text>
                <Text className={styles.infoValue}>{activity.location}</Text>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoIcon}>👶</Text>
                <Text className={styles.infoValue}>适龄 {activity.ageRange}</Text>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoIcon}>👥</Text>
                <Text className={styles.infoValue}>
                  候补 {activity.waitlistCount} 人
                </Text>
              </View>
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>✨</Text>
              活动亮点
            </Text>
            <View className={styles.highlights}>
              {activity.highlights.map((highlight, index) => (
                <View key={index} className={styles.highlightTag}>
                  {highlight}
                </View>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>📝</Text>
              活动介绍
            </Text>
            <Text className={styles.description}>{activity.description}</Text>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🗓️</Text>
              行程安排
            </Text>
            <View className={styles.itinerary}>
              {activity.itinerary.map((item, index) => (
                <View key={index} className={styles.itineraryItem}>
                  <View className={styles.dayBadge}>D{item.day}</View>
                  <View className={styles.itineraryContent}>
                    <Text className={styles.itineraryTime}>{item.time}</Text>
                    <Text className={styles.itineraryTitle}>{item.title}</Text>
                    <Text className={styles.itineraryDesc}>{item.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>⚠️</Text>
              注意事项
            </Text>
            <View className={styles.noticeList}>
              {activity.notices.map((notice, index) => (
                <View key={index} className={styles.noticeItem}>
                  <Text className={styles.noticeDot}>•</Text>
                  <Text>{notice}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🎒</Text>
              装备清单
            </Text>
            <View className={styles.equipmentList}>
              {activity.equipmentList.map((item, index) => (
                <View key={index} className={styles.equipmentItem}>
                  <Text className={styles.equipmentIcon}>✅</Text>
                  {item}
                </View>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.sectionIcon}>🏢</Text>
              组织者
            </Text>
            <View className={styles.organizer}>
              <Image
                className={styles.organizerAvatar}
                src={activity.organizer.avatar}
                mode="aspectFill"
              />
              <View className={styles.organizerInfo}>
                <Text className={styles.organizerName}>
                  {activity.organizer.name}
                </Text>
                <Text className={styles.organizerDesc}>已组织 28 场活动</Text>
              </View>
              <Button
                className={styles.contactBtn}
                onClick={handleContactOrganizer}
              >
                联系
              </Button>
            </View>
          </View>

          {photos.length > 0 && (
            <View className={styles.section}>
              <View className={styles.sectionHeader}>
                <Text className={styles.sectionTitle}>
                  <Text className={styles.sectionIcon}>📸</Text>
                  活动照片
                </Text>
                <Text
                  className={styles.sectionMore}
                  onClick={() =>
                    Taro.navigateTo({
                      url: `/pages/photo-upload/index?activityId=${activity.id}`
                    })
                  }
                >
                  查看全部 ({photos.length}) →
                </Text>
              </View>
              <View className={styles.photoWall}>
                {photos.slice(0, 6).map((photo) => (
                  <View
                    key={photo.id}
                    className={styles.photoItem}
                    onClick={() =>
                      Taro.previewImage({
                        current: photo.url,
                        urls: photos.map((p) => p.url)
                      })
                    }
                  >
                    <Image src={photo.url} mode="aspectFill" className={styles.photoImg} />
                  </View>
                ))}
              </View>
            </View>
          )}

          {feedbacks.length > 0 && (
            <View className={styles.section}>
              <View className={styles.sectionHeader}>
                <Text className={styles.sectionTitle}>
                  <Text className={styles.sectionIcon}>💬</Text>
                  用户评价
                </Text>
                <View style={{ display: 'flex', alignItems: 'center' }}>
                  {avgRating > 0 && (
                    <Text style={{ color: '#F59E0B', fontSize: 26, marginRight: 8 }}>
                      ★ {avgRating}
                    </Text>
                  )}
                  <Text
                    className={styles.sectionMore}
                    onClick={() =>
                      Taro.navigateTo({
                        url: `/pages/feedback/index?activityId=${activity.id}`
                      })
                    }
                  >
                    全部 ({feedbacks.length}) →
                  </Text>
                </View>
              </View>
              <View className={styles.feedbackList}>
                {feedbacks.slice(0, 3).map((fb) => (
                  <View key={fb.id} className={styles.feedbackItem}>
                    <View className={styles.feedbackHeader}>
                      <View className={styles.feedbackUser}>
                        <View className={styles.feedbackAvatar}>
                          {fb.userName.charAt(0)}
                        </View>
                        <View>
                          <Text className={styles.feedbackName}>{fb.userName}</Text>
                          <Text className={styles.feedbackTime}>{fb.createdAt}</Text>
                        </View>
                      </View>
                      <View style={{ color: '#F59E0B', fontSize: 24 }}>
                        {'★'.repeat(fb.rating)}
                        <Text style={{ color: '#D1D5DB' }}>
                          {'★'.repeat(5 - fb.rating)}
                        </Text>
                      </View>
                    </View>
                    <Text className={styles.feedbackContent}>{fb.content}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.bottomPrice}>
          <View>
            <Text className={styles.bottomPriceText}>¥{activity.price}</Text>
            <Text className={styles.bottomPriceUnit}>/人</Text>
          </View>
          <Text className={styles.bottomPriceDesc}>先报名，审核通过后付款</Text>
        </View>
        <View className={styles.bottomActions}>
          <Button
            className={styles.favoriteBtn}
            onClick={handleFavorite}
          >
            {isFavorite ? '❤️' : '🤍'}
          </Button>
          <Button
            className={classNames(
              styles.bookBtn,
              !canBook && styles.disabled,
              isFull && styles.waitlist
            )}
            disabled={!canBook}
            onClick={handleBook}
          >
            {isEnded ? '活动已结束' : isFull ? '候补报名' : '立即报名'}
          </Button>
        </View>
      </View>
    </View>
  );
};

export default ActivityDetailPage;
