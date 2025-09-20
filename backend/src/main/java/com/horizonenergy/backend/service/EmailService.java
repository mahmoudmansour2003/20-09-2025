package com.horizonenergy.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import jakarta.mail.internet.MimeMessage;
import com.horizonenergy.backend.model.Order;
import com.horizonenergy.backend.model.Comment;
import com.horizonenergy.backend.model.SupportRequest;

@Service
public class EmailService {
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${app.email.from:}")
    private String fromEmail;

    @Value("${app.email.from.name:Horizop Energy Connect}")
    private String fromName;

    public void sendEmail(String to, String subject, String htmlContent) {
        try {
            // Check if Gmail credentials are configured
            if (fromEmail == null || fromEmail.isEmpty() || fromEmail.equals("your-email@gmail.com")) {
                logger.warn("Gmail credentials not properly configured. Using development mode - logging email instead of sending.");
                logger.info("=== EMAIL WOULD BE SENT ===");
                logger.info("To: {}", to);
                logger.info("From: {} <{}>", fromName, fromEmail);
                logger.info("Subject: {}", subject);
                logger.info("Body: {}", htmlContent);
                logger.info("=== END EMAIL LOG ===");
                return;
            }

            // Create email message
            MimeMessage message = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromName + " <" + fromEmail + ">");
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true); // true = HTML content
            
            // Send email
            javaMailSender.send(message);
            
            logger.info("Email sent successfully to: {}", to);
        } catch (Exception e) {
            logger.error("Failed to send email to {}: {}", to, e.getMessage());
            throw new RuntimeException("Failed to send email: " + e.getMessage(), e);
        }
    }

    public void sendVerificationEmail(String to, String verificationLink) {
        String subject = "Verify your Horizop Energy Connect account";
        String htmlContent = String.format(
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
            "        <p>Best regards,<br>The Horizop Energy Connect Team</p>" +
            "        <p>If you have any questions, please contact our support team.</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            verificationLink, verificationLink
        );
        
        sendEmail(to, subject, htmlContent);
    }

    public void sendPasswordResetEmail(String to, String resetLink, String userName) {
        String subject = "Reset your Horizop Energy Connect password";
        PasswordResetEmailTemplate template = new PasswordResetEmailTemplate();
        String htmlContent = template.generatePasswordResetEmail(resetLink, userName);
        sendEmail(to, subject, htmlContent);
    }

    public void sendOrderConfirmationEmail(Order order) {
        String subject = "Order Confirmation - Horizop Energy Connect";
        String htmlContent = generateOrderConfirmationEmail(order);
        sendEmail(order.getUser().getEmail(), subject, htmlContent);
    }

    public void sendOrderStatusUpdateEmail(Order order) {
        String subject = "Order Status Update - Horizop Energy Connect";
        String htmlContent = generateOrderStatusUpdateEmail(order);
        sendEmail(order.getUser().getEmail(), subject, htmlContent);
    }

    private String generateOrderConfirmationEmail(Order order) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Order Confirmation</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .order-details { background: #e5e7eb; padding: 20px; border-radius: 5px; margin: 20px 0; }" +
            "        .tracking-number { background: #fbbf24; color: #1e3a8a; padding: 10px; border-radius: 5px; font-weight: bold; text-align: center; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Order Confirmation</h1>" +
            "        <p>Thank you for your purchase!</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Order #%s</h2>" +
            "        <div class='order-details'>" +
            "            <p><strong>Order Date:</strong> %s</p>" +
            "            <p><strong>Total Amount:</strong> $%s</p>" +
            "            <p><strong>Shipping Address:</strong><br>%s<br>%s, %s %s<br>%s</p>" +
            "            <p><strong>Shipping Method:</strong> %s</p>" +
            "            <p><strong>Payment Method:</strong> %s</p>" +
            "        </div>" +
            "        <div class='tracking-number'>" +
            "            <p>Tracking Number: %s</p>" +
            "        </div>" +
            "        <p>We'll send you updates as your order progresses. You can track your order using the tracking number above.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>Best regards,<br>The Horizop Energy Connect Team</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            order.getId(),
            order.getCreatedAt().toString(),
            order.getTotalAmount(),
            order.getShippingAddress(),
            order.getShippingCity(),
            order.getShippingState(),
            order.getShippingZipCode(),
            order.getShippingCountry(),
            order.getShippingType(),
            order.getPaymentMethod(),
            order.getTrackingNumber()
        );
    }

    private String generateOrderStatusUpdateEmail(Order order) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Order Status Update</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .status-update { background: #e5e7eb; padding: 20px; border-radius: 5px; margin: 20px 0; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Order Status Update</h1>" +
            "        <p>Your order has been updated</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Order #%s</h2>" +
            "        <div class='status-update'>" +
            "            <p><strong>New Status:</strong> %s</p>" +
            "            <p><strong>Updated:</strong> %s</p>" +
            "        </div>" +
            "        <p>Your order is now: <strong>%s</strong></p>" +
            "        <p>We'll continue to keep you updated on the progress of your order.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>Best regards,<br>The Horizop Energy Connect Team</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            order.getId(),
            order.getStatus(),
            order.getUpdatedAt().toString(),
            order.getStatus()
        );
    }

    // Comment-related email methods
    public void sendCommentModerationNotification(Comment comment) {
        String subject = "New Comment Requires Moderation";
        String htmlContent = generateCommentModerationEmail(comment);
        sendEmail("admin@horizopenergy.com", subject, htmlContent);
    }

    public void sendCommentStatusUpdateNotification(Comment comment) {
        String subject = "Your Comment Status Update";
        String htmlContent = generateCommentStatusUpdateEmail(comment);
        sendEmail(comment.getUser().getEmail(), subject, htmlContent);
    }

    private String generateCommentModerationEmail(Comment comment) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Comment Moderation Required</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .comment { background: #e5e7eb; padding: 15px; border-radius: 5px; margin: 15px 0; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Comment Moderation Required</h1>" +
            "        <p>A new comment requires your review</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>New Comment from %s %s</h2>" +
            "        <p><strong>Product:</strong> %s</p>" +
            "        <p><strong>Rating:</strong> %s</p>" +
            "        <div class='comment'>%s</div>" +
            "        <p>Please review this comment in the admin panel.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            comment.getUser().getFirstName(),
            comment.getUser().getLastName(),
            comment.getProduct() != null ? comment.getProduct().getName() : "General",
            comment.getRating() != null ? comment.getRating() + " stars" : "No rating",
            comment.getContent()
        );
    }

    private String generateCommentStatusUpdateEmail(Comment comment) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Comment Status Update</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .status { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }" +
            "        .status.approved { background: #d1fae5; color: #065f46; }" +
            "        .status.rejected { background: #fee2e2; color: #991b1b; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Comment Status Update</h1>" +
            "        <p>Your comment has been reviewed</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Hello %s,</h2>" +
            "        <p>Your comment has been %s:</p>" +
            "        <div class='status %s'>%s</div>" +
            "        <p>Thank you for contributing to our community!</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            comment.getUser().getFirstName(),
            comment.getStatus().toString().toLowerCase(),
            comment.getStatus().toString().toLowerCase(),
            comment.getStatus().toString()
        );
    }

    // Support request email methods
    public void sendSupportRequestConfirmation(SupportRequest request) {
        String subject = "Support Request Received";
        String htmlContent = generateSupportRequestConfirmationEmail(request);
        sendEmail(request.getUser().getEmail(), subject, htmlContent);
    }

    public void sendSupportRequestNotification(SupportRequest request) {
        String subject = "New Support Request";
        String htmlContent = generateSupportRequestNotificationEmail(request);
        sendEmail("admin@horizopenergy.com", subject, htmlContent);
    }

    public void sendSupportRequestStatusUpdate(SupportRequest request) {
        String subject = "Support Request Status Update";
        String htmlContent = generateSupportRequestStatusUpdateEmail(request);
        sendEmail(request.getUser().getEmail(), subject, htmlContent);
    }

    public void sendSupportRequestAssignment(SupportRequest request) {
        String subject = "Support Request Assigned";
        String htmlContent = generateSupportRequestAssignmentEmail(request);
        if (request.getAssignedTo() != null) {
            sendEmail(request.getAssignedTo().getEmail(), subject, htmlContent);
        }
    }

    private String generateSupportRequestConfirmationEmail(SupportRequest request) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Support Request Received</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .priority { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }" +
            "        .priority.low { background: #d1fae5; color: #065f46; }" +
            "        .priority.medium { background: #fef3c7; color: #92400e; }" +
            "        .priority.high { background: #fed7aa; color: #c2410c; }" +
            "        .priority.urgent { background: #fee2e2; color: #991b1b; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Support Request Received</h1>" +
            "        <p>We've received your support request</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Hello %s,</h2>" +
            "        <p>Thank you for contacting Horizop Energy Connect support. We've received your request and will get back to you soon.</p>" +
            "        <p><strong>Request Details:</strong></p>" +
            "        <ul>" +
            "            <li><strong>Subject:</strong> %s</li>" +
            "            <li><strong>Priority:</strong> <span class='priority %s'>%s</span></li>" +
            "            <li><strong>Category:</strong> %s</li>" +
            "            <li><strong>Request ID:</strong> #%d</li>" +
            "        </ul>" +
            "        <p>We'll review your request and respond within 24-48 hours.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            request.getUser().getFirstName(),
            request.getSubject(),
            request.getPriority().toString().toLowerCase(),
            request.getPriority().toString(),
            request.getCategory().toString(),
            request.getId()
        );
    }

    private String generateSupportRequestNotificationEmail(SupportRequest request) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>New Support Request</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .priority { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }" +
            "        .priority.urgent { background: #fee2e2; color: #991b1b; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>New Support Request</h1>" +
            "        <p>Action required</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>New Support Request from %s %s</h2>" +
            "        <p><strong>Subject:</strong> %s</p>" +
            "        <p><strong>Priority:</strong> <span class='priority %s'>%s</span></p>" +
            "        <p><strong>Category:</strong> %s</p>" +
            "        <p><strong>Description:</strong> %s</p>" +
            "        <p>Please review and assign this request in the admin panel.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            request.getUser().getFirstName(),
            request.getUser().getLastName(),
            request.getSubject(),
            request.getPriority().toString().toLowerCase(),
            request.getPriority().toString(),
            request.getCategory().toString(),
            request.getDescription()
        );
    }

    private String generateSupportRequestStatusUpdateEmail(SupportRequest request) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Support Request Status Update</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .status { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin: 10px 0; }" +
            "        .status.open { background: #fef3c7; color: #92400e; }" +
            "        .status.in_progress { background: #dbeafe; color: #1e40af; }" +
            "        .status.resolved { background: #d1fae5; color: #065f46; }" +
            "        .status.closed { background: #e5e7eb; color: #374151; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Support Request Status Update</h1>" +
            "        <p>Your request status has been updated</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Hello %s,</h2>" +
            "        <p>Your support request status has been updated to:</p>" +
            "        <div class='status %s'>%s</div>" +
            "        <p><strong>Request Details:</strong></p>" +
            "        <ul>" +
            "            <li><strong>Subject:</strong> %s</li>" +
            "            <li><strong>Request ID:</strong> #%d</li>" +
            "            <li><strong>Status:</strong> %s</li>" +
            "        </ul>" +
            "        <p>We'll keep you updated on any further changes to your request.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            request.getUser().getFirstName(),
            request.getStatus().toString().toLowerCase().replace("_", ""),
            request.getStatus().toString().replace("_", " "),
            request.getSubject(),
            request.getId(),
            request.getStatus().toString().replace("_", " ")
        );
    }

    private String generateSupportRequestAssignmentEmail(SupportRequest request) {
        return String.format(
            "<!DOCTYPE html>" +
            "<html>" +
            "<head>" +
            "    <meta charset='UTF-8'>" +
            "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
            "    <title>Support Request Assigned</title>" +
            "    <style>" +
            "        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }" +
            "        .header { background: linear-gradient(135deg, #1e3a8a 0%%, #fbbf24 100%%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
            "        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }" +
            "        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }" +
            "    </style>" +
            "</head>" +
            "<body>" +
            "    <div class='header'>" +
            "        <h1>Support Request Assigned</h1>" +
            "        <p>A support request has been assigned to you</p>" +
            "    </div>" +
            "    <div class='content'>" +
            "        <h2>Hello %s,</h2>" +
            "        <p>A support request has been assigned to you:</p>" +
            "        <p><strong>Subject:</strong> %s</p>" +
            "        <p><strong>From:</strong> %s %s</p>" +
            "        <p><strong>Priority:</strong> %s</p>" +
            "        <p><strong>Category:</strong> %s</p>" +
            "        <p><strong>Description:</strong> %s</p>" +
            "        <p>Please review and respond to this request in the admin panel.</p>" +
            "    </div>" +
            "    <div class='footer'>" +
            "        <p>This is an automated message from Horizop Energy Connect</p>" +
            "    </div>" +
            "</body>" +
            "</html>",
            request.getAssignedTo().getFirstName(),
            request.getSubject(),
            request.getUser().getFirstName(),
            request.getUser().getLastName(),
            request.getPriority().toString(),
            request.getCategory().toString(),
            request.getDescription()
        );
    }
} 