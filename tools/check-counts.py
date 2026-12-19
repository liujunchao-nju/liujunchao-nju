"""Run trusted sibling checkouts and verify the counts printed in this profile."""
import os
from pathlib import Path
import re
import subprocess
import sys

PROFILE = Path(__file__).resolve().parents[1]
PACKAGES = ("cn-legal-citation", "contract-review-checklist", "gutachten-cn", "legal-writing-samples")


def run(repo):
    if not (repo / "tests").is_dir():
        raise SystemExit(f"Missing checkout: {repo}")
    result = subprocess.run(
        [sys.executable, "-m", "pytest", "-q", "--color=no"],
        cwd=repo, capture_output=True, encoding="utf-8", errors="replace",
        env={**os.environ, "PYTHONUTF8": "1", "PYTEST_ADDOPTS": "", "PYTHONDONTWRITEBYTECODE": "1"},
    )
    final = result.stdout.strip().splitlines()[-1:] or [""]
    match = re.fullmatch(r"(\d+) passed(?:, \d+ warnings?)? in .+", final[0])
    if result.returncode or not match:
        print(result.stdout, result.stderr, file=sys.stderr)
        raise SystemExit(f"Incomplete tests for {repo.name}")
    return int(match[1])


def verify(readme, results):
    problems = []
    for name, count in results.items():
        rows = [line for line in readme.splitlines() if line.startswith("|") and f"[{name}]" in line]
        if len(rows) != 1 or f" · {count} 项 |" not in rows[0]:
            problems.append(f"{name} 需更新为 {count} 项")
    total = sum(results.values())
    if f"四个仓库共 {total} 项测试" not in readme:
        problems.append(f"总数需更新为 {total}")
    return problems


if __name__ == "__main__":
    parent = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else PROFILE.parent
    counts = {}
    for package in PACKAGES:
        counts[package] = run(parent / package)
        print(package, counts[package])
    problems = verify((PROFILE / "README.md").read_text(encoding="utf-8"), counts)
    if problems:
        raise SystemExit("\n".join(problems))
    print("主页数字与本次运行一致", sum(counts.values()))
