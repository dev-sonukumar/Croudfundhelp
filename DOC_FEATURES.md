# Functional Breakdown: HopeFund Features

## 1. Interactive Navbar
Implementing a dynamic header that supports:
- **Smooth Navigation:** Links to core site content.
- **Search Utility:** Placeholder for future campaign discovery.
- **Call-to-Action:** Direct "Start Fundraising" button for path conversion.

## 2. Campaign Discovery Engine
The `CampaignGrid` acts as a data consumer:
- **Card Design:** Displays Category, Title, Sum Raised, Goal, and Time Remaining.
- **Progress Tracking:** Dynamic SVG/CSS progress bars that calculate percentages in real-time.
- **Engagement Trigger:** Immediate "Donate Now" access on every card.

## 3. Razorpay Checkout Flow (Simulated)
A high-fidelity implementation of the Indian market's standard checkout:
- **Step 1: Intent:** Set contribution amount.
- **Step 2: Method:** Select between UPI, Cards, Netbanking.
- **Step 3: Verification:** Display of UPI QR code or Card Form.
- **Step 4: Confirmation:** Success state with a randomized Transaction ID for authenticity.

## 4. UPI QR Integration
- **Endpoint:** `api.qrserver.com`
- **Protocol:** `upi://pay`
- **Dynamic Parameters:** Adjusts payment amount (`am`) and payee (`pa`) based on user input.

---
*A comprehensive look at the working parts of the HopeFund platform.*
