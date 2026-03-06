import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { verifyToken, requireRole } from "@/lib/auth";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function OPTIONS(req) {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

export async function GET(req, { params }) {
  try {
    const client = await getClientPromise();
    const db = client.db("libraryDB");

    const book = await db
      .collection("books")
      .findOne({ _id: new ObjectId(params.id), deleted: { $ne: true } });

    if (!book) {
      return NextResponse.json(
        { message: "Book not found" },
        { status: 404, headers: corsHeaders }
      );
    }

    return NextResponse.json(
      { book },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch book" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function PATCH(req, { params }) {
  try {
    const user = verifyToken(req);
    requireRole(user, "ADMIN");

    const data = await req.json();

    const client = await getClientPromise();
    const db = client.db("libraryDB");

    await db.collection("books").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: data }
    );

    return NextResponse.json(
      { message: "Book updated successfully" },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized or failed to update book" },
      { status: 401, headers: corsHeaders }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const user = verifyToken(req);
    requireRole(user, "ADMIN");

    const client = await getClientPromise();
    const db = client.db("libraryDB");

    await db.collection("books").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: { deleted: true } }
    );

    return NextResponse.json(
      { message: "Book deleted successfully" },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized or failed to delete book" },
      { status: 401, headers: corsHeaders }
    );
  }
}