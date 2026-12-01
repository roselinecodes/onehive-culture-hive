import { NextResponse } from 'next/server';
import { deleteCandidate } from '@/lib/store';
export const dynamic = 'force-dynamic';

// Admin only (middleware protects /api/admin). Permanently deletes one candidate.
export async function POST(req) {
  let body = {}; try { body = await req.json(); } catch (e) { /* empty */ }
  const sid = String(body.session_id || '');
  if (!/^[A-Z0-9]{6,30}$/.test(sid)) return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  try { const n = await deleteCandidate(sid); return NextResponse.json({ ok: true, deleted: n }); }
  catch (e) { return NextResponse.json({ error: String(e.message || e) }, { status: 500 }); }
}
