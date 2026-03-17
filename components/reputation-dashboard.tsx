"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Star, TrendingUp, Users, Briefcase, AlertTriangle, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const platformRatings = [
  { platform: "Google", rating: 4.74 },
  { platform: "TripAdvisor", rating: 4.97 },
  { platform: "Overall", rating: 4.86 },
];

const ratingDistribution = [
  { rating: "1★", count: 2 },
  { rating: "2★", count: 1 },
  { rating: "3★", count: 1 },
  { rating: "4★", count: 16 },
  { rating: "5★", count: 180 },
];

const tripadvisorMonthly = [
  { month: "Dec 24", rating: 5.0, volume: 1 },
  { month: "Jan 25", rating: 5.0, volume: 3 },
  { month: "Feb 25", rating: 5.0, volume: 2 },
  { month: "Mar 25", rating: 5.0, volume: 4 },
  { month: "Apr 25", rating: 5.0, volume: 5 },
  { month: "May 25", rating: 5.0, volume: 3 },
  { month: "Jun 25", rating: 5.0, volume: 5 },
  { month: "Jul 25", rating: 5.0, volume: 4 },
  { month: "Aug 25", rating: 5.0, volume: 7 },
  { month: "Sep 25", rating: 4.89, volume: 9 },
  { month: "Oct 25", rating: 5.0, volume: 10 },
  { month: "Nov 25", rating: 5.0, volume: 13 },
  { month: "Dec 25", rating: 5.0, volume: 8 },
  { month: "Jan 26", rating: 4.91, volume: 11 },
  { month: "Feb 26", rating: 4.91, volume: 11 },
  { month: "Mar 26", rating: 5.0, volume: 3 },
];

const quarterlyVolume = [
  { quarter: "Q1 2025", reviews: 9 },
  { quarter: "Q2 2025", reviews: 13 },
  { quarter: "Q3 2025", reviews: 20 },
  { quarter: "Q4 2025", reviews: 31 },
  { quarter: "Q1 2026", reviews: 25 },
];

const travelerSegments = [
  { segment: "Business", rating: 5.0, reviews: 22 },
  { segment: "Solo", rating: 5.0, reviews: 9 },
  { segment: "Couple", rating: 4.98, reviews: 51 },
  { segment: "Family", rating: 4.94, reviews: 16 },
  { segment: "Friends", rating: 4.5, reviews: 2 },
];

const strengths = [
  {
    title: "Service excellence and staff warmth",
    text: "The dominant reputation driver. Guests repeatedly mention attentiveness, professionalism, friendliness, and memorable interactions with named staff members.",
  },
  {
    title: "Breakfast and dining experience",
    text: "Breakfast quality, food variety, terrace dining, and restaurant experience are consistently praised and contribute strongly to perceived premium value.",
  },
  {
    title: "Prime waterfront location",
    text: "The Port Louis waterfront setting is seen as highly convenient for both business and city exploration, reinforcing the hotel’s positioning as a premium city property.",
  },
  {
    title: "Colonial character and atmosphere",
    text: "The hotel’s architecture, elegant identity, and harbour-facing ambience help it stand out from more generic urban business hotels.",
  },
  {
    title: "Room comfort and polish",
    text: "Rooms are widely described as comfortable, clean, spacious, and well-presented, supporting the premium promise even when they are not the most emotional driver of reviews.",
  },
];

const irritants = [
  {
    title: "Gap versus full 5-star expectation",
    severity: "High",
    text: "The most important weak signal. A small number of guests suggest that the stay was very good, but not fully benchmark-level for a 5-star standard.",
  },
  {
    title: "Limited leisure amenity depth",
    severity: "Medium",
    text: "The pool area is occasionally perceived as small, which matters more for leisure or family expectations than for core business travellers.",
  },
  {
    title: "Silent dissatisfaction on Google",
    severity: "Medium",
    text: "A few low Google ratings have no written explanation, which creates reputational drag without giving management a clear root cause.",
  },
  {
    title: "More score variance on Google",
    severity: "Medium",
    text: "Google is slightly more volatile than TripAdvisor, with more 4-star and sub-4-star ratings. This makes it the platform to monitor most closely.",
  },
  {
    title: "Slightly lower leisure/family enthusiasm",
    severity: "Low to Medium",
    text: "Families and broader leisure segments remain very satisfied, but slightly less emphatic than business travellers, suggesting some positioning or amenity mismatch.",
  },
];

const quickWins = [
  "Run a 5-star consistency audit across arrival, room readiness, breakfast, service recovery, and departure.",
  "Strengthen Google review recovery: respond faster to all sub-5 ratings and systematically seek specifics offline.",
  "Use positive service moments to trigger more Google reviews and narrow the platform gap with TripAdvisor.",
  "Clarify guest-facing positioning as a premium waterfront city hotel rather than a resort-style leisure hotel.",
  "Upgrade the perceived value of the pool/leisure experience through service, amenities, and ambience rather than heavy capex.",
  "Use the family segment as a focused improvement lab for room setup, dining ease, and destination guidance.",
  "Build a monthly executive reputation dashboard tracking ratings, 4★ and below volume, top compliments, and top irritants.",
];

const positiveQuotes = [
  "It’s the perfect combination of class, luxury and Mauritian hospitality.",
  "From check-in to check-out, the service was impeccable.",
  "The staff were so friendly and attentive to all our needs.",
  "The colonial architecture and decor give it a unique charm.",
  "Best business hotel service up to standard.",
];

const negativeQuotes = [
  "Decent stay but not quite 5 star.",
  "The only downside is that the pool area is a bit small.",
  "Good hotel with friendly staff... Breakfast was good...",
  "Nice evening, tasty dishes and original proposal...",
  "A few low Google scores provide no written explanation, limiting diagnosis.",
];

const pieColors = ["#0f172a", "#334155", "#64748b", "#94a3b8", "#cbd5e1"];

type KpiCardProps = {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
};

function KpiCard({ title, value, subtitle, icon: Icon }: KpiCardProps) {
  return (
    <Card className="rounded-2xl border border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-3">
            <Icon className="h-5 w-5 text-slate-700" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ReputationDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-6 md:p-10">
        <div className="mb-8 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge className="rounded-full px-3 py-1">Board Report</Badge>
                <Badge variant="outline" className="rounded-full px-3 py-1">
                  Online Reputation
                </Badge>
                <Badge variant="outline" className="rounded-full px-3 py-1">
                  Labourdonnais Waterfront Hotel
                </Badge>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Online Reputation Report</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
                Prepared for the Executive Committee of Ninety-Six Hotel Collection. This dashboard analyses the online reputation trajectory of Labourdonnais Waterfront Hotel based on the review dataset provided from Google Reviews and TripAdvisor.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 px-5 py-4 text-sm text-slate-700">
              <div>
                <span className="font-medium">Scope:</span> 200 reviews
              </div>
              <div>
                <span className="font-medium">Sources:</span> Google + TripAdvisor
              </div>
              <div>
                <span className="font-medium">Period:</span> Dec 2024 – Mar 2026
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <KpiCard title="Overall average rating" value="4.86 / 5" subtitle="Across 200 reviews" icon={Star} />
          <KpiCard title="TripAdvisor average" value="4.97 / 5" subtitle="The strongest platform" icon={TrendingUp} />
          <KpiCard title="Google average" value="4.74 / 5" subtitle="Slightly more volatile" icon={AlertTriangle} />
          <KpiCard title="Best-fit segment" value="Business" subtitle="5.00 / 5 average on TripAdvisor" icon={Briefcase} />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Executive Summary</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-slate-700">
              <p>
                Labourdonnais Waterfront Hotel enjoys a very strong online reputation, with an overall average rating of 4.86/5 across the sample analysed. TripAdvisor performs exceptionally strongly at 4.97/5, while Google is slightly lower at 4.74/5, creating a modest but manageable platform gap.
              </p>
              <p className="mt-4">
                The reputation is powered primarily by service excellence, staff warmth, breakfast and dining, location, and the hotel’s elegant colonial waterfront identity. Satisfaction remains stable at an unusually high level, with only minor softening in September 2025 and January–February 2026 rather than any structural decline.
              </p>
              <p className="mt-4">
                The strongest fit is with business travellers, followed by solo travellers and couples. The key management issue is not a broad reputational weakness, but a narrow premium-expectation gap: a small number of guests feel the experience is very good, yet not fully consistent with the most demanding interpretation of a 5-star business hotel standard.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Methodology</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-slate-700">
              <div>
                <p className="font-medium text-slate-900">Sources</p>
                <p>100 Google Reviews and 100 TripAdvisor reviews extracted into CSV format.</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Period analysed</p>
                <p>TripAdvisor spans December 2024 to 12 March 2026. Google spans approximately March 2025 to 13 March 2026.</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Approach</p>
                <p>Quantitative review analysis (ratings, distribution, volume, monthly and quarterly trends, traveller segment comparison) combined with qualitative theme extraction and verbatim analysis.</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Data caveats</p>
                <p>TripAdvisor is the most reliable time-series source in this dataset. Google dates are mostly relative and only a limited share of Google reviews contain usable text, which constrains detailed negative-theme analysis.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Average Rating by Platform</CardTitle>
            </CardHeader>
            <CardContent className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformRatings}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="platform" />
                  <YAxis domain={[4.5, 5]} />
                  <Tooltip />
                  <Bar dataKey="rating" radius={[8, 8, 0, 0]} fill="#0f172a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Global Rating Distribution</CardTitle>
            </CardHeader>
            <CardContent className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={ratingDistribution} dataKey="count" nameKey="rating" outerRadius={110} innerRadius={55} label>
                    {ratingDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>TripAdvisor Trend Over Time</CardTitle>
            </CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tripadvisorMonthly}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" angle={-35} textAnchor="end" height={70} />
                  <YAxis domain={[4.8, 5.02]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="rating" stroke="#0f172a" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Quarterly Review Volume</CardTitle>
            </CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quarterlyVolume}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="quarter" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="reviews" radius={[8, 8, 0, 0]} fill="#334155" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Satisfaction by Traveller Segment</CardTitle>
            </CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={travelerSegments} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[4.4, 5.05]} />
                  <YAxis dataKey="segment" type="category" width={90} />
                  <Tooltip />
                  <Bar dataKey="rating" radius={[0, 8, 8, 0]} fill="#0f172a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Trajectory Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                The hotel’s online reputation is best described as <span className="font-medium text-slate-900">stable excellence</span>. TripAdvisor remains at 5.0/5 for most months, with only slight softening in September 2025 and January–February 2026.
              </p>
              <p>
                Review volume increases significantly in <span className="font-medium text-slate-900">Q4 2025 and Q1 2026</span>, suggesting stronger guest traffic and/or stronger review capture during the Mauritian summer and festive season.
              </p>
              <p>
                There is <span className="font-medium text-slate-900">no evidence of a structural decline</span>. The weaker points observed are small premium-consistency gaps rather than repeated service failures.
              </p>
              <div className="rounded-2xl bg-slate-100 p-4">
                <p className="font-medium text-slate-900">Management reading</p>
                <p className="mt-2">The hotel performs strongly even under higher operating pressure. The opportunity is to convert very good stays into fully benchmark-level 5-star advocacy across both platforms.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Top 5 Strengths</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {strengths.map((item, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">{idx + 1}</div>
                    <div>
                      <h3 className="font-medium text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Top 5 Irritants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {irritants.map((item, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium text-slate-900">
                      {idx + 1}. {item.title}
                    </h3>
                    <Badge variant="outline" className="rounded-full">
                      {item.severity}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{item.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Benchmark: 5-Star Business Hotel Standard</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-sm leading-7 text-slate-700">
              <div>
                <h3 className="font-medium text-slate-900">Above standard</h3>
                <p>Service consistency, staff warmth, breakfast quality, dining experience, location convenience, conference/business credibility, and a distinctive identity versus generic city hotels.</p>
              </div>
              <Separator />
              <div>
                <h3 className="font-medium text-slate-900">At standard / slightly exposed</h3>
                <p>Absolute premium polish for all guest types, leisure amenity depth, Google review management, and conversion of “very good” stays into fully unquestioned 5-star advocacy.</p>
              </div>
              <Separator />
              <div className="rounded-2xl bg-slate-100 p-4">
                <h3 className="font-medium text-slate-900">Conclusion</h3>
                <p className="mt-2">Labourdonnais appears to meet or exceed the core expectations of a premium business hotel, but not always the broader emotional and amenity expectations some guests attach to a 5-star luxury label.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Quick Wins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickWins.map((item, idx) => (
                  <div key={idx} className="flex gap-3 rounded-2xl border border-slate-200 p-4">
                    <div className="h-fit rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">{idx + 1}</div>
                    <p className="text-sm leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Representative Positive Verbatims</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {positiveQuotes.map((quote, idx) => (
                <div key={idx} className="rounded-2xl bg-slate-100 p-4 text-sm italic leading-7 text-slate-700">
                  “{quote}”
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Representative Negative / Mixed Verbatims</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {negativeQuotes.map((quote, idx) => (
                <div key={idx} className="rounded-2xl bg-slate-100 p-4 text-sm italic leading-7 text-slate-700">
                  “{quote}”
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 rounded-[28px] bg-slate-900 p-8 text-white shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-4xl">
              <h2 className="text-2xl font-semibold tracking-tight">Final Management Takeaway</h2>
              <p className="mt-4 text-sm leading-7 text-slate-200 md:text-base">
                Labourdonnais Waterfront Hotel is not facing a reputation problem. It is managing a high-performing premium reputation with a narrow but important execution gap at the edge of 5-star expectations. The strategic priority is to protect a strong brand asset, sharpen premium consistency, and convert service excellence into broader platform-balanced advocacy.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Prime waterfront city positioning
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" /> Human service is the core brand moat
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" /> Biggest opportunity: turn excellence into advocacy
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
