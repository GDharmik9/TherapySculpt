'use client';

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const outcomes = [
  { week: 'Wk 0', hrv: 54, phq: 100 }, { week: 'Wk 3', hrv: 58, phq: 88 },
  { week: 'Wk 6', hrv: 63, phq: 77 }, { week: 'Wk 9', hrv: 68, phq: 65 },
  { week: 'Wk 12', hrv: 72, phq: 54 },
];

const conversion = [{ measure: 'Care conversion', standard: 14, stepped: 78 }];
const latency = [{ measure: 'Referral / triage wait', standard: 21, stepped: 0.0104 }];

export function OutcomesChart() {
  return <div aria-label="Illustrative 12-week trend: HRV rises from 54 to 72 milliseconds and relative PHQ-9 symptom burden falls from 100 to 54 percent" className="h-72 w-full" role="img"><ResponsiveContainer width="100%" height="100%"><AreaChart data={outcomes} margin={{ top: 10, right: 8, bottom: 0, left: -16 }}><defs><linearGradient id="hrvFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#10B981" stopOpacity={0.24} /><stop offset="100%" stopColor="#10B981" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="week" tickLine={false} axisLine={false} /><YAxis yAxisId="hrv" domain={[50, 75]} hide /><YAxis yAxisId="phq" domain={[40, 100]} orientation="right" hide /><Tooltip contentStyle={{ borderRadius: 8, borderColor: '#E2E8F0' }} /><Legend /><Area yAxisId="hrv" dataKey="hrv" name="HRV (ms)" type="monotone" stroke="#10B981" fill="url(#hrvFill)" strokeWidth={3} /><Line yAxisId="phq" dataKey="phq" name="PHQ-9 relative symptom burden (%)" type="monotone" stroke="#2563EB" strokeWidth={3} dot={{ r: 3 }} /></AreaChart></ResponsiveContainer></div>;
}

export function ConversionChart() {
  return <div aria-label="Grouped bars: conversion 14 percent versus 78 percent, referral wait 21 days versus less than 15 minutes" className="grid gap-3 sm:grid-cols-2" role="img">
    <div><p className="mb-1 text-center text-label-sm text-on-surface-muted">Conversion (%)</p><div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={conversion} margin={{ top: 8, right: 4, bottom: 0, left: 4 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="measure" tick={false} axisLine={false} /><YAxis domain={[0, 100]} hide /><Tooltip contentStyle={{ borderRadius: 8, borderColor: '#E2E8F0' }} /><Legend /><Bar dataKey="standard" name="Standard" fill="#94A3B8" radius={[6, 6, 0, 0]} /><Bar dataKey="stepped" name="Stepped care" fill="#10B981" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div><p className="text-center font-mono text-label-sm text-on-surface-muted tabular-nums">14% vs 78%</p></div>
    <div><p className="mb-1 text-center text-label-sm text-on-surface-muted">Wait (days)</p><div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={latency} margin={{ top: 8, right: 4, bottom: 0, left: 4 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="measure" tick={false} axisLine={false} /><YAxis domain={[0, 21]} hide /><Tooltip contentStyle={{ borderRadius: 8, borderColor: '#E2E8F0' }} formatter={(value: number) => value < 1 ? '<15 min' : `${value} days`} /><Legend /><Bar dataKey="standard" name="Standard" fill="#94A3B8" minPointSize={8} radius={[6, 6, 0, 0]} /><Bar dataKey="stepped" name="Stepped care" fill="#10B981" minPointSize={8} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div><p className="text-center font-mono text-label-sm text-on-surface-muted tabular-nums">21 days vs &lt;15 min</p></div>
  </div>;
}