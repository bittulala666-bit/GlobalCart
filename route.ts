import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const schema=z.object({
 name:z.string().trim().min(2).max(100),
 email:z.email().max(254),
 country:z.string().trim().min(2).max(80),
 business:z.string().trim().min(2).max(120)
});
export async function POST(req:Request){
 try{
  const parsed=schema.safeParse(await req.json());
  if(!parsed.success)return NextResponse.json({error:"Please check the application details."},{status:400});
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    return NextResponse.json({error:"Database is not configured. Set up Supabase before accepting applications."},{status:503});
  const supabase=await createClient();
  const {data,error}=await supabase.from("seller_applications").insert({...parsed.data,status:"pending"}).select("id").single();
  if(error)return NextResponse.json({error:"Application could not be saved."},{status:500});
  return NextResponse.json({id:data.id},{status:201});
 }catch{return NextResponse.json({error:"Invalid request."},{status:400});}
}
