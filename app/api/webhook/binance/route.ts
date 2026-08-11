import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      returnCode: "SUCCESS",
      returnMessage: "Binance payments are currently disabled",
    },
    { status: 503 }
  );
}
