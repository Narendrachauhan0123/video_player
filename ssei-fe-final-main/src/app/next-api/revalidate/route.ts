import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

/**
 * API Route for on-demand revalidation
 * This endpoint can be called by Strapi webhooks to trigger immediate cache updates
 * 
 * Usage from Strapi webhook:
 * POST /api/revalidate
 * Headers: { "x-revalidate-secret": "your-secret-token" }
 * Body: { "path": "/", "tag": "home" }
 */
export async function POST(request: NextRequest) {
  try {
    // Verify secret token for security
    const secret = request.headers.get('x-revalidate-secret');
    
    // Hardcoded secret for now - move to environment variable later
    const validSecret = process.env.REVALIDATE_SECRET || 'ssei2025SecureToken123XYZ';
    
    if (secret !== validSecret) {
      return NextResponse.json(
        { message: 'Invalid secret token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { path, tag, type } = body;

    // Revalidate by path (for specific pages)
    if (path) {
      await revalidatePath(path, type || 'page');
      console.log(`Revalidated path: ${path}`);
    }

    // Revalidate by tag (for tagged fetch requests)
    if (tag) {
      await revalidateTag(tag);
      console.log(`Revalidated tag: ${tag}`);
    }

    // If neither path nor tag provided, revalidate common pages
    if (!path && !tag) {
      // Revalidate all important pages
      await revalidatePath('/', 'page');
      await revalidatePath('/about-us', 'page');
      await revalidatePath('/courses', 'page');
      await revalidatePath('/exam/ca/foundation', 'page');
      await revalidatePath('/exam/ca/intermediate', 'page');
      await revalidatePath('/exam/ca/final', 'page');
      await revalidatePath('/exam/cfa/level-1', 'page');
      await revalidatePath('/exam/cfa/level-2', 'page');
      await revalidatePath('/exam/cfa/level-3', 'page');
      await revalidatePath('/exam/frm/part-1', 'page');
      await revalidatePath('/exam/frm/part-2', 'page');
      console.log('Revalidated all common pages');
    }

    return NextResponse.json({
      revalidated: true,
      message: 'Cache cleared successfully',
      timestamp: new Date().toISOString(),
      path,
      tag
    });
  } catch (error) {
    console.error('Error revalidating:', error);
    return NextResponse.json(
      { 
        message: 'Error revalidating',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// GET method for testing (remove in production or add authentication)
export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');
  const validSecret = process.env.REVALIDATE_SECRET || 'ssei2025SecureToken123XYZ';
  
  if (secret !== validSecret) {
    return NextResponse.json(
      { message: 'Invalid secret token' },
      { status: 401 }
    );
  }

  return NextResponse.json({
    message: 'Revalidation endpoint is working',
    usage: 'POST with { "path": "/path" } or { "tag": "tag-name" } in body'
  });
}

