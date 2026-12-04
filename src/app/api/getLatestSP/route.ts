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
      select: { spO2: true },
    });
    if (!data) {
      return Response.json({ status: "no data", sp: 0 });
    }
    return Response.json({
      status: "ok",
      sp: data.spO2 ?? 0,
      trend: getSpO2Trend(data.spO2),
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

function getSpO2Trend(value: number) {
  if (value >= 95) return "optimal"; // Healthy
  if (value >= 90) return "low"; // Mild hypoxia
  if (value > 0) return "critical"; // Serious
  return "no-data";
}
