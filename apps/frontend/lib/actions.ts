"use server"
import { Resend  } from "resend";
import PlaidVerifyIdentityEmail from "@/emails/otp_verification"
import LinearLoginCodeEmail from "@/emails/liner_verification";
const resend = new Resend(process.env.RESEND_API_KEY)



export interface responseType {
    data : any ,
    success: boolean
}
async function send_email({otp ,email }: {otp : string, email : string}) : Promise<responseType>{

      try {
        console.log("Otp : ", otp)
    const { data, error } = await resend.emails.send({
      from: 'Acme <test@email.demodomains.autos>',
      to: [email],
      subject: 'OTP VERIFICATION ',
      react: LinearLoginCodeEmail({validationCode : otp}) ,
    });

    if (error) {
      return {
        success : false ,
        data : error
      }
    }

    return {
        success  :  true,
        data :data
    }
  } catch (error) {
        return {
        success  :  true,
        data :error
    }
  }
}

export {
    send_email,

}