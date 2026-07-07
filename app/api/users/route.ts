import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
    const supabase = createClient(await cookies());

    const { data, error } = await supabase.from("users").select("*");

    console.log("data", data)

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({message: "Here",data});
}