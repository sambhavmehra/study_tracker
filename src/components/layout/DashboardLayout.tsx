import { ReactNode, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuthStore } from '@/store/auth-store'
import { useProfileStore } from '@/store/profile-store'
import { useIsMobile } from '@/hooks/use-mobile'
import { useToast } from '@/hooks/use-toast'
import DashboardPage from '@/pages/DashboardPage'
import ProfilePage from '@/pages/ProfilePage'
import RoadmapPage from '@/pages/RoadmapPage'
import TutorPage from '@/pages/TutorPage'
import AchievementsPage from '@/pages/AchievementsPage'
import ProgressPage from '@/pages/ProgressPage'
import {
  Home,
  BookOpen,
  MessageSquare,
  Trophy,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
  Flame,
  Star,
  User,
  BarChart3,
  TrendingUp,
  Brain
} from 'lucide-react'

interface DashboardLayoutProps {
  children?: ReactNode
}

type PageType = 'dashboard' | 'profile' | 'roadmap' | 'tutor' | 'achievements' | 'progress'

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard')
  const { user, userProfile, logout } = useAuthStore()
  const { profile } = useProfileStore()
  const isMobile = useIsMobile()
  const { toast } = useToast()

  const handleLogout = async () => {
    try {
      await logout()
      toast({
        title: "Logged out successfully",
        description: "See you next time! Keep learning 📚",
      })
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const userInitials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').toUpperCase()
    : 'U'

  const renderPage = () => {
    switch (currentPage) {
      case 'profile':
        return <ProfilePage />
      case 'roadmap':
        return <RoadmapPage />
      case 'tutor':
        return <TutorPage />
      case 'achievements':
        return <AchievementsPage />
      case 'progress':
        return <ProgressPage />
      case 'dashboard':
      default:
        return <DashboardPage />
    }
  }

  const Sidebar = () => (
    <div className="flex flex-col h-full bg-card border-r">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">StudyQuest</span>
        </div>
      </div>

      {/* User Stats */}
      <div className="p-4 border-b">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900/20 dark:to-yellow-800/20">
            <Zap className="w-4 h-4 mx-auto text-yellow-600 mb-1" />
            <div className="text-xs font-medium">{profile?.total_points || 0}</div>
            <div className="text-xs text-muted-foreground">Points</div>
          </div>
          <div className="p-2 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/20 dark:to-orange-800/20">
            <Flame className="w-4 h-4 mx-auto text-orange-600 mb-1" />
            <div className="text-xs font-medium">{profile?.current_streak || 0}</div>
            <div className="text-xs text-muted-foreground">Streak</div>
          </div>
          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/20 dark:to-purple-800/20">
            <Star className="w-4 h-4 mx-auto text-purple-600 mb-1" />
            <div className="text-xs font-medium">{profile?.current_level || 1}</div>
            <div className="text-xs text-muted-foreground">Level</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          <Button
            variant={currentPage === 'dashboard' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('dashboard')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <BarChart3 className="w-4 h-4 mr-3" />
            Dashboard
          </Button>
          
          <Button
            variant={currentPage === 'profile' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('profile')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <User className="w-4 h-4 mr-3" />
            Profile
          </Button>
          
          <Button
            variant={currentPage === 'roadmap' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('roadmap')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <TrendingUp className="w-4 h-4 mr-3" />
            AI Roadmap
          </Button>
          
          <Button
            variant={currentPage === 'tutor' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('tutor')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <Brain className="w-4 h-4 mr-3" />
            AI Tutor
          </Button>
          
          <Button
            variant={currentPage === 'achievements' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('achievements')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <Trophy className="w-4 h-4 mr-3" />
            Achievements
          </Button>
          
          <Button
            variant={currentPage === 'progress' ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => {
              setCurrentPage('progress')
              if (isMobile) setSidebarOpen(false)
            }}
          >
            <Calendar className="w-4 h-4 mr-3" />
            Progress
          </Button>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start p-2">
              <Avatar className="w-8 h-8 mr-3">
                <AvatarImage src="" />
                <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div className="text-left flex-1">
                <div className="text-sm font-medium truncate">{user?.displayName || userProfile?.name || 'User'}</div>
                <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => setCurrentPage('profile')}>
              <User className="w-4 h-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )

  return (
    <div className="h-screen flex bg-background">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <div className="w-64 flex-shrink-0">
          <Sidebar />
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 bg-background">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        {isMobile && (
          <header className="h-16 border-b bg-card flex items-center justify-between px-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">StudyQuest</span>
            </div>
            
            <div className="w-10" /> {/* Spacer for centering */}
          </header>
        )}

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}