---
title: "A Little Motion Goes a Long Way in .NET MAUI"
link: https://tonyedwardspz.co.uk/blog/maui-dot-motion-from-horus-studio/
description: "Tony Edwards looks at Horus Studio's Dot Motion BorderBeam through a UX lens—when a travelling gradient helps hierarchy and feedback, and when it just adds noise. He also shares DotMotion Lab, a .NET 11 MAUI sample for tuning palettes, motion, and glow against a live preview."
date: 2026-12-09
author: tonyedwardspz
contentType: article
---

From [tonyedwardspz.co.uk](https://tonyedwardspz.co.uk/), the latest post is less a packaging guide and more a design take on Horus Studio's Dot Motion. Tony focuses on BorderBeam—the travelling gradient (with optional inner and outer glow) that attaches to controls you already have—and asks where that movement actually makes an app easier to use.

His argument is that motion earns its keep when it marks hierarchy or state at the right moment: the next step in a workflow, a card with new content, or an action that's busy generating a response. BorderBeam separates attaching the effect, showing the light, and running the animation, so those pieces can bind to app state instead of glowing forever. He also calls out press brightening on buttons, a stationary full outline on focused inputs (movement pauses while editing), and the need for restraint—plus respect for system reduced-motion settings—so the UI doesn't turn into a contest for attention.

Because the library uses attached properties, native buttons and entries keep their usual behaviour while you try the feedback. To experiment, Tony published [DotMotion Lab](https://github.com/tonyedwardspz/dot-motion-demo), a small .NET 11 MAUI sample for comparing palettes, beam length, and glow, with copyable XAML once you like a combination. Worth a read if you're adopting BorderBeam and want a clear take on *when* to turn it on, not only how.
