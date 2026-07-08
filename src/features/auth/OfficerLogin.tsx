import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export function OfficerLogin() {
  const { loginOfficer, isLoading, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginOfficer(email, password);
      navigate("/officer");
    } catch (error) {
      // Error handled by AuthContext toast
    }
  };

  // If already logged in as officer, redirect
  React.useEffect(() => {
    if (user && (user.role === "OFFICER" || user.role === "ADMIN")) {
      navigate("/officer", { replace: true });
    }
  }, [user, navigate]);

  if (user && (user.role === "OFFICER" || user.role === "ADMIN")) {
    return null;
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <Card className="w-full max-w-md border-emerald-200 shadow-emerald-100">
        <CardHeader className="bg-emerald-50 rounded-t-2xl mb-4 border-b border-emerald-100">
          <CardTitle className="text-2xl text-center text-emerald-900">Officer Portal</CardTitle>
          <p className="text-center text-sm text-emerald-700 mt-1">Authorized municipal personnel only.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="Officer ID / Email" 
              type="email" 
              placeholder="officer@municipality.gov"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <Input 
              label="Secure Password" 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                Remember me
              </label>
              <button type="button" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                Forgot Password?
              </button>
            </div>
            <Button type="submit" variant="primary" className="w-full bg-emerald-600 hover:bg-emerald-700" isLoading={isLoading}>
              Access Dashboard
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
