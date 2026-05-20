import { useState, FormEvent } from "react";
import { X, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      await updateProfile(user, { displayName });
      
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { displayName });
      
      setMessage({ text: "Profile updated successfully!", type: "success" });
    } catch (error: any) {
      setMessage({ text: error.message || "Failed to update profile", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl transition-all">
        <div className="p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-gray-900">Your Profile</h2>
            <button 
              onClick={onClose}
              className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mb-6 flex flex-col items-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-[#0B4F6C] shadow-inner text-4xl font-bold">
              {user?.photoURL ? (
                <img src={user.photoURL} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <User className="h-10 w-10" />
              )}
            </div>
            <p className="text-sm font-semibold text-gray-500">{user?.email}</p>
          </div>

          {message.text && (
            <div className={`mb-4 rounded-xl p-3 text-sm font-medium \${
              message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="displayName" className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900 transition focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0B4F6C]"
                placeholder="Enter your display name"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-[#0B4F6C] px-4 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-[#0B4F6C]/20 transition-all hover:bg-[#083A52] hover:shadow-[#0B4F6C]/30 disabled:opacity-70"
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
