/**
 * Health service — checks if the backend is reachable.
 */
import http from "@/lib/http";
import { ENDPOINTS } from "@/lib/endpoints";

export type PingResponse = {
  status: string;
  timestamp: string;
};

export async function ping(): Promise<PingResponse> {
  const { data } = await http.get<PingResponse>(ENDPOINTS.health.ping);
  return data;
}
