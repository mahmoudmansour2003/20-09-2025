package com.horizonenergy.backend.service;

import org.springframework.stereotype.Service;

@Service
public class PasswordResetEmailTemplate {
    
    public String generatePasswordResetEmail(String resetLink, String userName) {
        StringBuilder email = new StringBuilder();
        email.append("<!DOCTYPE html>");
        email.append("<html lang=\"en\">");
        email.append("<head>");
        email.append("<meta charset=\"UTF-8\">");
        email.append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">");
        email.append("<title>Password Reset - Horizop Energy Connect</title>");
        email.append("<style>");
        email.append("body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }");
        email.append(".header { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }");
        email.append(".content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e2e8f0; }");
        email.append(".button { display: inline-block; background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%); color: #1e3a8a; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; text-align: center; }");
        email.append(".button:hover { background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%); }");
        email.append(".footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 14px; }");
        email.append(".warning { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 15px; margin: 20px 0; color: #92400e; }");
        email.append("</style>");
        email.append("</head>");
        email.append("<body>");
        email.append("<div class=\"header\">");
        email.append("<h1>🔐 Password Reset Request</h1>");
        email.append("<p>Horizop Energy Connect</p>");
        email.append("</div>");
        email.append("<div class=\"content\">");
        email.append("<h2>Hello ").append(userName).append(",</h2>");
        email.append("<p>We received a request to reset your password for your Horizop Energy Connect account. If you didn't make this request, you can safely ignore this email.</p>");
        email.append("<p>To reset your password, click the button below:</p>");
        email.append("<div style=\"text-align: center;\">");
        email.append("<a href=\"").append(resetLink).append("\" class=\"button\">Reset Password</a>");
        email.append("</div>");
        email.append("<div class=\"warning\">");
        email.append("<strong>⚠️ Security Notice:</strong>");
        email.append("<ul>");
        email.append("<li>This link will expire in 1 hour</li>");
        email.append("<li>If you didn't request this reset, please ignore this email</li>");
        email.append("<li>Never share this link with anyone</li>");
        email.append("</ul>");
        email.append("</div>");
        email.append("<p>If the button doesn't work, you can copy and paste this link into your browser:</p>");
        email.append("<p style=\"word-break: break-all; color: #3b82f6;\">").append(resetLink).append("</p>");
        email.append("<p>If you have any questions or need assistance, please contact our support team.</p>");
        email.append("<p>Best regards,<br><strong>The Horizop Energy Connect Team</strong></p>");
        email.append("</div>");
        email.append("<div class=\"footer\">");
        email.append("<p>This email was sent to you because a password reset was requested for your account.</p>");
        email.append("<p>© 2024 Horizop Energy Connect. All rights reserved.</p>");
        email.append("</div>");
        email.append("</body>");
        email.append("</html>");
        
        return email.toString();
    }
} 