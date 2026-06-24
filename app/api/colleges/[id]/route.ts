import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCollegeById } from "@/lib/colleges";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const college = await getCollegeById(id);

    if (!college) {
      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }

    const session = await getServerSession(authOptions);
    let isSaved = false;

    if (session?.user?.id) {
      const saved = await prisma.savedCollege.findUnique({
        where: {
          userId_collegeId: {
            userId: session.user.id,
            collegeId: id,
          },
        },
      });
      isSaved = !!saved;
    }

    return NextResponse.json({ ...college, isSaved });
  } catch (error) {
    console.error("Failed to fetch college:", error);
    return NextResponse.json(
      { error: "Failed to fetch college" },
      { status: 500 }
    );
  }
}
