import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";

 function Login() {
  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e : any) => {
    e.preventDefault();
    setLoading(true);

    if (form.identifier.trim() === "" || form.password.trim() === ""){
              toast.error("All Fields are reqired",
                {
                  position : "top-center",
                }
              );
              setLoading(false)
              return;
    }

    const response =await axios(
      {
        "method" :"POST",
        "url" : "http://127.0.0.1:8000/api/v1/auth/login",
        "data" : {
          "email" : form.identifier,
          "password" : form.password
        }
      }
    )

    console.log(response)
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-sm space-y-3">

        {/* LOGIN CARD */}
        <Card className="p-8 space-y-6 bg-white border border-gray-200 shadow-sm">

          {/* HEADER */}
          <h1 className="text-center text-4xl font-bold tracking-tight bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Instagram
          </h1>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-3">

            {/* IDENTIFIER */}
            <div className="space-y-1.5">
              <Label htmlFor="identifier" className="sr-only">
                Username or email
              </Label>
              <Input
                id="identifier"
                type="text"
                placeholder="Username or email"
                value={form.identifier}
                onChange={(e) =>
                  setForm({ ...form, identifier: e.target.value })
                }
                maxLength={255}
                autoComplete="username"
                className="bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-1.5 relative">
              <Label htmlFor="password" className="sr-only">
                Password
              </Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                maxLength={128}
                autoComplete="current-password"
                className="pr-10 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />

              {form.password && (
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>

            {/* BUTTON */}
            <Button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log in"}
            </Button>
          </form>

          {/* DIVIDER */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-300" />
            <span className="text-xs font-semibold uppercase text-gray-400">
              OR
            </span>
            <div className="h-px flex-1 bg-gray-300" />
          </div>

          {/* FORGOT PASSWORD */}
          <button className="w-full text-sm font-medium text-pink-500 hover:underline">
            Forgot password?
          </button>
        </Card>

        {/* SIGNUP CARD */}
        <Card className="p-5 text-center text-sm bg-white border border-gray-200 shadow-sm">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-pink-500 hover:text-pink-600"
          >
            Sign up
          </Link>
        </Card>

      </div>
    </div>
  );
}

export{
    Login
}