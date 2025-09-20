# Email Verification Setup Guide

## 🎯 **Overview**
This guide will help you set up proper email verification for the Horizop Energy Connect application using Gmail SMTP.

## 📧 **Gmail SMTP Configuration**

### **Step 1: Enable 2-Factor Authentication**
1. Go to your Google Account settings: https://myaccount.google.com/
2. Navigate to "Security"
3. Enable "2-Step Verification" if not already enabled

### **Step 2: Generate App Password**
1. In your Google Account settings, go to "Security"
2. Find "2-Step Verification" and click on it
3. Scroll down to "App passwords"
4. Click "Generate" and select "Mail"
5. Copy the generated 16-character password

### **Step 3: Configure Environment Variables**

Create a `.env` file in the `backend` directory with the following content:

```env
GMAIL_USERNAME=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

**Example:**
```env
GMAIL_USERNAME=horizop.energy@gmail.com
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
```

### **Step 4: Update Application Properties**

The `application.properties` file is already configured to use these environment variables:

```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=${GMAIL_USERNAME:your-email@gmail.com}
spring.mail.password=${GMAIL_APP_PASSWORD:your-app-password}
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true

app.email.from=${GMAIL_USERNAME:your-email@gmail.com}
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
3. Fill out the registration form
4. Submit the form
5. Check your email for the verification link

### **3. Verify Email**
1. Click the verification link in your email
2. You should be redirected to the verification page
3. The page should show "Verification Successful!"
4. You can now login with your credentials

## 🚨 **Troubleshooting**

### **Email Not Sending**
- Check that your Gmail credentials are correct
- Ensure 2-factor authentication is enabled
- Verify the app password is correct
- Check the backend logs for error messages

### **Common Error Messages**
- `Authentication failed`: Check your Gmail username and app password
- `Connection refused`: Check your internet connection
- `Invalid credentials`: Regenerate your app password

### **Development Mode**
If you want to disable email verification for development, set:
```properties
app.email.verification.enabled=false
```

## 🔒 **Security Notes**

1. **Never commit your `.env` file** to version control
2. **Use app passwords** instead of your main Gmail password
3. **Keep your app password secure** and don't share it
4. **Consider using environment variables** in production

## 📱 **Production Deployment**

For production, consider using:
- **SendGrid** for better email delivery
- **AWS SES** for cost-effective email sending
- **Mailgun** for reliable email delivery

## ✅ **Verification Flow**

1. **User Registration** → Creates account with `emailVerified = false`
2. **Email Sent** → Verification link sent to user's email
3. **User Clicks Link** → Token validated and email marked as verified
4. **Login Allowed** → User can now login successfully

## 🎉 **Success Indicators**

- ✅ Registration shows "Please check your email" message
- ✅ Verification email received with proper formatting
- ✅ Clicking link shows "Verification Successful!"
- ✅ User can login after verification
- ✅ Unverified users cannot login 