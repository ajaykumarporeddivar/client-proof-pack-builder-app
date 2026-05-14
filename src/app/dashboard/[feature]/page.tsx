'use client'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui'
import { AppHeader } from '@/components/layout'
import { formatDate, formatCurrency } from '@/lib/utils' // formatDate and formatCurrency are available
import {
  MOCK_CLIENTS,
  MOCK_PROOF_PACKS,
  MOCK_INPUT_SOURCES
} from '@/lib/data'
import { Search, Plus, Download, Eye } from 'lucide-react'

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  // ── Feature 1: Campaign Data Intake (/dashboard/intake) ──────────────────────
  if (slug === 'intake') {
    const items = MOCK_INPUT_SOURCES.filter(i =>
      (!search || i.name.toLowerCase().includes(search.toLowerCase()) || i.description?.toLowerCase().includes(search.toLowerCase())) &&
      (!statusFilter || i.status === statusFilter)
    )

    return (
      <div className="space-y-6">
        <AppHeader
          title="Campaign Data Intake"
          subtitle={`${items.length} Input Sources total`}
          actions={<Button size="sm"><Plus size={14} className="mr-1" />New Proof Pack Request</Button>}
        />
        <Card>
          <CardHeader>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search input sources..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none"
              >
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="processed">Processed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Source Name</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Proof Pack</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Created At</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => setSelected(selected === item.id ? null : item.id)}
                    className={`hover:bg-zinc-50 cursor-pointer transition-colors ${selected === item.id ? 'bg-indigo-50' : ''}`}
                  >
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.name}</td>
                    <td className="px-6 py-3 text-zinc-500">{item.type.replace('_', ' ')}</td>
                    <td className="px-6 py-3 text-zinc-700">
                      {MOCK_PROOF_PACKS.find(p => p.id === item.proofPackId)?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-3">
                      <Badge variant={item.status === 'pending' ? 'warning' : item.status === 'processed' ? 'success' : 'info'}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-zinc-400 text-xs">{formatDate(item.createdAt)}</td>
                    <td className="px-6 py-3">
                      <button className="text-zinc-400 hover:text-zinc-700 p-1"><Eye size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-100 text-xs text-zinc-400">
              Showing {items.length} of {MOCK_INPUT_SOURCES.length} Input Sources
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Feature 2: Operating Dashboard (/dashboard/dashboard) ──────────────────────
  if (slug === 'dashboard') {
    const items = MOCK_PROOF_PACKS.filter(p => {
      const clientName = MOCK_CLIENTS.find(c => c.id === p.clientId)?.name || '';
      return (
        (!search || p.name.toLowerCase().includes(search.toLowerCase()) || clientName.toLowerCase().includes(search.toLowerCase())) &&
        (!statusFilter || p.status === statusFilter) &&
        (!priorityFilter || p.priority === priorityFilter)
      );
    });

    const totalRequests = MOCK_PROOF_PACKS.length;
    const pendingIntake = MOCK_PROOF_PACKS.filter(p => p.status === 'draft' || MOCK_INPUT_SOURCES.some(i => i.proofPackId === p.id && i.status === 'pending')).length;
    const readyForExport = MOCK_PROOF_PACKS.filter(p => p.status === 'ready_for_export').length;

    return (
      <div className="space-y-6">
        <AppHeader
          title="Operating Dashboard"
          subtitle={`${items.length} active Proof Packs`}
          actions={<Button size="sm"><Plus size={14} className="mr-1" />New Proof Pack</Button>}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <p className="text-sm text-zinc-500">Total Proof Packs</p>
              <p className="text-3xl font-bold text-zinc-900 mt-2">{totalRequests}</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-emerald-50 border-emerald-200">
            <CardContent className="p-4">
              <p className="text-sm text-emerald-600">Ready for Export</p>
              <p className="text-3xl font-bold text-emerald-700 mt-2">{readyForExport}</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <p className="text-sm text-amber-600">Pending Intake/Review</p>
              <p className="text-3xl font-bold text-amber-700 mt-2">{pendingIntake}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search Proof Packs..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none"
              >
                <option value="">All Statuses</option>
                <option value="draft">Draft</option>
                <option value="in_progress">In Progress</option>
                <option value="pending_review">Pending Review</option>
                <option value="ready_for_export">Ready for Export</option>
                <option value="exported">Exported</option>
              </select>
              <select
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none"
              >
                <option value="">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Proof Pack Name</th>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Priority</th>
                  <th className="px-6 py-3">Due Date</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => setSelected(selected === item.id ? null : item.id)}
                    className={`hover:bg-zinc-50 cursor-pointer transition-colors ${selected === item.id ? 'bg-indigo-50' : ''}`}
                  >
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.name}</td>
                    <td className="px-6 py-3 text-zinc-500">
                      {MOCK_CLIENTS.find(c => c.id === item.clientId)?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-3">
                      <Badge variant={item.status === 'ready_for_export' ? 'success' : item.status === 'pending_review' ? 'warning' : 'info'}>
                        {item.status.replace(/_/g, ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-zinc-600 capitalize">{item.priority}</td>
                    <td className="px-6 py-3 text-zinc-400 text-xs">{formatDate(item.dueDate)}</td>
                    <td className="px-6 py-3">
                      <button className="text-zinc-400 hover:text-zinc-700 p-1"><Eye size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-100 text-xs text-zinc-400">
              Showing {items.length} of {MOCK_PROOF_PACKS.length} Proof Packs
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Feature 3: Proof Pack Exports (/dashboard/reports) ──────────────────────
  if (slug === 'reports') {
    const items = MOCK_PROOF_PACKS.filter(p => {
      const clientName = MOCK_CLIENTS.find(c => c.id === p.clientId)?.name || '';
      return (!search || p.name.toLowerCase().includes(search.toLowerCase()) || clientName.toLowerCase().includes(search.toLowerCase()));
    });
    return (
      <div className="space-y-6">
        <AppHeader
          title="Proof Pack Exports"
          subtitle={`${items.length} Proof Pack records`}
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download size={14} className="mr-1" />Export All</Button>
              <Button size="sm"><Plus size={14} className="mr-1" />New Proof Pack</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <div className="relative max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search proof packs..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Proof Pack Name</th>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Due Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr key={item.id} className="hover:bg-zinc-50 cursor-pointer" onClick={() => setSelected(item.id)}>
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.name}</td>
                    <td className="px-6 py-3 text-zinc-500">
                      {MOCK_CLIENTS.find(c => c.id === item.clientId)?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-3 text-zinc-700">{formatDate(item.dueDate)}</td>
                    <td className="px-6 py-3">
                      <Badge variant={item.status === 'exported' ? 'success' : item.status === 'ready_for_export' ? 'info' : 'secondary'}>
                        {item.status.replace(/_/g, ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-zinc-400 text-xs">{formatDate(item.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Default: feature hub ──────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      <AppHeader title="Features" subtitle="Select a feature to get started" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { slug: 'intake', name: 'Campaign Data Intake', description: 'Easily ingest campaign data and client requests.', count: MOCK_INPUT_SOURCES.length },
          { slug: 'dashboard', name: 'Operating Dashboard', description: 'Prioritize proof pack creation and monitor status.', count: MOCK_PROOF_PACKS.length },
          { slug: 'reports', name: 'Proof Pack Exports', description: 'Generate professional, client-ready ROI reports.', count: MOCK_PROOF_PACKS.length },
        ].map(f => (
          <a key={f.slug} href={`/dashboard/${f.slug}`}>
            <Card className="hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer h-full">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
                  <Eye size={20} />
                </div>
                <h3 className="font-bold text-zinc-900 mb-1">{f.name}</h3>
                <p className="text-zinc-500 text-sm mb-4">{f.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-400">{f.count} records</span>
                  <span className="text-xs font-medium text-indigo-600">Open →</span>
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}