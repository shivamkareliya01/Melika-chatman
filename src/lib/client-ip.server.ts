import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";

export function clientIp(): string {
  return getRequestHeader("cf-connecting-ip") ?? getRequestIP({ xForwardedFor: true }) ?? "unknown";
}
