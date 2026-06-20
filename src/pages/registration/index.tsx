import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  Input,
  Textarea,
  ScrollView
} from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import { Activity, Registration, FamilyMember, RegistrationStatus } from '@/types';
import { useAppStore } from '@/store';
import styles from './index.module.scss';

interface MemberForm {
  id: string;
  name: string;
  relationship: string;
  age: string;
  gender: string;
}

const RegistrationPage: React.FC = () => {
  const router = useRouter();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [isWaitlist, setIsWaitlist] = useState(false);
  const addRegistration = useAppStore((state) => state.addRegistration);
  const getActivityById = useAppStore((state) => state.getActivityById);

  const [familyName, setFamilyName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [members, setMembers] = useState<MemberForm[]>([
    { id: '1', name: '', relationship: '爸爸', age: '', gender: 'male' }
  ]);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [specialRequirements, setSpecialRequirements] = useState('');

  const [showMemberModal, setShowMemberModal] = useState(false);
  const [editingMember, setEditingMember] = useState<MemberForm | null>(null);
  const [memberForm, setMemberForm] = useState<MemberForm>({
    id: '',
    name: '',
    relationship: '',
    age: '',
    gender: 'male'
  });

  const activityId = useMemo(() => router.params.activityId || '1', [router.params.activityId]);
  const isWaitlistParam = useMemo(() => router.params.waitlist === '1', [router.params.waitlist]);

  useEffect(() => {
    console.log('[Registration] 加载报名页面，活动ID:', activityId);
    const found = getActivityById(activityId);
    if (found) {
      setActivity(found);
      setIsWaitlist(isWaitlistParam || found.status === 'full');
    }
  }, [activityId, isWaitlistParam, getActivityById]);

  const totalPrice = useMemo(() => {
    if (!activity) return 0;
    const validMembers = members.filter((m) => m.name.trim() !== '');
    return validMembers.length * activity.price;
  }, [activity, members]);

  const memberCount = useMemo(() => {
    return members.filter((m) => m.name.trim() !== '').length;
  }, [members]);

  const handleAddMember = () => {
    console.log('[Registration] 添加成员');
    const newMember: MemberForm = {
      id: Date.now().toString(),
      name: '',
      relationship: '',
      age: '',
      gender: 'male'
    };
    setEditingMember(null);
    setMemberForm(newMember);
    setShowMemberModal(true);
  };

  const handleEditMember = (member: MemberForm) => {
    console.log('[Registration] 编辑成员:', member.id);
    setEditingMember(member);
    setMemberForm({ ...member });
    setShowMemberModal(true);
  };

  const handleDeleteMember = (memberId: string) => {
    console.log('[Registration] 删除成员:', memberId);
    if (members.length <= 1) {
      Taro.showToast({ title: '至少保留一位成员', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '确认删除',
      content: '确定要删除这位成员吗？',
      success: (res) => {
        if (res.confirm) {
          setMembers(members.filter((m) => m.id !== memberId));
        }
      }
    });
  };

  const handleSaveMember = () => {
    if (!memberForm.name.trim()) {
      Taro.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    if (!memberForm.relationship.trim()) {
      Taro.showToast({ title: '请输入关系', icon: 'none' });
      return;
    }

    if (editingMember) {
      setMembers(
        members.map((m) => (m.id === editingMember.id ? memberForm : m))
      );
    } else {
      setMembers([...members, memberForm]);
    }
    setShowMemberModal(false);
    Taro.showToast({ title: '保存成功', icon: 'success' });
  };

  const toggleEquipment = (item: string) => {
    console.log('[Registration] 选择装备:', item);
    if (selectedEquipment.includes(item)) {
      setSelectedEquipment(selectedEquipment.filter((e) => e !== item));
    } else {
      setSelectedEquipment([...selectedEquipment, item]);
    }
  };

  const handleSubmit = () => {
    console.log('[Registration] 提交报名');

    if (!familyName.trim()) {
      Taro.showToast({ title: '请输入家庭名称', icon: 'none' });
      return;
    }
    if (!contactPhone.trim()) {
      Taro.showToast({ title: '请输入联系电话', icon: 'none' });
      return;
    }
    if (memberCount === 0) {
      Taro.showToast({ title: '请至少添加一位成员', icon: 'none' });
      return;
    }
    if (!activity) return;

    Taro.showModal({
      title: isWaitlist ? '确认候补' : '确认报名',
      content: `确定要${isWaitlist ? '候补' : '报名'}这个活动吗？\n共 ${memberCount} 人，预计费用 ¥${totalPrice}`,
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });

          const validMembers: FamilyMember[] = members
            .filter((m) => m.name.trim() !== '')
            .map((m, idx) => ({
              id: `new-${Date.now()}-${idx}`,
              name: m.name.trim(),
              relationship: m.relationship,
              age: parseInt(m.age) || 0,
              gender: (m.gender as 'male' | 'female') || 'male'
            }));

          const newRegistration: Registration = {
            id: `reg-${Date.now()}`,
            activityId: activity.id,
            activityTitle: activity.title,
            familyName: familyName.trim(),
            contactPhone: contactPhone.trim(),
            members: validMembers,
            memberCount: validMembers.length,
            equipmentList: selectedEquipment,
            specialRequirements: specialRequirements.trim(),
            totalPrice: totalPrice,
            status: isWaitlist ? 'waitlist' : 'pending',
            waitlistPosition: isWaitlist ? 1 : undefined,
            createdAt: new Date().toLocaleString('zh-CN'),
            checkedIn: false
          };

          setTimeout(() => {
            addRegistration(newRegistration);
            Taro.hideLoading();
            Taro.showToast({
              title: isWaitlist ? '候补成功' : '报名提交成功',
              icon: 'success'
            });
            setTimeout(() => {
              Taro.switchTab({ url: '/pages/my-registrations/index' });
            }, 1500);
          }, 800);
        }
      }
    });
  };

  if (!activity) {
    return (
      <View className={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <ScrollView scrollY>
        <View className={styles.activitySummary}>
          <Image
            className={styles.activityCover}
            src={activity.cover}
            mode="aspectFill"
          />
          <View className={styles.activityInfo}>
            <Text className={styles.activityTitle}>{activity.title}</Text>
            <Text className={styles.activityMeta}>
              {activity.startTime} · {activity.location}
            </Text>
            <Text className={styles.activityPrice}>¥{activity.price}/人</Text>
          </View>
        </View>

        {isWaitlist && (
          <View
            style={{
              margin: '24rpx 32rpx 0',
              padding: '20rpx',
              background: 'rgba(249, 115, 22, 0.1)',
              borderRadius: '12rpx',
              fontSize: '24rpx',
              color: '#F97316'
            }}
          >
            该活动已满员，您将进入候补队列，有位置时会按顺序通知。
          </View>
        )}

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>👨‍👩‍👧</Text>
            家庭信息
          </Text>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>家庭名称</Text>
            <Input
              className={styles.formInput}
              placeholder="如：小明一家"
              value={familyName}
              onInput={(e) => setFamilyName(e.detail.value)}
            />
          </View>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>联系电话</Text>
            <Input
              className={styles.formInput}
              type="number"
              placeholder="请输入联系电话"
              value={contactPhone}
              onInput={(e) => setContactPhone(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>👥</Text>
            参与成员（{memberCount}人）
          </Text>
          <View className={styles.memberList}>
            {members.map((member) => (
              <View key={member.id} className={styles.memberCard}>
                <View className={styles.memberHeader}>
                  <Text
                    className={styles.memberName}
                    onClick={() => handleEditMember(member)}
                  >
                    {member.name || '点击填写'}
                  </Text>
                  <Text
                    className={styles.memberDelete}
                    onClick={() => handleDeleteMember(member.id)}
                  >
                    删除
                  </Text>
                </View>
                <View className={styles.memberInfo}>
                  <View className={styles.memberInfoItem}>
                    关系：{member.relationship || '未填写'}
                  </View>
                  <View className={styles.memberInfoItem}>
                    年龄：{member.age || '未填写'}岁
                  </View>
                  <View className={styles.memberInfoItem}>
                    性别：{member.gender === 'male' ? '男' : '女'}
                  </View>
                </View>
              </View>
            ))}
          </View>
          <Button
            className={styles.addMemberBtn}
            onClick={handleAddMember}
          >
            <Text className={styles.addMemberIcon}>+</Text>
            添加成员
          </Button>
        </View>

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🎒</Text>
            装备自带
          </Text>
          <View className={styles.equipmentList}>
            {activity.equipmentList.map((item, index) => (
              <View
                key={index}
                className={classNames(
                  styles.equipmentItem,
                  selectedEquipment.includes(item) && styles.selected
                )}
                onClick={() => toggleEquipment(item)}
              >
                <View
                  className={classNames(
                    styles.equipmentCheckbox,
                    selectedEquipment.includes(item) && styles.checked
                  )}
                >
                  {selectedEquipment.includes(item) && '✓'}
                </View>
                {item}
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>📝</Text>
            特殊需求
          </Text>
          <Textarea
            className={styles.textarea}
            placeholder="如有特殊饮食、过敏、住宿等需求请在此说明"
            value={specialRequirements}
            onInput={(e) => setSpecialRequirements(e.detail.value)}
            maxlength={500}
          />
        </View>

        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>💰</Text>
            费用明细
          </Text>
          <View className={styles.feeBreakdown}>
            <View className={styles.feeRow}>
              <Text>活动费用</Text>
              <Text>
                ¥{activity.price} × {memberCount}人
              </Text>
            </View>
            <View className={styles.feeRow}>
              <Text>装备租赁费</Text>
              <Text>¥0</Text>
            </View>
            <View className={styles.feeRow}>
              <Text className={styles.feeTotalLabel}>总计</Text>
              <Text className={styles.feeTotalValue}>¥{totalPrice}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.bottomPrice}>
          <View>
            <Text className={styles.bottomPriceText}>¥{totalPrice}</Text>
            <Text className={styles.bottomPriceUnit}>/共{memberCount}人</Text>
          </View>
        </View>
        <Button
          className={classNames(styles.submitBtn, isWaitlist && styles.waitlist)}
          onClick={handleSubmit}
          disabled={memberCount === 0}
        >
          {isWaitlist ? '提交候补' : '提交报名'}
        </Button>
      </View>

      {showMemberModal && (
        <View className={styles.modal} onClick={() => setShowMemberModal(false)}>
          <View className={styles.modalContent} onClick={(e) => e.stopPropagation?.()}>
            <Text className={styles.modalTitle}>
              {editingMember ? '编辑成员' : '添加成员'}
            </Text>
            <View className={styles.modalForm}>
              <View className={styles.modalItem}>
                <Text className={styles.modalLabel}>姓名</Text>
                <Input
                  className={styles.modalInput}
                  placeholder="请输入姓名"
                  value={memberForm.name}
                  onInput={(e) =>
                    setMemberForm({ ...memberForm, name: e.detail.value })
                  }
                />
              </View>
              <View className={styles.modalItem}>
                <Text className={styles.modalLabel}>关系</Text>
                <Input
                  className={styles.modalInput}
                  placeholder="如：爸爸/妈妈/儿子/女儿"
                  value={memberForm.relationship}
                  onInput={(e) =>
                    setMemberForm({ ...memberForm, relationship: e.detail.value })
                  }
                />
              </View>
              <View className={styles.modalItem}>
                <Text className={styles.modalLabel}>年龄</Text>
                <Input
                  className={styles.modalInput}
                  type="number"
                  placeholder="请输入年龄"
                  value={memberForm.age}
                  onInput={(e) =>
                    setMemberForm({ ...memberForm, age: e.detail.value })
                  }
                />
              </View>
              <View className={styles.modalItem}>
                <Text className={styles.modalLabel}>性别</Text>
                <View style={{ display: 'flex', gap: '16rpx' }}>
                  <View
                    onClick={() =>
                      setMemberForm({ ...memberForm, gender: 'male' })
                    }
                    style={{
                      flex: 1,
                      height: '80rpx',
                      borderRadius: '48rpx',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background:
                        memberForm.gender === 'male' ? '#22C55E' : '#F3F4F6',
                      color: memberForm.gender === 'male' ? '#fff' : '#4B5563',
                      fontSize: '28rpx'
                    }}
                  >
                    男
                  </View>
                  <View
                    onClick={() =>
                      setMemberForm({ ...memberForm, gender: 'female' })
                    }
                    style={{
                      flex: 1,
                      height: '80rpx',
                      borderRadius: '48rpx',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background:
                        memberForm.gender === 'female' ? '#22C55E' : '#F3F4F6',
                      color: memberForm.gender === 'female' ? '#fff' : '#4B5563',
                      fontSize: '28rpx'
                    }}
                  >
                    女
                  </View>
                </View>
              </View>
            </View>
            <View className={styles.modalActions}>
              <Button
                className={classNames(styles.modalBtn, styles.cancel)}
                onClick={() => setShowMemberModal(false)}
              >
                取消
              </Button>
              <Button
                className={classNames(styles.modalBtn, styles.confirm)}
                onClick={handleSaveMember}
              >
                保存
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default RegistrationPage;
