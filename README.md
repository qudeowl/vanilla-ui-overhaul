# Vanilla UI+

A redesigned main menu. Choose your own fonts, backgrounds, music and layout.

> Bug reports welcome via [Issues](https://github.com/qudeowl/vanilla-ui-overhaul/issues).

## Installation

**Automatic (Recommended)**

1. Download the installer from the [latest release](https://github.com/qudeowl/vanilla-ui-overhaul/releases/latest)
   - **Windows:** `install_update_uninstall_vanilla_ui.bat`, then run it
   - **Linux:** `install_update_uninstall_vanilla_ui.sh`, then run `bash install_update_uninstall_vanilla_ui.sh` in a terminal
2. Select your preferred setup when prompted
3. The script finds your GMod folder automatically and installs the files
4. Launch Garry's Mod

> Make sure the game is closed before running the installer.

> Already installed? Run the installer again and pick **2. Update**. Your settings and files stay.

> Menu not responding with Live Background on? Close the game and launch it again, it should turn itself off. If it doesn't, open the console and type `vuo_livebg_off`. If the console doesn't open, add `-console` to the game's launch options in Steam.

**Linux**

Linux support is still experimental. If the menu doesn't load properly (for example, the top bar buttons have no labels), this setup has worked for our testers:

1. In Steam, open Garry's Mod **Properties > Betas** and select the `x86-64` branch
2. Open **Properties > Compatibility**, enable **Force the use of a specific Steam Play compatibility tool** and select **Proton Experimental**
3. Install Vanilla UI+ with the **Standard** method, as the Addons Folder method may not load every interface file

The Linux installer can also run without menus:

| Command | Action |
|---|---|
| `bash install_update_uninstall_vanilla_ui.sh -a` | Install (Standard) |
| `bash install_update_uninstall_vanilla_ui.sh -A` | Install (Addons Folder) |
| `bash install_update_uninstall_vanilla_ui.sh -U -a` | Update (Standard) |
| `bash install_update_uninstall_vanilla_ui.sh -U -A` | Update (Addons Folder) |
| `bash install_update_uninstall_vanilla_ui.sh -r` | Uninstall |

If your Garry's Mod folder isn't found automatically, set `GMOD_DIR` to it, for example `GMOD_DIR=~/path/to/garrysmod bash install_update_uninstall_vanilla_ui.sh -a`.

**Manual**

1. Download the zip from the [latest release](https://github.com/qudeowl/vanilla-ui-overhaul/releases/latest)
2. Extract and drop the `garrysmod` folder into `...\Steam\steamapps\common\GarrysMod` (on Linux usually `~/.local/share/Steam/steamapps/common/GarrysMod`)
> You're ready.

**Manual (Alternative)**
1. Download the zip from the [latest release](https://github.com/qudeowl/vanilla-ui-overhaul/releases/latest)
2. Extract and drop the `garrysmod` folder into `...\Steam\steamapps\common\GarrysMod\garrysmod\addons`
3. For the startup screen, move `addons\garrysmod\addons\Vanilla_UI_StartupScreen` to `...\garrysmod\addons` and `addons\garrysmod\workshop` to `...\garrysmod`
> The alternative installation method avoids modifying game files and reduces issues caused by official updates. However, some interface elements may be unavailable or may not work as expected, as they may be ignored by the game.

## Uninstall

**Automatic (Recommended)**

1. Run the .bat (or the .sh on Linux)
2. Select **3. Uninstall (Reset To Default)**
3. Verify game files on Steam
> You'll be asked whether to keep your settings and the files you added yourself. On Linux, `-r` keeps them.

**Manual**

1. Verify game files on Steam
2. Delete `...\garrysmod\addons\Vanilla_UI_StartupScreen` and `...\garrysmod\workshop\materials\console`
3. If you installed v1.0, also delete `spawnmenu_theme.lua` from `...\garrysmod\lua\autorun\client` if it exists
4. Delete `vuo_livebg.lua` from `...\garrysmod\lua\autorun`

**Manual (Alternative)**

1. Go to `...\Steam\steamapps\common\GarrysMod\garrysmod\addons`
2. Delete the `garrysmod` and `Vanilla_UI_StartupScreen` folders
3. Delete `...\garrysmod\workshop\materials\console`
> Follow alternative steps only if you installed the mod using the alternative installation method.

## Support
**Vanilla UI+** is free and always will be. If you enjoy it, you can [support me here](https://buymeacoffee.com/qudeowl). Thank you!

## Credits
I designed this mod myself. AI was only used to help with the code, and I tested it together with my friends.
Thanks to everyone who has been part of this mod's journey.

[*][Portal](https://store.steampowered.com/bundle/234/Portal_Bundle/), [Dark Main Menu](https://steamcommunity.com/sharedfiles/filedetails/?id=3599195211), [Theme Engine](https://steamcommunity.com/id/voidcubes/myworkshopfiles/?p=1&numperpage=30) - Inspiration
[*][Tiddie](https://steamcommunity.com/sharedfiles/filedetails/?id=942687142) - Linux Setup & Testing
[*][lipis](https://github.com/lipis/flag-icons) - Flag icons
[*][Qude](https://steamcommunity.com/id/qudeowl/myworkshopfiles/?p=1&numperpage=30) - Making
