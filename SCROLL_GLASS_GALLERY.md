# Cinematic glass / film gallery

The project detail gallery now uses a reversible scroll-driven sequence on desktop:

- The screenshot viewport begins covered by an irregular triangulated glass pane with radial fracture lines.
- Scrolling through the pinned gallery breaks the pane into individually animated 3D glass fragments. Hundreds of fine particles follow the impact, while bright shard edges catch the scene lighting.
- The screenshots travel as one continuous horizontal film strip with dark rails, perforations, depth, and perspective.
- The scene is driven by the same ScrollTrigger progress as the gallery, so scrolling upward restores the pane and brings every fragment back to its original position.
- Once the last frame reaches the end, the pin releases and normal page scrolling continues.

The feature is shared by every project detail page through `ProjectImages`. The existing `three` dependency is used; no additional package is required. Touch layouts keep the native horizontal swipe gallery, and the WebGL scene is disabled for small screens and reduced-motion preferences.
