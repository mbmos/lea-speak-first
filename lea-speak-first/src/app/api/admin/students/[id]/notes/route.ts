import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Add a trainer note on a student
export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id: studentId } = await ctx.params;
  try {
    const { adminId, content, category } = await req.json();
    if (!adminId || !content || content.trim().length < 2) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }
    const note = await db.note.create({
      data: {
        studentId,
        adminId,
        content: content.trim(),
        category: category || 'GENERAL',
      },
      include: { admin: { select: { name: true, role: true } } },
    });
    return NextResponse.json({ note });
  } catch (e) {
    console.error('create note error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

// Delete a note
export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const noteId = url.searchParams.get('noteId');
    if (!noteId) return NextResponse.json({ error: 'noteId_required' }, { status: 400 });
    await db.note.delete({ where: { id: noteId } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('delete note error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
