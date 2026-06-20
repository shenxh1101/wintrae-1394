import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Button,
  Textarea,
  ScrollView,
  Picker,
  Image
} from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import { useAppStore } from '@/store';
import { Feedback } from '@/types';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const RATING_TEXTS = ['', '非常差', '差', '一般', '满意', '非常满意'];

const FeedbackPage: React.FC = () => {
  const router = useRouter();
  const activities = useAppStore((state) => state.activities);
  const allFeedbacks = useAppStore((state) => state.feedbacks);
  const addFeedback = useAppStore((state) => state.addFeedback);
  const currentUserId = useAppStore((state) => state.currentUserId);

  const [selectedActivityId, setSelectedActivityId] = useState<string>(
    router.params.activityId || (activities.length > 0 ? activities[0].id : '')
  );
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');

  const activityFeedbacks = useMemo(() => {
    return allFeedbacks.filter((f) => f.activityId === selectedActivityId);
  }, [allFeedbacks, selectedActivityId]);

  const handleSubmit = () => {
    if (rating === 0) {
      Taro.showToast({ title: '请选择评分', icon: 'none' });
      return;
    }
    if (!content.trim()) {
      Taro.showToast({ title: '请填写评价内容', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '提交中...' });
    setTimeout(() => {
      const newFeedback: Feedback = {
        id: `fb-${Date.now()}`,
        activityId: selectedActivityId,
        userId: currentUserId,
        userName: '露营爱好者',
        rating,
        content: content.trim(),
        createdAt: new Date().toLocaleString('zh-CN')
      };
      addFeedback(newFeedback);
      setContent('');
      setRating(5);
      Taro.hideLoading();
      Taro.showToast({ title: '评价成功', icon: 'success' });
    }, 800);
  };

  const renderStars = (count: number, size: 'big' | 'small' = 'big') => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (size === 'big') {
        stars.push(
          <Text
            key={i}
            className={classNames(styles.star, i <= rating && styles.active)}
            onClick={() => setRating(i)}
          >
            ★
          </Text>
        );
      } else {
        stars.push(
          <Text
            key={i}
            className={i <= count ? styles.starsSmall : styles.starsSmallGray}
          >
            ★
          </Text>
        );
      }
    }
    return stars;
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

      <View className={styles.formCard}>
        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>活动评分</Text>
          <View style={{ display: 'flex', alignItems: 'center' }}>
            <View className={styles.starsRow}>{renderStars(rating)}</View>
            {rating > 0 && (
              <Text className={styles.ratingText}>{RATING_TEXTS[rating]}</Text>
            )}
          </View>
        </View>

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>评价内容</Text>
          <Textarea
            className={styles.textarea}
            placeholder="分享您的活动体验，帮助其他家庭做出更好的选择..."
            value={content}
            onInput={(e) => setContent(e.detail.value)}
            maxlength={500}
          />
          <Text className={styles.textareaCount}>{content.length}/500</Text>
        </View>

        <Button className={styles.submitBtn} onClick={handleSubmit}>
          提交评价
        </Button>
      </View>

      <View className={styles.sectionHeader}>
        全部评价
        <Text className={styles.sectionCount}>共 {activityFeedbacks.length} 条</Text>
      </View>

      <ScrollView scrollY>
        {activityFeedbacks.length > 0 ? (
          <View className={styles.feedbackList}>
            {activityFeedbacks.map((fb) => (
              <View key={fb.id} className={styles.feedbackItem}>
                <View className={styles.feedbackHeader}>
                  <View className={styles.userInfo}>
                    <View
                      className={styles.avatar}
                      style={{
                        background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 28,
                        fontWeight: 'bold'
                      }}
                    >
                      {fb.userName.charAt(0)}
                    </View>
                    <View>
                      <Text className={styles.userName}>{fb.userName}</Text>
                      <Text className={styles.feedbackTime}>{fb.createdAt}</Text>
                    </View>
                  </View>
                  <View>{renderStars(fb.rating, 'small')}</View>
                </View>
                <Text className={styles.feedbackContent}>{fb.content}</Text>
              </View>
            ))}
          </View>
        ) : (
          <EmptyState text="暂无评价，快来写下第一条评价吧" icon="💬" />
        )}
      </ScrollView>
    </View>
  );
};

export default FeedbackPage;
