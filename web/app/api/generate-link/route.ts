import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let payload;
  try {
    payload = await request.json();
  } catch (_: unknown) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  try {
    const upstream = process.env.UPSTREAM_API ?? "http://localhost:3001";

    const response = await fetch(`${upstream}/api/generate-link`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Link generation failed" },
        { status: response.status }
      );
    }

    const result = await response.json();
    return NextResponse.json({ link: result.link });
  } catch (_: unknown) {
    return NextResponse.json(
      { error: "Upstream service unavailable" },
      { status: 502 }
    );
  }
}
