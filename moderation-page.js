(function(){
  'use strict';

  const state = document.getElementById('moderationState');
  const queue = document.getElementById('moderationQueue');
  let loading = false;
  let reloadRequested = false;
  let items = [];
  let activeFilter = 'all';

  const TYPE_LABELS = { flag:'Hazard', photo:'Photo', review:'Review', placeDog:'Place report', correction:'Page correction' };
  const CORRECTION_TOPICS = { start:'The start', signs:'The signs', route:'The directions', rules:'Dog rules', other:'Something else' };

  function element(tag, className, text){
    const node = document.createElement(tag);
    if(className) node.className = className;
    if(text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function dateLabel(value){
    if(value && typeof value.toDate === 'function'){
      return value.toDate().toLocaleString();
    }
    return 'Timestamp unavailable';
  }

  function detailsFor(item){
    const content = item.content || {};
    const wrap = element('div', 'moderation-content');
    if(content.type) wrap.appendChild(element('p', '', `Hazard: ${content.type}`));
    if(content.km !== null && content.km !== undefined){
      wrap.appendChild(element('p', '', `Position: km ${content.km}`));
    }
    if(content.rating) wrap.appendChild(element('p', '', `Rating: ${content.rating}/5`));
    if(content.hikedOn) wrap.appendChild(element('p', '', `Hiked on: ${content.hikedOn}`));
    if(content.text) wrap.appendChild(element('p', '', content.text));
    if(content.image){
      const image = element('img', 'moderation-photo');
      image.src = content.image;
      image.alt = content.caption || 'Submitted trail photo';
      wrap.appendChild(image);
    }
    if(content.caption) wrap.appendChild(element('p', '', content.caption));
    // A correction to the page: private, never shown. "Accept" means the
    // walk's data is to be fixed (data/trail-about.json or its record).
    if(item.type === 'correction'){
      wrap.appendChild(element('p', '', `Walk: ${content.trailName || item.trailId}`));
      wrap.appendChild(element('p', '', `About: ${CORRECTION_TOPICS[content.topic] || content.topic}`));
    }
    if(item.type === 'placeDog'){
      wrap.appendChild(element('p', '', `Place: ${content.placeName || item.targetId}`));
      wrap.appendChild(element('p', '', `Policy: ${content.policy}`));
      wrap.appendChild(element('p', '', `Evidence: ${content.evidence}`));
      if(content.note) wrap.appendChild(element('p', '', `Note: ${content.note}`));
    }
    if(item.type === 'flag'){
      wrap.appendChild(element(
        'p',
        '',
        `Hazard evidence: ${content.confirmationSource || 'community'} · ` +
        `${content.confirmations || 0} confirmed · ${content.disputes || 0} disputed`
      ));
      wrap.appendChild(element('p', '', `Expires: ${dateLabel(content.expiresAt)}`));
    }
    return wrap;
  }

  function action(status, label, confirmationSource){
    const button = element('button', '', label);
    button.type = 'button';
    button.dataset.status = status;
    if(confirmationSource) button.dataset.confirmationSource = confirmationSource;
    return button;
  }

  function actionsFor(item){
    if(item.type === 'flag' && item.status === 'pending') return [
      action('visible', 'Publish unconfirmed', 'community'),
      action('visible', 'Publish · ORMA reviewed', 'dolopaws-reviewed'),
      action('visible', 'Publish · official source', 'official'),
      action('hidden', 'Hide'),
      action('removed', 'Remove'),
    ];
    if(item.type === 'flag' && ['visible', 'reported'].includes(item.status)) return [
      action('visible', 'Keep active · unconfirmed', 'community'),
      action('visible', 'Keep active · ORMA reviewed', 'dolopaws-reviewed'),
      action('visible', 'Keep active · official source', 'official'),
      action('hidden', 'Hide'),
      action('removed', 'Remove'),
    ];
    if(item.type === 'correction' && item.status === 'pending') return [
      action('visible', 'Accept · fix the page'), action('hidden', 'Not needed'), action('removed', 'Remove'),
    ];
    if(item.status === 'pending') return [
      action('visible', 'Publish'), action('hidden', 'Hide'), action('removed', 'Remove'),
    ];
    if(item.status === 'reported') return [
      action('visible', 'Keep visible'), action('hidden', 'Hide'), action('removed', 'Remove'),
    ];
    if(item.status === 'visible') return [
      action('visible', 'Dismiss report'), action('hidden', 'Hide'), action('removed', 'Remove'),
    ];
    if(item.status === 'hidden') return [
      action('visible', 'Restore'), action('removed', 'Remove'),
    ];
    if(item.status === 'removed') return [action('visible', 'Restore')];
    return [];
  }

  function renderCard(item){
    const card = element('article', 'moderation-card');
    const meta = element('div', 'moderation-meta');
    meta.append(
      element('span', 'moderation-chip', TYPE_LABELS[item.type] || item.type),
      element('span', 'moderation-chip', item.status),
      element('span', '', item.trailId ? `Trail: ${item.trailId}` : `Place: ${item.targetId}`),
      element('span', '', `Author: ${item.authorUid}`),
      element('span', '', dateLabel(item.createdAt))
    );
    card.append(meta, detailsFor(item));
    if(item.reportReasons && item.reportReasons.length){
      const reports = element('div', 'moderation-reports');
      reports.appendChild(element('strong', '', 'Open report reasons'));
      const list = element('ul');
      item.reportReasons.forEach(reason => {
        const row = element(
          'li',
          '',
          `${reason.text} · reported ${dateLabel(reason.createdAt)}`
        );
        list.appendChild(row);
      });
      reports.appendChild(list);
      card.appendChild(reports);
    }
    const reasonLabel = element('label', 'moderation-reason');
    reasonLabel.appendChild(element('span', '', 'Internal decision note (optional)'));
    const reason = element('textarea');
    reason.maxLength = 300;
    reasonLabel.appendChild(reason);
    card.appendChild(reasonLabel);
    const actions = element('div', 'moderation-actions');
    actionsFor(item).forEach(button => {
      button.addEventListener('click', async () => {
        if(button.dataset.status === 'removed' &&
           !window.confirm('Remove this contribution from the community surface?')) return;
        actions.querySelectorAll('button').forEach(control => { control.disabled = true; });
        state.classList.remove('is-error');
        state.textContent = 'Saving moderation decision…';
        const result = await window.DoloPawsModeration.decide(
          item,
          button.dataset.status,
          reason.value.trim(),
          { confirmationSource: button.dataset.confirmationSource || null }
        );
        if(!result.ok){
          state.classList.add('is-error');
          state.textContent = 'The decision was not saved. Check access and try again.';
          actions.querySelectorAll('button').forEach(control => { control.disabled = false; });
          return;
        }
        await loadQueue();
      });
      actions.appendChild(button);
    });
    card.appendChild(actions);
    return card;
  }

  function typeCount(type){ return items.filter(item => item.type === type).length; }

  function updateSummary(){
    const values = {
      communityPendingCount:items.length,
      communityHazardCount:typeCount('flag'),
      communityPhotoCount:typeCount('photo'),
      communityReviewCount:typeCount('review') + typeCount('placeDog'),
    };
    Object.entries(values).forEach(([id,value]) => {
      const node = document.getElementById(id);
      if(node) node.textContent = String(value);
    });
    document.querySelectorAll('[data-moderation-filter]').forEach(button => {
      const filter = button.dataset.moderationFilter;
      const count = filter === 'all' ? items.length : typeCount(filter);
      const countNode = button.querySelector('span');
      if(countNode) countNode.textContent = String(count);
      button.classList.toggle('is-active', filter === activeFilter);
      button.setAttribute('aria-pressed', String(filter === activeFilter));
    });
  }

  function renderQueue(){
    queue.replaceChildren();
    const visible = activeFilter === 'all' ? items : items.filter(item => item.type === activeFilter);
    visible.forEach(item => queue.appendChild(renderCard(item)));
    if(!visible.length){
      queue.appendChild(element('p', 'moderation-empty', activeFilter === 'all'
        ? 'Nothing needs a community moderation decision.'
        : `No ${TYPE_LABELS[activeFilter] || activeFilter} submissions need a decision.`));
    }
    updateSummary();
  }

  document.querySelectorAll('[data-moderation-filter]').forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.moderationFilter || 'all';
      renderQueue();
    });
  });

  async function loadQueue(){
    if(loading){
      reloadRequested = true;
      return;
    }
    if(!window.DoloPawsModeration) return;
    loading = true;
    state.classList.remove('is-error');
    state.textContent = 'Loading private moderation queue…';
    const result = await window.DoloPawsModeration.getQueue();
    if(!result.ok){
      queue.replaceChildren();
      state.classList.add('is-error');
      state.textContent = result.error === 'moderator-required'
        ? 'Access denied. Sign in with an authorized moderator account.'
        : 'The moderation queue is currently unavailable.';
      loading = false;
      if(reloadRequested){
        reloadRequested = false;
        loadQueue();
      }
      return;
    }
    items = result.items;
    renderQueue();
    state.textContent = items.length
      ? `${items.length} contribution${items.length === 1 ? '' : 's'} need a human decision.`
      : 'The moderation queue is clear.';
    showNoticeComposer();
    loading = false;
    if(reloadRequested){
      reloadRequested = false;
      loadQueue();
    }
  }

  // ---- Site notices: broadcast items for every visitor's notification
  // centre. The composer appears only once the queue has proven moderator
  // access (rules enforce the claim regardless).
  let composerWired = false;
  function showNoticeComposer(){
    const composer = document.getElementById('noticeComposer');
    if(!composer) return;
    composer.hidden = false;
    if(composerWired) { renderNoticeList(); return; }
    composerWired = true;
    const form = document.getElementById('noticeForm');
    const status = document.getElementById('noticeStatus');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submit = document.getElementById('noticeSubmit');
      submit.disabled = true;
      status.textContent = 'Posting…';
      const result = await window.DoloPawsModeration.addSiteNotice({
        title: document.getElementById('noticeTitle').value.trim(),
        body: document.getElementById('noticeBody').value.trim(),
        href: document.getElementById('noticeHref').value.trim() || null,
        type: document.getElementById('noticeType').value,
        expiresDays: parseFloat(document.getElementById('noticeExpiry').value) || undefined,
      });
      submit.disabled = false;
      status.textContent = result.ok ? 'Notice posted.' : 'Posting failed. Check access and try again.';
      if(result.ok){ form.reset(); renderNoticeList(); }
    });
    renderNoticeList();
  }

  async function renderNoticeList(){
    const list = document.getElementById('noticeList');
    if(!list || typeof window.DoloPawsModeration.getSiteNotices !== 'function') return;
    const result = await window.DoloPawsModeration.getSiteNotices();
    list.replaceChildren();
    if(!result.ok) return;
    result.notices.forEach(notice => {
      const row = element('div', 'moderation-content');
      row.appendChild(element('p', '', `${notice.title} — ${notice.body}`));
      const meta = element('p', '', `${notice.type} · ${dateLabel(notice.createdAt)}`);
      meta.style.color = '#8A9689';
      row.appendChild(meta);
      const del = element('button', '', 'Delete notice');
      del.type = 'button';
      del.addEventListener('click', async () => {
        del.disabled = true;
        const deleted = await window.DoloPawsModeration.deleteSiteNotice(notice.id);
        if(deleted.ok) renderNoticeList();
        else del.disabled = false;
      });
      row.appendChild(del);
      list.appendChild(row);
    });
  }

  function boot(){
    if(!(window.DoloPawsAuth && window.DoloPawsModeration)) return;
    loadQueue();
  }

  const refresh = document.getElementById('moderationRefresh');
  if(refresh) refresh.addEventListener('click', loadQueue);

  if(window.DoloPawsAuthReady) boot();
  else window.addEventListener('dolopaws-auth-ready', boot, { once:true });
})();
