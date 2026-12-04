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
      select: { heartRate: true },
    });
    if (!data) {
      return Response.json({ status: "no data", heartRate: 0 });
    }
    return Response.json({
      status: "ok",
      heartRate: data.heartRate ?? 0,
      trend: getHeartRateTrend(data.heartRate),
    });
  } catch (error) {
    console.log("Error getting heart rate: ", error);
    return Response.json({
      ok: false,
      message: "There was an error getting heart rate.",
      error,
    });
  }
}

function getHeartRateTrend(value: number) {
  if (value === 0) return "no-data";

  if (value < 60) return "low"; // Bradycardia
  if (value <= 100) return "normal"; // Normal resting range
  if (value <= 120) return "elevated"; // Mildly high
  return "critical"; // Very high
}
