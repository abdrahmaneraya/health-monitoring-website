import { db } from "@/server/db";
import type { SleepQuality } from "@/types/types";

export async function POST(request: Request) {
  try {
    const body: {
      username: string;
      email: string;
      password: string;
    } = await request.json();

    await db.authentication.create({
      data: {
        email: body.email,
        password: body.password,
        createdAt: new Date(),
      },
    });

    await db.user.create({
      data: {
        email: body.email,
        username: body.username,
        age: 0,
        weight: 0,
        createdAt: new Date(),
      },
    });
    return Response.json({ ok: true, message: "signed up successfully." });
  } catch (error) {
    console.log("Error signing up: ", error);
    return Response.json({
      ok: false,
      message: "There was an error signing up",
      error,
    });
  }

  // saving in db
}
