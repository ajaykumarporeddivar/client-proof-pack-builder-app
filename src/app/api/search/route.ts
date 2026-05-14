import { type NextRequest } from 'next/server';
import {
  MOCK_CLIENTS,
  MOCK_PROOF_PACKS,
  MOCK_CAMPAIGN_RESULTS,
  MOCK_INPUT_SOURCES,
  MOCK_REPORT_TEMPLATES,
} from '@/lib/data';
import {
  Client,
  ProofPack,
  CampaignResult,
  InputSource,
  ReportTemplate,
} from '@/lib/types';

type SearchableEntity =
  | (Client & { type: 'client' })
  | (ProofPack & { type: 'proofPack' })
  | (CampaignResult & { type: 'campaignResult' })
  | (InputSource & { type: 'inputSource' })
  | (ReportTemplate & { type: 'reportTemplate' });

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get('q')?.toLowerCase() || '';
  const type = searchParams.get('type')?.toLowerCase();

  const allEntities: SearchableEntity[] = [
    ...MOCK_CLIENTS.map((c) => ({ ...c, type: 'client' as const })),
    ...MOCK_PROOF_PACKS.map((pp) => ({ ...pp, type: 'proofPack' as const })),
    ...MOCK_CAMPAIGN_RESULTS.map((cr) => ({ ...cr, type: 'campaignResult' as const })),
    ...MOCK_INPUT_SOURCES.map((is) => ({ ...is, type: 'inputSource' as const })),
    ...MOCK_REPORT_TEMPLATES.map((rt) => ({ ...rt, type: 'reportTemplate' as const })),
  ];

  let filteredEntities: SearchableEntity[] = allEntities;

  if (type) {
    filteredEntities = filteredEntities.filter((entity) => entity.type === type);
  }

  if (q === '') {
    // If query is empty, return the first 5 proof packs as a default
    const defaultResults = MOCK_PROOF_PACKS.slice(0, 5).map((pp) => ({
      ...pp,
      type: 'proofPack' as const,
    }));
    return Response.json({
      ok: true,
      data: {
        results: defaultResults,
        total: defaultResults.length,
        query: q,
      },
    });
  }

  const matchingItems = filteredEntities.filter((entity) => {
    switch (entity.type) {
      case 'client':
        return entity.name.toLowerCase().includes(q);
      case 'proofPack':
        return (
          entity.name.toLowerCase().includes(q) ||
          (entity.description && entity.description.toLowerCase().includes(q))
        );
      case 'campaignResult':
        return (
          entity.metricName.toLowerCase().includes(q) ||
          (entity.campaignName && entity.campaignName.toLowerCase().includes(q)) ||
          (entity.notes && entity.notes.toLowerCase().includes(q))
        );
      case 'inputSource':
        return (
          entity.name.toLowerCase().includes(q) ||
          (entity.description && entity.description.toLowerCase().includes(q))
        );
      case 'reportTemplate':
        return (
          entity.name.toLowerCase().includes(q) ||
          (entity.description && entity.description.toLowerCase().includes(q))
        );
      default:
        return false;
    }
  });

  const limitedResults = matchingItems.slice(0, 20);

  return Response.json({
    ok: true,
    data: {
      results: limitedResults,
      total: limitedResults.length,
      query: q,
    },
  });
}