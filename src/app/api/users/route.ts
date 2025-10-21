import { NextResponse } from "next/server";

import connectionToDatabase from "../../../../lib/mongoose";
import User from "../../../../models/Users"

export async function POST(req: Request) {
await connectionToDatabase();
  const res = await req.json();
  console.log(res);
  // ✅ Read body data
  const newUser = new User(res)
  console.log(newUser);
  await newUser.save();
  // console.log("Received data:", );

  return NextResponse.json({ message: "Data received successfully!", received: req });

}

