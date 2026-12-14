export type FeatureStatusType = 'verified-android' | 'hardware-dependent' | 'awaiting-hardware';

export interface FeatureItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  availabilityNote: string;
  statusLabel: string;
  statusType: FeatureStatusType;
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
      'Runs an automatic on-device capability check. Simultaneous 1080p + portrait recording (Tier B) and post-recording portrait crop (Tier C) are verified on Android (Realme RMX3780); 4K dual recording (Tier A), additional Android devices, and physical iOS devices are awaiting hardware verification.',
    availabilityNote: 'Hardware-dependent capability',
    statusLabel: 'Verified on Android (Tier B & C)',
    statusType: 'verified-android',
    iconName: 'Layers',
  },
  {
    id: '4k-recording',
    title: '4K Recording',
    summary: 'High-resolution 4K capture for widescreen masters and portrait crops.',
    detail:
      '4K (3840×2160) capture profiles (Tier A) are implemented in code and available only on devices with compatible camera sensors and encoders. Physical 4K Tier A hardware verification is still pending.',
    availabilityNote: 'Available on supported devices',
    statusLabel: 'Awaiting 4K Hardware Verification',
    statusType: 'awaiting-hardware',
    iconName: 'Maximize2',
  },
  {
    id: '60fps',
    title: 'Up to 60 FPS',
    summary: 'Selectable frame rate profiles with automatic hardware limit clamping.',
    detail:
      'Frame rate selection and capability clamping logic are implemented and unit-tested. Actual 60 FPS capture depends on device hardware and is still awaiting physical high-FPS hardware verification.',
    availabilityNote: 'Available on supported devices',
    statusLabel: 'Awaiting Hardware FPS Verification',
    statusType: 'awaiting-hardware',
    iconName: 'Gauge',
  },
  {
    id: 'pro-controls',
    title: 'Professional Camera Controls',
    summary: 'Manual exposure, ISO, shutter, focus peaking, histogram, and zebra overlays.',
    detail:
      'Manual control math, UI panels, and reduced-resolution GPU analysis shaders are implemented and unit-tested. Hardware manual camera controls and iOS device behavior are awaiting physical hardware verification.',
    availabilityNote: 'Available on supported devices',
    statusLabel: 'Implemented · Hardware Check Pending',
    statusType: 'hardware-dependent',
    iconName: 'Sliders',
  },
  {
    id: 'color-looks',
    title: 'Cinematic Color Looks',
    summary: 'Built-in color looks and manual grading sliders in the live viewfinder.',
    detail:
      '10 built-in looks, 10 manual grading sliders, and the GPU shader pipeline are implemented. Live LUT preview is verified on Android (RMX3780); split-screen preview and baked MP4 export are awaiting hardware verification.',
    availabilityNote: 'On-device GPU pipeline',
    statusLabel: 'Preview Verified · Export Pending',
    statusType: 'hardware-dependent',
    iconName: 'Palette',
  },
  {
    id: 'custom-luts',
    title: 'Custom .cube LUT Support',
    summary: 'Import 1D and 3D .cube LUTs (17, 33, or 65 grid sizes) from device storage.',
    detail:
      'Standard .cube parsing, Android Storage Access Framework import, live GPU preview, and cold-restart persistence are verified on Android (RMX3780). iOS document picker runtime testing is pending.',
    availabilityNote: 'Supports standard .cube files',
    statusLabel: 'Verified on Android',
    statusType: 'verified-android',
    iconName: 'FileCode2',
  },
  {
    id: 'script-reader',
    title: 'Script Reader / Teleprompter',
    summary: 'Non-recorded on-screen teleprompter overlay with adjustable speed and mirror mode.',
    detail:
      'Supports custom scroll speed, text size, line spacing, opacity, and mirror mode while remaining excluded from recorded video. Verified in automated widget tests and visually confirmed on Android (RMX3780).',
    availabilityNote: 'Included in camera workflow',
    statusLabel: 'Verified on Android',
    statusType: 'verified-android',
    iconName: 'ScrollText',
  },
  {
    id: 'creator-export',
    title: 'Creator-Friendly Export',
    summary: 'Local media library with session grouping, rename, and MP4 export.',
    detail:
      'Local SQLite session storage, crash recovery scanning, and export UI are implemented and tested in builds. Hardware playback, Media3/AVFoundation export, and system gallery sharing are awaiting full hardware verification.',
    availabilityNote: 'Local-first media management',
    statusLabel: 'Implemented · Export Check Pending',
    statusType: 'awaiting-hardware',
    iconName: 'Share2',
  },
  {
    id: 'no-watermark',
    title: 'No Forced Watermark',
    summary: 'Clean MP4 outputs with local on-device capture and processing.',
    detail:
      'Video capture, audio recording, LUT rendering, and export are engineered to run on-device without forced watermarks or cloud uploads during recording.',
    availabilityNote: 'On-device processing',
    statusLabel: 'Implemented in Pipeline',
    statusType: 'verified-android',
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
      'CreatorLENS is a mobile camera application designed for modern content creators. Its core focus is helping you produce both landscape (16:9) and portrait (9:16) video from a single recording session, alongside creator-focused tools like a Script Reader and .cube LUT support.',
  },
  {
    question: 'Does CreatorLENS support Android?',
    answer:
      'Yes. Android is our initial release platform. Core dual-format recording (Tier B & Tier C), custom .cube LUT import, and the Script Reader have been verified on our Android test device, while additional multi-device testing is ongoing ahead of launch.',
  },
  {
    question: 'Is iOS available?',
    answer:
      'iOS support is currently in development. Unsigned cloud builds and simulator tests have passed, while physical iPhone hardware verification is still pending.',
  },
  {
    question: 'Can I record in 4K?',
    answer:
      '4K recording (Tier A) is implemented in code for compatible devices, but physical 4K hardware verification is still pending. Final availability will depend on your device camera sensor and hardware encoders.',
  },
  {
    question: 'Does CreatorLENS support 60 FPS?',
    answer:
      'Up to 60 FPS profiles and automatic hardware limit clamping are implemented in code, and physical 60 FPS hardware testing is still pending. Supported frame rates depend on your specific device.',
  },
  {
    question: 'Can I import custom LUTs?',
    answer:
      'Yes. CreatorLENS supports importing standard 1D and 3D .cube LUT files (17, 33, and 65 grid sizes) from device storage for live GPU preview and saved color presets (verified on Android).',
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
      'Hardware capabilities vary across Android phones. CreatorLENS runs an on-device capability check to determine whether your phone supports simultaneous dual-format recording, post-recording portrait cropping, or single-format recording. Exact minimum device requirements will be announced at launch.',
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
