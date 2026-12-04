import { db } from "@/server/db";
import { getServerSession } from "@fullauth/next/helpers";

export async function GET(request: Request) {
  const session = await getServerSession(process.env.FULLAUTH_SECRET!);
  try {
    if (!session?.user) {
      return Response.json({
        ok: false,
        message: "User is not logged in.",
      });
    }
    const data = await db.session.findFirst({
      where: {
        userId: session.user.id,
      },
      orderBy: { createdAt: "desc" },
      select: { sleep: true },
    });
    if (!data) {
      return Response.json({ status: "no data", sleep: 0 });
    }
    return Response.json({
      status: "ok",
      sleep: data.sleep,
      trend: getSleepTrend(data.sleep),
    });
  } catch (error) {
    console.log("Error getting sleep data : ", error);
    return Response.json({
      ok: false,
      message: "There was an error getting sleep data .",
      error,
    });
  }
}

function getSleepTrend(hours: number) {
  if (hours === 0) return "no-data";

  if (hours >= 7 && hours <= 9) return "optimal";
  if (hours >= 6) return "slightly-low";
  if (hours >= 5) return "poor";
  return "critical";
}
