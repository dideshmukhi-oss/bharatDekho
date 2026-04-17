import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "sonner";
import { ArrowLeft, Factory, MailCheck } from "lucide-react";
import axios from "axios";
import { send_email } from "@/lib/actions";


export default function VerifyOtp({ email }: { email: string }) {
  const router = useRouter();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

const RESEND_SECONDS = 30;

    const [secondsLeft, setSecondsLeft] = useState(0);

    useEffect(() => {
    // get saved expiry
    const savedExpiry = localStorage.getItem("otp_expiry");

    let expiryTime: number;

    if (savedExpiry) {
        expiryTime = parseInt(savedExpiry);
    } else {
        expiryTime = Date.now() + RESEND_SECONDS * 1000;
        localStorage.setItem("otp_expiry", expiryTime.toString());
    }

    const interval = setInterval(() => {
        const remaining = Math.max(
        0,
        Math.floor((expiryTime - Date.now()) / 1000)
        );

        setSecondsLeft(remaining);

        if (remaining <= 0) {
        clearInterval(interval);
        localStorage.removeItem("otp_expiry");
        }
    }, 1000);

    return () => clearInterval(interval);
    }, []);

  const handleVerify = async (e: React.FormEvent) => {
    try{
            e.preventDefault();
        if (otp.length !== 6) {
        toast.error("Please enter the 6-digit code");
        return;
        }
        setLoading(true);
        const otp_str =  otp as string
        console.log("email : ", email)
        const response = await axios({
            method : "POST",
            url : "http://127.0.0.1:8000/api/v1/auth/verify_otp",
            data:{
                "email": email,
                "otp": otp_str
            }
        }
        )


        if (response.status === 200){
            toast.success("user successfully verified")
            setLoading(false)
            router.push("/me")
            
        }else{
            toast.error("Something went Wrong !! ")
        }

    setLoading(false)
    }catch(error){
        setLoading(false)
        console.log(error)
    }

  };


    const handleResend =async  () => {
    if (secondsLeft > 0) return;

    const newExpiry = Date.now() + RESEND_SECONDS * 1000;
    localStorage.setItem("otp_expiry", newExpiry.toString());




    const response = await axios(
      {
        "method" :  "POST",
        "url" : "http://127.0.0.1:8000/api/v1/auth/send_otp",
        "data" :{
            "email"  : email
        }
      }
    )


    if ( response.status === 200) { 
        // send a new email to the user email
        const otp = response.data.otp as string;
        const email_response =await send_email(
          {
            otp,
            email
          }
        )

        console.log(email_response)

        if( email_response.success === true){
            toast.success("A new code has been sent");

            setSecondsLeft(RESEND_SECONDS);
            setOtp("");

        }

    }

    };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-sm space-y-3">

        {/* OTP CARD */}
        <Card className="p-8 space-y-6 bg-white border border-gray-200 shadow-sm">

          {/* HEADER */}
          <div className="flex flex-col items-center text-center space-y-3">

            {/* ICON */}
            <div className="h-16 w-16 rounded-full flex items-center justify-center bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white">
              <MailCheck className="h-7 w-7" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Verify your email
            </h1>

            <p className="text-sm text-gray-500">
              Enter the 6-digit code we sent to{" "}
              <span className="font-semibold text-gray-900">{email}</span>
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleVerify} className="space-y-5">

            {/* OTP INPUT */}
            <div className="flex justify-center">
              <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                  <InputOTPSlot index={1} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                  <InputOTPSlot index={2} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                  <InputOTPSlot index={3} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                  <InputOTPSlot index={4} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                  <InputOTPSlot index={5} className="border-gray-300 focus:border-pink-500 focus:ring-pink-500" />
                </InputOTPGroup>
              </InputOTP>
            </div>

            {/* BUTTON */}
            <Button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "Verifying..." : "Verify"}
            </Button>
          </form>

          {/* RESEND */}
          <div className="flex flex-col items-center gap-2 text-sm">
            <p className="text-gray-500">
              {secondsLeft > 0 ? (
                <>
                  Resend code in{" "}
                  <span className="font-mono font-semibold text-gray-900">
                    {mm}:{ss}
                  </span>
                </>
              ) : (
                "Didn't receive the code?"
              )}
            </p>

            <Button
              type="button"
              variant="link"
              onClick={handleResend}
              disabled={secondsLeft > 0}
              className="h-auto p-0 font-semibold text-pink-500 hover:text-pink-600"
            >
              Resend code
            </Button>
          </div>
        </Card>

        {/* BACK */}
        <Card className="p-4 text-center text-sm bg-white border border-gray-200 shadow-sm">
          <Link
            href="/register"
            className="inline-flex items-center gap-1 font-semibold text-pink-500 hover:text-pink-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to sign up
          </Link>
        </Card>

      </div>
    </div>
  );
}