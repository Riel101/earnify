# E-Wealth — GPT (Get-Paid-To) Platform MVP Specification

## Overview

Build a production-ready full-stack GPT (Get-Paid-To) platform called **E-Wealth** that enables users to earn money by completing online tasks such as surveys, app installs, sign-ups, watching videos, and referral activities.

The platform should include:

* User authentication and account management
* Task and offerwall integration
* Wallet and earnings management
* Withdrawal processing
* Referral system
* Daily rewards system
* Fraud detection and prevention
* Comprehensive admin panel
* Responsive modern UI
* Scalable architecture suitable for future growth

---

# Technology Stack

## Frontend

* Next.js 15 (App Router)
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* TanStack Query

## Backend

* Next.js Route Handlers
* Server Actions

## Database

* PostgreSQL
* Prisma ORM

## Authentication

* Auth.js / NextAuth
* Email & Password Authentication
* Google OAuth

## Payments

* Flutterwave Integration

## Deployment

* Vercel

---

# Project Goals

The platform should allow users to:

1. Register and log in.
2. Complete tasks from offerwalls.
3. Earn money.
4. Refer other users.
5. Withdraw earnings.
6. Participate in daily reward programs.

Administrators should be able to:

1. Manage users.
2. Manage tasks.
3. Review withdrawals.
4. Detect fraud.
5. Monitor platform performance.

---

# User Roles

## Guest

Can:

* View landing page
* View FAQs
* Register
* Log in

Cannot:

* Access tasks
* Earn rewards
* Withdraw funds

---

## User

Can:

* Complete tasks
* Earn rewards
* View wallet
* Request withdrawals
* Refer users
* Claim daily rewards
* Manage profile

---

## Admin

Can:

* Manage users
* Manage tasks
* Approve withdrawals
* Monitor fraud
* View analytics
* Configure platform settings

---

# Public Pages

## Home Page (`/`)

### Sections

* Hero Section
* Features Section
* How It Works
* Statistics
* Testimonials
* FAQ Preview
* Call To Action

### CTAs

* Start Earning
* Register
* Login

---

## Authentication Pages

### `/login`

Features:

* Email Login
* Password Login
* Google Login
* Forgot Password Link

### `/register`

Features:

* Name
* Email
* Password
* Confirm Password
* Referral Code (Optional)

### `/forgot-password`

Features:

* Password Reset Request

---

## Information Pages

### `/about`

Company information and mission.

### `/faq`

Frequently Asked Questions.

### `/contact`

Contact form.

### `/terms`

Terms of Service.

### `/privacy`

Privacy Policy.

---

# User Dashboard

## `/dashboard`

Display:

* Available Balance
* Pending Balance
* Total Earned
* Total Withdrawn
* Referral Earnings
* Tasks Completed
* Daily Reward Status
* Recent Activity

---

# Tasks Module

## `/tasks`

Display tasks by category:

### Categories

* Surveys
* App Installs
* Sign-Ups
* Videos
* Social Tasks

### Task Card

Each task should include:

* Title
* Description
* Reward Amount
* Estimated Completion Time
* Category
* Provider
* Status

---

## `/task/[id]`

### Task Details

Display:

* Task Information
* Instructions
* Reward
* Time Estimate
* Provider Information

Actions:

* Start Task
* Submit Completion

---

# Wallet Module

## `/earnings`

Display:

### Wallet Summary

* Available Balance
* Pending Balance
* Lifetime Earnings

### Transactions

* Earnings
* Bonuses
* Referrals
* Withdrawals

Filters:

* Date
* Transaction Type

---

# Withdrawal Module

## `/withdraw`

Features:

### Withdrawal Form

* Withdrawal Amount
* Bank Selection
* Account Number
* Account Name

### Rules

* Enforce minimum withdrawal amount.
* Prevent withdrawals exceeding balance.
* Create withdrawal request.

### Withdrawal History

Show:

* Amount
* Date
* Status
* Notes

Statuses:

* Pending
* Approved
* Rejected

---

# Referral Module

## `/referrals`

Display:

### Referral Information

* Referral Code
* Referral Link

### Referral Statistics

* Total Referrals
* Active Referrals
* Referral Earnings

### Referral Earnings History

List all referral commissions earned.

### Referral Logic

* Earn 10% of referred users' completed earnings.
* Commission only applies to verified earnings.

---

# Daily Rewards Module

## `/daily-rewards`

Features:

### Daily Check-In

* Claim Reward
* Track Streak

### Streak Logic

Example:

| Day | Reward |
| --- | ------ |
| 1   | ₦50    |
| 2   | ₦75    |
| 3   | ₦100   |
| 4   | ₦125   |
| 5   | ₦150   |
| 6   | ₦175   |
| 7   | ₦250   |

### Rules

* One claim every 24 hours.
* Reset streak if a day is missed.

---

# Notifications Module

## `/notifications`

Display:

* Earnings Updates
* Withdrawal Updates
* Referral Rewards
* Platform Announcements

Allow:

* Mark as Read
* Delete Notification

---

# Profile Module

## `/profile`

### Account Information

* Name
* Email
* Profile Image

### Security

* Change Password
* Enable 2FA (Future Feature)

### Payment Settings

* Bank Details
* Flutterwave Settings

### Account Status

* Verified
* Suspended
* Fraud Review

---

# Admin Panel

## `/admin`

Dashboard showing:

* Total Users
* Active Users
* Revenue
* Payouts
* Fraud Alerts
* Task Completion Metrics

---

## `/admin/users`

Features:

* Search Users
* View User Profile
* Suspend User
* Activate User
* Verify User
* Adjust Balances

---

## `/admin/tasks`

Features:

* Create Task
* Edit Task
* Pause Task
* Delete Task
* Assign Offerwall Provider

---

## `/admin/withdrawals`

Features:

* View Requests
* Approve Requests
* Reject Requests
* Add Rejection Notes

---

## `/admin/fraud`

Display:

* Suspicious Users
* Duplicate Accounts
* VPN Usage
* Device Fingerprint Matches

Actions:

* Flag User
* Suspend User
* Clear Flag

---

## `/admin/analytics`

Display:

### Revenue Metrics

* Revenue
* Payouts
* Profit

### User Metrics

* New Users
* Active Users
* Retention

### Task Metrics

* Completion Rate
* Conversion Rate
* Earnings Per User

---

## `/admin/settings`

Platform configuration:

* Minimum Withdrawal Amount
* Referral Percentage
* Daily Reward Settings
* Offerwall Providers
* Payment Settings

---

# Offerwall Integration Layer

Create a provider abstraction system.

## Supported Providers

* CPX Research
* AdGate Media
* OfferToro
* Lootably

### Requirements

Each provider should implement:

* Fetch Offers
* Offer Details
* Callback Handling
* Reward Verification

Use adapters to allow easy addition of new providers.

---

# Wallet System

Implement:

## Available Balance

Withdrawable earnings.

## Pending Balance

Awaiting verification.

## Total Earned

Lifetime earnings.

## Transactions

Every balance change should create a transaction record.

Transaction Types:

* Task Reward
* Referral Bonus
* Daily Bonus
* Withdrawal
* Adjustment

---

# Fraud Prevention

Implement:

## Device Tracking

Store:

* Device Fingerprint
* Browser Data

## IP Tracking

Store:

* Registration IP
* Login IP
* Withdrawal IP

## Detection Rules

Flag:

* Multiple accounts on same device
* Excessive withdrawals
* VPN usage
* Unusual earning patterns

---

# Database Models

Create Prisma models for:

* User
* Wallet
* Transaction
* Task
* TaskCompletion
* Withdrawal
* Referral
* DailyReward
* Notification
* FraudFlag
* OfferwallProvider
* AdminLog

Use:

* Proper indexes
* Foreign keys
* Enum types
* Soft deletes where appropriate

---

# API Endpoints

## Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`
* POST `/api/auth/logout`

---

## Tasks

* GET `/api/tasks`
* GET `/api/tasks/:id`
* POST `/api/tasks/:id/complete`

---

## Wallet

* GET `/api/wallet`
* GET `/api/transactions`

---

## Withdrawals

* POST `/api/withdrawals`
* GET `/api/withdrawals`

---

## Referrals

* GET `/api/referrals`

---

## Rewards

* POST `/api/daily-rewards/claim`

---

## Notifications

* GET `/api/notifications`
* PATCH `/api/notifications/:id`

---

# Security Requirements

Implement:

* Password Hashing (bcrypt)
* CSRF Protection
* Rate Limiting
* Input Validation (Zod)
* Secure Cookies
* Session Validation
* Role-Based Access Control
* Audit Logging

---

# UI Requirements

Design should feel similar to modern fintech products.

Requirements:

* Mobile-first design
* Responsive layouts
* Dark Mode
* Light Mode
* Sidebar Navigation
* Top Navigation
* Toast Notifications
* Loading Skeletons
* Error States
* Empty States
* Accessible Components

---

# Seed Data

Generate:

* 1 Admin Account
* 10 Demo Users
* 20 Demo Tasks
* 3 Offerwall Providers
* Sample Transactions
* Sample Withdrawals
* Sample Notifications

---

# Deliverables

Generate:

* Full project structure
* Prisma schema
* Database migrations
* API routes
* Authentication system
* User dashboard
* Admin dashboard
* Wallet system
* Referral system
* Withdrawal system
* Daily rewards system
* Fraud detection system
* Offerwall adapter architecture
* Flutterwave integration
* README documentation
* Deployment instructions

---

# Success Criteria

The final application should:

* Be deployable on Vercel.
* Support real users.
* Allow earning and withdrawals.
* Be secure and scalable.
* Follow clean architecture principles.
* Be easy to extend with additional offerwalls and payment providers in the future.
