import React, { useState } from 'react';
import { View, Text, Input, Textarea, Button, ScrollView, Image, Picker } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { ItineraryItem as ItineraryItemType, Activity } from '@/types';
import { useAppStore } from '@/store';
import styles from './index.module.scss';

const TAG_OPTIONS = ['热门', '星空', '森林', '海边', '农场', '沙漠', '摄影', '亲子'];
const DURATION_OPTIONS = ['半天', '1天', '2天1晚', '3天2晚', '5天4晚'];
const AGE_RANGE_OPTIONS = ['3-6岁', '5-8岁', '7-12岁', '10-15岁', '全年龄段'];
const COVER_SAMPLES = [
  'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
  'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800',
  'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=800'
];

interface FormState {
  title: string;
  coverImage: string;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
  ageRange: string;
  capacity: string;
  price: string;
  originalPrice: string;
  description: string;
  highlights: string;
  duration: string;
  itinerary: ItineraryItemType[];
  notices: string[];
  equipment: string[];
  tags: string[];
}

const initialState: FormState = {
  title: '',
  coverImage: '',
  startTime: '',
  endTime: '',
  location: '',
  address: '',
  ageRange: '',
  capacity: '',
  price: '',
  originalPrice: '',
  description: '',
  highlights: '',
  duration: '',
  itinerary: [
    { id: '1', day: 1, time: '09:00', content: '' },
    { id: '2', day: 1, time: '12:00', content: '' },
    { id: '3', day: 1, time: '14:00', content: '' }
  ],
  notices: [],
  equipment: [],
  tags: []
};

const ActivityPublishPage: React.FC = () => {
  const addActivity = useAppStore((state) => state.addActivity);
  const [form, setForm] = useState<FormState>(initialState);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleTag = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const addItinerary = () => {
    setForm((prev) => {
      const last = prev.itinerary[prev.itinerary.length - 1];
      const nextDay = last ? last.day : 1;
      return {
        ...prev,
        itinerary: [
          ...prev.itinerary,
          {
            id: String(Date.now()),
            day: nextDay,
            time: '18:00',
            content: ''
          }
        ]
      };
    });
  };

  const removeItinerary = (id: string) => {
    setForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((i) => i.id !== id)
    }));
  };

  const updateItinerary = (id: string, field: 'day' | 'time' | 'content', value: string | number) => {
    setForm((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((i) =>
        i.id === id
          ? { ...i, [field]: field === 'day' ? Number(value) : value }
          : i
      )
    }));
  };

  const addNotice = () => {
    setForm((prev) => ({ ...prev, notices: [...prev.notices, ''] }));
  };

  const updateNotice = (idx: number, val: string) => {
    setForm((prev) => {
      const arr = [...prev.notices];
      arr[idx] = val;
      return { ...prev, notices: arr };
    });
  };

  const removeNotice = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      notices: prev.notices.filter((_, i) => i !== idx)
    }));
  };

  const addEquipment = () => {
    setForm((prev) => ({ ...prev, equipment: [...prev.equipment, ''] }));
  };

  const updateEquipment = (idx: number, val: string) => {
    setForm((prev) => {
      const arr = [...prev.equipment];
      arr[idx] = val;
      return { ...prev, equipment: arr };
    });
  };

  const removeEquipment = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      equipment: prev.equipment.filter((_, i) => i !== idx)
    }));
  };

  const handlePickCover = () => {
    const idx = Math.floor(Math.random() * COVER_SAMPLES.length);
    setForm((prev) => ({ ...prev, coverImage: COVER_SAMPLES[idx] }));
    Taro.showToast({ title: '封面已选择', icon: 'success' });
  };

  const handleReset = () => {
    Taro.showModal({
      title: '确认重置',
      content: '重置后所有填写内容将丢失',
      success: (res) => {
        if (res.confirm) {
          setForm(initialState);
          Taro.showToast({ title: '已重置', icon: 'success' });
        }
      }
    });
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      Taro.showToast({ title: '请填写活动标题', icon: 'none' });
      return;
    }
    if (!form.location.trim()) {
      Taro.showToast({ title: '请填写活动地点', icon: 'none' });
      return;
    }
    if (!form.startTime) {
      Taro.showToast({ title: '请选择开始时间', icon: 'none' });
      return;
    }
    if (!form.ageRange) {
      Taro.showToast({ title: '请选择适龄范围', icon: 'none' });
      return;
    }
    if (!form.capacity || isNaN(Number(form.capacity))) {
      Taro.showToast({ title: '请填写有效名额', icon: 'none' });
      return;
    }
    if (!form.price || isNaN(Number(form.price))) {
      Taro.showToast({ title: '请填写有效费用', icon: 'none' });
      return;
    }

    const newActivity: Activity = {
      id: String(Date.now()),
      title: form.title,
      coverImage: form.coverImage || COVER_SAMPLES[0],
      startTime: form.startTime,
      endTime: form.endTime || form.startTime,
      location: form.location,
      address: form.address,
      ageRange: form.ageRange,
      capacity: Number(form.capacity),
      registered: 0,
      waitlist: 0,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      description: form.description,
      highlights: form.highlights ? form.highlights.split('\n').filter((s) => s.trim()) : [],
      duration: form.duration || '1天',
      itinerary: form.itinerary.filter((i) => i.content.trim()),
      notices: form.notices.filter((s) => s.trim()),
      equipment: form.equipment.filter((s) => s.trim()),
      tags: form.tags.length > 0 ? form.tags : ['亲子'],
      status: 'recruiting',
      organizer: {
        name: '亲子露营俱乐部',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
        phone: '400-888-8888'
      },
      createdAt: new Date().toLocaleDateString('zh-CN')
    };

    addActivity(newActivity);
    console.log('[ActivityPublish] 活动已发布:', newActivity);

    Taro.showToast({
      title: '活动发布成功',
      icon: 'success',
      duration: 1500
    });

    setTimeout(() => {
      Taro.switchTab({ url: '/pages/home/index' });
    }, 1500);
  };

  return (
    <ScrollView scrollY className={styles.container}>
      <View className={styles.formCard}>
        <Text className={styles.sectionTitle}>📌 基本信息</Text>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>
            活动封面
          </Text>
          <View className={styles.coverPicker} onClick={handlePickCover}>
            {form.coverImage ? (
              <Image src={form.coverImage} className={styles.coverImg} mode="aspectFill" />
            ) : (
              <View className={styles.coverPlaceholder}>
                <Text className={styles.coverIcon}>📷</Text>
                <Text className={styles.coverText}>点击选择活动封面</Text>
              </View>
            )}
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>
            活动标题
          </Text>
          <Input
            className={styles.formInput}
            placeholder="如：夏日星空亲子露营2日游"
            value={form.title}
            onInput={(e) => update('title', e.detail.value)}
          />
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>
                <Text className={styles.formLabelRequired}>*</Text>
                开始日期
              </Text>
              <Picker
                mode="date"
                value={form.startTime}
                onChange={(e) => update('startTime', e.detail.value)}
              >
                <View className={styles.formInput} style={{ display: 'flex', alignItems: 'center' }}>
                  {form.startTime || '请选择开始日期'}
                </View>
              </Picker>
            </View>
          </View>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>结束日期</Text>
              <Picker
                mode="date"
                value={form.endTime}
                onChange={(e) => update('endTime', e.detail.value)}
              >
                <View className={styles.formInput} style={{ display: 'flex', alignItems: 'center' }}>
                  {form.endTime || '请选择结束日期'}
                </View>
              </Picker>
            </View>
          </View>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>
                <Text className={styles.formLabelRequired}>*</Text>
                活动地点
              </Text>
              <Input
                className={styles.formInput}
                placeholder="如：北京延庆玉渡山"
                value={form.location}
                onInput={(e) => update('location', e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>详细地址</Text>
              <Input
                className={styles.formInput}
                placeholder="集合地址/导航地址"
                value={form.address}
                onInput={(e) => update('address', e.detail.value)}
              />
            </View>
          </View>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>
                <Text className={styles.formLabelRequired}>*</Text>
                适龄范围
              </Text>
              <Picker
                range={AGE_RANGE_OPTIONS}
                onChange={(e) => update('ageRange', AGE_RANGE_OPTIONS[Number(e.detail.value)])}
              >
                <View className={styles.formInput} style={{ display: 'flex', alignItems: 'center' }}>
                  {form.ageRange || '请选择适龄范围'}
                </View>
              </Picker>
            </View>
          </View>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>活动时长</Text>
              <Picker
                range={DURATION_OPTIONS}
                onChange={(e) => update('duration', DURATION_OPTIONS[Number(e.detail.value)])}
              >
                <View className={styles.formInput} style={{ display: 'flex', alignItems: 'center' }}>
                  {form.duration || '请选择活动时长'}
                </View>
              </Picker>
            </View>
          </View>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>
                <Text className={styles.formLabelRequired}>*</Text>
                总名额
              </Text>
              <Input
                className={styles.formInput}
                type="number"
                placeholder="如：20"
                value={form.capacity}
                onInput={(e) => update('capacity', e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>
                <Text className={styles.formLabelRequired}>*</Text>
                活动费用 (元)
              </Text>
              <Input
                className={styles.formInput}
                type="digit"
                placeholder="如：598"
                value={form.price}
                onInput={(e) => update('price', e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRowItem}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>原价 (元)</Text>
              <Input
                className={styles.formInput}
                type="digit"
                placeholder="选填"
                value={form.originalPrice}
                onInput={(e) => update('originalPrice', e.detail.value)}
              />
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>活动标签</Text>
          <View className={styles.tagList}>
            {TAG_OPTIONS.map((tag) => (
              <Text
                key={tag}
                className={form.tags.includes(tag) ? `${styles.tagItem} ${styles.selected}` : styles.tagItem}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Text>
            ))}
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>活动介绍</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="介绍活动的整体内容、特色亮点等..."
            value={form.description}
            onInput={(e) => update('description', e.detail.value)}
            maxlength={1000}
          />
          <Text className={styles.textareaCount}>{form.description.length}/1000</Text>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>活动亮点</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="每行一个亮点，如：&#10;专属星空观测活动&#10;专业摄影跟拍服务"
            value={form.highlights}
            onInput={(e) => update('highlights', e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.sectionTitle}>🗓️ 行程安排</Text>
        {form.itinerary.map((item, idx) => (
          <View key={item.id} className={styles.itineraryItem}>
            {form.itinerary.length > 1 && (
              <View className={styles.itineraryRemove} onClick={() => removeItinerary(item.id)}>
                ×
              </View>
            )}
            <View className={styles.itineraryRow}>
              <Input
                className={styles.itineraryInput}
                style={{ width: '30%', flex: 'none' }}
                type="number"
                placeholder="第几天"
                value={String(item.day)}
                onInput={(e) => updateItinerary(item.id, 'day', e.detail.value)}
              />
              <Picker
                mode="time"
                value={item.time}
                onChange={(e) => updateItinerary(item.id, 'time', e.detail.value)}
              >
                <View className={styles.itineraryInput} style={{ width: '200rpx', display: 'flex', alignItems: 'center' }}>
                  {item.time}
                </View>
              </Picker>
            </View>
            <View className={styles.itineraryRow}>
              <Textarea
                className={styles.itineraryTextarea}
                placeholder="活动内容描述，如：集合签到，介绍活动、讲解安全注意事项..."
                value={item.content}
                onInput={(e) => updateItinerary(item.id, 'content', e.detail.value)}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        ))}
        <Button className={styles.addBtn} onClick={addItinerary}>
          + 添加行程节点
        </Button>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.sectionTitle}>⚠️ 注意事项</Text>
        {form.notices.map((notice, idx) => (
          <View key={idx} className={styles.listInputItem}>
            <Input
              className={styles.listInput}
              placeholder={`注意事项 ${idx + 1}`}
              value={notice}
              onInput={(e) => updateNotice(idx, e.detail.value)}
            />
            <View className={styles.listRemove} onClick={() => removeNotice(idx)}>×</View>
          </View>
        ))}
        <Button className={styles.addBtn} onClick={addNotice}>
          + 添加注意事项
        </Button>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.sectionTitle}>🎒 装备清单</Text>
        {form.equipment.map((eq, idx) => (
          <View key={idx} className={styles.listInputItem}>
            <Input
              className={styles.listInput}
              placeholder={`装备 ${idx + 1}`}
              value={eq}
              onInput={(e) => updateEquipment(idx, e.detail.value)}
            />
            <View className={styles.listRemove} onClick={() => removeEquipment(idx)}>×</View>
          </View>
        ))}
        <Button className={styles.addBtn} onClick={addEquipment}>
          + 添加装备
        </Button>
      </View>

      <View className={styles.bottomBar}>
        <Button className={`${styles.bottomBtn} ${styles.outline}`} onClick={handleReset}>
          重置
        </Button>
        <Button className={`${styles.bottomBtn} ${styles.primary}`} onClick={handleSubmit}>
          发布活动
        </Button>
      </View>
    </ScrollView>
  );
};

export default ActivityPublishPage;
