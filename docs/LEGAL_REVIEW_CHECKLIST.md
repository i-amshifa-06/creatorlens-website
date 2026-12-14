# Legal Review Checklist

**Publisher:** Mohiadeen Shifaul Kareem MI (individual developer)  
**Jurisdiction:** India  
**Support Contact:** creatorlens.support@gmail.com  
**Current Status:** `PRE-LAUNCH DRAFT — LEGAL REVIEW PENDING`

---

## 1. Website Legal Verification

- [x] Publisher identity (`Mohiadeen Shifaul Kareem MI (individual developer)`) accurately shown.
- [x] Jurisdiction (`India`) accurately shown.
- [x] Support email (`creatorlens.support@gmail.com`) configured in `src/config/site.ts`.
- [x] Both `/privacy` and `/terms` clearly display `PRE-LAUNCH DRAFT — LEGAL REVIEW PENDING`.
- [x] No unverified GDPR, DPDP Act, CCPA, or third-party compliance certifications claimed.
- [x] No silent analytics/tracking scripts embedded on the website.

---

## 2. Mobile App Data Practices Verification

- [x] Privacy statements align with `D:\development\CreatorLENS\docs\PRIVACY_POLICY.md` and `STATUS.md` (local-only capture, audio, `.cube` LUTs, Drift SQLite, and MediaStore/Photos export).
- [ ] **Owner Action:** Confirm whether any optional crash reporting (e.g., Firebase Crashlytics) or analytics will be added before Play Store release; if so, update the Privacy Policy and Play Console Data Safety form before publishing.
- [ ] **Owner Action:** Have a qualified legal professional review the final Privacy Policy and Terms of Use (including Indian DPDP Act applicability if applicable at launch) and remove the `PRE-LAUNCH DRAFT` banner only after sign-off.
- [ ] **Owner Action:** Ensure the live Privacy Policy URL (`https://creatorlens-website.vercel.app/privacy`) is linked in Google Play Console before submitting the app.
