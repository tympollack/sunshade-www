export interface HealthPayload {
  status: 'ok';
  appId: 'sunshade-www';
  uptime: number;
  timestamp: string;
}

export function healthPayload(): HealthPayload {
  const uptime = typeof process !== 'undefined' && typeof process.uptime === 'function'
    ? process.uptime()
    : performance.now() / 1000;

  return {
    status: 'ok',
    appId: 'sunshade-www',
    uptime,
    timestamp: new Date().toISOString()
  };
}

export function GET(): Response {
  return Response.json(healthPayload(), {
    status: 200,
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}
