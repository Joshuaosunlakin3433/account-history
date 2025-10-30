import {
  connect,
  isConnected,
  disconnect,
  getLocalStorage,
} from "@stacks/connect";
import { useEffect, useState } from "react";

export function useStacks() {
  const [userData, setUserData] = useState<any>(null);

  // Single source of truth for loading data
  const loadUserData = () => {
    if (isConnected()) {
      const data = getLocalStorage();
      setUserData(data);
      return true;
    }
    return false;
  };

  async function connectWallet() {
    // If already connected, just load the data
    if (loadUserData()) {
      return;
    }

    // Otherwise, initiate connection
    try {
      await connect();
      // Brief delay to ensure local storage is updated
      setTimeout(loadUserData, 100);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  }

  function disconnectWallet() {
    disconnect();
    setUserData(null);
  }

  // Restore session on mount
  useEffect(() => {
    loadUserData();
  }, []);

  return { userData, connectWallet, disconnectWallet };
}
