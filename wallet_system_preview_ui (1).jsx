/*
========================
DEPLOY READY REACT + VITE WALLET SYSTEM
========================

RUN THESE COMMANDS ON YOUR COMPUTER:

npm create vite@latest wallet-system -- --template react
cd wallet-system
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

After that:
- Replace src/App.jsx with this wallet code
- Create all files below
- Run: npm run dev
- Upload ALL files to GitHub
- Redeploy on Vercel

PROJECT STRUCTURE:

wallet-system/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html

========================
package.json
========================

{
  "name": "wallet-system",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}

========================
vite.config.js
========================

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

========================
index.html
========================

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Wallet System</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

========================
src/main.jsx
========================

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

========================
src/index.css
========================

@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: Arial, sans-serif;
}

========================
postcss.config.js
========================

export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

========================
tailwind.config.js
========================

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

========================
src/App.jsx
========================
*/

import { useState } from "react"

// BACKEND SERVER CODE REMOVED FROM REACT FILE
// Create separate file named: server.js
// The previous backend code was causing TSX syntax errors because of nested comments.
// Keep only React frontend code inside this file.

export default function WalletPreview() {
  const [balance, setBalance] = useState(250000)
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [depositMethod, setDepositMethod] = useState("Airtel Money")

  const depositNumbers = {
    "MTN MoMo": ["0793119373"],
    "Airtel Money": ["0793119373"],
    "Bank Transfer": ["0793119373"]
  }

  const withdrawNumber = "0793119373"

  const [transactions, setTransactions] = useState([
    {
      type: "Deposit",
      method: "MTN MoMo",
      amount: "+50,000"
    },
    {
      type: "Withdraw",
      method: "Airtel Money",
      amount: "-20,000"
    }
  ])

  const handleDeposit = async () => {
    const amount = Number(depositAmount)

    if (!amount || amount <= 0) {
      alert("Enter valid amount")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("http://localhost:3000/deposit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: phoneNumber,
          amount: amount,
          method: depositMethod
        })
      })

      const data = await response.json()

      if (data.success) {
        setBalance(balance + amount)

        setTransactions([
          {
            type: "Deposit",
            method: depositMethod,
            amount: `+${amount.toLocaleString()}`
          },
          ...transactions
        ])

        setMessage("MoMo Deposit completed successfully")
        setDepositAmount("")
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert("Server Error")
    }

    setLoading(false)
  }

  const handleWithdraw = async () => {
    const amount = Number(withdrawAmount)

    if (!amount || amount <= 0) {
      alert("Enter valid amount")
      return
    }

    if (amount > balance) {
      alert("Insufficient Balance")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("http://localhost:3000/withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: phoneNumber,
          amount: amount
        })
      })

      const data = await response.json()

      if (data.success) {
        setBalance(balance - amount)

        setTransactions([
          {
            type: "Withdraw",
            method: "Main Wallet",
            amount: `-${amount.toLocaleString()}`
          },
          ...transactions
        ])

        setMessage("Withdraw completed successfully")
        setWithdrawAmount("")
      } else {
        alert(data.message)
      }
    } catch (error) {
      alert("Server Error")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Wallet System</h1>
          <p className="text-gray-500 mt-2">Live Deposit & Withdraw Platform</p>
        </div>

        <div className="bg-black text-white rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-green-500 px-3 py-1 text-xs rounded-bl-xl">
            ONLINE
          </div>

          <p className="text-sm text-gray-300">Available Balance</p>

          <h2 className="text-4xl font-bold mt-2">
            {balance.toLocaleString()} RWF
          </h2>

          <p className="text-green-400 mt-2">Wallet Active</p>
        </div>

        {message && (
          <div className="bg-green-100 border border-green-300 text-green-700 rounded-xl p-3 text-sm">
            {message}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Deposit Amount
            </label>

            <select
              value={depositMethod}
              onChange={(e) => setDepositMethod(e.target.value)}
              className="w-full border rounded-xl p-3 mb-3"
            >
              <option>MTN MoMo</option>
              <option>Airtel Money</option>
              <option>Bank Transfer</option>
            </select>

            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Phone Number"
              className="w-full border rounded-xl p-3 mb-3"
            />

            <input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full border rounded-xl p-3"
            />

            <div className="bg-gray-100 rounded-xl p-3 mt-3">
              <p className="text-sm font-semibold mb-2">Deposit Number</p>

              {depositNumbers[depositMethod].map((number, index) => (
                <div
                  key={index}
                  className="flex justify-between bg-white p-2 rounded-lg"
                >
                  <span>{number}</span>
                  <span className="text-green-600 text-xs font-bold">
                    ACTIVE
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleDeposit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-green-700 hover:scale-[1.02] active:scale-95 text-white rounded-2xl py-4 mt-4 font-bold text-lg shadow-lg transition-all duration-200 disabled:opacity-50"
            >
              {loading ? "Processing Deposit..." : "💰 Deposit Money"}
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Withdraw Amount
            </label>

            <input
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full border rounded-xl p-3"
            />

            <div className="bg-gray-100 rounded-xl p-3 mt-3">
              <p className="text-sm font-semibold mb-2">Withdraw Number</p>

              <div className="flex justify-between bg-white p-2 rounded-lg">
                <span>{withdrawNumber}</span>
                <span className="text-red-600 text-xs font-bold">
                  MAIN WALLET
                </span>
              </div>
            </div>

            <button
              onClick={handleWithdraw}
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:scale-[1.02] active:scale-95 text-white rounded-2xl py-4 mt-4 font-bold text-lg shadow-lg transition-all duration-200 disabled:opacity-50"
            >
              {loading ? "Processing Withdraw..." : "🏧 Withdraw Money"}
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Transactions</h3>

          <div className="space-y-3">
            {transactions.map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-100 p-3 rounded-xl"
              >
                <div>
                  <p className="font-medium">{transaction.type}</p>
                  <p className="text-sm text-gray-500">
                    {transaction.method}
                  </p>
                </div>

                <p
                  className={`font-bold ${
                    transaction.type === "Deposit"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
