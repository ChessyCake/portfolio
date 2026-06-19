type GithubUser = {
  public_repos: number;
  followers: number;
};

type GithubRepo = {
  language: string | null;
};

const USERNAME = "chessycake";

export async function getGithubStats() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}`,
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch GitHub stats");
    }

    const data: GithubUser = await res.json();

    return {
      repos: data.public_repos,
      followers: data.followers,
    };
  } catch {
    return {
      repos: 0,
      followers: 0,
    };
  }
}

export async function getTopLanguage() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100`,
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch repos");
    }

    const repos: GithubRepo[] = await res.json();

    const count: Record<string, number> = {};

    repos.forEach((repo) => {
      if (!repo.language) return;

      count[repo.language] =
        (count[repo.language] || 0) + 1;
    });

    const topLanguage = Object.entries(count)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    return topLanguage ?? "Unknown";
  } catch {
    return "Unknown";
  }
}