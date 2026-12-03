---
"@khanacademy/perseus-core": patch
---

Fixed a bug where graded group widgets that lacked an `images` option failed to parse. The Renderer parser already defaulted `images` to an empty object if it was missing. Now we do the same for graded groups.
