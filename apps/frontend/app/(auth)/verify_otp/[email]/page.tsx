"use client"
import VerifyOtp from "@/components/Verify_Otp"
import { useParams } from "next/navigation";


type PageProps = {
  params: {
    email: string;
  };
};


export default function Page() {
    const params = useParams();
    const email = params.email as string;
    const decodedEmail = decodeURIComponent(email);

  return <div>
    <VerifyOtp email={decodedEmail}/>
  </div>
}   