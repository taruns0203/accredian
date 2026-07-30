import { NextResponse } from "next/server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabaseClient";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, organization, message } = body;

    // Field Validation
    if (!fullName || typeof fullName !== "string" || !fullName.trim()) {
      return NextResponse.json(
        { success: false, error: "Full Name is required." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "A valid Email Address is required." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || !phone.trim()) {
      return NextResponse.json(
        { success: false, error: "Phone Number is required." },
        { status: 400 }
      );
    }

    const payload = {
      full_name: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      organization: organization ? organization.trim() : null,
      message: message ? message.trim() : null,
      created_at: new Date().toISOString(),
    };

    // If Supabase is configured with real credentials, save to Database
    if (isSupabaseConfigured) {
      const supabase = getSupabaseServerClient();
      if (supabase) {
        const { error } = await supabase
          .from("contacts")
          .insert([payload]);

        if (error) {
          console.error("Supabase Insertion Error:", error);
          return NextResponse.json(
            { success: false, error: error.message || "Database insert failed." },
            { status: 500 }
          );
        }

        return NextResponse.json({
          success: true,
          message: "Thank you! Your enquiry has been submitted successfully.",
          data: payload,
        });
      }
    }

    // Dev Mode Fallback: Log payload cleanly if credentials are placeholders
    console.log("[DEV MODE] Contact Enquiry Payload Received:", payload);

    return NextResponse.json({
      success: true,
      message: "Thank you! Your enquiry has been received.",
      devMode: true,
      data: payload,
    });
  } catch (error: unknown) {
    console.error("Contact API Route Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
