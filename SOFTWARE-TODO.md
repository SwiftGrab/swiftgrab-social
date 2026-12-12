# Software wishes to add to the PC's NEXT_UPDATE.md (PC wasn't linked when noted)

## Refresh button in the add-on pop-up (asked 2026-11-12, NOT now - next update)
On Instagram / TikTok etc. the pop-up sometimes offers the wrong video or picture (an older
slide or the previous post after scrolling). Add a small "Refresh" button to the pop-up that
re-scans the page right now (current slide / the video that is playing / the post in view)
and rebuilds the list, without reloading the page. Keep the "Download this video/picture"
row on top after refreshing.
Files: extension/src/popup.* (button), content.js (rescan message -> slideFile/pageMedia again).

## Update pop-up when the window is opened later (noted 2026-11-25, next update)
If SwiftGrab is hidden in the tray when the daily update check finds a new version, only the tray
balloon shows; opening the window later shows just the blue link. Show the UpdateDialog the next
time the window is opened (once per version, unless "Skip this version"). ui/main_window.py check_updates/show_normal.
Seen with 1.9.14: 5 PCs got update.json, only 2 installer downloads after a day.

## Next update: contact email in the app -> support@getswiftgrab.com (asked 2026-12-08, NOT now)
Owner: change every email address shown in the software to support@getswiftgrab.com.
When the PC is linked: add as item 0r in NEXT_UPDATE.md, then grep the app, add-on and installer for
"@" addresses (e.g. salesswiftgrab@gmail.com) in app/ (About, Help, license/trial dialogs, error
messages, update dialog), extension/ (popup, options, manifest "author"/homepage), installer.iss
(AppContact / support info) and release_notes.txt, and replace them with support@getswiftgrab.com.

## Next update: update pop-up shows reliably (owner, 2026-12-11 – laptop never showed it for 1.9.16)
Causes in app/ui/main_window.py check_updates(): (1) automatic check only every 20 h
(updater.CHECK_EVERY_HOURS, saved last_update_check) – a PC that checked before a release waits up to
20 h; (2) when SwiftGrab starts hidden in the tray (start with Windows) the pop-up is skipped
("if not manual and not self.isVisible(): return"), only a tray balloon + status-bar link.
Fix: always check once ~20 s after start (ignore the 20 h rule at startup), recheck every 6 h; remember
a pending update and show the UpdateDialog the first time the main window is shown/restored
(showEvent / show_normal); keep the tray balloon.
