package com.horizonenergy.backend.service;

public class VerificationEmailTemplate {
    public static String buildVerificationEmail(String verificationLink) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Verify Your Email</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .button { display: inline-block; background: #fbbf24; color: #1e3a8a; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; margin: 20px 0; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "        .verification-link { word-break: break-all; background: #e5e7eb; padding: 10px; border-radius: 5px; margin: 15px 0; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Welcome to Horizop Energy Connect!</h1>" +
            "        <p>Your journey to a smarter, greener future starts here</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Verify Your Email Address</h2>" +
            "        <p>Thank you for registering with Horizop Energy Connect! To complete your registration and access your account, please verify your email address by clicking the button below:</p>" +
            "        <div style='text-align: center;'>" +
            "            <a href='%s' class='button'>Verify Email Address</a>" +
            "        </div>" +
            "        <p><strong>Or copy and paste this link into your browser:</strong></p>" +
            "        <div class='verification-link'>%s</div>" +
            "        <p><strong>Important:</strong></p>" +
            "        <ul>" +
            "            <li>This verification link will expire in 1 hour</li>" +
            "            <li>If you didn't create an account, please ignore this email</li>" +
            "            <li>For security reasons, never share this link with anyone</li>" +
            "        </ul>" +
            "        <p>Once verified, you'll be able to:</p>" +
            "        <ul>" +
            "            <li>Access your personalized dashboard</li>" +
            "            <li>Browse our energy solutions and products</li>" +
            "            <li>Connect with our partner network</li>" +
            "            <li>Access training materials and resources</li>" +
            "        </ul>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>© 2024 Horizop Energy Connect. All rights reserved.</p>" +
            "        <p>This email was sent to verify your account. If you didn't request this, please ignore it.</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            verificationLink, verificationLink
        );
    }
} 