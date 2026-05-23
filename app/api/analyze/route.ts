import { NextResponse } from 'next/server';

// Vercel용 60초 대기 코드 (503 에러 방지)
export const maxDuration = 60; 

export async function POST(request: Request) {
  return NextResponse.json({ message: "AI 통신 준비 완료!" });
}