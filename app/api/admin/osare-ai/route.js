import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdminRequest } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// OSARE AI: read-only business numbers. Admin login required. No writes.
export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Admin login required' }, { status: 401 });
  }
  try {
      const [totals, weekly, byVendor, byStatus, listings, recent, leadDates, visits, tags, tapPages] = await Promise.all([
      query(`SELECT
               COUNT(*)::int AS total,
               COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last7,
               COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days')::int AS last30,
               MAX(created_at) AS last_at
             FROM leads
             WHERE COALESCE(commission_status, '') <> 'test'`),
      query(`SELECT date_trunc('week', created_at) AS week, COUNT(*)::int AS n
             FROM leads
             WHERE created_at >= NOW() - INTERVAL '12 weeks'
               AND COALESCE(commission_status, '') <> 'test'
             GROUP BY 1 ORDER BY 1`),
      query(`SELECT COALESCE(vendor, 'unknown') AS vendor,
                    COUNT(*)::int AS total,
                    COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days')::int AS last30
             FROM leads
             WHERE COALESCE(commission_status, '') <> 'test'
             GROUP BY 1 ORDER BY total DESC`),
      query(`SELECT COALESCE(commission_status, 'unknown') AS status, COUNT(*)::int AS n
             FROM leads GROUP BY 1 ORDER BY n DESC`),
      query(`SELECT COALESCE(vendor, 'unknown') AS vendor,
                    COUNT(*)::int AS total,
                    COUNT(*) FILTER (WHERE published = true)::int AS published
             FROM listings
             GROUP BY 1 ORDER BY total DESC`),
            query(`SELECT code, listing_title, vendor, traveler_name, traveler_phone, commission_status, created_at
             FROM leads ORDER BY created_at DESC LIMIT 30`),
      query(`SELECT created_at, vendor, traveler_name
             FROM leads
             WHERE COALESCE(commission_status, '') <> 'test'
             ORDER BY created_at DESC LIMIT 1000`),
      query(`SELECT to_char(created_at AT TIME ZONE 'Europe/Berlin', 'YYYY-MM-DD') AS day,
                    COALESCE(source, '') AS source,
                    COALESCE(campaign, '') AS campaign,
                    COUNT(*)::int AS n
                         FROM page_visits
             WHERE created_at >= NOW() - INTERVAL '90 days' AND event = 'view'
             GROUP BY 1, 2, 3 ORDER BY 1`).catch(() => ({ rows: [] })),
      query(`SELECT COALESCE(source, '') AS source,
                    COALESCE(campaign, '') AS campaign,
                    COUNT(*) FILTER (WHERE event = 'view')::int AS views,
                    COUNT(*) FILTER (WHERE event = 'click_request')::int AS request_taps,
                    COUNT(*) FILTER (WHERE event = 'click_whatsapp')::int AS whatsapp_taps,
                    MAX(created_at) AS last_at
             FROM page_visits
             WHERE created_at >= NOW() - INTERVAL '30 days'
               AND (COALESCE(source, '') <> '' OR COALESCE(campaign, '') <> '')
               AND COALESCE(source, '') <> 'test'
             GROUP BY 1, 2 ORDER BY views DESC LIMIT 25`).catch(() => ({ rows: [] })),
      query(`WITH v AS (
               SELECT path, event,
                      CASE
                        WHEN source ILIKE ANY (ARRAY['%chatgpt%','%openai%','%perplexity%','%gemini%','%copilot%','%claude%']) THEN 'ai'
                        WHEN source ILIKE ANY (ARRAY['%google%','%bing%','%duckduckgo%','%yahoo%','%ecosia%','%yandex%']) THEN 'search'
                        WHEN source ILIKE '%facebook%' THEN 'facebook'
                        ELSE 'other'
                      END AS kind
               FROM page_visits
               WHERE created_at >= NOW() - INTERVAL '30 days'
                 AND COALESCE(source, '') <> 'test'
             )
             SELECT path,
                    COUNT(*) FILTER (WHERE event = 'view')::int AS views,
                    COUNT(*) FILTER (WHERE event = 'view' AND kind = 'search')::int AS search_views,
                    COUNT(*) FILTER (WHERE event = 'view' AND kind = 'ai')::int AS ai_views,
                    COUNT(*) FILTER (WHERE event = 'view' AND kind = 'facebook')::int AS facebook_views,
                    COUNT(*) FILTER (WHERE event = 'click_request')::int AS request_taps,
                    COUNT(*) FILTER (WHERE event = 'click_whatsapp')::int AS whatsapp_taps,
                    COUNT(*) FILTER (WHERE event <> 'view' AND kind IN ('search', 'ai'))::int AS search_ai_taps
             FROM v
             GROUP BY path
             ORDER BY COUNT(*) FILTER (WHERE event <> 'view') DESC,
                      COUNT(*) FILTER (WHERE event = 'view' AND kind IN ('search', 'ai')) DESC,
                      views DESC
             LIMIT 30`).catch(() => ({ rows: [] })),
    ]);

    const t = totals.rows[0] || {};
    const lastAt = t.last_at || null;
    const daysSinceLast = lastAt
      ? Math.floor((Date.now() - new Date(lastAt).getTime()) / 86400000)
      : null;

    return NextResponse.json({
      generatedAt: new Date().toISOString(),
      leads: {
        total: t.total || 0,
        last7: t.last7 || 0,
        last30: t.last30 || 0,
        lastAt,
        daysSinceLast,
      },
      weekly: weekly.rows,
      byVendor: byVendor.rows,
      byStatus: byStatus.rows,
      listings: listings.rows,
      recent: recent.rows,
      leadDates: leadDates.rows,
      visits: visits.rows,
      tags: tags.rows,
      tapPages: tapPages.rows,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
