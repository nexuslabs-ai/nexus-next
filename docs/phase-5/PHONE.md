# Real-iPhone acceptance record

Status: **awaiting the user's actual-device report**. No real-phone pass is claimed.

The available tool inventory did not expose an attached-device browser. Local
`idevice_id -l` reported `ERROR: Unable to retrieve device list!`; `xcrun devicectl
list devices` was unavailable in the installed developer tools. The user confirmed
an iPhone is available and was given the following check on 11 December 2026.
They then said, “will check later and confirm.” This acceptance check is explicitly
deferred by the user; all independent implementation/validation continues.

Open `http://192.168.29.66:4312/#pipeline-settings` in Safari on the same local
network as the Mac. The production preview listens on the LAN for this check;
it is not published or deployed. The address may change with the Mac's network.

1. Tap Edit settings, then Pipeline name and Destination.
2. Record whether field tap zooms and whether each focused field stays above the
   keyboard. Record the iPhone model and iOS version.
3. Scroll with the keyboard present and the browser chrome changing. Record
   whether Dialog height stays steady and whether both fields/actions remain usable.
4. Repeat with Larger text enabled. Test both modes if possible.

Required report fields are not yet populated: model, iOS/Safari version, tap zoom,
focused-field visibility, scrolling stability and enlarged-text outcome. If the
result exposes a usability defect, fix it in this checkout within the approved
policy or obtain a separate decision before changing source sizes/environment rules.

The fresh 390px Chromium and 200% preference captures are desktop evidence only.
Source field text remains 13/14/15px; no viewport zoom restriction, browser sniff,
OS media query or 16px repair has been added.
