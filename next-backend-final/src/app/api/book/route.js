import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { verifyToken, requireRole } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function OPTIONS(req) {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

export async function GET(req) {
  try {
    const client = await getClientPromise();
    const db = client.db("libraryDB");

    const books = await db.collection("books").find({ status: { $ne: "DELETED" } }).toArray();

    return NextResponse.json(
      { books },
      {
        status: 200,
        headers: corsHeaders,
      }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch books" },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}

export async function POST(req) {
  try {
    const user = verifyToken(req);
    requireRole(user, "ADMIN");

    const data = await req.json();
    const { title, author, quantity, location } = data;

    if (!title || !author) {
      return NextResponse.json(
        { message: "Missing required fields" },
        {
          status: 400,
          headers: corsHeaders,
        }
      );
    }

    const client = await getClientPromise();
    const db = client.db("libraryDB");

    const newBook = {
      title,
      author,
      quantity: Number(quantity) || 0,
      location: location || "",
      status: "ACTIVE",
      createdAt: new Date(),
    };

    await db.collection("books").insertOne(newBook);

    return NextResponse.json(
      { message: "Book created successfully" },
      {
        status: 201,
        headers: corsHeaders,
      }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Unauthorized or failed to create book" },
      {
        status: 401,
        headers: corsHeaders,
      }
    );
  }
}