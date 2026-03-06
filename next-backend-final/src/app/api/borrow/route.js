import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function OPTIONS(req) {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

export async function GET(req) {
  try {
    const user = verifyToken(req);

    const client = await getClientPromise();
    const db = client.db("libraryDB");

    const requests = await db
      .collection("borrow")
      .find({ userId: user.id })
      .toArray();

    return NextResponse.json(
      { requests },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401, headers: corsHeaders }
    );
  }
}

export async function POST(req) {
  try {
    const user = verifyToken(req);

    const data = await req.json();
    const { bookId } = data;

    if (!bookId) {
      return NextResponse.json(
        { message: "Missing bookId" },
        { status: 400, headers: corsHeaders }
      );
    }

    const client = await getClientPromise();
    const db = client.db("libraryDB");

    const newRequest = {
      userId: user.id,
      bookId,
      status: "INIT",
      createdAt: new Date(),
    };

    await db.collection("borrow").insertOne(newRequest);

    return NextResponse.json(
      { message: "Borrow request created" },
      { status: 201, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized or failed to create request" },
      { status: 401, headers: corsHeaders }
    );
  }
}