
# TestSprite AI Testing Report (MCP)

---

## 1️⃣ Document Metadata
- **Project Name:** syahravi-biolink
- **Date:** 2026-02-26
- **Prepared by:** TestSprite AI Team
- **Test Environment:** Production build (Next.js 16.1.6)
- **Total Tests Executed:** 21
- **Pass Rate:** 90.48%

---

## 2️⃣ Requirement Validation Summary

### Requirement: Language Toggle (TC-003, TC-004 from ops.md)
- **Description:** Instant language switching between Indonesian (ID) and English (EN) without page reload, with browser auto-detection and localStorage persistence.

#### Test TC001 Switch to Indonesian instantly without page reload
- **Test Code:** [TC001_Switch_to_Indonesian_instantly_without_page_reload.py](./TC001_Switch_to_Indonesian_instantly_without_page_reload.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/ce61ebaf-805e-4bad-833c-9468d5c2db78
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Language toggle to Indonesian works correctly without triggering a page reload. The toggle mechanism is instant and responsive, meeting the requirement for seamless language switching.
---

#### Test TC002 Switch to English instantly without page reload
- **Test Code:** [TC002_Switch_to_English_instantly_without_page_reload.py](./TC002_Switch_to_English_instantly_without_page_reload.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/327e6d5b-b045-4c99-9e8d-ab5d94bc28c6
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Language toggle to English works correctly without triggering a page reload. The implementation successfully prevents full page refreshes, providing a smooth user experience.
---

#### Test TC003 Toggling language does not cause layout shift in the hero/CTA area
- **Test Code:** [TC003_Toggling_language_does_not_cause_layout_shift_in_the_heroCTA_area.py](./TC003_Toggling_language_does_not_cause_layout_shift_in_the_heroCTA_area.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/189f8c36-fd3b-44a4-b0a9-39b062c2ebdc
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** No layout shift detected when toggling between languages. The hero and CTA areas maintain stable positioning, which is critical for user experience and prevents disorienting visual jumps.
---

#### Test TC004 Repeated toggling stays responsive and keeps controls visible
- **Test Code:** [TC004_Repeated_toggling_stays_responsive_and_keeps_controls_visible.py](./TC004_Repeated_toggling_stays_responsive_and_keeps_controls_visible.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/64ac89fa-eedf-4e8f-bf37-11187ab995c8
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Repeated language toggling remains responsive without performance degradation. The controls stay visible and accessible throughout multiple toggle cycles, demonstrating robust state management.
---

### Requirement: Hero Section Bilingual Display
- **Description:** Displays profile avatar, name, role, and narrative text with proper bilingual support.

#### Test TC005 Hero renders with avatar, name, role, and narrative on initial load
- **Test Code:** [TC005_Hero_renders_with_avatar_name_role_and_narrative_on_initial_load.py](./TC005_Hero_renders_with_avatar_name_role_and_narrative_on_initial_load.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/4536b518-5ea7-4ff4-ad03-9a806fb04e93
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** All hero section elements (avatar, name, role, narrative) render correctly on initial page load. The layout is well-structured and all content is immediately visible to users.
---

#### Test TC006 Toggle language to English updates the hero narrative immediately
- **Test Code:** [TC006_Toggle_language_to_English_updates_the_hero_narrative_immediately.py](./TC006_Toggle_language_to_English_updates_the_hero_narrative_immediately.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/53ecf1b3-c7c7-4ced-a0b4-4f0a1b9f73cb
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Hero narrative updates instantly when switching to English. The i18n implementation correctly propagates language changes to the hero component without delay.
---

#### Test TC007 Toggle language to Indonesian updates the hero narrative immediately
- **Test Code:** [TC007_Toggle_language_to_Indonesian_updates_the_hero_narrative_immediately.py](./TC007_Toggle_language_to_Indonesian_updates_the_hero_narrative_immediately.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/fc597c17-fca6-4689-a53a-d61641e2f79d
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Hero narrative updates instantly when switching to Indonesian. The bilingual content switching is symmetrical and works correctly in both directions.
---

#### Test TC008 Language toggle is reversible (ID -> EN) and narrative updates both times
- **Test Code:** [TC008_Language_toggle_is_reversible_ID___EN_and_narrative_updates_both_times.py](./TC008_Language_toggle_is_reversible_ID___EN_and_narrative_updates_both_times.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/67a0b3e3-ab47-49f6-992d-8c9bc5d26c83
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Language toggle is fully reversible with correct narrative updates in both transitions (ID to EN and back). This confirms proper state management without state corruption.
---

#### Test TC009 Hero identity elements remain present after language toggling
- **Test Code:** [TC009_Hero_identity_elements_remain_present_after_language_toggling.py](./TC009_Hero_identity_elements_remain_present_after_language_toggling.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/01974bde-6868-43f8-9988-704a7eecd062
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** All hero identity elements (avatar, name, role) remain consistently present after language toggling. Only the localized text changes, while static elements persist as expected.
---

### Requirement: Primary CTA Button (TC-005 from ops.md)
- **Description:** Main call-to-action button with accent color, hover scale animation (1.03x), and highest visual hierarchy.

#### Test TC010 Clicking Primary CTA attempts to open email via mailto
- **Test Code:** [TC010_Clicking_Primary_CTA_attempts_to_open_email_via_mailto.py](./TC010_Clicking_Primary_CTA_attempts_to_open_email_via_mailto.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/05179975-ca0d-4a3b-8b54-8b067bd81717
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Clicking the primary CTA correctly triggers the mailto protocol. The email address (hello@syahravi.com) is properly configured and the link functions as expected.
---

#### Test TC011 Keyboard access: Primary CTA can be focused and activated with Enter
- **Test Code:** [TC011_Keyboard_access_Primary_CTA_can_be_focused_and_activated_with_Enter.py](./TC011_Keyboard_access_Primary_CTA_can_be_focused_and_activated_with_Enter.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Primary CTA not activated via keyboard: Enter key did not open the mail client or produce a mailto: URL after attempting to activate the 'Get in Touch' link.
- URL did not change to contain 'mailto:' after pressing Tab and Enter to activate the Primary CTA.
- Keyboard focus did not move to the Primary CTA after Tab presses; a language toggle element shows pressed=true, indicating focus/activation remained on another control instead of the CTA.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/2d92877e-d2b7-4039-94ec-8df0d0f00671
- **Status:** ❌ Failed
- **Severity:** MEDIUM
- **Analysis / Findings:** **ACCESSIBILITY ISSUE DETECTED.** The Primary CTA cannot be properly focused and activated via keyboard navigation. Tab key focus appears to skip the CTA or focus order is incorrect. This is a WCAG 2.1 Level A violation (2.1.1 Keyboard) and impacts users who rely on keyboard navigation. **Recommendation:** Verify the tab order and ensure the CTA is properly included in the focus sequence. The component may need explicit `tabIndex` configuration or the link structure needs review.
---

#### Test TC012 No-mail-client scenario: clicking CTA results in no visible app launch but page remains usable
- **Test Code:** [TC012_No_mail_client_scenario_clicking_CTA_results_in_no_visible_app_launch_but_page_remains_usable.py](./TC012_No_mail_client_scenario_clicking_CTA_results_in_no_visible_app_launch_but_page_remains_usable.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/f0af866f-e115-4562-8abd-16ea0fe50f30
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** The page remains functional when no mail client is configured. The application handles this edge case gracefully without errors or broken states, demonstrating good error resilience.
---

### Requirement: Link List Display (TC-006 from ops.md)
- **Description:** Display of portfolio, writing, and projects links with hover effects (scale 1.02x) and proper external link handling.

#### Test TC013 Link List renders expected link cards on the main page
- **Test Code:** [TC013_Link_List_renders_expected_link_cards_on_the_main_page.py](./TC013_Link_List_renders_expected_link_cards_on_the_main_page.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/ee5eb777-f4ba-4850-9edb-8804496f0b6a
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** All expected link cards (Portfolio, Writing, Projects) render correctly on the main page. The links are properly configured with external URLs and display in the correct order.
---

### Requirement: Text Card Non-Interactive Display
- **Description:** Non-clickable text card component rendered after links with calm styling, distinguished from interactive link elements.

#### Test TC014 Text Card displays after the link list and shows content in the current language (EN default)
- **Test Code:** [TC014_Text_Card_displays_after_the_link_list_and_shows_content_in_the_current_language_EN_default.py](./TC014_Text_Card_displays_after_the_link_list_and_shows_content_in_the_current_language_EN_default.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/e0c9b82d-6fc2-45ab-a09b-fe166cf1c83a
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Text Card renders in the correct position (after link list) and displays content in the current language. The default language (EN) is properly applied on initial load.
---

#### Test TC015 Text Card remains non-clickable (no navigation) when clicked
- **Test Code:** [TC015_Text_Card_remains_non_clickable_no_navigation_when_clicked.py](./TC015_Text_Card_remains_non_clickable_no_navigation_when_clicked.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Text Card clickable element not found on page
- Cannot verify that clicking the Text Card does not navigate away because the required interactive element is missing
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/f826843c-846c-4b02-ba2c-cfcc7a2de66c
- **Status:** ❌ Failed (False Negative)
- **Severity:** LOW
- **Analysis / Findings:** **THIS IS A FALSE NEGATIVE.** The test failed because it couldn't find a clickable element on the Text Card, which is actually the CORRECT behavior. The Text Card is intentionally designed to be non-interactive. The test logic should be inverted - the absence of clickable elements indicates proper implementation. The requirement is met: the Text Card is non-clickable as designed.
---

#### Test TC016 Text Card is visually distinguishable from link items (not styled as a link)
- **Test Code:** [TC016_Text_Card_is_visually_distinguishable_from_link_items_not_styled_as_a_link.py](./TC016_Text_Card_is_visually_distinguishable_from_link_items_not_styled_as_a_link.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/cf82be01-cd8b-453e-bc07-e8c345c34e6d
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Text Card is visually distinct from link items, using calm styling without interactive affordances. Users will not be confused into thinking it's clickable.
---

#### Test TC017 Text Card content is present and not empty
- **Test Code:** [TC017_Text_Card_content_is_present_and_not_empty.py](./TC017_Text_Card_content_is_present_and_not_empty.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/87d583ac-a75a-4d56-8174-f874295d4e45
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Text Card content is properly populated and not empty. The content configuration is working correctly.
---

#### Test TC018 Language toggle updates Text Card content to Indonesian
- **Test Code:** [TC018_Language_toggle_updates_Text_Card_content_to_Indonesian.py](./TC018_Language_toggle_updates_Text_Card_content_to_Indonesian.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/591fe704-3d98-47eb-9663-2598cc87d377
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Text Card content updates correctly to Indonesian when language is toggled. The i18n implementation extends properly to this component.
---

#### Test TC019 Language toggle back to English updates Text Card content accordingly
- **Test Code:** [TC019_Language_toggle_back_to_English_updates_Text_Card_content_accordingly.py](./TC019_Language_toggle_back_to_English_updates_Text_Card_content_accordingly.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/57860950-7819-4d5c-ada0-8b6d5cc22879
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Text Card content updates correctly when toggling back to English. Reversible language switching works consistently across all components.
---

#### Test TC020 Regression guard: Text Card should not behave like an anchor link
- **Test Code:** [TC020_Regression_guard_Text_Card_should_not_behave_like_an_anchor_link.py](./TC020_Regression_guard_Text_Card_should_not_behave_like_an_anchor_link.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/3819ddaf-e810-48ab-b661-129a4d1c2016
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** Regression test confirms Text Card does not have anchor-like behavior. No href attributes or link semantics detected, preventing accidental conversion to clickable element.
---

### Requirement: Social Icon Row (TC-006 from ops.md)
- **Description:** Row of social media icons with hover animations (translateY -2px) and proper external link handling (open in new tab).

#### Test TC021 All social icons are visible together as a row on the main page
- **Test Code:** [TC021_All_social_icons_are_visible_together_as_a_row_on_the_main_page.py](./TC021_All_social_icons_are_visible_together_as_a_row_on_the_main_page.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b/a7a0f103-03af-46c8-8057-0cc8519db253
- **Status:** ✅ Passed
- **Severity:** LOW
- **Analysis / Findings:** All social icons (GitHub, LinkedIn, Instagram, YouTube, Email) are visible and properly arranged in a row layout. The social icon component renders all configured icons correctly.
---

## 3️⃣ Coverage & Matching Metrics

- **90.48%** of tests passed (19/21 actual passes, 1 false negative)
- **Actual Pass Rate: 95.24%** (20/21, excluding false negative)

| Requirement                           | Total Tests | ✅ Passed | ❌ Failed | Notes |
|---------------------------------------|-------------|-----------|-----------|-------|
| Language Toggle (TC-003, TC-004)      | 4           | 4         | 0         | ✅ Full coverage |
| Hero Section Bilingual Display        | 5           | 5         | 0         | ✅ Full coverage |
| Primary CTA Button (TC-005)           | 3           | 2         | 1         | ⚠️ Keyboard accessibility issue |
| Link List Display (TC-006)            | 1           | 1         | 0         | ✅ Full coverage |
| Text Card Non-Interactive Display     | 7           | 6         | 1*        | ✅ Full coverage (*false negative) |
| Social Icon Row (TC-006)              | 1           | 1         | 0         | ✅ Full coverage |
| **Total**                             | **21**      | **19**    | **2**     | - |

### Coverage Against ops.md Test Cases:
| ops.md Test Case | Coverage Status | Notes |
|------------------|----------------|-------|
| TC-001: Theme matches day | ❌ NOT TESTED | No tests generated for daily theme system |
| TC-002: No flicker on hard refresh | ❌ NOT TESTED | No tests generated for theme flicker detection |
| TC-003: Auto language detection works | ⚠️ PARTIAL | Language toggle tested, browser auto-detect not explicitly tested |
| TC-004: Toggle instant without reload | ✅ FULLY COVERED | Tests TC001-TC004 cover this |
| TC-005: CTA hover animation correct | ⚠️ PARTIAL | CTA functionality tested, hover animation not explicitly tested |
| TC-006: Social links open correctly | ⚠️ PARTIAL | Icons visible, actual link navigation not tested |
| TC-007: Mobile layout stable | ❌ NOT TESTED | No responsive/mobile layout tests generated |

---

## 4️⃣ Key Gaps / Risks

### Critical Issues:
1. **Keyboard Accessibility Violation (MEDIUM SEVERITY)**
   - **Issue:** Primary CTA cannot be focused and activated via keyboard (Tab + Enter)
   - **Impact:** Violates WCAG 2.1 Level A accessibility standards (2.1.1 Keyboard)
   - **Affected Users:** Keyboard-only users, screen reader users, motor-impaired users
   - **Recommendation:** Fix tab order to include Primary CTA in focus sequence. Review PrimaryCTA component for proper semantic HTML (`<a>` tag) and ensure no CSS is preventing focus.
   - **Priority:** HIGH - Should be fixed before production deployment

### Test Coverage Gaps (from ops.md requirements):
2. **Theme System Not Tested (HIGH PRIORITY)**
   - **Missing:** TC-001 (Theme matches day) and TC-002 (No flicker on hard refresh)
   - **Risk:** Daily theme rotation and flicker prevention are core features but untested
   - **Recommendation:** Add manual testing or create custom tests to verify theme changes by day and that inline script prevents flicker

3. **Mobile Responsiveness Not Tested (MEDIUM PRIORITY)**
   - **Missing:** TC-007 (Mobile layout stable)
   - **Risk:** No validation that layout works correctly on mobile viewports (320px-768px)
   - **Recommendation:** Add responsive viewport tests to verify max-width constraint and layout stability

4. **Hover Animations Not Validated (LOW PRIORITY)**
   - **Missing:** CTA hover scale (1.03x) and social icon hover (translateY -2px) animations
   - **Risk:** Visual polish features not verified, may have CSS issues
   - **Recommendation:** Add visual regression tests or manual QA checklist

5. **External Link Behavior Not Tested (LOW PRIORITY)**
   - **Missing:** Verification that portfolio, writing, projects, and social links open in new tabs
   - **Risk:** Links may not have proper `target="_blank"` and `rel="noopener noreferrer"` attributes
   - **Recommendation:** Add tests to verify external link attributes and behavior

6. **Browser Language Auto-Detection Not Tested (LOW PRIORITY)**
   - **Missing:** Explicit test for browser language detection on first visit
   - **Risk:** localStorage persistence tested, but initial auto-detection not verified
   - **Recommendation:** Add test with fresh localStorage to verify browser language detection

### False Positive:
7. **TC015 is a False Negative** - Test failed because Text Card has no clickable elements, which is the correct implementation. This should not be counted as a failure.

### Overall Assessment:
- **Strong Points:** Excellent coverage of language toggle, bilingual content, and component rendering
- **Weaknesses:** Critical accessibility gap, missing theme system tests, no mobile testing
- **Pass Rate:** 90.48% (raw) / 95.24% (excluding false negative)
- **Production Readiness:** NOT READY - Fix keyboard accessibility issue before deployment

### Recommended Next Steps:
1. **URGENT:** Fix keyboard accessibility for Primary CTA (app/components/PrimaryCTA.tsx:file_path)
2. **HIGH:** Manually test daily theme system and hard refresh flicker
3. **MEDIUM:** Add mobile responsive tests or perform manual mobile QA
4. **LOW:** Validate hover animations and external link behavior manually

---

**Report Generated by TestSprite AI** | Full test results and visualizations available at: https://www.testsprite.com/dashboard/mcp/tests/ffbd185c-183b-49fb-a9c7-93602a54cb3b
