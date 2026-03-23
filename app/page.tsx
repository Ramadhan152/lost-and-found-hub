'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [userRole, setUserRole] = useState<'searcher' | 'retriever' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
    agreeToTerms: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (!isLogin) {
      if (!formData.fullName) {
        alert('Please enter your full name');
        return;
      }
      if (formData.password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      if (!formData.agreeToTerms) {
        alert('Please agree to the terms and conditions');
        return;
      }
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate successful auth - in a real app, call your auth API
      console.log('[v0] Auth successful as', userRole, ':', isLogin ? 'Login' : 'Signup');
      
      // Redirect based on user role
      // In a real app, you would store the user role in context or session
      if (userRole === 'searcher') {
        console.log('[v0] Redirecting searcher to post item page');
        router.push('/searcher/post-item');
      } else if (userRole === 'retriever') {
        console.log('[v0] Redirecting retriever to browse lost items');
        router.push('/retriever/browse-lost');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  const roleDescription = {
    searcher: 'I\'m looking for items I\'ve lost',
    retriever: 'I\'ve found items and want to return them',
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            LF
          </div>
          <h1 className="text-3xl font-bold text-foreground">Lost & Found Hub</h1>
          <p className="text-foreground/70 text-sm mt-2">Reunite with what matters to you</p>
        </div>

        {/* Role Selection */}
        {!userRole ? (
          <div className="space-y-4">
            <p className="text-center text-foreground/70 font-medium mb-6">How would you like to join?</p>
            <button
              onClick={() => setUserRole('searcher')}
              className="w-full p-6 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-left group"
            >
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Searcher</h3>
              <p className="text-sm text-foreground/70 mt-1">{roleDescription.searcher}</p>
            </button>

            <button
              onClick={() => setUserRole('retriever')}
              className="w-full p-6 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-left group"
            >
              <div className="text-2xl mb-2">📦</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Retriever</h3>
              <p className="text-sm text-foreground/70 mt-1">{roleDescription.retriever}</p>
            </button>
          </div>
        ) : (
          <>
            {/* Auth Card */}
            <div className="bg-card border border-border rounded-xl p-8 mb-6">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="text-3xl mb-3">{userRole === 'searcher' ? '🔍' : '📦'}</div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {isLogin ? 'Welcome Back' : 'Create Your Account'}
                </h2>
                <p className="text-foreground/70 text-sm">
                  {isLogin
                    ? `Sign in to your Lost & Found Hub ${userRole} account`
                    : `Join as a ${userRole} to post and find items`}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name Field (Signup only) */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-12 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field (Signup only) */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                        className="w-full pl-12 pr-12 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-3.5 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Remember Me & Forgot Password (Login only) */}
                {isLogin && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleInputChange}
                        className="w-4 h-4 rounded border-border text-primary"
                      />
                      <span className="text-foreground">Remember me</span>
                    </label>
                    <a href="#" className="text-primary hover:underline">
                      Forgot password?
                    </a>
                  </div>
                )}

                {/* Terms Agreement (Signup only) */}
                {!isLogin && (
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      className="w-4 h-4 rounded border-border text-primary mt-1"
                      required
                    />
                    <span className="text-sm text-foreground/70">
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors font-semibold mt-6"
                >
                  {isSubmitting ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
                </div>
              </div>

              {/* Social Auth Buttons */}
              <div className="space-y-2">
                <button className="w-full py-3 rounded-lg border border-border hover:bg-muted transition-colors font-medium text-foreground flex items-center justify-center gap-2">
                  <span className="text-xl">🔵</span>
                  Google
                </button>
                <button className="w-full py-3 rounded-lg border border-border hover:bg-muted transition-colors font-medium text-foreground flex items-center justify-center gap-2">
                  <span className="text-xl">⚫</span>
                  Apple
                </button>
              </div>
            </div>

            {/* Toggle Auth Mode */}
            <div className="text-center">
              <p className="text-foreground/70 mb-3">
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:underline font-medium"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
              <button
                onClick={() => setUserRole(null)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Change role
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
