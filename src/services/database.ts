import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  onSnapshot
} from 'firebase/firestore'
import { db } from '@/lib/firebase'

// Database collections
export const COLLECTIONS = {
  USERS: 'users',
  STUDY_SESSIONS: 'study_sessions',
  ROADMAPS: 'roadmaps',
  PROGRESS: 'progress',
  ACHIEVEMENTS: 'achievements',
  TOPICS: 'topics',
  CHAT_HISTORY: 'chat_history'
}

// Types for database documents
export interface UserDocument {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  createdAt: Timestamp
  lastLogin: Timestamp
  preferences: {
    subjects: string[]
    difficulty: string
    dailyGoal: number
    reminderTime: string
  }
  stats: {
    totalPoints: number
    level: number
    currentStreak: number
    longestStreak: number
    totalStudyTime: number
    sessionsCompleted: number
    lastStudyDate: string
  }
}

export interface StudySessionDocument {
  id: string
  userId: string
  topic: string
  subject: string
  duration: number // minutes
  points: number
  notes: string
  createdAt: Timestamp
  date: string // YYYY-MM-DD format
}

export interface RoadmapDocument {
  id: string
  userId: string
  title: string
  subject: string
  topics: string[]
  progress: number // 0-100
  estimatedTime: number // hours
  createdAt: Timestamp
  updatedAt: Timestamp
  isCompleted: boolean
}

export interface ProgressDocument {
  id: string
  userId: string
  subject: string
  topic: string
  progress: number // 0-100
  timeSpent: number // minutes
  lastStudied: Timestamp
  difficulty: string
  notes: string
}

export interface AchievementDocument {
  id: string
  userId: string
  title: string
  description: string
  icon: string
  points: number
  unlockedAt: Timestamp
  category: string
}

export interface TopicDocument {
  id: string
  subject: string
  title: string
  description: string
  difficulty: string
  estimatedTime: number // minutes
  prerequisites: string[]
  resources: string[]
  tags: string[]
  createdAt: Timestamp
}

export interface ChatMessageDocument {
  id: string
  userId: string
  message: string
  response: string
  timestamp: Timestamp
  topic?: string
  sentiment?: string
}

// Database service class
export class DatabaseService {
  // User operations
  static async createUser(userData: Omit<UserDocument, 'createdAt' | 'lastLogin'>) {
    const userRef = doc(db, COLLECTIONS.USERS, userData.uid)
    const userDoc: UserDocument = {
      ...userData,
      createdAt: Timestamp.now(),
      lastLogin: Timestamp.now()
    }
    await setDoc(userRef, userDoc)
    return userDoc
  }

  static async getUser(uid: string): Promise<UserDocument | null> {
    const userRef = doc(db, COLLECTIONS.USERS, uid)
    const userSnap = await getDoc(userRef)
    return userSnap.exists() ? userSnap.data() as UserDocument : null
  }

  static async updateUser(uid: string, updates: Partial<UserDocument>) {
    const userRef = doc(db, COLLECTIONS.USERS, uid)
    await updateDoc(userRef, {
      ...updates,
      lastLogin: Timestamp.now()
    })
  }

  // Study sessions
  static async createStudySession(sessionData: Omit<StudySessionDocument, 'id' | 'createdAt'>) {
    const sessionRef = doc(collection(db, COLLECTIONS.STUDY_SESSIONS))
    const session: StudySessionDocument = {
      ...sessionData,
      id: sessionRef.id,
      createdAt: Timestamp.now()
    }
    await setDoc(sessionRef, session)
    return session
  }

  static async getUserStudySessions(userId: string, limitCount = 50) {
    const q = query(
      collection(db, COLLECTIONS.STUDY_SESSIONS),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as StudySessionDocument)
  }

  // Roadmaps
  static async createRoadmap(roadmapData: Omit<RoadmapDocument, 'id' | 'createdAt' | 'updatedAt'>) {
    const roadmapRef = doc(collection(db, COLLECTIONS.ROADMAPS))
    const roadmap: RoadmapDocument = {
      ...roadmapData,
      id: roadmapRef.id,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    }
    await setDoc(roadmapRef, roadmap)
    return roadmap
  }

  static async getUserRoadmaps(userId: string) {
    const q = query(
      collection(db, COLLECTIONS.ROADMAPS),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as RoadmapDocument)
  }

  static async updateRoadmapProgress(roadmapId: string, progress: number) {
    const roadmapRef = doc(db, COLLECTIONS.ROADMAPS, roadmapId)
    await updateDoc(roadmapRef, {
      progress,
      updatedAt: Timestamp.now(),
      isCompleted: progress >= 100
    })
  }

  // Progress tracking
  static async updateProgress(progressData: Omit<ProgressDocument, 'id' | 'lastStudied'>) {
    const progressRef = doc(collection(db, COLLECTIONS.PROGRESS))
    const progress: ProgressDocument = {
      ...progressData,
      id: progressRef.id,
      lastStudied: Timestamp.now()
    }
    await setDoc(progressRef, progress)
    return progress
  }

  static async getUserProgress(userId: string, subject?: string) {
    let q = query(
      collection(db, COLLECTIONS.PROGRESS),
      where('userId', '==', userId)
    )

    if (subject) {
      q = query(q, where('subject', '==', subject))
    }

    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as ProgressDocument)
  }

  // Topics
  static async getTopicsBySubject(subject: string) {
    const q = query(
      collection(db, COLLECTIONS.TOPICS),
      where('subject', '==', subject),
      orderBy('difficulty')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as TopicDocument)
  }

  static async getAllTopics() {
    const querySnapshot = await getDocs(collection(db, COLLECTIONS.TOPICS))
    return querySnapshot.docs.map(doc => doc.data() as TopicDocument)
  }

  // Chat history
  static async saveChatMessage(messageData: Omit<ChatMessageDocument, 'id' | 'timestamp'>) {
    const messageRef = doc(collection(db, COLLECTIONS.CHAT_HISTORY))
    const message: ChatMessageDocument = {
      ...messageData,
      id: messageRef.id,
      timestamp: Timestamp.now()
    }
    await setDoc(messageRef, message)
    return message
  }

  static async getUserChatHistory(userId: string, limitCount = 100) {
    const q = query(
      collection(db, COLLECTIONS.CHAT_HISTORY),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as ChatMessageDocument)
  }

  // Achievements
  static async unlockAchievement(achievementData: Omit<AchievementDocument, 'id' | 'unlockedAt'>) {
    const achievementRef = doc(collection(db, COLLECTIONS.ACHIEVEMENTS))
    const achievement: AchievementDocument = {
      ...achievementData,
      id: achievementRef.id,
      unlockedAt: Timestamp.now()
    }
    await setDoc(achievementRef, achievement)
    return achievement
  }

  static async getUserAchievements(userId: string) {
    const q = query(
      collection(db, COLLECTIONS.ACHIEVEMENTS),
      where('userId', '==', userId),
      orderBy('unlockedAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as AchievementDocument)
  }

  // Real-time listeners
  static onUserProgressChange(userId: string, callback: (progress: ProgressDocument[]) => void) {
    const q = query(
      collection(db, COLLECTIONS.PROGRESS),
      where('userId', '==', userId)
    )

    return onSnapshot(q, (querySnapshot) => {
      const progress = querySnapshot.docs.map(doc => doc.data() as ProgressDocument)
      callback(progress)
    })
  }

  static onUserAchievementsChange(userId: string, callback: (achievements: AchievementDocument[]) => void) {
    const q = query(
      collection(db, COLLECTIONS.ACHIEVEMENTS),
      where('userId', '==', userId)
    )

    return onSnapshot(q, (querySnapshot) => {
      const achievements = querySnapshot.docs.map(doc => doc.data() as AchievementDocument)
      callback(achievements)
    })
  }
}
