import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const rateLimit = new Map();

export function middleware(request: NextRequest) {
  const ip = request.ip ?? '127.0.0.1';
  const limit = 15;
  const timeWindow = 60* 60 * 1000; // 60 minute

  const userRequests = rateLimit.get(ip) ?? {
    count: 0,
    timestamp: Date.now(),
  };

  // Reset if time window has passed
  if (Date.now() - userRequests.timestamp > timeWindow) {
    userRequests.count = 0;
    userRequests.timestamp = Date.now();
  }

  userRequests.count++;
  rateLimit.set(ip, userRequests);

  if (userRequests.count > limit) {
    return new NextResponse(JSON.stringify({ error: '请赞助以获得无限访问权限' }), {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};