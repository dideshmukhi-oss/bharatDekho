"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { IllustrationSide } from "./Illustration_Card"
import {z} from "zod";
import React from "react"
import Link from "next/link"
import {Eye,EyeOff} from "lucide-react"
import {toast} from "sonner"
import { useRouter } from "next/navigation"
import axios from "axios"
import { send_email } from "@/lib/actions"

const  schema = z.object({
  email: z.email().trim().max(255),
  fullName: z.string().trim().min(1, "Ful l name required").max(100),
  username: z
    .string() 
    .trim()
    .min(3, "Username too short")
    .max(30)
    .regex(/^[a-zA-Z0-9._]+$/, "Letters, numbers, . and _ only"),
  password: z.string().min(6, "At least 6 characters").max(128),
});


export function CardDemo() {
    const router = useRouter()
    const [showPassword, setShowPassword] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    
    const [form, setForm] = React.useState({
    email: "",
    fullName: "",
    username: "",
    password: "",
  });
  const handleSubmit =  async (e :React.FormEvent) =>{
    e.preventDefault();
    console.log(form)
    const result = schema.safeParse(form)
    if(!result.success){
      toast.error(result.error.issues[0].message,
        {
          position : "top-center",
        }
      );
      return;
    }

    setLoading(true);

    const data =  {
      "username"  :form.username,
      "email" : form.email,
      "password" : form.password
    }

    const response = await axios({
      method : "post",
      url  : "http://127.0.0.1:8000/api/v1/auth/register",
      data 
    }
    )

    if ( response.status === 200 && response.data) {
        if ( response.status === 200) { 
          // send a new email to the user email
          const otp = response.data.otp as string;
          const email_response =await send_email(
            {
              otp,
              email: form.email
            }
          )

          console.log(email_response)

          if( email_response.success === true){
              toast.success("A new code has been sent");

          }

    }
        toast.success(
          "successfully registered user",
        )
        router.push(`/verify_otp/${response.data.email}`)
    }else{
        toast.error(
          "error 500 , internal server error"
        )
    }

    setLoading(false)
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black px-4">
      <div className="w-full max-w-sm space-y-3">

        {/* SIGNUP CARD */}
        <Card className="p-8 space-y-5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm">

          {/* HEADER */}
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              BharatDekho
            </h1>
            <p className="text-sm font-semibold text-gray-500">
              Sign up to see photos and videos from your friends.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-3">

            {/* EMAIL */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="sr-only">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                autoComplete="email"
                className="bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />
            </div>

            {/* FULL NAME */}
            <div className="space-y-1.5">
              <Label htmlFor="fullName" className="sr-only">Full name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Full name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                maxLength={100}
                autoComplete="name"
                className="bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />
            </div>

            {/* USERNAME */}
            <div className="space-y-1.5">
              <Label htmlFor="username" className="sr-only">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Username"
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value.toLowerCase() })
                }
                maxLength={30}
                autoComplete="username"
                className="bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-1.5 relative">
              <Label htmlFor="password" className="sr-only">Password</Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                maxLength={128}
                autoComplete="new-password"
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

            {/* TERMS */}
            <p className="text-xs text-gray-500 text-center px-2">
              By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
            </p>

            {/* BUTTON */}
            <Button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Sign up"}
            </Button>
          </form>
        </Card>

        {/* LOGIN CARD */}
        <Card className="p-5 text-center text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm">
          Have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-pink-500 hover:text-pink-600"
          >
            Log in
          </Link>
        </Card>

      </div>
    </div>
  )
}


function Register(){
    return (
      <div className="flex flex-row justify-center items-center gap-20 w-full">
          <div className="w-1/3   ">
              <IllustrationSide/>
          </div>

          <CardDemo/>
      </div>

    )
}



export {
    Register
}