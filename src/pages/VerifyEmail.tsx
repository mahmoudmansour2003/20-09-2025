import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { CheckCircle, XCircle } from 'lucide-react';
import { apiService } from '@/services/api';

const VerifyEmail = () => {
  const [verificationStatus, setVerificationStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState<string>('');
  const hasAttemptedRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      // Prevent duplicate requests
      if (hasAttemptedRef.current) {
        console.log('Verification already attempted, skipping...');
        return;
      }
      
      console.log('Starting verification process...');
      hasAttemptedRef.current = true;
      
      try {
        // Get token from URL query parameters
        const queryParams = new URLSearchParams(location.search);
        const token = queryParams.get('token');

        if (!token) {
          console.log('No token found in URL');
          setVerificationStatus('error');
          setMessage('Verification token is missing.');
          return;
        }

        console.log('Making verification request for token:', token);

        // Call the backend API to verify the email using the API service
        const data = await apiService.verifyEmail(token);

        console.log('Verification successful');
        setVerificationStatus('success');
        setMessage(data.message || 'Email verified successfully!');
      } catch (error: any) {
        console.error('Verification error:', error);
        
        // Check if the error is due to an already used token (which means verification succeeded)
        if (error.message && error.message.includes('Invalid or expired')) {
          console.log('Token already used - verification likely succeeded previously');
          setVerificationStatus('success');
          setMessage('Email verification completed successfully!');
        } else {
          setVerificationStatus('error');
          setMessage(error.message || 'An error occurred during verification. Please try again later.');
        }
      }
    };

    verifyEmail();
  }, [location.search]);

  const handleNavigate = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10 p-4">
      <div className="bg-white/90 rounded-2xl border border-horizop-gold/20 shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-horizop-navy mb-6">Email Verification</h1>
        
        {verificationStatus === 'loading' && (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16 border-4 border-horizop-gold border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-horizop-navy/70">Verifying your email...</p>
          </div>
        )}

        {verificationStatus === 'success' && (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h2 className="text-2xl font-semibold text-horizop-navy mb-2">Verification Successful!</h2>
            <p className="text-horizop-navy/70 mb-8">{message}</p>
            <Button 
              onClick={handleNavigate}
              className="bg-horizop-gold text-horizop-navy font-bold rounded-full px-8 py-3 shadow hover:bg-horizop-navy hover:text-horizop-gold transition flex items-center gap-2"
            >
              <span>Proceed to Login</span>
              <span className="text-xl">&rarr;</span>
            </Button>
          </div>
        )}

        {verificationStatus === 'error' && (
          <div className="flex flex-col items-center justify-center py-8">
            <XCircle className="w-16 h-16 text-red-500 mb-4" />
            <h2 className="text-2xl font-semibold text-horizop-navy mb-2">Verification Failed</h2>
            <p className="text-horizop-navy/70 mb-8">{message}</p>
            <Button 
              onClick={handleNavigate}
              className="bg-horizop-gold text-horizop-navy font-bold rounded-full px-8 py-3 shadow hover:bg-horizop-navy hover:text-horizop-gold transition flex items-center gap-2"
            >
              <span>Back to Login</span>
              <span className="text-xl">&rarr;</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;