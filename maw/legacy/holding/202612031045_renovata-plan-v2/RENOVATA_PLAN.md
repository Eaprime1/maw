# RENOVATA — Laptop Restructure Plan (v2)
Anchor: 202610230000, drafted from the cloud container. The laptop has not been observed yet.
Status: 1/3 PLANK (structure forming). Tools that go with it live in `renovata/` next to this file.

## Working agreements
1. **Prefer moving over copying** when source and destination share a filesystem, because a rename keeps the inode. Every move writes a ledger line (see Identity below).
2. **Copy when moving would break something**: git repos, anything another program still reads, and cross-device transfers where a rollback matters. These go in the ledger as copies.
3. **Duplicates are gathered, not removed.** They move to `95_DUPLICATES/` with a pointer to the kept copy.
4. **Dry run first.** Each script shows what it would do; `--apply` / `--go` does it.
5. **Git repos stay whole.** Move or clone the repo directory as one unit.
6. **Agents index; Eric classifies.** Sorting documents into suits and planks is Eric's call.
7. **When something is unclear or missing, pause and ask.** A short question is cheaper than a reorganization to undo.

## Identity: what carries over a move
- **Local file, same filesystem:** a rename keeps the inode. Inodes only mean something inside one filesystem and can be reused later, so the ledger pairs inode with sha256 and path.
- **Local file, across filesystems** (e.g. external drive): copy+delete, new inode. The ledger records both; the hash proves the content is the same.
- **Google Drive:** moving *inside* Drive keeps the fileId and the revision history. Downloading creates a new local file; Google-native docs export as current content only.
  - For documents whose history matters, prefer reorganizing inside Drive first, then mirroring down.
  - Where that is not practical, write a sidecar (`<name>.drivemeta.json`) at export time: fileId, name, modifiedTime, webViewLink, and the revision list. Check on one document first that the API returns the revisions we expect.
- **Ledger:** `99_MANIFESTS/ledger.jsonl`, one line per file: old path, new path, inode before/after, sha256, size, mtime, optional `drive_id`. Moves go through `renovata/ledger_mv.py`; the ledger also makes a reversal possible.

## Structure oversight: propose, review, approve or adjust
The tree is a best guess in places, so it is held in `renovata/structure.json`, where each node is marked `proposed`, `approved` or `declined`, and `firm` or `guess`.

Three routes, same file:
- **Create:** `structure_gate.py approve --all-firm`, then `apply --go`. Creates only approved folders.
- **Approve:** open the structure as a pull request in a private repo (e.g. `eaprime1/the`). The PR diff shows each proposed folder. Merging is the approval; a CI/agent step can run `apply` afterwards.
- **Adjust:** edit the JSON (rename a path, change a note, flip a status) or leave PR review comments; re-run `plan`. Nothing is created until a node is approved.

Existing options worth trying before building more: a GitHub PR with Claude Code or OpenCode reading review comments (both have GitHub integrations; verify current setup steps), or a plan/apply tool such as Terraform's local-directory workflow if a heavier tool is welcome. The two scripts here are a small stdlib-only version of the same plan→review→apply shape.

```
python3 renovata/structure_gate.py plan                # tree with [ ] [x] [-] and ?guess
python3 renovata/structure_gate.py approve 00_INTAKE 10_REPOS
python3 renovata/structure_gate.py apply               # dry run
python3 renovata/structure_gate.py apply --go
```

## Vocabulary held open (not encoded in folder names yet)
Eric's description so far: **seed**, **sap**, and **seap** (the tears of Willow's witness); their **synergy becomes germ**, which sits **within the Mandelbrot seed**: the **germ of Mandelbrot**. The plank system already has "work/germ" at 1/3. Open questions: is the germ a lifecycle stage inside 02_DIAMOND, a document type, or its own place? Which document defines it (so we can quote rather than infer)? Until that is clear, `02_DIAMOND` stays a proposed node with a note.

---
# PART A: Antigravity tasks

## Phase 0: Backup and decisions (Eric)
- Back up `~/Documents ~/Downloads ~/Desktop` and project folders to an external drive. Moves are less reversible than copies, so this is the safety net; the ledger is the second one.
- Review `structure.json` with `plan`; adjust or approve.
- Check space: `df -h ~`.

## Phase 1: Read-only inventory
Antigravity prompt:
> Read-only task: please leave every file where it is. Build an inventory of this laptop's project content. Search `~`, skipping `node_modules`, `.cache`, Trash, `snap`, and system dirs. Report: (1) git repos with remote URL, branch, clean/dirty, unpushed commits, last commit date; (2) folders over 100 MB; (3) document files (md, txt, json, pdf, docx, odt) grouped by top-level folder with counts; (4) files whose names or first lines mention THE, UNEXUS, Of Aces, Carbonite, Primoris, Navigo, MOAV, FOAH, PRIMA, Spade, Diamond, Heart, Club, seed, sap, seap, germ, Mandelbrot; (5) Claude Code state: `~/.claude/` contents and `~/.claude/projects/*` with transcript counts and newest mtime; (6) Antigravity config location; (7) the startup-script findings from Part C. Write to `~/THE/99_MANIFESTS/inventory_<YYYYMMDDHHMM>.md`.

## Phase 2: Scaffold
Run the structure gate for approved nodes. Copy this plan and `renovata/` into `99_MANIFESTS/`.

## Phase 3: Consolidate (move where possible)
For each source Eric approves from the inventory: `ledger_mv.py SRC DEST` as a dry run, then `--apply`. Repos are cloned or moved whole. Then produce a duplicates report (same sha256, different paths) and move the extra copies into `95_DUPLICATES/`, with a `KEPT_AT.txt` pointer. Eric picks the kept copy when the choice is not obvious.

## Phase 4: Cloud sources
- Drive THE/UNEXUS tree: reorganize in Drive where history matters; otherwise `rclone` or Drive sync into `00_INTAKE/from_drive/` plus sidecars.
- GitHub: `gh auth login` (interactive), then clone `eaprime1/*` into `10_REPOS/`.
- Claude.ai exports: Eric downloads and drops them into `00_INTAKE/from_other/claude_export/`.

## Phase 5: Sort (Eric leads)
Agent proposes a suit/plank candidate per document with its reason; Eric accepts or changes; moves go through the ledger. Only ♠️ items are treated as final.

## Phase 6: Retire the old layout
After Eric confirms Phases 3-5, old locations that are now empty can be tidied. A final ledger check compares hashes against the manifest.

---
# PART B: Claude Code

## B1. Finding the conversation we were in
```
ls -lt ~/.claude/projects/*/ | head
claude --resume
```
Sessions are keyed to the directory they ran in. After content moves, `--resume` from the new folder will not list the old session. Options: resume from the old directory to read where we stopped and carry a summary forward, or copy the transcript folder to the encoded new path (slashes become dashes).

## B2. Setup check
- [ ] `claude --version`, logged in (`/status`)
- [ ] `~/THE/CLAUDE.md`, short (about 60 lines): who Eric is, suit/plank vocabulary, the working agreements above, "say when content is not visible"
- [ ] `~/THE/.claude/settings.json` limits bulk reads of `00_INTAKE/**` and `node_modules`, and asks before `rm -rf` or force pushes
- [ ] `gh auth status` and git identity
- [ ] One writer per folder at a time (Antigravity or Claude Code)

## B3. Usage habits
Start in the narrowest folder; `/clear` between unrelated tasks; `/compact` when a session drifts; point at the manifest or inventory instead of the whole intake; use the lighter model for mechanical work and the stronger one for classification and design; use scripts rather than agent fan-out for moving files; end each session with a short `99_MANIFESTS/session_<timestamp>.md` (done / next / open).

## B4. Eric-only steps
Backup media, Antigravity sign-in, `gh auth login`, Drive consent screens, Claude data export, suit/plank decisions, approving `--apply` / `--go`.

---
# PART C: Startup scripts and Bluetooth

An early startup script changed system settings (Bluetooth and other options) to lower system demand. Looking first, changing second.

**1. Find the script (read-only)**
```
grep -nEi 'bluetooth|rfkill|systemctl|gsettings|powertop|tlp|nmcli|modprobe|xset|brightness' \
  ~/.bashrc ~/.bash_profile ~/.profile ~/.zshrc ~/.zprofile 2>/dev/null
ls ~/.config/autostart ~/.config/systemd/user ~/bin ~/scripts 2>/dev/null
crontab -l 2>/dev/null; ls /etc/profile.d /etc/modprobe.d
grep -rEil 'bluetooth|rfkill' ~/ --include='*.sh' 2>/dev/null | head
```
**2. See what state Bluetooth is in**
```
rfkill list
systemctl is-enabled bluetooth; systemctl is-active bluetooth
lsmod | grep -E 'btusb|bluetooth'
grep -r 'btusb\|bluetooth' /etc/modprobe.d/
grep -n AutoEnable /etc/bluetooth/main.conf
```
**3. Bring it back (each line only if step 2 shows that cause)**
```
rfkill unblock bluetooth                # soft-blocked
sudo systemctl unmask bluetooth         # if masked
sudo systemctl enable --now bluetooth   # service disabled or stopped
bluetoothctl power on
# if a modprobe file blacklists btusb: remove that line, then: sudo modprobe btusb
```
**4. Other settings** the script touched (power profile, Wi-Fi power save, GNOME settings via `gsettings`): list them from the script, then reverse each one; `gsettings reset` restores GNOME keys to defaults.

**5. A gentler shape going forward:** keep the low-demand settings in a script that runs only when asked (`lowpower on` / `lowpower off`), saves the previous values to a file, and restores from it. Opening a terminal then stays side-effect free.

---
# PART D: A plainer terminal
Ubuntu's usual default is **GNOME Terminal**, so it may already be installed. Check: `which gnome-terminal xterm konsole`. What is open now? `echo $TERM_PROGRAM; ps -o comm= -p $(ps -o ppid= -p $$)`.
- **GNOME Terminal** (closest to "just a terminal"): `sudo apt install gnome-terminal`; set as default with `sudo update-alternatives --config x-terminal-emulator`.
- **xterm**: the plainest option, minimal features.
- **Konsole**: familiar layout, more options in menus.
A short note on what feels off about the current one (tabs, fonts, colours, an AI panel, startup time) would help choose.

---
# First three actions
1. Eric: look at `structure_gate.py plan`, adjust, approve what feels settled.
2. Eric: Phase 0 backup.
3. Antigravity: Phase 1 inventory (it also covers the startup-script search). Bring the inventory back here.
