# ANTAR — Releases & Showcase

Official public showcase site and cross-platform NativeAOT binary releases for **ANTAR**, a fast, local-first diff, merge, and synchronization workbench built with C#, .NET 10, and [CushtyUI](https://github.com/Geevo/CushtyUI).

- **Website & Downloads:** https://lnreddy-labs.github.io/antar-releases/
- **Releases & Checksums:** https://github.com/lnreddy-labs/antar-releases/releases
- **Issue Tracker:** https://github.com/lnreddy-labs/antar-releases/issues
- **Third-Party Notices:** [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)

## Supported Platforms

| Platform | Architecture | Package |
|---|---|---|
| Linux (Ubuntu 22.04+ / Debian / Fedora) | `x86_64` | `.deb`, portable `.tar.gz` |
| Windows (10 / 11) | `x86_64` | `.msi`, portable `.zip` |
| macOS (12+) | `arm64` (Apple Silicon) & `x86_64` (Intel) | `ANTAR.app` / `.dmg` |

All binaries are self-contained NativeAOT executables — no .NET runtime installation is required.

## Verify Downloads (SHA-256)

Every release includes `SHA256SUMS.txt`.

```bash
# Linux / macOS
sha256sum -c SHA256SUMS.txt --ignore-missing
```

```powershell
# Windows (PowerShell)
Get-FileHash .\antar-*-win-x64.zip -Algorithm SHA256
```

## Configure as Git Diff & Merge Tool

```bash
antar --print-git-config
```

Or configure `~/.gitconfig` directly:

```bash
git config --global diff.tool antar
git config --global difftool.prompt false
git config --global difftool.antar.cmd 'antar --difftool --wait --left "$LOCAL" --right "$REMOTE"'

git config --global merge.tool antar
git config --global mergetool.antar.cmd 'antar --mergetool --wait --base "$BASE" --left "$LOCAL" --right "$REMOTE" --output "$MERGED"'
git config --global mergetool.antar.trustExitCode true
```

## Privacy & Safety

- Local-first: zero telemetry and zero mandatory network access.
- Safe synchronization: dry-run default, explicit opt-in deletions, timestamped backups, atomic temp-file writes, and manifest-based rollback.

> This repository hosts the public showcase site, release binaries, and issue tracker for ANTAR. Source code is maintained privately.
