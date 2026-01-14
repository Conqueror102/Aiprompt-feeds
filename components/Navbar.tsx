"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import NextImage from "next/image"
import { useRouter } from "next/navigation"
import { User, Plus, LogOut, Settings, BookmarkIcon, Moon, Sun, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useTheme } from "next-themes"
import { useAuth } from "@/hooks/use-auth"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface NavbarProps {
  user?: {
    id: string
    name: string
    email: string
  } | null
  onSidebarToggle?: () => void
  isSidebarOpen?: boolean
}

export default function Navbar({ user, onSidebarToggle, isSidebarOpen }: NavbarProps) {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { logout } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    setShowLogoutDialog(true)
  }

  const confirmLogout = () => {
    logout()
    setShowLogoutDialog(false)
  }

  if (!mounted) return null

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
      <div className="bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl rounded-full border border-white/20 dark:border-gray-800/50 shadow-lg shadow-black/5 px-4 sm:px-6">
        <div className="flex justify-between items-center h-14">
          <div className="flex items-center space-x-2 sm:space-x-4">
            {onSidebarToggle && (
              <button
                className={`p-2 rounded-full border transition-colors ${
                  isSidebarOpen 
                    ? 'border-green-600 text-green-700 bg-green-50 dark:bg-green-900/20' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onClick={onSidebarToggle}
                title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            <Link href="/" className="flex items-center">
              <NextImage 
                src="/logoAI.png" 
                alt="AI Prompts Logo" 
                width={50} 
                height={35}
                className="object-contain"
                priority
              />
              <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white hidden sm:inline">
                AI<span className="text-green-600">Prompts</span>
              </span>
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="text-sm text-gray-700 dark:text-gray-300 hover:text-green-600 transition-colors">
                Feed
              </Link>
              <Link href="/explore" className="text-sm text-gray-700 dark:text-gray-300 hover:text-green-600 transition-colors">
                Explore
              </Link>
            </div>
          </div>

            <div className="flex items-center space-x-2 sm:space-x-3">
              <Button variant="ghost" size="icon" className="rounded-full h-9 w-9" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              {/* Add Prompt Button - Visible to all, attempts to auth via redirect if needed */}
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4 h-9 text-sm"
                onClick={() => {
                  if (user) {
                    router.push('/add-prompt')
                  } else {
                    router.push('/login?redirect=/add-prompt')
                  }
                }}
              >
                <Plus className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">Add Prompt</span>
              </Button>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                          {user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          <p className="font-medium">{user.name}</p>
                          <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/explore" className="cursor-pointer">
                          <BookmarkIcon className="mr-2 h-4 w-4" />
                          Explore
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/profile" className="cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/saved" className="cursor-pointer">
                          <BookmarkIcon className="mr-2 h-4 w-4" />
                          Saved Prompts
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/settings" className="cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          Settings
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              ) : null}
            </div>
        </div>
      </div>
      
      {/* Logout Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              You will be logged out of your account. You'll need to sign in again to access your saved prompts and settings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmLogout} className="bg-red-600 hover:bg-red-700">
              Yes, log me out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </nav>
  )
}
