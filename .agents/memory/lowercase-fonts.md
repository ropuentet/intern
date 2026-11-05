---
name: lowercase-only ui and fonts
description: intern's all-lowercase rule and which display fonts break it
---
The whole ui must render in lowercase, including display/pixel fonts.
**Why:** the user explicitly asked for everything in lowercase; Silkscreen (pixel font) only has uppercase glyphs and rendered caps.
**How to apply:** any display font swap must have real lowercase glyphs (currently Pixelify Sans). Never use text-transform: uppercase.
