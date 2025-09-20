# Admin Panel Demo Guide

## Overview
The HORIZOP Energy Connect Admin Panel is a comprehensive management system that provides real-time insights and control over all aspects of the business. This guide will help you navigate through the different sections and understand the functionality.

## Access Information
- **Frontend URL**: http://localhost:8080
- **Backend API**: http://localhost:8084
- **Admin Login**: admin@horizopenergy.com / admin123

## Dashboard Overview

### Key Metrics Displayed
- **Total Users**: 15 (mix of installers, distributors, and customers)
- **Total Orders**: 8 (with £15,499.97 in revenue)
- **Total Products**: 7 (EV charging solutions)
- **Total Quotes**: 12 (pending and approved)
- **Total Reservations**: 5 (various statuses)
- **Total Comments**: 23 (customer reviews)
- **Total Support Requests**: 9 (various priorities)

### Revenue Breakdown
The total revenue of £15,499.97 is calculated from completed orders:
- Order #1: £649.00 (HORIZOP SmartPlug - Delivered)
- Order #2: £899.99 (HORIZOP Mobile Charger - Delivered)
- Order #3: £199.99 (Premium EV Charging Cable - Shipped)
- Order #4: £249.99 (Professional EV Charging Cable - Confirmed)
- Additional pending orders: £299.99

## Navigation Sections

### 1. Users Management
**Purpose**: Manage all user accounts and their roles

**Mock Data Includes**:
- **1 Admin User**: Full system access
- **3 Installers**: Certified EV charging installers with different experience levels
- **2 Distributors**: Regional energy solution distributors
- **2 Financial Customers**: Business customers with investment interests
- **1 Pending User**: New installer awaiting verification

**Filter Options**:
- Role-based filtering (Admin, Installer, Distributor, Customer)
- Search by name, email, or company

**Key Features**:
- View user details and verification status
- Edit user information
- Delete users (with confirmation)
- Add new users

### 2. Products Management
**Purpose**: Manage EV charging products and accessories

**Mock Data Includes**:
- **HORIZOP SmartPlug**: £649.00 (50 in stock)
- **HORIZOP FastPlug DC Charger**: £129,999.00 (10 in stock)
- **HORIZOP Mobile Charger**: £899.99 (25 in stock)
- **Premium EV Charging Cable**: £199.99 (100 in stock)
- **Professional EV Charging Cable**: £249.99 (75 in stock)
- **Ultra-Fast EV Charging Cable**: £299.99 (50 in stock)
- **Compact EV Charging Cable**: £279.99 (60 in stock)

**Filter Options**:
- Product type filtering (Smart Plug, Fast Plug, Mobile Charger, Accessory)
- Search by product name

**Key Features**:
- View product details and stock levels
- Edit product information
- Add new products
- Monitor low stock alerts

### 3. Orders Management
**Purpose**: Track and manage customer orders

**Mock Data Includes**:
- **5 Orders** with various statuses:
  - 2 Delivered orders (completed revenue)
  - 1 Shipped order
  - 1 Confirmed order
  - 1 Pending order

**Filter Options**:
- Order status filtering (Pending, Confirmed, Shipped, Delivered, Cancelled)
- Search by order ID or customer name

**Key Features**:
- View order details and tracking information
- Update order status
- Track payment status
- Monitor shipping information

### 4. Comments Management
**Purpose**: Moderate customer reviews and feedback

**Mock Data Includes**:
- **10 Total Comments** with various statuses:
  - 7 Pending comments (awaiting moderation)
  - 3 Approved comments
  - 0 Rejected comments

**Sample Comments**:
- **Pending**: "Great product but the installation was a bit complicated" (4★)
- **Pending**: "Excellent mobile charger! Fast charging and very reliable" (5★)
- **Pending**: "As an installer, I find these products very professional" (5★)
- **Approved**: "Outstanding product! The SmartPlug has transformed our infrastructure" (5★)
- **Approved**: "Professional grade equipment. Easy to install and maintain" (5★)

**Filter Options**:
- Comment status filtering (Pending, Approved, Rejected)
- Search by user name or content

**Key Features**:
- Review and moderate comments
- Approve or reject comments
- View comment ratings
- Manage customer feedback

### 5. Support Requests
**Purpose**: Manage customer support tickets

**Mock Data Includes**:
- **5 Total Support Requests** with various priorities:
  - 3 Open requests (urgent attention needed)
  - 2 In Progress requests
  - 0 Resolved requests

**Sample Support Requests**:
- **High Priority**: "Installation Issue with SmartPlug" - WiFi connection problem
- **Medium Priority**: "Bulk Order Inquiry" - 50 Mobile Chargers for retail
- **Low Priority**: "Certification Renewal" - Installer certification expiring
- **High Priority**: "Warranty Claim - FastPlug DC Charger" - Error code E-102
- **Medium Priority**: "Software Update Issue" - Mobile app connectivity problem

**Filter Options**:
- Support status filtering (Open, In Progress, Resolved, Closed)
- Priority-based filtering (High, Medium, Low)
- Category filtering (Technical, General, Product)

**Key Features**:
- View support ticket details
- Update ticket status
- Assign tickets to team members
- Track resolution progress

### 6. Quotes Management
**Purpose**: Manage customer quote requests

**Mock Data Includes**:
- **3 Quote Requests** with various statuses:
  - 2 Pending quotes (awaiting review)
  - 1 Approved quote

**Sample Quote Details**:
- James Wilson: £2,500 for 3-car charging setup
- Emma Thompson: £4,200 for 5-car business installation
- Michael Brown: £6,800 for 8-car hotel installation

**Filter Options**:
- Quote status filtering (Pending, Approved, Rejected)
- Search by customer name or location

**Key Features**:
- Review quote requests
- Update quote status
- Set estimated prices
- Track customer requirements

### 7. Reservations Management
**Purpose**: Manage product reservations and pre-orders

**Mock Data Includes**:
- **3 Reservations** with various statuses:
  - 2 Pending reservations
  - 1 Confirmed reservation

**Sample Reservations**:
- Sarah Johnson: HORIZOP SmartPlug (£649.00)
- David Miller: HORIZOP FastPlug DC Charger (£129,999.00)
- Emma Wilson: HORIZOP Mobile Charger (£899.99)

**Filter Options**:
- Reservation status filtering (Pending, Confirmed, Cancelled, Fulfilled)
- Search by customer name or product

**Key Features**:
- View reservation details
- Update reservation status
- Track delivery dates
- Manage special requirements

## Key Features Demonstrated

### 1. Real-time Dashboard
- Live statistics and metrics
- Revenue tracking
- Pending items alerts
- System health indicators

### 2. Comprehensive Filtering
- Context-aware filters for each section
- Search functionality
- Status-based filtering
- Role-based filtering for users

### 3. Data Management
- View detailed information
- Edit records
- Add new entries
- Delete with confirmation

### 4. Responsive Design
- Works on desktop and mobile
- Modern UI with HORIZOP branding
- Intuitive navigation
- Professional appearance

## Technical Highlights

### Backend Integration
- RESTful API endpoints
- Real-time data updates
- Secure authentication
- Comprehensive error handling

### Frontend Features
- React-based interface
- TypeScript for type safety
- Responsive design
- Modern UI components

### Data Consistency
- Mock data reflects real business scenarios
- Revenue calculations match order totals
- Status tracking across all modules
- Realistic customer and product information

## Demo Scenarios

### Scenario 1: Revenue Tracking
1. Navigate to Dashboard
2. Show total revenue: £15,499.97
3. Go to Orders section
4. Show completed orders that contribute to revenue
5. Demonstrate how revenue is calculated from order totals

### Scenario 2: User Management
1. Navigate to Users section
2. Show different user roles and their details
3. Demonstrate filtering by role
4. Show user verification status
5. Demonstrate edit functionality

### Scenario 3: Product Inventory
1. Navigate to Products section
2. Show product variety and pricing
3. Demonstrate stock level monitoring
4. Show low stock alerts
5. Demonstrate product type filtering

### Scenario 4: Customer Support
1. Navigate to Support section
2. Show open support requests
3. Demonstrate status updates
4. Show priority-based filtering
5. Demonstrate ticket management

## Conclusion

The Admin Panel provides a comprehensive view of the HORIZOP Energy Connect business operations, with realistic mock data that demonstrates the system's capabilities for managing users, products, orders, support, and customer interactions. The interface is designed to be intuitive and efficient for daily administrative tasks. 