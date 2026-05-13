"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

function OAuthCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams(); // This will be 'google' or 'github'
  const [status, setStatus] = useState("Authenticating with AlgoQuest...");

  useEffect(() => {
    // 1. Move the check INSIDE the async function to prevent synchronous state updates
    const authenticateWithBackend = async () => {
      const code = searchParams.get("code");
      const provider = params.provider; 

      if (!code) {
        setStatus("Authentication failed. No code found in URL.");
        return;
      }

      try {
        const response = await fetch(`http://localhost:8080/api/v1/auth/oauth/${provider}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ authorizationCode: code }),
        });

        if (!response.ok) {
            throw new Error("Backend rejected the code");
        }

        const data = await response.json();

        // Save the tokens! 
        localStorage.setItem("token", data.token);
        localStorage.setItem("refreshToken", data.refreshToken);

        // Redirect the user into the app!
        setStatus("Success! Redirecting...");
        router.push("/dashboard"); // Change this to wherever users go after login

      } catch (error) {
        console.error("OAuth Error:", error);
        setStatus("Failed to authenticate with backend.");
      }
    };

    authenticateWithBackend();
  }, [searchParams, router, params.provider]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F9FA]">
      <div className="bg-white p-8 rounded-[32px] shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#55C602]" />
        <h2 className="text-xl font-bold text-slate-800 tracking-tight animate-pulse">
            {status}
        </h2>
      </div>
    </div>
  );
}

// Next.js requires useSearchParams to be wrapped in a Suspense boundary
export default function OAuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <Loader2 className="w-10 h-10 animate-spin text-[#55C602]" />
      </div>
    }>
      <OAuthCallbackContent />
    </Suspense>
  );
}