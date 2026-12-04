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
      select: { temperature: true },
    });
    if (!data) {
      return Response.json({ status: "no data", temperature: 0 });
    }
    return Response.json({
      status: "ok",
      temperature: data.temperature ?? 0,
      trend: getTemperatureTrend(data.temperature),
    });
  } catch (error) {
    console.log("Error getting temperature: ", error);
    return Response.json({
      ok: false,
      message: "There was an error getting temperature.",
      error,
    });
  }
}

function getTemperatureTrend(value: number) {
  if (value === 0) return "no-data";

  if (value < 35) return "critical-low"; // Severe hypothermia
  if (value < 36) return "low"; // Mild hypothermia
  if (value <= 37.5) return "normal"; // Normal range
  if (value <= 38.5) return "elevated"; // Low-grade fever
  return "critical-high"; // High fever
}
