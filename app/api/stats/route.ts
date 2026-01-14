import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Prompt from "@/lib/models/Prompt"
import User from "@/lib/models/User"
import { AI_AGENTS } from "@/lib/constants"

export async function GET() {
  try {
    await dbConnect()

    // Get total prompts count
    const promptsCount = await Prompt.countDocuments({ isApproved: true })

    // Get total users count
    const usersCount = await User.countDocuments()

    // AI platforms count is static from constants
    const platformsCount = AI_AGENTS.length

    return NextResponse.json({
      prompts: promptsCount,
      platforms: platformsCount,
      creators: usersCount,
    })
  } catch (error) {
    console.error("Fetch stats error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
