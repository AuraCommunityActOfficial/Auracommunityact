import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { ShieldCheck, UserPlus, ArrowRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, signInWithGoogle } = useAuth();

  if (user) {
    return <Navigate to="/settings" replace />;
  }

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      toast.success('Welcome to Aura Community ACT! Complete your profile details.');
      navigate('/settings');
    } catch (error: any) {
      if (error?.code === 'auth/popup-closed-by-user') {
        toast.error('Sign-up popup was closed before completing registration.');
      } else {
        toast.error(error?.message || 'Error creating account with Google');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 py-16">
      <div className="w-full max-w-md bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-5">
          <UserPlus className="w-3.5 h-3.5" />
          Join Aura Community ACT
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
        <p className="text-white/70 mb-8 text-sm leading-relaxed">
          Get started in seconds with your verified Google account. Customize your profile right after signing in.
        </p>

        <button
          id="google-signup-btn"
          type="button"
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full py-3.5 px-5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <svg className="w-5 h-5 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.23 1.16-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.21 7.24 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.02 14.01c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.25H1.01C.37 7.53 0 8.97 0 10.7s.37 3.17 1.01 4.45l4.01-1.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.08 1.14 15.3 0 12 0 7.24 0 3.05 2.79 1.01 6.85l4.01 3.14C6 7.04 8.75 4.75 12 4.75Z"
            />
          </svg>
          <span>{loading ? 'Creating account...' : 'Sign Up with Google'}</span>
          <ArrowRight className="w-4 h-4 ml-auto" />
        </button>

        <div className="mt-6 p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-white/60 leading-relaxed">
            Once signed in, you can set your country, role, skills, avatar, and apply for official community membership.
          </p>
        </div>

        <div className="mt-6 text-center text-sm text-white/70">
          Already have an account?{' '}
          <Link to="/login" className="text-amber-500 hover:underline font-medium">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
