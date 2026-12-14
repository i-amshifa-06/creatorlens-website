export interface FeatureItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  availabilityNote: string;
  iconName:
    | 'Layers'
    | 'Maximize2'
    | 'Gauge'
    | 'Sliders'
    | 'Palette'
    | 'FileCode2'
    | 'ScrollText'
    | 'Share2'
    | 'ShieldCheck';
}

export const PRODUCT_FEATURES: FeatureItem[] = [
  {
    id: 'dual-format',
    title: 'Dual-Format Recording',
    summary: 'Capture 16:9 landscape and 9:16 portrait outputs from one recording session.',
    detail:
      'Designed around a single camera session with an automatic device capability check. Simultaneous dual recording runs on supported devices, with post-recording crop fallback on devices that support one live encoder.',
    availabilityNote: 'Recording mode depends on device hardware support',
    iconName: 'Layers',
  },
  {
    id: '4k-recording',
    title: '4K Recording',
    summary: 'High-resolution 4K capture for crisp landscape masters and clean portrait crops.',
    detail:
      'Supports 4K (3840×2160) capture profiles where supported by the device camera pipeline and video encoder, with clear resolution feedback in the camera interface.',
    availabilityNote: 'Available on supported devices',
    iconName: 'Maximize2',
  },
  {
    id: '60fps',
    title: 'Up to 60 FPS',
    summary: 'Smooth frame rates for natural motion and fluid creator workflows.',
    detail:
      'Selectable frame rate profiles up to 60 FPS with automatic clamping to verified camera sensor and encoder limits so you know the exact rate before hitting record.',
    availabilityNote: 'Available on supported devices',
    iconName: 'Gauge',
  },
  {
    id: 'pro-controls',
    title: 'Professional Camera Controls',
    summary: 'Manual exposure, ISO, shutter, focus peaking, histogram, and zebra overlays.',
    detail:
      'Built for creators who want predictable framing and exposure rather than unpredictable auto-shifts mid-take. Includes non-recorded framing guides and analysis overlays.',
    availabilityNote: 'Available on supported devices',
    iconName: 'Sliders',
  },
  {
    id: 'color-looks',
    title: 'Cinematic Color Looks',
    summary: 'Built-in color looks and fine-grained grading controls right in the viewfinder.',
    detail:
      'Preview curated color looks and manual tone adjustments live on-device, with the option to keep recordings clean or bake your look on export.',
    availabilityNote: 'On-device GPU pipeline',
    iconName: 'Palette',
  },
  {
    id: 'custom-luts',
    title: 'Custom .cube LUT Support',
    summary: 'Import your own 1D and 3D .cube LUTs (17, 33, or 65 grid sizes) from device storage.',
    detail:
      'Load your personal color profiles using the system document picker with live preview and persistent look presets stored locally on your device.',
    availabilityNote: 'Supports standard .cube LUT files',
    iconName: 'FileCode2',
  },
  {
    id: 'script-reader',
    title: 'Script Reader / Teleprompter',
    summary: 'Non-recorded on-screen teleprompter overlay with adjustable speed and mirror mode.',
    detail:
      'Keep your talking points right next to the lens. Customize scroll speed, text size, line spacing, opacity, and mirror mode — excluded from your final video.',
    availabilityNote: 'Included in the camera workflow',
    iconName: 'ScrollText',
  },
  {
    id: 'creator-export',
    title: 'Creator-Friendly Export',
    summary: 'Organized local media library with clean MP4 output and flexible export options.',
    detail:
      'Review takes, manage landscape and portrait clips together, rename or share recordings, and export cleanly to your device gallery.',
    availabilityNote: 'Local-first media management',
    iconName: 'Share2',
  },
  {
    id: 'no-watermark',
    title: 'No Forced Watermark',
    summary: 'Your footage stays yours — clean recordings with 100% on-device processing.',
    detail:
      'CreatorLENS processes video, audio, LUTs, and scripts locally on your device with no forced watermarks and no required cloud uploads.',
    availabilityNote: 'On-device processing',
    iconName: 'ShieldCheck',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is CreatorLENS?',
    answer:
      'CreatorLENS is a mobile camera application designed for modern content creators. Its core focus is helping you produce both landscape (16:9) and portrait (9:16) video from a single recording session, alongside creator-focused camera tools like a Script Reader and .cube LUT support.',
  },
  {
    question: 'Does CreatorLENS support Android?',
    answer:
      'Yes. Android is our initial release platform. CreatorLENS is currently preparing for its Android launch — stay tuned for the official Google Play release announcement.',
  },
  {
    question: 'Is iOS available?',
    answer:
      'iOS support is currently in development. We will share release timelines and device compatibility details once iOS testing is complete.',
  },
  {
    question: 'Can I record in 4K?',
    answer:
      '4K recording is supported on devices whose camera sensor and hardware video encoders support 4K capture profiles. Available resolutions and dual-format tiers depend on your specific device hardware.',
  },
  {
    question: 'Does CreatorLENS support 60 FPS?',
    answer:
      'Up to 60 FPS recording is available on supported devices and modes. CreatorLENS checks your device capabilities so frame rate options reflect what your hardware can reliably sustain.',
  },
  {
    question: 'Can I import custom LUTs?',
    answer:
      'Yes. CreatorLENS supports importing standard 1D and 3D .cube LUT files (17, 33, and 65 grid sizes) from your device storage for live preview and color look presets.',
  },
  {
    question: 'Does it include a Script Reader?',
    answer:
      'Yes. CreatorLENS includes a built-in Script Reader (teleprompter) overlay with adjustable scroll speed, font size, opacity, and mirror mode. The overlay appears only on your screen and is not baked into your recorded video.',
  },
  {
    question: 'Is CreatorLENS free?',
    answer:
      'Pricing and tier details are not finalized yet. More details will be announced at launch.',
  },
  {
    question: 'Where can I download the application?',
    answer:
      'CreatorLENS is preparing for launch and is not yet publicly available for download. Once released on Android, the official Google Play Store link will be published right here on this website.',
  },
  {
    question: 'Does it work on all Android devices?',
    answer:
      'Hardware capabilities vary across Android phones. CreatorLENS runs a quick on-device capability check to determine whether your phone supports simultaneous dual-format recording, post-recording portrait cropping, or single-format recording. Exact minimum device requirements will be announced at launch.',
  },
];

export interface PreviewScreenItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export const PREVIEW_SCREENS: PreviewScreenItem[] = [
  {
    id: 'camera-screen',
    title: 'Dual-Pane Camera Screen',
    subtitle: '9:16 Portrait & 16:9 Landscape Viewfinder',
    description:
      'Frame both vertical and horizontal compositions simultaneously on a clean dark viewfinder with quick access to flash, zoom, recording, settings, and camera flip.',
    badge: 'Concept Preview',
  },
  {
    id: 'dual-format',
    title: 'Live Crop & Reframe',
    subtitle: 'Independent 9:16 Framing Window',
    description:
      'Pan and reframe your portrait crop window inside the full sensor frame without compromising your 16:9 landscape master.',
    badge: 'Concept Preview',
  },
  {
    id: 'color-looks',
    title: 'Color Looks & .cube LUTs',
    subtitle: 'Live GPU Grading & Custom Profiles',
    description:
      'Apply built-in cinematic color looks or import your own .cube LUT files with adjustable strength and non-destructive or baked export options.',
    badge: 'Concept Preview',
  },
  {
    id: 'script-reader',
    title: 'Script Reader Overlay',
    subtitle: 'On-Screen Teleprompter',
    description:
      'Read scripts smoothly at eye level with customizable scroll speed, text size, opacity, and mirror toggle — kept completely out of your recorded video.',
    badge: 'Concept Preview',
  },
  {
    id: 'media-library',
    title: 'Media Library',
    subtitle: 'Session-Grouped Clips',
    description:
      'Browse recorded sessions with paired 16:9 and 9:16 outputs, inspect clip details, rename takes, and export directly to your gallery.',
    badge: 'Concept Preview',
  },
  {
    id: 'recording-interface',
    title: 'Pro Controls & Analysis',
    subtitle: 'Exposure, Peaking & Safe Guides',
    description:
      'Access manual camera controls, focus peaking, zebra exposure warnings, and platform safe-area guides designed for distraction-free shooting.',
    badge: 'Concept Preview',
  },
];
