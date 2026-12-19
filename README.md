# NFS Most Wanted (2005) Save Editor

Free save editor for **Need for Speed: Most Wanted (2005)** that runs in your browser. It opens PC career saves and `.zip` backups from [Most Wanted Revived](https://nfsrevived.com/mw). Your save is read and written on your own computer and is never uploaded.

- **Open the editor:** [nfsmw.divon.eu](https://nfsmw.divon.eu/)
- **Windows program and offline copy:** [latest release](https://github.com/Starladdey/nfsmw-save-editor/releases/latest)
- **Guides:** [nfsmw.divon.eu/guides/](https://nfsmw.divon.eu/guides/)

![NFS Most Wanted Save Editor with a career save open](assets/web.png)

## Features
- **Blacklist**
  - Jump to any rank from #15 Sonny to #1 Razor. Races, milestones, car unlocks and shop parts of the beaten rivals are filled in.
  - Meet the current rival's requirements in one click, or open single races and challenges.
  - *Apply 100% Career* beats everyone up to Razor. The final race is left for you: a save where it is marked as won gets stuck on the loading screen.
- **Career garage (up to 25 cars)**
  - Add any of 77 cars: 38 regular, the 15 Blacklist rivals' cars with their kits and vinyls, and 24 special editions (Black Edition, bonus cars, the Castrol Ford GT, the prologue M3 GTR).
  - Pick the car you drive, even if its model is still locked at your rank.
  - Upgrade levels and Junkman parts per car, within the limits of each model.
  - Body kits, spoilers, rims, hoods, paint, vinyls and tuning setups.
  - Bounty, heat and impound strikes of each car.
- **Money, bounty and profile**
  - Set cash and total bounty, rename the profile (up to 7 letters or digits).
  - Open all shop parts and all Quick Race events.
- **Move things between saves**
  - Export a car or the whole career as `.json` and import it into another profile.
- **Safe to try**
  - Undo any change (Ctrl+Z) and see a list of everything that changed before you download.
  - All checksums the game verifies are recalculated on download.

## How to Use
**PC game**
1. Close the game. Press `Win + R` and paste `%USERPROFILE%\Documents\NFS Most Wanted`.
2. Open the folder of your profile and drop the file inside it (same name, no extension) on the editor.
3. Make your changes, download the save and put it back in the same folder under the same name.

**Most Wanted Revived (browser version)**
1. On [nfsrevived.com/mw](https://nfsrevived.com/mw) open Saves, then Profiles, and download a backup.
2. Open the `.zip` in the editor, make your changes and download the edited `.zip`.
3. Restore it on the same Saves page.

Keep a copy of the original save, or tick **Auto .bak** in the top bar.

## Guides
- [Save file for any Blacklist rank](https://nfsmw.divon.eu/guides/nfsmw-save-file-any-blacklist/)
- [Save file location and load problems](https://nfsmw.divon.eu/guides/nfsmw-save-file-location/)
- [Saves and cheats in the browser version](https://nfsmw.divon.eu/guides/nfsmw-browser-save-editor/)
- [Pink slips: which marker has the car](https://nfsmw.divon.eu/guides/nfsmw-pink-slips/)
- [All cars and the M3 GTR in career](https://nfsmw.divon.eu/guides/nfsmw-unlock-all-cars-m3-gtr/)
- [Junkman parts for every upgrade](https://nfsmw.divon.eu/guides/nfsmw-junkman-parts/)
- [100% save with your own profile](https://nfsmw.divon.eu/guides/nfsmw-100-percent-save/)
- [Money and bounty](https://nfsmw.divon.eu/guides/nfsmw-money-and-bounty/)
- [Underground 2, Most Wanted or Carbon save?](https://nfsmw.divon.eu/guides/need-for-speed-save-editors/)

## Other Games
- Carbon: [nfsc.divon.eu](https://nfsc.divon.eu/) ([repository](https://github.com/Starladdey/nfsc-save-editor))
- Underground 2: [nfsu2.divon.eu](https://nfsu2.divon.eu/) ([repository](https://github.com/Starladdey/nfsu2-save-editor))

## Not Supported
PS2, Xbox and GameCube saves, Most Wanted (2012), and Challenge Series progress. Police and traffic cars can't be added: the game has no garage data for them.

## Install or Use Offline
From the [latest release](https://github.com/Starladdey/nfsmw-save-editor/releases/latest):
- **`.exe`** for Windows 10 and 11, no installation. It lists the saves of the installed game, saves straight into the game folder and keeps the replaced file in `Documents\NFS Most Wanted Backups`. It is not signed, so Windows may ask before the first start: More info, Run anyway.
- **`.zip`**: unpack it and open `index.html` in a browser.

Or install the website as an app. Open [nfsmw.divon.eu](https://nfsmw.divon.eu/) in Chrome or Edge and press the install icon in the address bar, on a phone choose Install or Add to Home Screen. After the first visit it also works without internet.

## Running Locally
Clone this repository and serve the folder with any static server, for example `python -m http.server 8000`, then open `http://localhost:8000`. `index.html` also opens straight from disk, but the demo save and the links to the guides need a server.

## Feedback
Found a bug or miss a feature? [Open an issue](https://github.com/Starladdey/nfsmw-save-editor/issues) or write to info@divon.eu. For a save that doesn't open, say which version of the game it comes from.

## Credits
- [MW-Save-Editor](https://github.com/eatincrispies/MW-Save-Editor) by eatincrispies (MIT): save layout, car catalog, part, paint and vinyl lists, race and rival tables, Blacklist rules.

<details>
<summary>License of MW-Save-Editor</summary>

```
MIT License

Copyright (c) 2026 eatincrispies

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

The editor itself is under the [MIT License](LICENSE).

Unofficial, non-commercial fan project. Not affiliated with or endorsed by Electronic Arts. Need for Speed is a trademark of Electronic Arts.
