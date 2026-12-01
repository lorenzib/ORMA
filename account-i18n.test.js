const fs = require('fs');
const path = require('path');

const account = fs.readFileSync(path.join(__dirname, 'account.js'), 'utf8');
const profileDesign = fs.readFileSync(path.join(__dirname, 'profile-design.js'), 'utf8');
const accountHtml = fs.readFileSync(path.join(__dirname, 'account.html'), 'utf8');

describe('account-management translation boundary', () => {
  test('core profile and destructive lifecycle states use stable keys', () => {
    [
      'account.validation.name',
      'account.saving',
      'account.savedReturning',
      'account.dogAdded',
      'account.saveError',
      'account.removeConfirm',
      'account.logout.activeData',
      'account.logout.error',
      'account.delete.deleting',
      'account.signedOut',
      'account.yourDog',
      'account.breedHint',
      'account.card.copied',
    ].forEach(key => expect(account).toContain(`tKey('${key}'`));
    expect(account).toContain("labelKey:'account.sensitivity.heat'");
    expect(account).toContain("'account.notification.hazards'");
    expect(account).toContain('serviceMessage(result)');
  });

  test('the signed-out message is rendered once, in the login card', () => {
    expect(account).not.toContain("subline.textContent = tKey('account.signedOut'");
    expect(account).toContain('const signedOutCopy = loggedOutState.querySelector(\'[data-i18n="account.signedOut"]\');');
    expect(account).toMatch(/if\(!user\)\{[\s\S]*?subline\.hidden = true;/);
    expect(accountHtml).toContain('account.js?v=20261201-11');
  });

  test('verification and credential-management outcomes use stable keys', () => {
    [
      'account.contribution.verified',
      'account.contribution.checking',
      'account.email.sent',
      'account.password.sent',
    ].forEach(key => expect(account).toContain(`tKey('${key}'`));
  });

  test('account deletion displays stable service messages instead of raw English results', () => {
    expect(account).toContain('deleteStatus.textContent = serviceMessage(result)');
  });

  test('live profile impact and save states use stable translation keys', () => {
    [
      'account.impact.noCap',
      'account.impact.distanceJoint',
      'account.impact.steepModerateReason',
      'account.impact.heatDeclared',
      'account.dogAddedSuccess',
      'account.profileSaved',
    ].forEach(key => expect(profileDesign).toContain(`t('${key}'`));
  });

  test('static profile, security, and deletion surfaces declare translation keys', () => {
    [
      'account.profile.basics',
      'account.profile.healthHelp',
      'account.human.title',
      'account.vet.title',
      'account.settings.details',
      'account.delete.retentionSummary',
      'account.footer.blurb',
    ].forEach(key => expect(accountHtml).toContain(`data-i18n="${key}"`));
  });
});
