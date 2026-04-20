# ❄️ Remotion Endcard for VTuber "Himuro Utsuro"

This project is a Remotion-based video generation project for creating clip shorts endcards and transitions, specifically designed for VTuber "Himuro Utsuro". 

## 🌟 Project Concept

- **Theme**: Ice and snow motifs tailored to the world of VTuber "Himuro Utsuro".
- **Atmosphere**: Pastel colors, pop, and "cute" design.
- **Key Colors**:
  - Alice Blue (`#F0F8FF`)
  - Snow White (`#FAFDFF`)

## 📁 Project Structure

- `end-scene/`: The main Remotion project for generating the endcard video.
- `logo-transition/`: The Remotion project for generating the logo transition video.
- `resouce/`: Image assets including logos, backgrounds, and snowflakes.

## 🎬 Animation Timeline (Total: 150 Frames / 30fps)

* **0 ~ 25f:** Transition
* **25 ~ 35f:** End screen appears (Background, Logo, and Search Box)
* **35 ~ 110f:** Search typing & subtle logo bouncing
* **110 ~ 130f:** Search button click (recoil effect)
* **130 ~ 150f:** Outro (Static/Fade)

## ✨ Detailed Elements

### ① Transition: Snow Crystal Wipe
- **Visuals**: Illustrated snow crystals (white with Alice Blue pastel borders).
- **Animation**: Snow crystals wipe diagonally from the top-left to the bottom-right, eventually filling the entire screen with Snow White (`#FAFDFF`).
- **Physics**: Stiffness: 80 / Damping: 40 / Mass: 5

### ② Background: Halftone Zoom
- **Visuals**: Bust-up image of Utsuro with a halftone dot effect (Contrast: 200%, Brightness: 150%, Grayscale: 100%).
- **Animation**: Smoothly scales up from 1.0 to 1.1 over the duration to create a sense of depth.

### ③ Channel Logo: "Pop" Bounce
- **Visuals**: The channel logo (Japanese or English) jumps in from the bottom of the screen.
- **Animation**: Utilizes a highly rigid spring effect with a "Squash & Stretch" bounce for a comfortable motion.
- **Physics**: Stiffness: 250 / Damping: 15 / Mass: 1

### ④ Search Animation: Typing & Click Recoil
- **Visuals**: Search box displaying "氷室うつろ" (or "Himuro Utsuro") being typed out.
- **Animation**: Frost-fade entrance. The cursor moves to the search button and creates a sharp recoil effect upon clicking.
- **Physics (Entrance)**: Stiffness: 120 / Damping: 20 / Mass: 1
- **Physics (Click)**: Stiffness: 400 / Damping: 30 / Mass: 0.5

## 🎨 Branding Color Palette

* **Base:** `#0A192F` (Deep Navy / Deep Ice)
* **Main:** `#E0F7FA` (Ice Highlight / Halftone dot color)
* **Accent:** `#B2EBF2` (Search box border / Glow effect)

## 🎥 Output Requirements

- **Codec**: ProRes (Preferably ProRes 4444 to support Alpha Channel)
- **Pixel Format**: yuva420p (Must support Alpha channel)
- **Extension**: `.mov`
