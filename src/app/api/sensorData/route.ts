import { sensorData } from "@/mock/sensorData";

export async function GET(request: Request) {
  const data = sensorData;

  return Response.json(data);
}
