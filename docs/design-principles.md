# Design principles

## 1. Shared language, not identical pages
Foundation standardizes semantic meaning, interaction quality, accessibility, and visual rhythm. Each product retains its own information architecture, content model, and brand expression.

## 2. Semantic tokens are the public API
Reusable UI consumes semantic tokens only. Primitive colors and raw dimensions belong to token/theme definitions. A color that happens to match another role is not interchangeable with it.

## 3. Hierarchy before decoration
Use typography, spacing, alignment, grouping, and surface tone to explain structure. Borders, shadows, gradients, and motion require an explicit communication purpose.

## 4. Density is intentional
Projects choose compact, comfortable, or spacious density at the theme boundary. Components must not independently invent heights and spacing.

## 5. Behavior is not a styling problem
Complex widgets use maintained accessible primitives. Foundation components own visual language and stable APIs; primitives own keyboard, focus, and interaction mechanics.

## 6. Theme axes are orthogonal
Light/dark, density, and expression are separate decisions. A project can be dark and compact without inheriting a different brand identity.

## 7. Preserve product context
Do not flatten a map, editorial lesson, media editor, or DIY workflow into the same dashboard template. Shared patterns are opt-in and must fit the task.

## 8. Evidence over assertion
A source change is not a verified visual change. Record build, automated tests, screenshot review, accessibility review, and deployment independently.
