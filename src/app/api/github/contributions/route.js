import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function parseContributionsHtml(html) {
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const totalContributions = totalMatch
    ? parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : 0;

  // Map tooltip text by component id: for="contribution-day-component-0-0">3 contributions on ...
  const tooltips = new Map();
  const tipRegex =
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch;
  while ((tipMatch = tipRegex.exec(html)) !== null) {
    tooltips.set(tipMatch[1], tipMatch[2].trim());
  }

  const days = [];
  const tdRegex = /<td[^>]*class="ContributionCalendar-day"[^>]*>/g;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="([^"]+)"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);
    const idMatch = tag.match(/id="([^"]+)"/);

    if (!dateMatch) continue;
    const date = dateMatch[1];
    const level = levelMatch ? parseInt(levelMatch[1], 10) : 0;
    const id = idMatch ? idMatch[1] : "";
    const label = tooltips.get(id) || "";

    let count = 0;
    if (label) {
      const countMatch = label.match(/^(\d+)\s+contribution/i);
      if (countMatch) count = parseInt(countMatch[1], 10);
    } else if (level > 0) {
      count = level;
    }

    days.push({ date, level, count, label });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;
  for (const d of days) {
    if (d.count > 0 || d.level > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  // Current streak (allowing today to have 0 commits so far if yesterday was active)
  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const active = days[i].count > 0 || days[i].level > 0;
    if (i === days.length - 1 && !active) continue;
    if (active) currentStreak += 1;
    else break;
  }

  const computedTotal =
    totalContributions || days.reduce((sum, d) => sum + d.count, 0);

  return {
    totalContributions: computedTotal,
    activeDays,
    currentStreak,
    longestStreak,
    days,
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawUser = (searchParams.get("username") || "pranshulcse").trim();
  const username = /^[a-zA-Z0-9-]{1,39}$/.test(rawUser)
    ? rawUser
    : "pranshulcse";

  try {
    const [contribRes, userRes] = await Promise.all([
      fetch(`https://github.com/users/${username}/contributions`, {
        headers: {
          "User-Agent": "Pranshul-Portfolio-App",
          Accept: "text/html",
        },
        next: { revalidate: 1800 },
      }),
      fetch(`https://api.github.com/users/${username}`, {
        headers: {
          "User-Agent": "Pranshul-Portfolio-App",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 1800 },
      }).catch(() => null),
    ]);

    if (!contribRes.ok) {
      return NextResponse.json(
        { error: "Unable to fetch GitHub contributions." },
        { status: 502 }
      );
    }

    const html = await contribRes.text();
    const parsed = parseContributionsHtml(html);

    let profileStats = null;
    if (userRes && userRes.ok) {
      const userData = await userRes.json().catch(() => null);
      if (userData) {
        profileStats = {
          login: userData.login || username,
          publicRepos: userData.public_repos ?? 0,
          followers: userData.followers ?? 0,
          htmlUrl: userData.html_url || `https://github.com/${username}`,
        };
      }
    }

    return NextResponse.json({
      username: profileStats?.login || username,
      profileUrl: profileStats?.htmlUrl || `https://github.com/${username}`,
      publicRepos: profileStats?.publicRepos ?? null,
      followers: profileStats?.followers ?? null,
      ...parsed,
    });
  } catch (err) {
    console.error("[GET /api/github/contributions]", err);
    return NextResponse.json(
      { error: "Failed to load GitHub graph." },
      { status: 500 }
    );
  }
}
