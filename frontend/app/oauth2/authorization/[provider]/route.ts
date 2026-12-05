import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    provider: string;
  }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { provider } = await context.params;

  const backendApi = process.env.BACKEND_API;

  if (!backendApi) {
    return new Response("OAUTH_BASE_URL chưa được cấu hình", {
      status: 500,
    });
  }

  const oauthUrl = `${backendApi}/oauth2/authorization/${provider}`;

  return NextResponse.redirect(oauthUrl);
}
