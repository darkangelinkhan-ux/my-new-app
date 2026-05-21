import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  Shield,
  Edit2,
  Check,
  X,
  LogOut,
} from "lucide-react";

export default function Profile() {
  const [editing, setEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Faizan Shaikh",
    email: "faizan@gmail.com",
    phone: "+92 300 0000000",
    role: "admin",
    createdAt: new Date(),
  });

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  const handleSave = () => {
    setUser({
      ...user,
      name,
      phone,
    });

    setEditing(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setPhone(user.phone);
    setEditing(false);
  };

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-lg mx-auto space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-gray-400">
            Manage your account details
          </p>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex flex-col items-center gap-3 py-4"
        >
          <div className="w-24 h-24 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center">
            <span className="text-blue-400 font-bold text-3xl">
              {initials}
            </span>
          </div>

          <div className="text-center">
            <p className="font-semibold text-xl">{user.name}</p>

            <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full capitalize">
              {user.role}
            </span>
          </div>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">
              Account Info
            </h2>

            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-2 text-sm bg-zinc-800 px-3 py-2 rounded-lg"
              >
                <Edit2 size={14} />
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 text-sm bg-zinc-800 px-3 py-2 rounded-lg"
                >
                  <X size={14} />
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 text-sm bg-blue-500 px-3 py-2 rounded-lg"
                >
                  <Check size={14} />
                  Save
                </button>
              </div>
            )}
          </div>

          {/* Name */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <User size={14} />
              Full Name
            </div>

            {editing ? (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
              />
            ) : (
              <p>{user.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Mail size={14} />
              Email
            </div>

            <p>{user.email}</p>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Phone size={14} />
              Phone
            </div>

            {editing ? (
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
              />
            ) : (
              <p>{user.phone}</p>
            )}
          </div>

          {/* Role */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Shield size={14} />
              Role
            </div>

            <p className="capitalize">{user.role}</p>
          </div>
        </motion.div>

        {/* Member Since */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-gray-400">
              Member Since
            </p>

            <p className="mt-1">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
            <User size={20} />
          </div>
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full bg-red-500 hover:bg-red-600 transition p-4 rounded-2xl flex items-center justify-center gap-2"
        >
          <LogOut size={18} />
          Sign Out
        </motion.button>
      </div>
    </div>
  );
}
