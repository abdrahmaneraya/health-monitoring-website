import { db } from "@/server/db";
import type { SleepQuality } from "@/types/types";
import { getServerSession } from "@fullauth/next/helpers";

export async function POST(request: Request) {
  const session = await getServerSession(process.env.FULLAUTH_SECRET!);
  try {
    if (!session?.user) {
      return Response.json({
        ok: false,
        message: "User is not logged in.",
      });
    }

    const body: {
      heartRate: number;
      spO2: number;
      temperature: number;
      sleep: number;
    } = await request.json();

    await db.session.create({
      data: {
        heartRate: body.heartRate,
        temperature: body.temperature,
        spO2: body.spO2,
        sleep: body.sleep,
        createdAt: new Date(),
        userId: session.user.id,
      },
    });
    return Response.json({ ok: true, message: "data saved." });
  } catch (error) {
    console.log("Error saving vitals: ", error);
    return Response.json({
      ok: false,
      message: "There was an error saving vitals session",
      error,
    });
  }

  // saving in db
}
