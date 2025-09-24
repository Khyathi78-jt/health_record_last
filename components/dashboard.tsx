"use client"
import { useState } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Heart,
  FileText,
  Calendar,
  Upload,
  User,
  LogOut,
  Menu,
  X,
  Activity,
  Shield,
  Bell,
  Trash2,
  Eye,
  Download,
  Plus,
} from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { cn } from "@/lib/utils"

type ActiveSection = "overview" | "records" | "appointments" | "upload"

interface MedicalRecord {
  id: string
  name: string
  type: string
  category: string
  uploadDate: Date
  size: number
  url: string
  description?: string
}

interface Appointment {
  id: string
  doctorName: string
  specialty: string
  date: Date
  time: string
  type: "in-person" | "virtual"
  status: "scheduled" | "completed" | "cancelled"
  location?: string
  notes?: string
}

export function Dashboard() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("overview")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { userEmail, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  const menuItems = [
    { id: "overview" as const, label: "Overview", icon: Activity },
    { id: "records" as const, label: "Medical Records", icon: FileText },
    { id: "appointments" as const, label: "Appointments", icon: Calendar },
    { id: "upload" as const, label: "Upload Files", icon: Upload },
  ]

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewSection />
      case "records":
        return <MedicalRecordsSection />
      case "appointments":
        return <AppointmentsSection />
      case "upload":
        return <UploadSection />
      default:
        return <OverviewSection />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-b border-purple-200 dark:border-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-purple-900 dark:text-purple-100">HealthCare Portal</h1>
                <p className="text-sm text-purple-600 dark:text-purple-300">Patient Dashboard</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <Button
                    key={item.id}
                    variant={activeSection === item.id ? "default" : "ghost"}
                    className={cn(
                      "flex items-center gap-2",
                      activeSection === item.id
                        ? "bg-gradient-to-r from-purple-500 to-purple-700 text-white"
                        : "text-purple-700 hover:text-purple-800 hover:bg-purple-100 dark:text-purple-300 dark:hover:text-purple-200",
                    )}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )
              })}
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-purple-100 text-purple-700">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
                    {userEmail?.split("@")[0] || "User"}
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-300">Patient</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-purple-600 hover:text-purple-700"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-purple-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-t border-purple-200 dark:border-purple-800">
            <div className="px-4 py-3 space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <Button
                    key={item.id}
                    variant={activeSection === item.id ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3",
                      activeSection === item.id
                        ? "bg-gradient-to-r from-purple-500 to-purple-700 text-white"
                        : "text-purple-700 hover:text-purple-800 hover:bg-purple-100",
                    )}
                    onClick={() => {
                      setActiveSection(item.id)
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{renderContent()}</main>
    </div>
  )
}

function OverviewSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-2">Welcome to Your Health Portal</h2>
        <p className="text-purple-600 dark:text-purple-300">
          Manage your medical records, schedule appointments, and stay on top of your health.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Total Records</CardTitle>
            <FileText className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">12</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">+2 from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
              Upcoming Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">3</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">Next: Tomorrow 2:00 PM</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Health Score</CardTitle>
            <Activity className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">85%</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">Excellent condition</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Last Checkup</CardTitle>
            <Shield className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">2 weeks</div>
            <p className="text-xs text-purple-600 dark:text-purple-400">ago</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
        <CardHeader>
          <CardTitle className="text-purple-900 dark:text-purple-100">Recent Activity</CardTitle>
          <CardDescription className="text-purple-600 dark:text-purple-300">
            Your latest health records and appointments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Blood Test Results Uploaded</p>
                <p className="text-xs text-purple-600 dark:text-purple-400">2 hours ago</p>
              </div>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                New
              </Badge>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
                  Appointment Scheduled with Dr. Smith
                </p>
                <p className="text-xs text-purple-600 dark:text-purple-400">1 day ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium text-purple-900 dark:text-purple-100">X-Ray Images Added</p>
                <p className="text-xs text-purple-600 dark:text-purple-400">3 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MedicalRecordsSection() {
  const [records, setRecords] = useState<MedicalRecord[]>([
    {
      id: "1",
      name: "Blood Test Results - March 2024",
      type: "application/pdf",
      category: "Lab Results",
      uploadDate: new Date("2024-03-15"),
      size: 245760,
      url: "/placeholder.svg",
      description: "Complete blood count and metabolic panel",
    },
    {
      id: "2",
      name: "Chest X-Ray",
      type: "image/jpeg",
      category: "Imaging",
      uploadDate: new Date("2024-03-10"),
      size: 1024000,
      url: "/placeholder.svg",
      description: "Routine chest X-ray examination",
    },
    {
      id: "3",
      name: "Prescription - Dr. Smith",
      type: "application/pdf",
      category: "Prescriptions",
      uploadDate: new Date("2024-03-08"),
      size: 156800,
      url: "/placeholder.svg",
      description: "Medication prescription for hypertension",
    },
  ])

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Lab Results":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "Imaging":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case "Prescriptions":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300"
      case "Reports":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter((record) => record.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-2">Medical Records</h2>
          <p className="text-purple-600 dark:text-purple-300">
            View and manage your medical documents and test results.
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Upload New Record
        </Button>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {records.map((record) => (
          <Card
            key={record.id}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800 hover:shadow-lg transition-shadow"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-sm font-medium text-purple-900 dark:text-purple-100 line-clamp-2">
                    {record.name}
                  </CardTitle>
                  <Badge className={cn("mt-2 text-xs", getCategoryColor(record.category))}>{record.category}</Badge>
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-purple-600 hover:text-purple-700">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-purple-600 hover:text-purple-700">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-8 h-8 p-0 text-red-600 hover:text-red-700"
                    onClick={() => handleDeleteRecord(record.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {record.description && (
                <p className="text-sm text-purple-600 dark:text-purple-300 mb-3 line-clamp-2">{record.description}</p>
              )}
              <div className="flex justify-between items-center text-xs text-purple-500 dark:text-purple-400">
                <span>{formatFileSize(record.size)}</span>
                <span>{record.uploadDate.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {records.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-purple-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100 mb-2">No Medical Records Yet</h3>
          <p className="text-purple-600 dark:text-purple-300 mb-4">Upload your first medical record to get started.</p>
          <Button className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white">
            <Upload className="w-4 h-4 mr-2" />
            Upload Your First Record
          </Button>
        </div>
      )}
    </div>
  )
}

function AppointmentsSection() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      doctorName: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: new Date("2024-03-20"),
      time: "2:00 PM",
      type: "in-person",
      status: "scheduled",
      location: "Medical Center, Room 205",
      notes: "Follow-up for blood pressure monitoring",
    },
    {
      id: "2",
      doctorName: "Dr. Michael Chen",
      specialty: "General Practitioner",
      date: new Date("2024-03-25"),
      time: "10:30 AM",
      type: "virtual",
      status: "scheduled",
      notes: "Annual physical examination",
    },
    {
      id: "3",
      doctorName: "Dr. Emily Rodriguez",
      specialty: "Dermatologist",
      date: new Date("2024-02-15"),
      time: "3:15 PM",
      type: "in-person",
      status: "completed",
      location: "Skin Care Clinic, Suite 301",
    },
  ])

  const [showScheduleForm, setShowScheduleForm] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    doctorName: "",
    specialty: "",
    date: "",
    time: "",
    type: "in-person" as const,
    notes: "",
  })

  const upcomingAppointments = appointments.filter((apt) => apt.status === "scheduled" && apt.date >= new Date())
  const pastAppointments = appointments.filter((apt) => apt.status === "completed" || apt.date < new Date())

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case "completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  const handleScheduleAppointment = () => {
    if (!newAppointment.doctorName || !newAppointment.specialty || !newAppointment.date || !newAppointment.time) {
      return
    }

    const appointment: Appointment = {
      id: Date.now().toString(),
      doctorName: newAppointment.doctorName,
      specialty: newAppointment.specialty,
      date: new Date(newAppointment.date),
      time: newAppointment.time,
      type: newAppointment.type,
      status: "scheduled",
      notes: newAppointment.notes || undefined,
    }

    setAppointments((prev) => [...prev, appointment])
    setNewAppointment({
      doctorName: "",
      specialty: "",
      date: "",
      time: "",
      type: "in-person",
      notes: "",
    })
    setShowScheduleForm(false)
  }

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, status: "cancelled" as const } : apt)))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-2">Appointments</h2>
          <p className="text-purple-600 dark:text-purple-300">Schedule and manage your medical appointments.</p>
        </div>
        <Button
          onClick={() => setShowScheduleForm(true)}
          className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule Appointment
        </Button>
      </div>

      {/* Schedule Appointment Form */}
      {showScheduleForm && (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-purple-900 dark:text-purple-100">Schedule New Appointment</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowScheduleForm(false)}
                className="text-purple-600 hover:text-purple-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doctorName" className="text-purple-700 dark:text-purple-300">
                  Doctor Name
                </Label>
                <Input
                  id="doctorName"
                  placeholder="Dr. John Smith"
                  value={newAppointment.doctorName}
                  onChange={(e) => setNewAppointment((prev) => ({ ...prev, doctorName: e.target.value }))}
                  className="border-purple-200 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialty" className="text-purple-700 dark:text-purple-300">
                  Specialty
                </Label>
                <Select
                  value={newAppointment.specialty}
                  onValueChange={(value) => setNewAppointment((prev) => ({ ...prev, specialty: value }))}
                >
                  <SelectTrigger className="border-purple-200 focus:border-purple-500 focus:ring-purple-500">
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general-practitioner">General Practitioner</SelectItem>
                    <SelectItem value="cardiologist">Cardiologist</SelectItem>
                    <SelectItem value="dermatologist">Dermatologist</SelectItem>
                    <SelectItem value="neurologist">Neurologist</SelectItem>
                    <SelectItem value="orthopedist">Orthopedist</SelectItem>
                    <SelectItem value="psychiatrist">Psychiatrist</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-purple-700 dark:text-purple-300">
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={newAppointment.date}
                  onChange={(e) => setNewAppointment((prev) => ({ ...prev, date: e.target.value }))}
                  className="border-purple-200 focus:border-purple-500 focus:ring-purple-500"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="text-purple-700 dark:text-purple-300">
                  Time
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={newAppointment.time}
                  onChange={(e) => setNewAppointment((prev) => ({ ...prev, time: e.target.value }))}
                  className="border-purple-200 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-purple-700 dark:text-purple-300">Appointment Type</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="in-person"
                    checked={newAppointment.type === "in-person"}
                    onChange={(e) => setNewAppointment((prev) => ({ ...prev, type: e.target.value as "in-person" }))}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-sm text-purple-700 dark:text-purple-300">In-Person</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="virtual"
                    checked={newAppointment.type === "virtual"}
                    onChange={(e) => setNewAppointment((prev) => ({ ...prev, type: e.target.value as "virtual" }))}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-sm text-purple-700 dark:text-purple-300">Virtual</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-purple-700 dark:text-purple-300">
                Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Add any notes about this appointment..."
                value={newAppointment.notes}
                onChange={(e) => setNewAppointment((prev) => ({ ...prev, notes: e.target.value }))}
                className="border-purple-200 focus:border-purple-500 focus:ring-purple-500"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleScheduleAppointment}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white"
              >
                Schedule Appointment
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowScheduleForm(false)}
                className="border-purple-300 text-purple-700 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-900/20"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Appointments */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">Upcoming Appointments</h3>
        {upcomingAppointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingAppointments.map((appointment) => (
              <Card
                key={appointment.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800"
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-purple-900 dark:text-purple-100">
                        {appointment.doctorName}
                      </CardTitle>
                      <p className="text-sm text-purple-600 dark:text-purple-300">{appointment.specialty}</p>
                    </div>
                    <Badge className={cn("text-xs", getStatusColor(appointment.status))}>{appointment.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {appointment.date.toLocaleDateString()} at {appointment.time}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                    {appointment.type === "virtual" ? (
                      <>
                        <div className="w-4 h-4 rounded-full bg-green-500" />
                        <span>Virtual Appointment</span>
                      </>
                    ) : (
                      <>
                        <div className="w-4 h-4 rounded-full bg-blue-500" />
                        <span>In-Person</span>
                      </>
                    )}
                  </div>

                  {appointment.location && (
                    <p className="text-sm text-purple-600 dark:text-purple-400">📍 {appointment.location}</p>
                  )}

                  {appointment.notes && (
                    <p className="text-sm text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 p-2 rounded">
                      {appointment.notes}
                    </p>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50 bg-transparent"
                    >
                      Reschedule
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
                      onClick={() => handleCancelAppointment(appointment.id)}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
            <CardContent className="text-center py-8">
              <Calendar className="w-12 h-12 text-purple-300 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-purple-900 dark:text-purple-100 mb-2">
                No Upcoming Appointments
              </h4>
              <p className="text-purple-600 dark:text-purple-300 mb-4">
                Schedule your next appointment to stay on top of your health.
              </p>
              <Button
                onClick={() => setShowScheduleForm(true)}
                className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white"
              >
                Schedule Appointment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">Past Appointments</h3>
          <div className="space-y-3">
            {pastAppointments.slice(0, 3).map((appointment) => (
              <Card
                key={appointment.id}
                className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-purple-200 dark:border-purple-800"
              >
                <CardContent className="py-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-purple-900 dark:text-purple-100">{appointment.doctorName}</p>
                      <p className="text-sm text-purple-600 dark:text-purple-300">{appointment.specialty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-purple-700 dark:text-purple-300">
                        {appointment.date.toLocaleDateString()}
                      </p>
                      <Badge className={cn("text-xs", getStatusColor(appointment.status))}>{appointment.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function UploadSection() {
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    description: "",
    date: "",
  })

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleUpload = async () => {
    if (uploadedFiles.length === 0) return

    setIsUploading(true)

    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false)
      setUploadedFiles([])
      setFormData({ category: "", description: "", date: "" })
      // Show success message or redirect
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-2">Upload Medical Files</h2>
        <p className="text-purple-600 dark:text-purple-300">
          Upload your medical documents, test results, and images securely.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="space-y-6">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="text-purple-900 dark:text-purple-100">Upload Files</CardTitle>
              <CardDescription className="text-purple-600 dark:text-purple-300">
                Drag and drop files or click to browse
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={cn(
                  "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                  isDragOver
                    ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20"
                    : "border-purple-300 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-600",
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100 mb-2">
                  Drop files here or click to browse
                </h3>
                <p className="text-sm text-purple-600 dark:text-purple-300 mb-4">
                  Supports PDF, JPEG, PNG, DOCX files up to 10MB each
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.docx,.doc"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <Button
                  variant="outline"
                  className="border-purple-300 text-purple-700 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-900/20 bg-transparent"
                  onClick={() => document.getElementById("file-upload")?.click()}
                >
                  Choose Files
                </Button>
              </div>

              {/* File List */}
              {uploadedFiles.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-medium text-purple-900 dark:text-purple-100">Selected Files</h4>
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-purple-500" />
                        <div>
                          <p className="text-sm font-medium text-purple-900 dark:text-purple-100">{file.name}</p>
                          <p className="text-xs text-purple-600 dark:text-purple-400">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* File Details Form */}
        <div className="space-y-6">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="text-purple-900 dark:text-purple-100">File Details</CardTitle>
              <CardDescription className="text-purple-600 dark:text-purple-300">
                Add information about your medical files
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-purple-700 dark:text-purple-300">
                  Category
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="border-purple-200 focus:border-purple-500 focus:ring-purple-500">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lab-results">Lab Results</SelectItem>
                    <SelectItem value="imaging">Imaging</SelectItem>
                    <SelectItem value="prescriptions">Prescriptions</SelectItem>
                    <SelectItem value="reports">Medical Reports</SelectItem>
                    <SelectItem value="insurance">Insurance Documents</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-purple-700 dark:text-purple-300">
                  Date of Document
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                  className="border-purple-200 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-purple-700 dark:text-purple-300">
                  Description (Optional)
                </Label>
                <Textarea
                  id="description"
                  placeholder="Add notes about this medical record..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="border-purple-200 focus:border-purple-500 focus:ring-purple-500 min-h-[100px]"
                />
              </div>

              <Button
                onClick={handleUpload}
                disabled={uploadedFiles.length === 0 || isUploading}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Files
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Upload Guidelines */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="text-purple-900 dark:text-purple-100 text-sm">Upload Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-purple-600 dark:text-purple-300 space-y-2">
              <p>• Supported formats: PDF, JPEG, PNG, DOCX</p>
              <p>• Maximum file size: 10MB per file</p>
              <p>• Files are encrypted and stored securely</p>
              <p>• Only you and authorized healthcare providers can access your files</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
