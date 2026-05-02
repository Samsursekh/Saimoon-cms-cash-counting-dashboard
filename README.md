# 💰 CMS Fund Management Dashboard

A modern, real-time financial CMS dashboard built with **Next.js**, **Tailwind CSS**, and **Firebase** to manage multiple wallet IDs, track transactions, and monitor balances efficiently.

---

## 🚀 Live Demo

🔗 https://saimoon-cms-cash-counting-dashboard.vercel.app/

---

## 📌 Project Overview

This application is designed for managing **CMS (Cash Management System)** operations where multiple wallet IDs are used for daily transactions.

It allows you to:

* Manage multiple wallet balances
* Track debit and credit transactions
* Filter data by date and wallet ID
* Monitor funds in real-time

---

## ⚙️ Tech Stack

* **Frontend:** Next.js 14 (App Router)
* **Styling:** Tailwind CSS
* **Backend & Database:** Firebase (Firestore)
* **Authentication:** Firebase Auth
* **Hosting:** Vercel

---

## 🔑 Features

### 🧾 Wallet Management

* Multiple wallet IDs
* Dynamic balance calculation

  ```
  Balance = Opening + Credits - Debits
  ```

### 💸 Transaction System

* Add Debit / Credit transactions
* Track company-wise entries (optional)
* Real-time updates using Firestore

### 🔍 Advanced Filters

* Filter by:

  * Wallet ID
  * Date Range (From → To)
* Dynamic data rendering based on filters

### 📊 Dashboard

* Wallet cards with live balances
* Transaction table with:

  * Date
  * Wallet ID
  * Type (Credit / Debit)
  * Amount
  * Company Name

### 🟢 Smart UI Indicators

* Credit → Green
* Debit → Red

### 🔐 Authentication

* Secure login using Firebase Auth
* Protected dashboard routes

---

## 🧱 Project Structure

```
app/
 ├── page.tsx
 ├── login/
 ├── dashboard/
components/
 ├── FilterBar.tsx
 ├── WalletCard.tsx
 ├── TransactionForm.tsx
 ├── TransactionTable.tsx
lib/
 ├── firebase.ts
hooks/
 ├── useTransactions.ts
 ├── useWallets.ts
```

---

## 🔥 Firebase Setup

1. Go to Firebase Console

2. Create a new project

3. Enable:

   * Firestore Database
   * Authentication (Email/Password)

4. Create `.env.local` file:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

## ▶️ Getting Started

### 1. Clone the repo

```
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2. Install dependencies

```
npm install
```

### 3. Run development server

```
npm run dev
```

App will run on:

```
http://localhost:3000
```

---

## 📦 Deployment

This project is deployed on **Vercel**.

To deploy:

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy 🚀

---

## 📈 Future Improvements

* Export to Excel / CSV
* Low balance alerts
* Company-wise reporting
* Graphs & analytics dashboard
* Role-based access (Admin/User)
* SMS / WhatsApp notifications

---

## ⚠️ Important Notes

* Ensure Firebase security rules are properly configured
* Do not expose sensitive API keys publicly
* Use Firestore indexes for better performance

---

## 🤝 Contribution

Contributions are welcome! Feel free to fork the repo and submit a pull request.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Built for real-world CMS business usage with scalability in mind.

---

⭐ If you found this useful, consider giving it a star!
