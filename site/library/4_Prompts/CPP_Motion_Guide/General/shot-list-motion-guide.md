---
title: "🎥 Shot List to Motion Guide"
description: "Turn a shot list into a silent 1080p camera-move guide for AI video, using the cpp-motion-guide repo."
tags: ["prompt", "video", "storyboard", "camera", "claude"]
category: "CPP_Motion_Guide"
subcategory: "General"
upstream:
  match: similar
  repo: cth9191/cpp-motion-guide
  path: PROMPT.txt
  ref: 59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d
  checked: 2026-12-28
  license: MIT
---

# Shot List to Motion Guide

Run it inside a clone of [cth9191/cpp-motion-guide](https://github.com/cth9191/cpp-motion-guide).

````text
Turn my shot list into a silent 1080p motion guide using this repository.

Read README.md, films/starter/film.cpp and engine/scene.hpp. Detect my OS.
On Mac, check the tools with python3 mac_guide.py --check and use
python3 mac_guide.py for the commands below. Let it select Metal or CPU.
On Windows, run python doctor.py and use python guide.py.
If a tool is missing, tell me which one and link its setup step.

Use --new with a unique lowercase name. Edit only that new film folder.
Block the action with simple shapes and clear silhouettes. Set each camera
position, lens and move. Keep scale and screen direction consistent.
Use whole frames and check that the shots add up to the requested length.

Run the launcher with the film name and --info. Preview the hardest shot
with --shot N,
then render the full film. Inspect the start, middle and end of each shot
and both sides of every cut in the MP4. Fix unclear action and render again.

Return the MP4 path, shot timings, renderer, export time and replay command.
Keep authoring time separate from export time. Stop before any cloud job.

My idea, duration and shot list go here.
````

From [cth9191/cpp-motion-guide](https://github.com/cth9191/cpp-motion-guide).
