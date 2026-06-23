// This route proxies to the MCP server running on Railway
// It allows the Vercel deployment to access the MCP server's data
// without needing a local SQLite database

import { NextResponse } from "next/server";

const MCP_SERVER_URL = process.env.MCP_SERVER_URL || "https://your-mcp-server.up.railway.app";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "";
  const args = searchParams.get("args") || "";

  try {
    // Call the MCP server's HTTP endpoint
    const res = await fetch(`${MCP_SERVER_URL}/api/${path}?${args}`, {
      headers: { "Accept": "application/json" },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "MCP server error", status: res.status }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "MCP server unreachable" }, { status: 503 });
  }
}