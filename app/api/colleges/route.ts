import { NextRequest, NextResponse } from "next/server";
import { getColleges } from "@/lib/colleges";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const search = searchParams.get("search") || undefined;
    const state = searchParams.get("state") || undefined;
    const type = searchParams.get("type") || undefined;
    const minFees = searchParams.get("minFees")
      ? parseInt(searchParams.get("minFees")!, 10)
      : undefined;
    const maxFees = searchParams.get("maxFees")
      ? parseInt(searchParams.get("maxFees")!, 10)
      : undefined;
    const minRating = searchParams.get("minRating")
      ? parseFloat(searchParams.get("minRating")!)
      : undefined;
    const page = searchParams.get("page")
      ? parseInt(searchParams.get("page")!, 10)
      : 1;
    const limit = searchParams.get("limit")
      ? parseInt(searchParams.get("limit")!, 10)
      : 9;

    const result = await getColleges({
      search,
      state,
      type,
      minFees,
      maxFees,
      minRating,
      page,
      limit,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to fetch colleges:", error);
    return NextResponse.json(
      { error: "Failed to fetch colleges" },
      { status: 500 }
    );
  }
}
