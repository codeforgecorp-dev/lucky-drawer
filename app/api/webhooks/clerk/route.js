
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextResponse } from "next/server";
export async function POST(req){
try{
   const event =await verifyWebhook(req)
   console.log(event)
   const data=event.data
   console.log(data)
   return NextResponse.json({status:200})
}catch(err){
    console.log(err)
}
}