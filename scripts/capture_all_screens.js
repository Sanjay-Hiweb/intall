async (page) => {
  // Set standard recommended viewport: 1440 x 900
  await page.setViewportSize({ width: 1440, height: 900 });

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const results = [];

  console.log('[Capture] Starting capture of all 12 architectural screenshots...');

  // ─────────────────────────────────────────────────────────────
  // 1. Home / Dashboard
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 1/12] Home / Dashboard...');
  // First ensure session cookie is present so home doesn't redirect
  await page.goto('http://localhost:8000/auth/dev-login?next=/home.html', { waitUntil: 'networkidle' });
  await sleep(800);
  await page.screenshot({
    path: 'screenshots\\01_home_dashboard.png',
    scale: 'css',
    type: 'png'
  });
  results.push('01_home_dashboard.png');

  // ─────────────────────────────────────────────────────────────
  // 2. Plot Dimensions (Screen 1)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 2/12] Plot Dimensions (Screen 1)...');
  await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle' });
  await sleep(600);
  await page.evaluate(() => {
    if (typeof closeGuideModal === 'function') closeGuideModal();
    if (typeof goToScreen === 'function') goToScreen(1);
    const wInput = document.getElementById('plotWidth');
    const lInput = document.getElementById('plotLength');
    if (wInput) { wInput.value = '35'; wInput.dispatchEvent(new Event('input')); }
    if (lInput) { lInput.value = '50'; lInput.dispatchEvent(new Event('input')); }
    if (typeof onPlotInputChanged === 'function') onPlotInputChanged();
    if (typeof renderPlotPreview === 'function') renderPlotPreview();
  });
  await sleep(600);
  await page.screenshot({
    path: 'screenshots\\02_plot_dimensions.png',
    scale: 'css',
    type: 'png'
  });
  results.push('02_plot_dimensions.png');

  // ─────────────────────────────────────────────────────────────
  // 3. Requirements (Screen 2)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 3/12] Requirements (Screen 2)...');
  await page.evaluate(() => {
    if (typeof closeGuideModal === 'function') closeGuideModal();
    if (typeof goToScreen === 'function') goToScreen(2);
    // Select 3 BHK
    const bhkBtns = document.querySelectorAll('.chip-btn');
    bhkBtns.forEach(b => {
      if (b.textContent.trim().startsWith('3')) b.click();
    });
    // Ensure parking is enabled
    const parkToggle = document.getElementById('hasParking');
    if (parkToggle && !parkToggle.checked) {
      parkToggle.checked = true;
      parkToggle.dispatchEvent(new Event('change'));
    }
  });
  await sleep(600);
  await page.screenshot({
    path: 'screenshots\\03_requirements.png',
    scale: 'css',
    type: 'png'
  });
  results.push('03_requirements.png');

  // ─────────────────────────────────────────────────────────────
  // 4. Template Selection (Screen 3)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 4/12] Template Selection (Screen 3)...');
  await page.evaluate(() => {
    if (typeof findCandidates === 'function') findCandidates();
    if (typeof goToScreen === 'function') goToScreen(3);
  });
  await sleep(800);
  await page.screenshot({
    path: 'screenshots\\04_template_selection.png',
    scale: 'css',
    type: 'png'
  });
  results.push('04_template_selection.png');

  // ─────────────────────────────────────────────────────────────
  // 5. Plan Validation (Screen 4 Details & Constraints)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 5/12] Plan Validation (Screen 4)...');
  await page.evaluate(() => {
    if (state.candidates && state.candidates.length > 0) {
      selectCandidate(state.candidates[0]);
      useSelectedCandidate();
    }
    if (typeof switchViewMode === 'function') switchViewMode('2d-furnished');
  });
  await sleep(800);
  await page.screenshot({
    path: 'screenshots\\05_plan_validation.png',
    scale: 'css',
    type: 'png'
  });
  results.push('05_plan_validation.png');

  // ─────────────────────────────────────────────────────────────
  // 6. 2D Blueprint (Screen 4 Complete Floor Plan)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 6/12] 2D Blueprint...');
  await page.evaluate(() => {
    if (typeof switchViewMode === 'function') switchViewMode('2d-furnished');
    if (typeof render2DPlan === 'function') render2DPlan();
  });
  await sleep(800);
  await page.screenshot({
    path: 'screenshots\\06_2d_blueprint.png',
    scale: 'css',
    type: 'png'
  });
  results.push('06_2d_blueprint.png');

  // ─────────────────────────────────────────────────────────────
  // 7. 3D Visualization (Screen 4 3D Villa Model)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 7/12] 3D Visualization...');
  await page.evaluate(() => {
    if (typeof switchViewMode === 'function') switchViewMode('3d');
    if (typeof set3DCameraPreset === 'function') set3DCameraPreset('iso');
  });
  await sleep(1400);
  await page.screenshot({
    path: 'screenshots\\07_3d_visualization.png',
    scale: 'css',
    type: 'png'
  });
  results.push('07_3d_visualization.png');

  // ─────────────────────────────────────────────────────────────
  // 8. First-Person Walkthrough (Interior & Minimap)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 8/12] First-Person Walkthrough...');
  await page.evaluate(() => {
    if (typeof switchViewMode === 'function') switchViewMode('3d');
    if (typeof startWalkthroughMode === 'function') startWalkthroughMode();
  });
  await sleep(1200);
  await page.screenshot({
    path: 'screenshots\\08_first_person_walkthrough.png',
    scale: 'css',
    type: 'png'
  });
  results.push('08_first_person_walkthrough.png');

  // Exit walkthrough mode cleanly
  await page.evaluate(() => {
    if (window.walkthroughController && window.walkthroughController.exit) {
      window.walkthroughController.exit();
    }
  });
  await sleep(500);

  // ─────────────────────────────────────────────────────────────
  // 9. Bylaws Audit (Municipal Zoning & Compliance)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 9/12] Bylaws Audit Modal...');
  await page.evaluate(async () => {
    if (typeof openAuditModal === 'function') await openAuditModal();
  });
  await sleep(1000);
  await page.screenshot({
    path: 'screenshots\\09_bylaws_audit.png',
    scale: 'css',
    type: 'png'
  });
  results.push('09_bylaws_audit.png');

  // Close audit modal
  await page.evaluate(() => {
    if (typeof closeAuditModal === 'function') closeAuditModal();
  });
  await sleep(400);

  // ─────────────────────────────────────────────────────────────
  // 10. Bill of Materials (Quantity Takeoff & Cost Estimation)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 10/12] Bill of Materials Modal...');
  await page.evaluate(async () => {
    if (typeof openBOMModal === 'function') await openBOMModal();
  });
  await sleep(1000);
  await page.screenshot({
    path: 'screenshots\\10_bill_of_materials.png',
    scale: 'css',
    type: 'png'
  });
  results.push('10_bill_of_materials.png');

  // Close BOM modal
  await page.evaluate(() => {
    if (typeof closeBOMModal === 'function') closeBOMModal();
  });
  await sleep(400);

  // ─────────────────────────────────────────────────────────────
  // 11. Google Authentication (Sign-In Interface)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 11/12] Google Authentication (/signin)...');
  await page.goto('http://localhost:8000/auth/logout', { waitUntil: 'networkidle' });
  await page.goto('http://localhost:8000/signin', { waitUntil: 'networkidle' });
  await sleep(800);
  await page.screenshot({
    path: 'screenshots\\11_google_authentication.png',
    scale: 'css',
    type: 'png'
  });
  results.push('11_google_authentication.png');

  // ─────────────────────────────────────────────────────────────
  // 12. Saved Plans (SQLite Storage & Revision History)
  // ─────────────────────────────────────────────────────────────
  console.log('[Capture 12/12] Saved Plans (Persistence & History)...');
  await page.goto('http://localhost:8000/auth/dev-login?next=/index.html', { waitUntil: 'networkidle' });
  await sleep(800);
  await page.evaluate(async () => {
    if (typeof closeGuideModal === 'function') closeGuideModal();
    if (typeof selectCandidate === 'function' && state.candidates && state.candidates.length > 0) {
      selectCandidate(state.candidates[0]);
      useSelectedCandidate();
    }
    // Save current plan to ensure there is a record and revision
    if (typeof savePlanToCloud === 'function') {
      try { await savePlanToCloud(); } catch(e) {}
    }
    if (typeof openShareModal === 'function') {
      await openShareModal();
    }
  });
  await sleep(1000);
  await page.screenshot({
    path: 'screenshots\\12_saved_plans.png',
    scale: 'css',
    type: 'png'
  });
  results.push('12_saved_plans.png');

  console.log('[Capture] Complete! Captured:', results);
  return results;
}
