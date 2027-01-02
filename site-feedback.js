/* Site feedback for Learn Blender from Scratch. No account or identity fields. */
const FIREBASE_CONFIG = {"apiKey":"AIzaSyB8eoL2yaHeoeIqOQMjvIBSsVm4dHlGmeo","authDomain":"english-learn-eg26.firebaseapp.com","projectId":"english-learn-eg26","appId":"1:642884386219:web:5232b1b1eb11dbf4ff66ee","messagingSenderId":"642884386219"};
const FIREBASE_SDK = '10.14.1';
const APP_NAME = 'blender-site-feedback';
const ABACUS_HIT_BASE = 'https://abacus.jasoncameron.dev/hit/oln-bl-ed5f3abf2eb1/';
const COLLECTION = 'blenderRatings';

(() => {
  if (location.hostname !== 'openlearn-eg26.github.io' || !document.body) return;
  if (document.getElementById('site-feedback-launcher')) return;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const launcher = make('button', 'site-feedback-launcher', 'Rate this site');
  launcher.id = 'site-feedback-launcher';
  launcher.type = 'button';
  launcher.setAttribute('aria-haspopup', 'dialog');
  launcher.setAttribute('aria-controls', 'site-feedback-dialog');

  const dialog = document.createElement('dialog');
  dialog.className = 'site-feedback-dialog';
  dialog.id = 'site-feedback-dialog';
  dialog.setAttribute('aria-labelledby', 'site-feedback-title');
  dialog.setAttribute('aria-describedby', 'site-feedback-explainer');

  const panel = make('div', 'site-feedback-panel');
  const header = make('div', 'site-feedback-header');
  const title = make('h2', 'site-feedback-title', 'Rate this site');
  title.id = 'site-feedback-title';
  const close = make('button', 'site-feedback-close', 'Close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close rating form');
  header.append(title, close);

  const explainer = make('p', 'site-feedback-explainer', 'Your rating is sent without a sign-in or personal-detail fields. If you leave a comment, it is stored privately and not shown on the site. Please do not include names, email addresses, phone numbers, or other personal details.');
  explainer.id = 'site-feedback-explainer';

  const form = document.createElement('form');
  form.className = 'site-feedback-form';
  const ratingSet = document.createElement('fieldset');
  ratingSet.className = 'site-feedback-rating';
  const legend = make('legend', '', 'Choose a rating from 1 to 5 stars');
  const starRow = make('div', 'site-feedback-stars');
  const starInputs = [];
  for (let value = 1; value <= 5; value += 1) {
    const id = 'site-feedback-star-' + value;
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'stars';
    input.id = id;
    input.value = String(value);
    input.required = true;
    input.setAttribute('aria-label', value + (value === 1 ? ' star' : ' stars'));
    const label = document.createElement('label');
    label.className = 'site-feedback-star';
    label.htmlFor = id;
    label.title = value + (value === 1 ? ' star' : ' stars');
    const glyph = make('span', 'site-feedback-star-glyph', '★');
    glyph.setAttribute('aria-hidden', 'true');
    label.append(input, glyph);
    starRow.appendChild(label);
    starInputs.push({ input, label });
  }
  ratingSet.append(legend, starRow);

  const commentLabel = make('label', 'site-feedback-comment-label', 'Optional comment');
  commentLabel.htmlFor = 'site-feedback-comment';
  const comment = document.createElement('textarea');
  comment.id = 'site-feedback-comment';
  comment.name = 'comment';
  comment.rows = 4;
  comment.maxLength = 400;
  comment.autocomplete = 'off';
  comment.setAttribute('aria-describedby', 'site-feedback-limit site-feedback-explainer');
  const limit = make('p', 'site-feedback-limit', 'Up to 400 characters. Keep it about the lessons and site.');
  limit.id = 'site-feedback-limit';

  const trapLabel = make('label', 'site-feedback-honeypot-label', 'Website');
  trapLabel.htmlFor = 'site-feedback-website';
  const trap = document.createElement('input');
  trap.id = 'site-feedback-website';
  trap.name = 'website';
  trap.type = 'text';
  trap.autocomplete = 'off';
  trap.tabIndex = -1;
  trap.setAttribute('aria-hidden', 'true');
  const trapWrap = make('div', 'site-feedback-honeypot');
  trapWrap.append(trapLabel, trap);

  const status = make('p', 'site-feedback-status', '');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const actions = make('div', 'site-feedback-actions');
  const submit = make('button', 'site-feedback-submit', 'Send rating');
  submit.type = 'submit';
  const cancel = make('button', 'site-feedback-cancel', 'Cancel');
  cancel.type = 'button';
  actions.append(submit, cancel);
  form.append(ratingSet, commentLabel, comment, limit, trapWrap, status, actions);
  panel.append(header, explainer, form);
  dialog.appendChild(panel);
  document.body.append(launcher, dialog);

  const selectedStars = () => {
    const chosen = starInputs.find(item => item.input.checked);
    return chosen ? Number(chosen.input.value) : 0;
  };
  const paintStars = (value) => {
    for (const item of starInputs) item.label.classList.toggle('is-selected', value > 0 && Number(item.input.value) <= value);
  };
  for (const item of starInputs) {
    item.input.addEventListener('change', () => paintStars(selectedStars()));
  }
  launcher.addEventListener('click', () => {
    status.textContent = '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  });
  close.addEventListener('click', () => dialog.close());
  cancel.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  let firestorePromise;
  async function savePrivateComment(stars, text, day) {
    if (!firestorePromise) {
      firestorePromise = (async () => {
        const base = 'https://www.gstatic.com/firebasejs/' + FIREBASE_SDK + '/';
        const [appSdk, dbSdk] = await Promise.all([
          import(base + 'firebase-app.js'),
          import(base + 'firebase-firestore.js')
        ]);
        const app = appSdk.getApps().find(item => item.name === APP_NAME) || appSdk.initializeApp(FIREBASE_CONFIG, APP_NAME);
        return { db: dbSdk.getFirestore(app), dbSdk };
      })();
    }
    const { db, dbSdk } = await firestorePromise;
    await dbSdk.addDoc(dbSdk.collection(db, COLLECTION), {
      stars,
      comment: text,
      day,
      ts: Date.now()
    });
  }

  async function hitCounter(key) {
    const response = await fetch(ABACUS_HIT_BASE + encodeURIComponent(key), {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      keepalive: true
    });
    if (!response.ok) throw new Error('counter update failed: ' + response.status);
    const result = await response.json();
    if (!Number.isFinite(result.value)) throw new Error('counter returned no value');
    return result;
  }

  function containsContactDetails(text) {
    const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
    const url = /\bhttps?:\/\//i.test(text);
    const phone = /(?:^|\s)\+?\d[\d ()-]{6,}\d(?:$|\s)/.test(text);
    return email || url || phone;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (trap.value.trim()) {
      status.textContent = 'Thanks for helping us improve the site.';
      form.reset();
      paintStars(0);
      return;
    }
    const stars = selectedStars();
    if (stars < 1 || stars > 5) return;
    const text = comment.value.trim().replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ');
    if (text.length > 400) {
      status.textContent = 'Please keep your comment under 400 characters.';
      comment.focus();
      return;
    }
    if (text && containsContactDetails(text)) {
      status.textContent = 'Please remove contact details or links. The site does not collect personal information.';
      comment.focus();
      return;
    }

    const oldLabel = submit.textContent;
    submit.disabled = true;
    status.textContent = 'Sending your rating…';
    const day = new Date().toISOString().slice(0, 10);
    const dayKey = 'd-' + day.replace(/-/g, '');
    let commentSaved = false;
    let successfulHits = 0;
    let partialSaved = false;
    try {
      if (text) {
        await savePrivateComment(stars, text, day);
        commentSaved = true;
      }
      const results = await Promise.allSettled([
        hitCounter('r-total'),
        hitCounter('r-' + stars),
        hitCounter(dayKey)
      ]);
      successfulHits = results.filter(result => result.status === 'fulfilled').length;
      if (successfulHits !== 3) throw new Error('rating counters did not all confirm');
      form.reset();
      paintStars(0);
      status.textContent = 'Thank you. Your rating was counted. Any comment stays private and is not displayed on the site.';
    } catch (error) {
      console.warn('Site feedback submission did not fully complete.');
      if (commentSaved || successfulHits > 0) {
        partialSaved = true;
        form.dataset.feedbackSaved = 'true';
        status.textContent = 'Some of your feedback may already be saved, but the rating counters did not all confirm. Please do not submit this rating again.';
      } else {
        status.textContent = 'We could not submit the rating right now. Please try again shortly.';
      }
    } finally {
      submit.textContent = oldLabel;
      submit.disabled = partialSaved;
    }
  });
})();
