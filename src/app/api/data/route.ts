import { type NextRequest } from 'next/server';
import {
  MOCK_CLIENTS,
  MOCK_PROOF_PACKS,
  MOCK_CAMPAIGN_RESULTS,
  MOCK_INPUT_SOURCES,
  MOCK_REPORT_TEMPLATES,
  STATS,
} from '@/lib/data';

// Helper for CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET(): Promise<Response> {
  return Response.json(
    {
      ok: true,
      data: {
        clients: MOCK_CLIENTS,
        proofPacks: MOCK_PROOF_PACKS,
        campaignResults: MOCK_CAMPAIGN_RESULTS,
        inputSources: MOCK_INPUT_SOURCES,
        reportTemplates: MOCK_REPORT_TEMPLATES,
        stats: STATS,
      },
      // As per prompt: "total: array.length", interpreted as the length of the primary entity array
      total: MOCK_PROOF_PACKS.length,
    },
    { headers: corsHeaders }
  );
}

export async function POST(request: NextRequest): Promise<Response> {
  const body = await request.json();
  return Response.json(
    {
      ok: true,
      message: 'Demo mode — data not persisted',
      received: body,
    },
    { headers: corsHeaders }
  );
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}