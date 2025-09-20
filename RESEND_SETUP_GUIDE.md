# Resend Email Service Setup Guide

## 🎯 **Overview**
This guide will help you set up Resend, a free email service that offers 3,000 emails per month at no cost.

## 📧 **Resend Setup Steps**

### **Step 1: Create Resend Account**
1. Go to [Resend.com](https://resend.com)
2. Click "Get Started" or "Sign Up"
3. Create your account (you can use GitHub, Google, or email)

### **Step 2: Get Your API Key**
1. After signing up, you'll be taken to the dashboard
2. Click on "API Keys" in the left sidebar
3. Click "Create API Key"
4. Give it a name like "Horizop Energy Connect"
5. Copy the API key (starts with `re_`)

### **Step 3: Verify Your Domain (Optional but Recommended)**
1. In the dashboard, go to "Domains"
2. Click "Add Domain"
3. Add your domain (e.g., `horizopenergy.com`)
4. Follow the DNS verification steps

### **Step 4: Configure Environment Variables**

Create a `.env` file in the `backend` directory:

```env
RESEND_API_KEY=re_your_actual_api_key_here
RESEND_FROM_EMAIL=onboarding@resend.dev
```

**Note**: For testing, you can use `onboarding@resend.dev` as the from email. For production, use your verified domain.

### **Step 5: Update Application Properties**

The `application.properties` file is already configured:

```properties
# Resend Email Service Configuration
resend.api.key=${RESEND_API_KEY:re_1234567890abcdef}
app.email.from=${RESEND_FROM_EMAIL:onboarding@resend.dev}
app.email.from.name=Horizop Energy Connect
```

## 🔧 **Testing Email Verification**

### **1. Restart the Backend Server**
```bash
cd backend
mvn spring-boot:run
```

### **2. Test Registration**
1. Go to `http://localhost:8080`
2. Navigate to the registration page
3. Fill out the registration form with a real email address
4. Submit the form
5. Check your email for the verification link

### **3. Verify Email**
1. Click the verification link in your email
2. You should be redirected to the verification page
3. The page should show "Verification Successful!"
4. You can now login with your credentials

## 🎨 **Email Template Features**

The verification emails include:
- ✅ Professional HTML design with your brand colors
- ✅ Responsive layout for mobile devices
- ✅ Clear call-to-action button
- ✅ Fallback text link
- ✅ Security information
- ✅ Branded header and footer

## 🚨 **Troubleshooting**

### **Email Not Sending**
- Check that your API key is correct
- Ensure the API key starts with `re_`
- Check the backend logs for error messages
- Verify your Resend account is active

### **Common Error Messages**
- `Invalid API key`: Check your API key format
- `Domain not verified`: Use `onboarding@resend.dev` for testing
- `Rate limit exceeded`: You've hit the 3,000 email limit

### **Development vs Production**
- **Development**: Use `onboarding@resend.dev` as from email
- **Production**: Use your verified domain (e.g., `noreply@yourdomain.com`)

## 🔒 **Security Best Practices**

1. **Never commit your API key** to version control
2. **Use environment variables** for sensitive data
3. **Rotate API keys** regularly
4. **Monitor email sending** in the Resend dashboard

## 📊 **Resend Dashboard Features**

- **Email Analytics**: Track delivery rates, opens, clicks
- **API Usage**: Monitor your monthly email count
- **Domain Management**: Add and verify custom domains
- **Webhooks**: Get real-time delivery notifications

## 💰 **Pricing**

- **Free Tier**: 3,000 emails per month
- **Paid Plans**: Start at $20/month for 50,000 emails
- **No credit card required** for free tier

## ✅ **Success Indicators**

- ✅ Registration shows "Please check your email" message
- ✅ Professional HTML email received
- ✅ Verification link works correctly
- ✅ User can login after verification
- ✅ Email appears in Resend dashboard

## 🚀 **Next Steps**

1. **Set up your Resend account** following this guide
2. **Test the complete flow** with a real email address
3. **Customize the email template** with your branding
4. **Set up domain verification** for production use

## 📞 **Support**

- **Resend Documentation**: [docs.resend.com](https://docs.resend.com)
- **Resend Support**: Available in the dashboard
- **Community**: [GitHub Discussions](https://github.com/resendlabs/resend/discussions) 