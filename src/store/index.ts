import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Activity,
  Registration,
  Photo,
  Feedback,
  RegistrationStatus,
  FamilyMember
} from '@/types';
import {
  mockActivities,
  mockAllRegistrations,
  mockPhotos,
  mockFeedbacks,
  mockCurrentUser
} from '@/data/mock';

interface AppState {
  activities: Activity[];
  registrations: Registration[];
  photos: Photo[];
  feedbacks: Feedback[];
  currentUserId: string;

  addActivity: (activity: Activity) => void;
  addRegistration: (registration: Registration) => void;
  updateRegistrationStatus: (registrationId: string, status: RegistrationStatus) => void;
  moveWaitlist: (registrationId: string, direction: 'up' | 'down') => void;
  checkIn: (registrationId: string) => boolean;
  addPhoto: (photo: Photo) => void;
  addFeedback: (feedback: Feedback) => void;

  getRegistrationsByActivity: (activityId: string) => Registration[];
  getPhotosByActivity: (activityId: string) => Photo[];
  getFeedbacksByActivity: (activityId: string) => Feedback[];
  getMyRegistrations: () => Registration[];
  getActivityById: (activityId: string) => Activity | undefined;
  getStats: () => {
    activityCount: number;
    registrationCount: number;
    pendingCount: number;
    waitlistCount: number;
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activities: mockActivities,
      registrations: mockAllRegistrations,
      photos: mockPhotos,
      feedbacks: mockFeedbacks,
      currentUserId: mockCurrentUser.id,

      addActivity: (activity) =>
        set((state) => ({
          activities: [activity, ...state.activities]
        })),

      addRegistration: (registration) =>
        set((state) => ({
          registrations: [...state.registrations, registration]
        })),

      updateRegistrationStatus: (registrationId, status) =>
        set((state) => ({
          registrations: state.registrations.map((r) => {
            if (r.id === registrationId) {
              let updated = { ...r, status };
              if (status === 'approved' && r.status === 'waitlist') {
                updated = { ...updated, waitlistPosition: undefined };
              }
              if (status === 'waitlist') {
                const waitlistCount = state.registrations.filter(
                  (x) => x.activityId === r.activityId && x.status === 'waitlist'
                ).length;
                updated = { ...updated, waitlistPosition: waitlistCount + 1 };
              }
              return updated;
            }
            return r;
          })
        })),

      moveWaitlist: (registrationId, direction) =>
        set((state) => {
          const target = state.registrations.find((r) => r.id === registrationId);
          if (!target || target.status !== 'waitlist') return state;

          const waitlist = state.registrations
            .filter((r) => r.activityId === target.activityId && r.status === 'waitlist')
            .sort((a, b) => (a.waitlistPosition || 0) - (b.waitlistPosition || 0));

          const currentIndex = waitlist.findIndex((r) => r.id === registrationId);
          if (currentIndex === -1) return state;

          let swapIndex: number;
          if (direction === 'up') {
            if (currentIndex === 0) return state;
            swapIndex = currentIndex - 1;
          } else {
            if (currentIndex === waitlist.length - 1) return state;
            swapIndex = currentIndex + 1;
          }

          const newRegistrations = [...state.registrations];
          const a = waitlist[currentIndex];
          const b = waitlist[swapIndex];
          const aPos = a.waitlistPosition;
          const bPos = b.waitlistPosition;

          return {
            registrations: newRegistrations.map((r) => {
              if (r.id === a.id) return { ...r, waitlistPosition: bPos };
              if (r.id === b.id) return { ...r, waitlistPosition: aPos };
              return r;
            })
          };
        }),

      checkIn: (registrationId) => {
        const state = get();
        const target = state.registrations.find((r) => r.id === registrationId);
        if (!target) return false;
        if (target.checkedIn) return false;

        set({
          registrations: state.registrations.map((r) =>
            r.id === registrationId
              ? {
                  ...r,
                  checkedIn: true,
                  status: 'checked_in' as RegistrationStatus,
                  checkInTime: new Date().toLocaleString('zh-CN')
                }
              : r
          )
        });
        return true;
      },

      addPhoto: (photo) =>
        set((state) => ({
          photos: [...state.photos, photo]
        })),

      addFeedback: (feedback) =>
        set((state) => ({
          feedbacks: [...state.feedbacks, feedback]
        })),

      getRegistrationsByActivity: (activityId) =>
        get().registrations.filter((r) => r.activityId === activityId),

      getPhotosByActivity: (activityId) =>
        get().photos.filter((p) => p.activityId === activityId),

      getFeedbacksByActivity: (activityId) =>
        get().feedbacks.filter((f) => f.activityId === activityId),

      getMyRegistrations: () =>
        get().registrations.filter((r) => r.id.startsWith('reg')),

      getActivityById: (activityId) =>
        get().activities.find((a) => a.id === activityId),

      getStats: () => {
        const state = get();
        return {
          activityCount: state.activities.length,
          registrationCount: state.registrations.length,
          pendingCount: state.registrations.filter((r) => r.status === 'pending').length,
          waitlistCount: state.registrations.filter((r) => r.status === 'waitlist').length
        };
      }
    }),
    {
      name: 'camping-app-storage'
    }
  )
);
