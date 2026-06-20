import React from 'react';
import { View, Text } from '@tarojs/components';
import classNames from 'classnames';
import { RegistrationStatus } from '@/types';
import styles from './index.module.scss';

interface StatusTagProps {
  status: RegistrationStatus;
}

const statusTextMap: Record<RegistrationStatus, string> = {
  pending: '待审核',
  approved: '已通过',
  rejected: '已拒绝',
  waitlist: '候补中',
  cancelled: '已取消',
  checked_in: '已签到'
};

const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  return (
    <View className={classNames(styles.tag, styles[status])}>
      {statusTextMap[status]}
    </View>
  );
};

export default StatusTag;
