import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, Input, ScrollView } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classNames from 'classnames';
import { useAppStore } from '@/store';
import ActivityCard from '@/components/ActivityCard';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const categories = ['全部', '热门', '星空', '森林', '海边', '农场', '沙漠', '摄影'];

const HomePage: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');
  const storeActivities = useAppStore((state) => state.activities);

  const filteredActivities = useMemo(() => {
    let result = storeActivities;

    if (searchText) {
      result = result.filter(
        (item) =>
          item.title.includes(searchText) ||
          item.location.includes(searchText)
      );
    }

    if (activeCategory !== '全部') {
      result = result.filter((item) =>
        item.tags.some((tag) => tag.includes(activeCategory))
      );
    }

    return result;
  }, [searchText, activeCategory, storeActivities]);

  useDidShow(() => {
    console.log('[Home] 页面显示，活动数量:', storeActivities.length);
  });

  const handlePullDownRefresh = () => {
    console.log('[Home] 下拉刷新');
    Taro.showLoading({ title: '刷新中...' });
    setTimeout(() => {
      Taro.hideLoading();
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 800);
  };

  useEffect(() => {
    Taro.onPullDownRefresh?.(handlePullDownRefresh);
    return () => {
      Taro.stopPullDownRefresh();
    };
  }, []);

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>亲子露营 🏕️</Text>
        <Text className={styles.headerSubtitle}>
          带娃去野，和孩子一起探索大自然
        </Text>
        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder="搜索活动名称或地点"
            placeholder-class={styles.searchPlaceholder}
            value={searchText}
            onInput={(e) => setSearchText(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.filterSection}>
        <ScrollView
          className={styles.filterScroll}
          scrollX
          enhanced
          showScrollbar={false}
        >
          {categories.map((category) => (
            <View
              key={category}
              className={classNames(
                styles.filterItem,
                activeCategory === category && styles.active
              )}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </View>
          ))}
        </ScrollView>
      </View>

      <View className={styles.activityList}>
        <Text className={styles.sectionTitle}>
          精选活动（{filteredActivities.length}）
        </Text>

        {filteredActivities.length > 0 ? (
          filteredActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        ) : (
          <EmptyState text="暂无符合条件的活动" icon="🔍" />
        )}
      </View>
    </View>
  );
};

export default HomePage;
