# vantachile personal portfolio & derivatives terminal

this is the open-access source code and design foundation for vantachile, built to push the creative and technical limits of fintech-meets-cyberpunk interfaces. the project blends high-density terminal ux, layered visuals, and real system mechanics to give builders and designers a real starting point for their own portfolio.

a lot of time, scrapped ideas, rewrites, and late-night debugging went into this repository so people who want to craft their own portfolio design do not have to start from a blank screen.

⭐ show some love
if you find this project useful, inspiring, or just cool, please consider giving it a star on github!
your support helps keep this open for new creators. thank you! 🙏

🧠 concept & structure
the visual foundation of aethelgrid is built around a three-phase layering system:

the background phase
a dynamic, dark-mode terminal canvas rendered with modern web primitives, serving as the structural foundation of the interface.

the main website phase
this layer contains the core content — order books, black-box forge controls, syndicate ops, wallet views, and case-study sections. structurally clean and sharp so telemetry and motion can breathe.

the fluid animation layer (above all)
a real-time interactive overlay using blend modes, haptic hooks, and synthesized web audio feedback that responds to user input with depth and precision.

🪟 "window" effect
throughout the layout, intentional cut-out panels and bottom-sheet drawers let underlying telemetry and motion bleed through, creating a surreal, high-craft terminal feel.

⚙️ tech stack
framework: react + vite (telegram mini app ready)
backend & bot: python, fastapi, sqlalchemy 2.0 async, aiosqlite (wal mode), aiogram 3.x
animation & audio: gsap / motion transitions, web audio api synthesizer
styling: tailwind css / css modules
payments & auth: telegram stars (xtr), xrocket pay api (usdt/ton), hmac-sha256 initdata verification
hosting: vercel / render / termux / sqlite local persistence

📸 assets & privacy notice
client-specific visuals, production keys, and private wallet data are omitted or replaced to respect security and privacy.
do not reuse private credentials or branding without permission.

📄 license & attribution
this project is open access for learning, remixing, and portfolio building under attribution.

if you use this code, design, or parts of it in your portfolio, credit is required:
"original concept and development by vantachile"

you are welcome to fork, rebrand, study, and build upon this project for your own portfolio, but do not strip attribution or claim the original work as solely yours.

📬 contact
💬 telegram: @vantachile
🪪 handle: @vantachile

thank you for checking out aethelgrid. i hope this repository helps you build a sharper portfolio and your own creative work

the site is hosted on github pages

i push to the main branch then github actions builds the project and publishes it

if something breaks the actions tab shows where

## say hi

if you want a site or just want to talk write me on telegram @vantachile
