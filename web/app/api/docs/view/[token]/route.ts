import { NextResponse } from "next/server";

const TOKEN_FORMAT = /^[a-f0-9]{64}$/;

export async function GET(
  _request: Request,
  { params }: { params: { token: string } }
) {
  if (!TOKEN_FORMAT.test(params.token)) {
    return NextResponse.json(
      { error: "Invalid token format" },
      { status: 400 }
    );
  }

  try {
    const upstream = process.env.UPSTREAM_API ?? "http://localhost:3001";

    const response = await fetch(
      `${upstream}/api/docs/view/${params.token}`
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Token unavailable or expired." },
        { status: 404 }
      );
    }

    const result = await response.json();
    return NextResponse.json({ documentName: result.documentName });
  } catch (_: unknown) {
    return NextResponse.json(
      { error: "Upstream service unavailable" },
      { status: 502 }
    );
  }
}
