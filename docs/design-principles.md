# Design principles

## 1. Shared language, not identical pages
Foundation standardizes semantic meaning, interaction quality, accessibility, and visual rhythm. Each product retains its own information architecture, content model, and brand expression.

## 2. Semantic tokens are the public API
Reusable UI consumes semantic tokens only. Primitive colors and raw dimensions belong to token/theme definitions. A color that happens to match another role is not interchangeable with it.

## 3. Hierarchy before decoration
Use typography, spacing, alignment, grouping, and surface tone to explain structure. Borders, shadows, gradients, and motion require an explicit communication purpose.

## 4. Density is intentional
Projects choose compact, comfortable, or spacious density at the theme boundary. The default expressive showcase uses comfortable density: 40px-class controls, generous but efficient 12–20px grouping gaps, and readable content measures. Components must not independently invent heights and spacing.

## 5. Expression is a controlled axis
Expressive means a distinctive accent, richer but restrained surface contrast, tactile control feedback, and a few intentional feature moments. It does not mean gradients on every surface, excessive rounding, glow, or animation everywhere. Reserve warm/coral and lilac accents for meaningful secondary emphasis.

## 6. Behavior is not a styling problem
Complex widgets use maintained accessible primitives. Foundation components own visual language and stable APIs; primitives own keyboard, focus, and interaction mechanics.

## 7. Theme axes are orthogonal
Light/dark, density, and expression are separate decisions. A project can be dark and compact without inheriting a different brand identity.

## 8. Preserve product context
Do not flatten a map, editorial lesson, media editor, or DIY workflow into the same dashboard template. Shared patterns are opt-in and must fit the task. The expressive showcase is a component/pattern reference, not a mandatory product shell.

## 9. Motion communicates state
Use motion for continuity, confirmation, hierarchy, and spatial relationships. Prefer short transitions and clear pressed/selected states; respect reduced-motion preferences.

## 10. Evidence over assertion
A source change is not a verified visual change. Record build, automated tests, screenshot review, accessibility review, and deployment independently.
