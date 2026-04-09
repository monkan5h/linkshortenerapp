"use client";

import { SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export function Header() {
  const { isSignedIn, isLoaded } = useAuth();

  // Don't render anything until auth is loaded to prevent flash
  if (!isLoaded) {
    return (
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div className="text-lg font-semibold">LinkShortener</div>
        <div className="w-10 h-8 bg-muted rounded animate-pulse"></div>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between p-4 border-b border-border">
      <div className="text-lg font-semibold">LinkShortener</div>
      {isSignedIn ? (
        <UserButton />
      ) : (
        <div className="flex gap-2">
          <SignInButton mode="modal">
            <Button variant="outline">Sign In</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button>Sign Up</Button>
          </SignUpButton>
        </div>
      )}
    </header>
  );
}
