# CreatorLENS — Native Camera & Dual-Format Architecture

**Source Repository:** `D:\development\CreatorLENS` (inspected read-only)

---

## 1. Architecture Layers

- **Flutter UI & State (`lib/`):** Riverpod (`CameraEngineNotifier`), `go_router`, `Drift` SQLite (`SessionRepository`, `PresetRepository`, `CapabilityCacheRepository`), and `Pigeon` typed platform bridge (`CameraHostApi` / `CameraFlutterApi`).
- **Android Native (`android/app/src/main/kotlin/com/creatorlens/app/`):**
  - `CapabilityProbe.kt` — Probes Camera2 lenses, resolutions, FPS ranges, and runs a 2-second dual-encoder dry run to classify devices into **Tiers A–D**.
  - `CameraSessionController.kt` — Camera2 session management, full-sensor 4:3 preview sizing, rear/front switching, lifecycle pause/resume.
  - `ManualControls.kt` — Tap-to-focus, exposure, ISO, shutter, and zoom ratio controls.
  - `GlRenderer.kt`, `ExternalTextureProgram.kt`, `CropTransform.kt`, `LutProgram.kt`, `AnalysisPrograms.kt` — OpenGL ES 3.0 render pipeline driving dual live preview textures (`9:16` + `16:9`), 3D `.cube` LUT shading, reduced-resolution (`160×90`) analysis FBOs, and clean encoder surfaces (overlays excluded from encode).
  - `RecordingCoordinator.kt`, `VideoEncoder.kt`, `AudioEncoder.kt`, `MuxerSink.kt` — Single Camera2 source feeding MediaCodec video + 48 kHz AAC audio encoders into `androidx.media3:media3-muxer:1.9.2` (`FragmentedMp4Muxer`).
  - `PostCropExporter.kt`, `VideoExporter.kt`, `HardwareGlTranscoder.kt`, `MediaStoreSaver.kt` — Tier C post-recording 9:16 crop generation, Media3 Transformer / GL transcoder fallback, and Scoped Storage `MediaStore` saving.
  - `ThermalMonitor.kt`, `StorageMonitor.kt`, `SafDocumentHelper.kt` — Thermal status warnings, free-space estimation, and Android SAF `.cube` file picker.
- **iOS Native (`ios/Runner/`):**
  - Pigeon bridge (`CameraApi.g.swift`, `PigeonApiImpl.swift`), `AppDelegate.swift`, `SceneDelegate.swift`, plus `CaptureSessionController`, `CapabilityProbe`, `LutPipeline`, `Shaders.metal`, `RecordingCoordinator`, `PostCropExporter`, `VideoExporter`, `PlaybackController`, and `PhotoLibrarySaver` (unsigned Codemagic macOS M2 build verified; physical iPhone testing pending).

---

## 2. Dual-Format Tiers

| Tier | Master Capture | Landscape Output | Portrait Output | Status |
| --- | --- | --- | --- | --- |
| **Tier A** | 4K (`3840×2160`) | 4K `16:9` | `1080×1920` downsampled crop | Implemented; awaiting 4K hardware verification |
| **Tier B** | 1080p (`1920×1080`) | 1080p `16:9` | `608×1080` native crop (opt-in upscale) | **Verified on Android (`Realme RMX3780`)** |
| **Tier C** | 4K or 1080p master | Master `16:9` recorded live | Generated post-recording via Media3 / `HardwareGlTranscoder` | **Verified on Android (`Realme RMX3780`)** |
| **Tier D** | Single format | Landscape **or** Portrait | — | Fallback for single-encoder devices |
