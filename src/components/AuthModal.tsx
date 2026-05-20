import { useState, FormEvent } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  sendPasswordResetEmail,
  updateProfile
} from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { X, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthMode = "signin" | "signup" | "forgot";

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setMode("signin");
    setEmail("");
    setPassword("");
    setName("");
    setError(null);
    setMessage(null);
    setLoading(false);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === "signup") {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        // Create user document according to firebase-blueprint
        const userDoc = doc(db, "users", userCredential.user.uid);
        await setDoc(userDoc, {
          email: userCredential.user.email,
          displayName: name,
          createdAt: serverTimestamp()
        });
        handleClose();
      } else if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email, password);
        handleClose();
      } else if (mode === "forgot") {
        await sendPasswordResetEmail(auth, email);
        setMessage("Password reset email sent. Please check your inbox.");
        setEmail("");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-gray-100 overflow-hidden">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <svg className="h-10 w-10 text-[#FF6B35] mx-auto mb-2" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 15 C15 55, 15 85, 50 85 C85 85, 85 55, 50 15 Z" />
          </svg>
          <h2 className="font-serif text-2xl font-bold text-gray-900">
            {mode === "signin" ? "Welcome Back" : mode === "signup" ? "Join PetCorp" : "Reset Password"}
          </h2>
          <p className="text-xs font-semibold text-gray-500 mt-1">
            {mode === "signin" ? "Sign in to access your luxury aquatic profile." : 
             mode === "signup" ? "Create an account for premium features." : 
             "We will send you a secure link to reset your password."}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs font-bold text-red-600 border border-red-100">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 rounded-lg bg-green-50 p-3 text-xs font-bold text-green-600 border border-green-100">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === "signup" && (
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-600">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <UserIcon className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-900 focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-600">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-900 focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {mode !== "forgot" && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-600">Password</label>
                {mode === "signin" && (
                  <button 
                    type="button" 
                    onClick={() => setMode("forgot")}
                    className="text-[10px] font-bold text-[#FF6B35] hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-900 focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
                  placeholder="••••••••"
                  minLength={6}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0B4F6C] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#073950] transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Reset Link"}
          </button>

        </form>

        <div className="mt-6 text-center text-xs font-semibold text-gray-600">
          {mode === "signin" ? (
            <p>
              New to Petra Aquarium?{" "}
              <button onClick={() => setMode("signup")} className="font-bold text-[#0B4F6C] hover:underline">
                Create an account
              </button>
            </p>
          ) : mode === "signup" ? (
            <p>
              Already have an account?{" "}
              <button onClick={() => setMode("signin")} className="font-bold text-[#0B4F6C] hover:underline">
                Sign in
              </button>
            </p>
          ) : (
            <p>
              Remember your password?{" "}
              <button onClick={() => setMode("signin")} className="font-bold text-[#0B4F6C] hover:underline">
                Sign in here
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
