// 活动状态
export type ActivityStatus = 'upcoming' | 'ongoing' | 'ended' | 'full';

// 活动信息
export interface Activity {
  id: string;
  title: string;
  cover: string;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
  ageRange: string;
  minAge: number;
  maxAge: number;
  price: number;
  originalPrice?: number;
  totalSlots: number;
  registeredCount: number;
  waitlistCount: number;
  status: ActivityStatus;
  description: string;
  highlights: string[];
  itinerary: ItineraryItem[];
  notices: string[];
  equipmentList: string[];
  organizer: Organizer;
  tags: string[];
  duration: string;
}

// 行程项
export interface ItineraryItem {
  day: number;
  time: string;
  title: string;
  description: string;
}

// 组织者信息
export interface Organizer {
  id: string;
  name: string;
  avatar: string;
  phone: string;
}

// 报名状态
export type RegistrationStatus = 'pending' | 'approved' | 'rejected' | 'waitlist' | 'cancelled' | 'checked_in';

// 家庭成员
export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  gender: 'male' | 'female';
  idCard?: string;
  specialNeeds?: string;
}

// 报名信息
export interface Registration {
  id: string;
  activityId: string;
  activityTitle: string;
  familyName: string;
  contactPhone: string;
  members: FamilyMember[];
  memberCount: number;
  equipmentList: string[];
  specialRequirements?: string;
  totalPrice: number;
  status: RegistrationStatus;
  waitlistPosition?: number;
  createdAt: string;
  checkedIn?: boolean;
  checkInTime?: string;
}

// 评价信息
export interface Feedback {
  id: string;
  activityId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  images?: string[];
  createdAt: string;
}

// 照片信息
export interface Photo {
  id: string;
  activityId: string;
  userId: string;
  url: string;
  createdAt: string;
}

// 用户信息
export interface User {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  isOrganizer: boolean;
}

// 页面参数类型
export interface ActivityDetailParams {
  id: string;
}

export interface RegistrationParams {
  activityId: string;
}

export interface CheckinParams {
  activityId: string;
}

export interface PhotoUploadParams {
  activityId: string;
}

export interface FeedbackParams {
  activityId: string;
}

export interface RegistrationManageParams {
  activityId: string;
}
