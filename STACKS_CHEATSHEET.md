# 🚀 Stacks Connect Cheat Sheet

## 📦 Installation
```bash
npm install @stacks/connect
```

---

## 🔌 Core Functions

### 1. **Connect Wallet**
Opens wallet popup for user to connect.

```typescript
import { connect } from "@stacks/connect";

const response = await connect();
// User approves in wallet popup
// Returns user data with addresses
```

---

### 2. **Check If Connected**
Check if a wallet is already connected.

```typescript
import { isConnected } from "@stacks/connect";

if (isConnected()) {
  console.log("Wallet is connected!");
}
```

---

### 3. **Get User Data from Storage**
Retrieve stored wallet information.

```typescript
import { getLocalStorage } from "@stacks/connect";

const userData = getLocalStorage();

// Access STX address (Mainnet):
const stxAddress = userData.addresses.stx[0].address;
// Example: "SP2MF04VAGYHGAZWGTEDW5VYCPDWWSY08Z1QFNDSN"

// Access BTC address:
const btcAddress = userData.addresses.btc[0].address;
```

---

### 4. **Disconnect Wallet**
Sign out and clear stored data.

```typescript
import { disconnect } from "@stacks/connect";

disconnect();
// Clears local storage and wallet selection
```

---

### 5. **Make Requests (Advanced)**
Send transactions or get account details.

```typescript
import { request } from "@stacks/connect";

// Get account details
const accounts = await request('stx_getAccounts');
console.log(accounts.addresses[0].address);

// Send STX transaction
const response = await request('stx_transferStx', {
  amount: '1000000', // 1 STX in micro-STX
  recipient: 'SP2MF04VAGYHGAZWGTEDW5VYCPDWWSY08Z1QFNDSN',
  memo: 'Hello Stacks!', // optional
});

console.log('Transaction ID:', response.txid);
```

---

## 🎨 Complete React Hook Example

```typescript
import { connect, isConnected, disconnect, getLocalStorage } from "@stacks/connect";
import { useEffect, useState } from "react";

export function useStacks() {
  const [userData, setUserData] = useState(null);

  // Load user data from local storage
  const loadUserData = () => {
    if (isConnected()) {
      const data = getLocalStorage();
      setUserData(data);
    }
  };

  // Connect wallet
  async function connectWallet() {
    if (isConnected()) {
      loadUserData();
      return;
    }
    
    try {
      await connect();
      // Wait a bit for data to be stored
      setTimeout(loadUserData, 100);
    } catch (error) {
      console.error("Failed to connect:", error);
    }
  }

  // Disconnect wallet
  function disconnectWallet() {
    disconnect();
    setUserData(null);
  }

  // Check on component mount
  useEffect(() => {
    loadUserData();
  }, []);

  return { userData, connectWallet, disconnectWallet };
}
```

---

## 📝 User Data Structure

When you call `getLocalStorage()`, you get:

```typescript
{
  addresses: {
    stx: [
      {
        address: "SP2MF04VAGYHGAZWGTEDW5VYCPDWWSY08Z1QFNDSN",
        publicKey: "0x...",
        symbol: "STX",
        type: "p2wpkh"
      }
    ],
    btc: [
      {
        address: "bc1q...",
        publicKey: "0x...",
        symbol: "BTC",
        type: "p2wpkh"
      }
    ]
  },
  version: "1.0.0"
}
```

---

## 🌐 Address Types

### Mainnet Addresses
- Start with **`SP`**
- Example: `SP2MF04VAGYHGAZWGTEDW5VYCPDWWSY08Z1QFNDSN`
- Used for real transactions

### Testnet Addresses
- Start with **`ST`**
- Example: `ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM`
- Used for testing (free test coins)

---

## ✅ Common Patterns

### Safe Address Access
Always check if data exists before accessing:

```typescript
const getStxAddress = (userData) => {
  if (!userData) return null;
  
  // New API structure
  if (userData.addresses?.stx?.[0]?.address) {
    return userData.addresses.stx[0].address;
  }
  
  // Old API structure (fallback)
  if (userData.profile?.stxAddress?.mainnet) {
    return userData.profile.stxAddress.mainnet;
  }
  
  return null;
};
```

---

### Button Example
```tsx
{userData ? (
  <button onClick={disconnectWallet}>
    Disconnect {userData.addresses.stx[0].address}
  </button>
) : (
  <button onClick={connectWallet}>
    Connect Wallet
  </button>
)}
```

---

## 🔥 Quick Tips

1. **Always use optional chaining** (`?.`) when accessing nested data
2. **Check `isConnected()` first** before loading data
3. **Use `setTimeout`** after `connect()` to ensure data is stored
4. **Test with testnet first** before deploying to mainnet
5. **Handle errors** with try-catch blocks

---

## 🐛 Common Issues

### Issue: "Cannot read properties of undefined"
**Fix:** Add safety checks with `?.` operator

```typescript
// ❌ Bad
userData.addresses.stx[0].address

// ✅ Good
userData?.addresses?.stx?.[0]?.address
```

---

### Issue: State not updating after connect
**Fix:** Reload from local storage after connection

```typescript
await connect();
setTimeout(() => {
  const data = getLocalStorage();
  setUserData(data);
}, 100);
```

---

## 📚 Useful Resources

- **Stacks Docs:** https://docs.stacks.co
- **Connect Docs:** https://docs.stacks.co/stacks-academy/connect-to-stacks
- **Explorer (Mainnet):** https://explorer.hiro.so
- **Explorer (Testnet):** https://explorer.hiro.so/?chain=testnet

---

## 💡 Next Steps

1. ✅ Connect wallet
2. ✅ Display user address
3. ⏭️ Fetch transaction history (using Stacks API)
4. ⏭️ Send transactions
5. ⏭️ Interact with smart contracts

---

**Happy Building! 🎉**
