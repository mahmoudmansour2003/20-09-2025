import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== repeatPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    
    if (!firstName || !lastName || !email || !companyName) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const success = await register({
        firstName,
        lastName,
        email,
        password,
        companyName,
        role: 'INSTALLER', // Default role
      });
      
      if (success) {
        setRegistrationComplete(true);
        toast.success('Registration successful! Please check your email to verify your account.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
      <div className="flex flex-col items-center py-10">
        <h1 className="text-5xl font-extrabold text-horizop-navy mb-2 tracking-tight text-center">New at Horizop Energy</h1>
        <p className="text-lg text-horizop-navy/80 mb-10 text-center">Fill in your account details</p>
        
        {registrationComplete ? (
          <div className="bg-white/90 rounded-2xl border border-horizop-gold/20 shadow p-8 max-w-2xl w-full text-center">
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-horizop-navy mb-4">Registration Successful!</h2>
              <p className="text-horizop-navy/70 mb-6 max-w-md">
                We've sent a verification email to <span className="font-semibold">{email}</span>. Please check your inbox and click the verification link to activate your account.
              </p>
              <p className="text-horizop-navy/70 mb-8 text-sm">
                (Please note that the email might end up in your spam or junk folder)
              </p>
              <Button 
                onClick={() => navigate('/login')}
                className="bg-horizop-gold text-horizop-navy font-bold rounded-full px-8 py-3 shadow hover:bg-horizop-navy hover:text-horizop-gold transition flex items-center gap-2"
              >
                <span>Go to Login</span>
                <span className="text-xl">&rarr;</span>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col gap-8">
          {/* Personal Data */}
          <div className="bg-white/90 rounded-2xl border border-horizop-gold/20 shadow p-8 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-horizop-navy mb-2">Personal data</h2>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col">
                <label className="font-semibold text-horizop-navy mb-1">First name</label>
                <Input
                  type="text"
                  placeholder="Enter your first name here"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  required
                  className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <label className="font-semibold text-horizop-navy mb-1">Last name</label>
                <Input
                  type="text"
                  placeholder="Enter your last name here"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  required
                  className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
                />
              </div>
            </div>
            <label className="font-semibold text-horizop-navy mb-1">Company name</label>
            <Input
              type="text"
              placeholder="Enter your company name here"
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              required
              className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
            />
          </div>
          {/* Login Details */}
          <div className="bg-white/90 rounded-2xl border border-horizop-gold/20 shadow p-8 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-horizop-navy mb-2">Login details</h2>
            <label className="font-semibold text-horizop-navy mb-1">Email address</label>
            <Input
              type="email"
              placeholder="Enter your e-mail address here"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
            />
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col">
                <label className="font-semibold text-horizop-navy mb-1">Password</label>
                <Input
                  type="password"
                  placeholder="Enter your password here"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <label className="font-semibold text-horizop-navy mb-1">Repeat password</label>
                <Input
                  type="password"
                  placeholder="Repeat your password"
                  value={repeatPassword}
                  onChange={e => setRepeatPassword(e.target.value)}
                  required
                  className="bg-white border-horizop-gold/40 focus:border-horizop-gold text-horizop-navy"
                />
              </div>
            </div>
          </div>
          <p className="text-horizop-navy/70 text-base text-center max-w-xl mx-auto">We will send you an email with a link to activate your account (Please note that your email can also end up in the unwanted).</p>
          <div className="flex justify-center">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-horizop-gold text-horizop-navy font-bold rounded-full px-8 py-3 shadow hover:bg-horizop-navy hover:text-horizop-gold transition flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span>Creating Account...</span>
                  <div className="w-5 h-5 border-2 border-horizop-navy border-t-transparent rounded-full animate-spin ml-2"></div>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="text-xl">&rarr;</span>
                </>
              )}
            </Button>
          </div>
        </form>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Register;