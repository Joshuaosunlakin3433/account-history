"use client";

import { useStacks } from "@/hooks/use-stacks";
import { redirect } from "next/navigation";

export default function Home() {
  const { userData } = useStacks();

  // Helper function to safely get the STX address
  const getStxAddress = () => { 
    if (!userData) return null;
    // Try new API structure first
    if (userData.addresses?.stx?.[0]?.address) {
      return userData.addresses.stx[0].address;
    }
    // Fallback to old API structure
    if (userData.profile?.stxAddress?.mainnet) {
      return userData.profile.stxAddress.mainnet;
    }
    return null;
  };

  const stxAddress = getStxAddress();

  if (!userData || !stxAddress) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 p-24">
        <span>Connect your wallet or search for an address</span>
      </main>
    );
  }

  // If user's wallet is connected, just redirect to the /SP... page
  // to show their profile
  redirect(`/${userData.profile.stxAddress.mainnet}`);
}
