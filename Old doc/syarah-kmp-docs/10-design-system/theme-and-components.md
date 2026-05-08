# Syarah KMP — Design System

> The visual identity and component architecture of the Syarah mobile app.

## Theme Architecture

The app uses **Material 3** (Material Design 3) for theming, implemented via Compose Multiplatform's `MaterialTheme` in `AppMaterialTheme`.

### Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Brand Blue** | `#0D0DB5` | Onboarding backgrounds, primary actions |
| **Brand Orange** | `#FD551B` | Onboarding alternate, CTAs ("Start Now") |
| **Primary** | Theme-defined | Navigation, text, icons |
| **Brand Primary** | Extension color | Force update, key headings |
| **Tertiary Container** | Theme-defined | Active indicators (e.g., page dots) |
| **Slate Blue** | Extension color | Unselected navigation items, secondary text |
| **Stone Gray Light** | Extension color | Disabled states |
| **Surface Container Lowest** | Theme-defined | Bottom navigation bar background |

### Custom Color Extensions

The app extends Material 3 with Syarah-specific colors:
- `MaterialTheme.colorScheme.brandOrangeLight` — Orange CTA buttons
- `MaterialTheme.colorScheme.brandPrimary` — Primary brand blue
- `MaterialTheme.colorScheme.slateBlue` — Secondary/muted text
- `MaterialTheme.colorScheme.stoneGrayLight` — Disabled backgrounds

---

## Typography

| Style | Usage |
|-------|-------|
| `labelSmall` (12sp) | Bottom nav labels |
| `labelSmall` (16sp) | Onboarding buttons |
| `bodyMedium` (16sp, SemiBold) | Force update description |
| `bodyMedium` (24sp, Bold) | Force update title |

---

## Component Library

### Navigation Components

| Component | Location | Description |
|-----------|----------|-------------|
| `HomeBottomNavigation` | `MainScreenNavigation.kt` | 5-tab bottom bar with `NavigationBar` + `NavigationBarItem` |
| Bottom bar shape | Rounded corners | `RoundedCornerShape(16.dp, 16.dp, 0, 0)` with shadow |

### Button Patterns

| Pattern | Usage |
|---------|-------|
| `TextButton` + `RoundedCornerShape(8.dp)` | Onboarding "Start Now" |
| `TextButton` (text only) | Onboarding "Skip" |
| `TextButton` + `RoundedCornerShape(4.dp)` | Force Update CTA |

### Image Loading

All images use `Coil 3` via `AsyncImageCustom`:
- SVG support enabled
- Crossfade animation on load
- Global singleton image loader

### Layout Direction

The app handles RTL/LTR layout at the root level:
- `CompositionLocalProvider(LocalLayoutDirection provides direction)`
- Arabic → `LayoutDirection.Rtl`
- English → `LayoutDirection.Ltr`
- Padding calculations use `calculateStartPadding(LayoutDirection.Rtl)` for correct RTL handling

---

## Composition Locals

Custom composition locals provide global state:

| Local | Type | Purpose |
|-------|------|---------|
| `LocalAppLanguage` | `AppLanguage` | Current language (Arabic/English) |
| `LocalAppSharedState` | `SharedUIViewModel` | Shared UI state across screens |
| `LocalNavController` | `NavController` | Navigation controller access |

---

## Screen Patterns

### MVI Architecture

All screens follow **Model-View-Intent (MVI)**:

```
Screen (Composable) → User Action
  ↓
ViewModel.actionTrigger(UIAction)
  ↓
ViewModel updates MutableStateFlow<UIState>
  ↓
Screen re-composes with new state
  ↓
Side effects via Channel<Effect>
```

### Common ViewModel Pattern

```kotlin
class XViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(UIState())
    val uiState = _uiState.stateIn(...)

    private val _effect: Channel<Effect> = Channel()
    val effect = _effect.receiveAsFlow()

    fun actionTrigger(action: UIAction) { ... }

    @Immutable
    data class UIState(...)
    sealed interface UIAction { ... }
    sealed interface Effect { ... }
}
```

---

## Shared UI Components Module

The `core/ui` module provides reusable components shared across features:
- Custom image loading (`AsyncImageCustom`)
- Status bar controllers
- Bottom navigation controller
- Floating back-to-top button
- Loading indicators
- Empty state views
- Error handling views
