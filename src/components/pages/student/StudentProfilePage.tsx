"use client";

import { User, Mail, Building, MapPin, Calendar, Award, Star, Terminal, Globe, Code2, Trophy, Target, X, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useStudent } from "@/hooks/useStudent";
import { useState, useRef, useEffect } from "react";

export default function StudentProfilePage() {
  const { timeline, profile, loading, updateProfile } = useStudent();
  const [isEditing, setIsEditing] = useState(false);

  if (loading || !profile) {
    return <div className="p-12 text-center text-gray-500">Loading your profile...</div>;
  }

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editForm, setEditForm] = useState({
    name: profile?.name || "",
    college: profile?.college || "",
    bio: profile?.bio || ""
  });

  useEffect(() => {
    if (profile) {
      setEditForm({
        name: profile.name,
        college: profile.college,
        bio: profile.bio || ""
      });
    }
  }, [profile]);

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const icons = {
    Trophy: Trophy,
    Code2: Code2,
    Star: Star,
    Target: Target,
    User: User,
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfile({ avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 shadow-sm"
      >
        <div className="h-32 sm:h-48 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        <div className="px-6 sm:px-10 pb-8 relative">
          <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-12 sm:-mt-16 mb-6">
            <div 
              className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-full border-4 border-white dark:border-gray-950 overflow-hidden bg-white group cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Image 
                src={profile.avatarUrl || "https://i.pravatar.cc/150?u=student"} 
                alt="Profile" 
                width={128} 
                height={128}
                className="h-full w-full object-cover transition-opacity group-hover:opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                <Camera className="h-8 w-8 text-white drop-shadow-md" />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            <div className="flex-1 pb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{profile.name}</h1>
              <p className="text-indigo-600 dark:text-indigo-400 font-medium">Computer Science • Junior</p>
            </div>
            <div className="flex gap-3 pb-2">
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-sm"
              >
                Edit Profile
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              <span>{profile.college}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>alex.dev@university.edu</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Joined September 2023</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-8 lg:col-span-1">
          {/* About */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {profile.bio}
            </p>
            <div className="mt-6 space-y-3">
              <a href="#" className="flex items-center gap-3 text-sm text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                <Terminal className="h-5 w-5" />
                <span>github.com/alexdev</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-sm text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
                <Globe className="h-5 w-5" />
                <span>alexdev.portfolio.io</span>
              </a>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Top Skills</h2>
            <div className="flex flex-wrap gap-2">
              {["C++", "Python", "Algorithms", "Data Structures", "React", "Node.js"].map((skill) => (
                <span key={skill} className="inline-flex items-center rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 lg:col-span-2">
          {/* Stats & Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Badges & Honors</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { name: "50 Days Streak", icon: Star, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-500/10" },
                { name: "Top 1% Global", icon: Award, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-500/10" },
                { name: "Graph Master", icon: Code2, color: "text-indigo-500", bg: "bg-indigo-100 dark:bg-indigo-500/10" },
              ].map((badge) => (
                <div key={badge.name} className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 bg-gray-50 dark:border-gray-800/50 dark:bg-gray-900/50 text-center">
                  <div className={`p-3 rounded-full mb-3 ${badge.bg}`}>
                    <badge.icon className={`h-6 w-6 ${badge.color}`} />
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">{badge.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activity Heatmap Placeholder */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Activity Timeline</h2>
            <div className="space-y-6">
              {timeline.map((activity, i) => {
                const Icon = icons[activity.iconName as keyof typeof icons] || Target;
                return (
                  <div key={activity.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <Icon className={`h-4 w-4 ${activity.color}`} />
                      </div>
                      {i !== timeline.length - 1 && <div className="w-px h-full bg-gray-200 dark:bg-gray-800 my-2" />}
                    </div>
                    <div className="pb-6">
                      <p className="font-medium text-gray-900 dark:text-white">{activity.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{activity.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Edit Profile</h3>
                <button onClick={() => setIsEditModalOpen(false)} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                  <input 
                    type="text" 
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College</label>
                  <input 
                    type="text" 
                    value={editForm.college}
                    onChange={(e) => setEditForm({...editForm, college: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                  <textarea 
                    rows={4}
                    value={editForm.bio}
                    onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white resize-none"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    updateProfile(editForm);
                    setIsEditModalOpen(false);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
