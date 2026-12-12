// ======================== TRADUCTIONS DU SITE TIP ========================
// Le français est le texte d'origine de index.html : il n'est pas répété ici.
// Chaque élément traduit porte data-i18n="clé" (contenu) ou data-i18n-ph="clé" (placeholder).
// Lien direct vers une langue : https://volley83.github.io/tip/?lang=it (fr, en, it, es, pt).

const I18N_LANGS = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'pt', label: 'PT', name: 'Português' },
];

// Mots des dates écrites en français dans le bloc « ÉDITION À VENIR » (TIP.dates, TIP.dateLimiteClubs…)
const I18N_DATE_WORDS = {
  fr: { days: ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],
        months: ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'] },
  en: { days: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
        months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
        and: 'and', before: 'before' },
  it: { days: ['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'],
        months: ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],
        and: 'e', before: 'prima del' },
  es: { days: ['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],
        months: ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
        and: 'y', before: 'antes del', de: true },
  pt: { days: ['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado','domingo'],
        months: ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],
        and: 'e', before: 'antes de', de: true },
};

const I18N = {
// ---------------------------------------------------------------- ENGLISH
en: {
  n_pres: '🏐 Overview', n_home: '🏆 Home', n_arch: '🏆 Roll of honour',
  n_terr: '🏟 Match order',
  n_t1m: 'Round 1 – Boys', n_t1f: 'Round 1 – Girls', n_t2m: 'Round 2 – Boys', n_t2f: 'Round 2 – Girls',
  n_fm: '🏅 Finals – Boys', n_ff: '🏅 Finals – Girls', n_cl: 'Final ranking', n_search: '🧭 My team',

  p_place: '📍 <b>Hyères (Var, France)</b> · Golf-Hôtel and Costebelle sports halls',
  p_teams: '🏐 <b>40 girls\' teams</b> and <b>40 boys\' teams</b>',
  p_dossier: '⬇ Full information pack (PDF, in French)',
  p_alert: `<strong id="alert-title">Places are limited, so don't wait to complete your registration!</strong><br>
      <span id="alert-open-soon">Registration opens on this website on <b data-cfg="ouvertureInscriptionsTxt"></b>. Selection teams or groups of clubs: apply before <b data-cfg="dateLimiteCandidatures"></b>. </span>Fill in the registration form, then pay the entry fee using the link given at the end of the form. Until <b data-cfg="dateLimiteClubs"></b>, only one team per gender and per club. After that, remaining places go to teams on the waiting list.`,
  p_intro: `<p>Every year, at the end of the season, the Comité du Var organises a big tournament for under-11s, <strong>under the Mediterranean sun</strong>. It usually brings together <strong>40 girls' teams and 40 boys' teams</strong> from all over France and neighbouring countries (Italy, Switzerland, Spain…), <strong>and even from the other side of the world: Réunion, Mayotte, Guadeloupe!</strong> Since 2009, the tournament has been approved by the European Volleyball Confederation (CEV).</p>
      <p>The children experience a weekend just like a national final, with <strong>lots of rewards for every participant</strong>: T-shirt, water bottle, cup, whistle, medal and a gift (in 2026, a bum bag), not to mention the podium trophies and special awards. With so many teams, everyone plays at their own level: the best fight for the podium (<strong>ideal preparation for the end-of-season finals</strong>), others gain experience, and beginners give everything for a win that makes their day!</p>`,
  p_keyfacts: `<div class="keyfact"><div class="val">80</div><div class="lbl">teams<br>40 girls · 40 boys</div></div>
      <div class="keyfact"><div class="val">2 days</div><div class="lbl">of competition<br>on 10 courts</div></div>
      <div class="keyfact"><div class="val">8 to 9</div><div class="lbl">matches played<br>by each team</div></div>
      <div class="keyfact"><div class="val" data-cfg="prixTxt"></div><div class="lbl">per team<br>welcome pack included</div></div>`,
  p_h_reglement: 'Rules',
  p_rules: `<div class="info-card">
        <h3>👥 Teams and registration</h3>
        <ul>
          <li>Open to boys and girls <strong>born in <span data-cfg="naissance"></span> or later</strong>, registered with their national federation.</li>
          <li><strong>1 team per gender and per club</strong> until <span data-cfg="dateLimiteClubs"></span>. After that, remaining places go to the waiting list.</li>
          <li>Teams of <strong>2 players + up to 2 substitutes</strong>, and 1 coach per team.</li>
          <li>Selection teams (committee, regional federation), training-area teams and teams from groups of clubs are accepted under the <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">special rules</a>, on application before <span data-cfg="dateLimiteCandidatures"></span>.</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>🎁 Entry fee and welcome pack</h3>
        <ul>
          <li>Entry fee: <strong><span data-cfg="prixTxt"></span> per team</strong>.</li>
          <li>On arrival: 1 T-shirt per child and coach, 1 ball per team, 1 cup per child and coach, 1 water bottle per child, 1 bag per team.</li>
          <li>At the end of the tournament, for <strong>every</strong> team: medals, gifts for the children, a gift for the coach…</li>
        </ul>
        <h3 style="margin-top:18px">🏆 Extra awards</h3>
        <ul>
          <li><strong>Podium</strong>: trophies for the 6 podium teams (3 girls', 3 boys').</li>
          <li><strong>Individual awards</strong>: dream team, refereeing, youngest players…</li>
        </ul>
      </div>
      <div class="info-card wide">
        <h3>🏐 Rules of play</h3>
        <ul>
          <li>Court <strong>5 m × 10 m</strong>, net at <strong>2 m</strong>, official balls for the age group provided by the Comité du Var.</li>
          <li>One-handed hit serve. Maximum 3 consecutive serves per player, without the team losing the serve.</li>
          <li>No technical time-out: 1 time-out of 30 seconds per set and per coach. Free and unlimited substitutions.</li>
          <li>Matches are refereed by the teams that are not playing, according to a schedule set in advance. The coach of the refereeing team must be there to help. A referee instructor is present in each hall.</li>
        </ul>
        <p class="note">The organisers reserve the right to change these rules depending on how the tournament unfolds.</p>
      </div>`,
  p_h_prog: 'Programme',
  p_prog: `<div class="timeline-days">
        <div class="tl-day">
          <h4 data-cfg="jour1"></h4>
          <div class="tl-row"><span class="tl-time">8:15 – 9:00</span><span>Licence check and welcome pack handout<span class="tl-place">Golf-Hôtel sports hall · Allée Dussauge, 83400 Hyères-les-Palmiers</span></span></div>
          <div class="tl-row"><span class="tl-time">9:15</span><span>Opening speech and explanation of the tournament to the children</span></div>
          <div class="tl-row"><span class="tl-time">9:30 – 17:00</span><span>Phase 1 and phase 2 matches, no lunch break (food available on site)<span class="tl-place">Golf-Hôtel hall + Costebelle hall · 150 bd Félix Descroix, 83400 Hyères</span></span></div>
        </div>
        <div class="tl-day">
          <h4 data-cfg="jour2"></h4>
          <div class="tl-row"><span class="tl-time">9:00</span><span>Competition resumes (hall opens at 8:00), no lunch break</span></div>
          <div class="tl-row"><span class="tl-time">16:30</span><span>Finals</span></div>
          <div class="tl-row"><span class="tl-time">17:30</span><span>Closing speech and prize-giving</span></div>
          <div class="tl-row"><span class="tl-time">18:30</span><span>Departure of the teams</span></div>
        </div>
      </div>
      <p class="note" style="margin-top:14px">All teams must be present by 9:00 on <span data-cfg="jour1min"></span> at the latest. Times are approximate, especially for the finals and the ceremony.</p>`,
  p_h_deroul: '<h2>Tournament format</h2><div class="section-badge">Boys and girls</div><div class="section-line"></div>',
  p_phases: `<div class="phase-list">
        <div class="phase"><div class="phase-name">Phase 1<small><span data-cfg="jour1min"></span></small></div><div>The 40 teams are split into <strong>10 pools of 4</strong> by a seeded draw: never 2 teams from the same area in a pool, with as much geographical mix as possible.</div></div>
        <div class="phase"><div class="phase-name">Phase 2<small><span data-cfg="jour1min"></span></small></div><div>The top 2 of each pool and the 4 best third-placed teams go into the <strong>main draw</strong>: 24 teams in 8 pools of 3. The top 2 go through to the round of 16, the third-placed teams play for places 17 to 24.<br>The other 16 teams play the <strong>second draw</strong> in 4 pools of 4.</div></div>
        <div class="phase"><div class="phase-name">Final phase<small><span data-cfg="jour2min"></span></small></div><div><strong>Main draw:</strong> round of 16, quarter-finals, semi-finals and finals, for winners and losers alike.<br><strong>Places 17 to 24:</strong> classification quarter-finals, semi-finals and finals.<br><strong>Places 25 to 40:</strong> classification semi-finals and finals in groups of 4.</div></div>
      </div>
      <p class="note" style="margin-top:14px">By the end of the tournament, every team will have played 8 or 9 matches over the 2 days.</p>`,
  p_h_soiree: 'Evening and accommodation',
  p_evening: `<div class="info-card">
        <h3>🎉 Party evening</h3>
        <p style="font-size:14px;line-height:1.6">A party evening with dinner will be held on <strong>Saturday evening at ODALYS in La Londe</strong>.</p>
        <p class="note">More information coming soon!</p>
      </div>
      <div class="info-card">
        <h3>🏨 Accommodation</h3>
        <p style="font-size:14px;line-height:1.6;margin-bottom:12px">We do not organise group accommodation. Here are the places we usually work with; feel free to contact them:</p>
        <ul id="hebergements"></ul>
        <p style="font-size:14px;line-height:1.6;margin-top:14px">Prefer to look for yourself? The Provence Méditerranée tourist office lists all the hotels, campsites, residences and rentals in and around Hyères:</p>
        <p style="margin-top:10px"><a class="btn-cta secondary" href="https://www.provencemed.com/preparer-ma-venue/hebergements/" target="_blank" rel="noopener" style="font-size:15px;padding:10px 16px">🔎 See accommodation in Hyères ↗</a></p>
      </div>`,
  p_contact: `<div><strong style="color:#fff">Any questions?</strong> The organising team will be happy to help.</div>
      <div class="contact-links">
        <a href="mailto:contact@volley83.fr">✉ contact@volley83.fr</a>
        <a href="tel:+33613303425">📞 +33 6 13 30 34 25</a>
        <a href="https://www.facebook.com/tournoi.international" target="_blank" rel="noopener">📷 Photos from previous editions</a>
      </div>`,

  i_h: 'Registration',
  i_soon: `<strong>Registration opens on <span data-cfg="ouvertureInscriptionsTxt"></span>.</strong><br>
      The form will appear here on that date. Places are limited: save the date!<br>
      Selection team or group of clubs? <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">Selection team applications</a> are open now.`,
  i_closed: `<strong>Registration is closed.</strong><br>To join the waiting list: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  i_steps: `<div class="step"><span class="step-n">1</span>Fill in the whole registration form below.</div>
      <div class="step"><span class="step-n">2</span>Pay the entry fee (<span data-cfg="prixTxt"></span> per team) using the link given at the end of the form.</div>
      <div class="step"><span class="step-n">3</span>Your registration is confirmed once payment is received.</div>`,
  i_lead: `Until <strong data-cfg="dateLimiteClubs"></strong>, only one team per gender and per club. Selection teams or groups of clubs: register here too, once your <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">application</a> has been accepted.`,
  i_gf1: 'Form not showing?', i_gf2: 'Open it in a new tab ↗', i_gf3: 'Already filled in the form?', i_gf4: 'Pay the entry fee ↗',

  c_header: '<h2>Selection team application</h2><div class="section-badge">Selection teams or groups of clubs</div><div class="section-line"></div>',
  c_warn: `<div class="cw-title">Form reserved for selection teams and groups of clubs</div>
          <p>It only concerns teams from a <b>committee</b>, a <b>regional federation</b>, a <b>training area</b> or a <b>group of several clubs</b>.</p>
          <p><b>Are you a club registering your own team?</b> Do not fill in this form: use the <a href="#" onclick="showTab('inscription');return false">club registration form</a>, open from <span data-cfg="ouvertureInscriptionsTxt"></span>.</p>`,
  c_deadline: `<strong>Application deadline: <span data-cfg="dateLimiteCandidatures"></span></strong><br>
        Answer <span data-cfg="dateReponseSelections"></span>, the date registration opens.`,
  c_rules: `<h3>📋 Special rules</h3>
        <ul>
          <li>This concerns selection teams (committee, regional federation), training-area teams and teams from groups of clubs.</li>
          <li><strong>A maximum of 4 such teams</strong> per draw (boys and girls).</li>
          <li><strong>Applications must be sent before <span data-cfg="dateLimiteCandidatures"></span></strong>, using the application form.</li>
          <li>Clubs, committees or federations apply using the application form. After reviewing the applications and motivations, <strong>the answer is given <span data-cfg="dateReponseSelections"></span></strong>, the date registration opens.</li>
          <li>Once you have the answer, fill in the <a href="#" onclick="showTab('inscription');return false" style="color:var(--accent)">normal registration form</a> and pay the entry fee to confirm your participation.</li>
          <li>A club whose players play in a selection team or a group of clubs cannot enter its own team in the same draw (boys / girls).</li>
        </ul>`,
  c_closed: `<strong>Applications are closed.</strong><br>Any questions: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  c_lg1: 'The organisation', c_lg2: 'Teams requested', c_lg3: 'Contact', c_lg4: 'Motivation',
  c_l_type: 'Type of organisation <span class="req">*</span>',
  c_o0: 'Choose…', c_o1: 'Committee (provincial / departmental)', c_o2: 'Regional federation or committee', c_o3: 'Training area', c_o4: 'Group of clubs', c_o5: 'Other',
  c_l_struct: 'Name (committee, clubs…) <span class="req">*</span>', c_ph_struct: 'e.g. Geneva Volleyball Region',
  c_l_clubs: 'Clubs involved <span class="hint" style="display:inline">(required for a group of clubs or a training area)</span>',
  c_ph_clubs: 'For a group: list of the clubs',
  c_h_clubs: 'Reminder: these clubs cannot enter a club team in the same draw.',
  c_th1: 'Number of teams requested', c_th2: 'Number of players (approx.)', c_boys: 'Boys', c_girls: 'Girls',
  c_l_nom: 'Contact name <span class="req">*</span>', c_l_tel: 'Mobile <span class="req">*</span>', c_ph_tel: '+41 79 123 45 67', c_l_mail: 'Email <span class="req">*</span>',
  c_l_motiv: 'Why do you want to enter a selection team or a team from a group of clubs? <span class="req">*</span>',
  c_ph_motiv: 'Your activities during the year, preparation, other teams entered by this group…',
  c_ok: 'I have read the special rules for selection teams. <span class="req" style="color:var(--accent)">*</span>',
  c_submit: 'Send application',

  js_edition: '{n}{ord} edition',
  js_cta_insc_open: '📝 Register', js_cta_insc_soon: '📅 Registration opens ', js_cta_insc_closed: '🔒 Registration closed',
  js_tab_insc: '📝 Registration', js_tab_insc_soon: '📝 Registration (opens {d})',
  js_cta_cand: '🤝 Selection teams · apply before {d}', js_cta_cand_closed: '🤝 Selection teams: applications closed',
  js_tab_cand: '🤝 Selection teams (before {d})', js_tab_cand_plain: '🤝 Selection teams',
  js_gf_open: '📝 Open the registration form ↗', js_gf_soon: 'The registration form will be available soon.',
  js_c_err_fields: 'Please fill in the fields in red.',
  js_c_err_team: 'Please enter at least one team (boys or girls).',
  js_c_err_ok: 'Please tick the box to confirm you have read the special rules.',
  i_rules: `<h3>📋 Good to know</h3>
          <ul>
            <li>One team = 2 players + 2 substitutes maximum, born in <strong data-cfg="naissance"></strong> or later, and 1 coach.</li>
            <li>Until <strong data-cfg="dateLimiteClubs"></strong>, <strong>only one team per club and per tournament</strong> (girls / boys). A 2nd team is put on the waiting list.</li>
            <li>Entry fee: <strong data-cfg="prixTxt"></strong> per team. <strong>Registration is confirmed once payment is received.</strong></li>
            <li>Places are limited: a team registering when the tournament is full goes on the waiting list.</li>
          </ul>`,
  i_lg1: 'The club', i_l_type: 'You are registering <span class="req">*</span>', i_o_club: 'A club team', i_o_sel: 'A selection team or group of clubs (accepted application)',
  i_l_club: 'Full name of the club <span class="req">*</span>', i_ph_club: 'e.g. Volley Club Genève', i_l_ville: 'Town <span class="req">*</span>', i_l_pays: 'Country <span class="req">*</span>', i_l_mail: 'Club email <span class="req">*</span>',
  i_lg_f: 'Girls\' tournament', i_lg_m: 'Boys\' tournament', i_l_eq_f: 'Number of teams <span class="req">*</span>', i_l_eq_m: 'Number of teams <span class="req">*</span>',
  i_h_eq: 'Until <b data-cfg="dateLimiteClubs"></b>, <b>the 2nd team is put on the waiting list</b>. It will be confirmed if places remain after that date: do not pay for it before our confirmation.', i_o_2: '2 (the 2nd on the waiting list)', i_l_candmail: 'Email given in your application <span class="req">*</span>', i_h_candmail: 'Only for selection teams and groups of clubs whose application has been accepted by the Committee. Use the contact email of the application.', js_i_sel_ko: 'Registration refused: no accepted application matches this email. Only selection teams and groups of clubs approved by the Committee can register. Check the email used for the application, or register a club team.', js_i_sel_trop: 'The number of teams exceeds your accepted application. To add more, write to contact@volley83.fr.',
  i_l_joueurs_f: 'Number of players (approx.)', i_l_joueurs_m: 'Number of players (approx.)',
  i_l_ent: 'Coach\'s full name <span class="req">*</span>', i_l_entm: 'Coach\'s email <span class="req">*</span>', i_l_entt: 'Coach\'s mobile <span class="req">*</span>',
  i_h_ent: 'All tournament information (schedule, pools, results) will be sent to the coach.',
  i_lg_com: 'Comment', i_l_com: 'Anything to add? (optional)',
  i_ok: 'I understand that registration is only confirmed once the entry fee (<span data-cfg="prixTxt"></span> per team) has been paid. <span class="req" style="color:var(--accent)">*</span>',
  i_submit: 'Send registration',
  js_i_tab_f: 'Girls\' tournament', js_i_tab_m: 'Boys\' tournament', js_i_rest: '{n} place(s) available', js_i_full: 'full, registration on the waiting list',
  js_i_err_team: 'Please register at least one team (girls\' or boys\' tournament).', js_i_err_ok: 'Please tick the box about payment.',
  js_i_fail: 'Sending failed. Please try again in a moment or write to contact@volley83.fr.', js_i_submit: 'Send registration',
  js_i_st_ok: 'Registered · awaiting payment', js_i_st_wait: 'Waiting list', js_i_ok_h: '✓ Registration received, thank you!', js_i_team_n: 'team {n}',
  js_i_ok_pay: 'To confirm your registration, please pay the entry fee: <b>{prix} per team</b>, i.e. <b>{total}</b>.', js_i_pay: '💳 Pay the entry fee online ↗',
  js_i_ok_wait: 'Teams on the waiting list should not pay now: if a place becomes available, we will send you the payment link.', js_i_closed: 'Registrations are closed. For any request, write to contact@volley83.fr.', js_i_ok_mail: 'Any question: contact@volley83.fr', js_i_again: 'Register another club',
  le_h: 'Registered teams', le_lead: 'Teams are listed in the order their registration was confirmed (on receipt of payment). Registrations awaiting payment join the list as they are confirmed: a team that is slow to pay may be overtaken.', le_ok: '✓ Confirmed', le_att: 'Pending', le_list: 'Waiting list', le_sep_att: 'Awaiting confirmation (payment)', le_sep_liste: 'Waiting list', le_limite: '{n}-place limit', le_count: '{v} confirmed · {a} pending · {p} places', le_vide: 'No team yet.',
  js_c_sending: 'Sending…', js_c_submit: 'Send application',
  js_c_ok: '✓ Application received, thank you! We review every request and will reply {date} to {mail}.',
  js_c_fail: 'Sending failed. Please try again in a moment or email us at contact@volley83.fr.',
},

// ---------------------------------------------------------------- ITALIANO
it: {
  n_pres: '🏐 Presentazione', n_home: '🏆 Home', n_arch: '🏆 Albo d\'oro',
  n_terr: '🏟 Ordine delle partite',
  n_t1m: 'Fase 1 – Maschile', n_t1f: 'Fase 1 – Femminile', n_t2m: 'Fase 2 – Maschile', n_t2f: 'Fase 2 – Femminile',
  n_fm: '🏅 Fase finale – Maschile', n_ff: '🏅 Fase finale – Femminile', n_cl: 'Classifica generale', n_search: '🧭 La mia squadra',

  p_place: '📍 <b>Hyères (Var, Francia)</b> · Palestre Golf-Hôtel e Costebelle',
  p_teams: '🏐 <b>40 squadre femminili</b> e <b>40 squadre maschili</b>',
  p_dossier: '⬇ Dossier completo (PDF, in francese)',
  p_alert: `<strong id="alert-title">I posti sono limitati: non aspettate a completare l'iscrizione!</strong><br>
      <span id="alert-open-soon">Le iscrizioni apriranno su questo sito <b data-cfg="ouvertureInscriptionsTxt"></b>. Selezioni o raggruppamenti di club: candidatura entro il <b data-cfg="dateLimiteCandidatures"></b>. </span>Compilate il modulo d'iscrizione, poi pagate la quota tramite il link indicato alla fine del modulo. Fino al <b data-cfg="dateLimiteClubs"></b>, una sola squadra per sesso e per club. In seguito, i posti liberi vengono assegnati alle squadre in lista d'attesa.`,
  p_intro: `<p>Ogni anno, a fine stagione, il Comité du Var organizza un grande torneo per gli Under 11, <strong>sotto il sole del Mediterraneo</strong>. Riunisce di solito <strong>40 squadre femminili e 40 squadre maschili</strong> provenienti da tutta la Francia e dai paesi vicini (Italia, Svizzera, Spagna…), <strong>ma anche dall'altra parte del mondo: La Riunione, Mayotte, Guadalupa!</strong> Dal 2009 il torneo è riconosciuto dalla Confederazione Europea di Pallavolo (CEV).</p>
      <p>I bambini vivono un fine settimana come una vera finale nazionale, con <strong>tanti premi per tutti i partecipanti</strong>: maglietta, borraccia, bicchiere, fischietto, medaglia e un regalo (nel 2026, un marsupio), senza dimenticare i trofei del podio e i premi speciali. Con così tante squadre, ognuno gioca al proprio livello: i migliori lottano per il podio (<strong>ideale per preparare le finali di fine stagione</strong>), altri fanno esperienza e i principianti danno il massimo per una vittoria che li riempie di gioia!</p>`,
  p_keyfacts: `<div class="keyfact"><div class="val">80</div><div class="lbl">squadre<br>40 femminili · 40 maschili</div></div>
      <div class="keyfact"><div class="val">2 giorni</div><div class="lbl">di gare<br>su 10 campi</div></div>
      <div class="keyfact"><div class="val">8-9</div><div class="lbl">partite giocate<br>da ogni squadra</div></div>
      <div class="keyfact"><div class="val" data-cfg="prixTxt"></div><div class="lbl">per squadra<br>kit incluso</div></div>`,
  p_h_reglement: 'Regolamento',
  p_rules: `<div class="info-card">
        <h3>👥 Squadre e iscrizioni</h3>
        <ul>
          <li>Aperto a giocatori e giocatrici <strong>nati nel <span data-cfg="naissance"></span> e dopo</strong>, tesserati presso la propria federazione nazionale.</li>
          <li><strong>1 squadra per sesso e per club</strong> fino al <span data-cfg="dateLimiteClubs"></span>. In seguito, i posti liberi vanno alla lista d'attesa.</li>
          <li>Squadre di <strong>2 giocatori + 2 riserve al massimo</strong>, e 1 allenatore per squadra.</li>
          <li>Squadre di selezione (comitato, regione), di bacino territoriale o di raggruppamento di club accettate secondo il <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">regolamento particolare</a>, su candidatura entro il <span data-cfg="dateLimiteCandidatures"></span>.</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>🎁 Quota e kit</h3>
        <ul>
          <li>Quota d'iscrizione: <strong><span data-cfg="prixTxt"></span> per squadra</strong>.</li>
          <li>All'arrivo: 1 maglietta per bambino e allenatore, 1 pallone per squadra, 1 bicchiere per bambino e allenatore, 1 borraccia per bambino, 1 borsa per squadra.</li>
          <li>A fine torneo, per <strong>tutte</strong> le squadre: medaglie, regali per i bambini, regalo per l'allenatore…</li>
        </ul>
        <h3 style="margin-top:18px">🏆 Premi speciali</h3>
        <ul>
          <li><strong>Podio</strong>: trofei per le 6 squadre sul podio (3 femminili, 3 maschili).</li>
          <li><strong>Premi individuali</strong>: squadra ideale, arbitraggio, giocatori più giovani…</li>
        </ul>
      </div>
      <div class="info-card wide">
        <h3>🏐 Regole di gioco</h3>
        <ul>
          <li>Campo di <strong>5 m × 10 m</strong>, rete a <strong>2 m</strong>, palloni ufficiali della categoria forniti dal Comité du Var.</li>
          <li>Battuta colpita con una mano. Massimo 3 battute consecutive per giocatore, senza perdita del servizio per la squadra.</li>
          <li>Nessun time-out tecnico: 1 time-out di 30 secondi per set e per allenatore. Sostituzioni libere e illimitate.</li>
          <li>Le partite sono arbitrate dalle squadre che non giocano, secondo un calendario stabilito in anticipo. L'allenatore della squadra che arbitra deve essere presente per aiutarla. In ogni palestra è presente un formatore arbitrale.</li>
        </ul>
        <p class="note">L'organizzazione si riserva il diritto di modificare questo regolamento in base allo svolgimento del torneo.</p>
      </div>`,
  p_h_prog: 'Programma',
  p_prog: `<div class="timeline-days">
        <div class="tl-day">
          <h4 data-cfg="jour1"></h4>
          <div class="tl-row"><span class="tl-time">8:15 – 9:00</span><span>Controllo dei tesserini e consegna del kit<span class="tl-place">Palestra del Golf-Hôtel · Allée Dussauge, 83400 Hyères-les-Palmiers</span></span></div>
          <div class="tl-row"><span class="tl-time">9:15</span><span>Discorso di apertura e spiegazione dello svolgimento ai bambini</span></div>
          <div class="tl-row"><span class="tl-time">9:30 – 17:00</span><span>Partite della 1ª e della 2ª fase, senza pausa pranzo (ristorazione sul posto)<span class="tl-place">Palestra del Golf-Hôtel + Palestra di Costebelle · 150 bd Félix Descroix, 83400 Hyères</span></span></div>
        </div>
        <div class="tl-day">
          <h4 data-cfg="jour2"></h4>
          <div class="tl-row"><span class="tl-time">9:00</span><span>Ripresa delle gare (apertura della palestra alle 8:00), senza pausa pranzo</span></div>
          <div class="tl-row"><span class="tl-time">16:30</span><span>Finali</span></div>
          <div class="tl-row"><span class="tl-time">17:30</span><span>Discorso di chiusura e premiazione</span></div>
          <div class="tl-row"><span class="tl-time">18:30</span><span>Partenza delle delegazioni</span></div>
        </div>
      </div>
      <p class="note" style="margin-top:14px">Tutte le squadre devono essere presenti al più tardi <span data-cfg="jour1min"></span> alle 9:00. Orari indicativi, in particolare per le finali e la cerimonia.</p>`,
  p_h_deroul: '<h2>Formula del torneo</h2><div class="section-badge">Maschile e femminile</div><div class="section-line"></div>',
  p_phases: `<div class="phase-list">
        <div class="phase"><div class="phase-name">1ª fase<small><span data-cfg="jour1min"></span></small></div><div>Le 40 squadre sono divise in <strong>10 gironi da 4</strong> con sorteggio per fasce: mai 2 squadre dello stesso territorio nello stesso girone, con il massimo mescolamento geografico.</div></div>
        <div class="phase"><div class="phase-name">2ª fase<small><span data-cfg="jour1min"></span></small></div><div>Le prime 2 di ogni girone e le 4 migliori terze entrano nel <strong>tabellone principale</strong>: 24 squadre in 8 gironi da 3. Le prime 2 vanno agli ottavi di finale, le terze giocano per i posti dal 17° al 24°.<br>Le altre 16 squadre giocano il <strong>tabellone secondario</strong> in 4 gironi da 4.</div></div>
        <div class="phase"><div class="phase-name">Fase finale<small><span data-cfg="jour2min"></span></small></div><div><strong>Tabellone principale:</strong> ottavi, quarti, semifinali e finali, sia per le vincenti che per le perdenti.<br><strong>Posti dal 17° al 24°:</strong> quarti, semifinali e finali di classificazione.<br><strong>Posti dal 25° al 40°:</strong> semifinali e finali di classificazione a gruppi di 4.</div></div>
      </div>
      <p class="note" style="margin-top:14px">A fine torneo, tutte le squadre avranno giocato 8 o 9 partite nei 2 giorni.</p>`,
  p_h_soiree: 'Serata e alloggio',
  p_evening: `<div class="info-card">
        <h3>🎉 Serata di festa</h3>
        <p style="font-size:14px;line-height:1.6">Il <strong>sabato sera</strong> si terrà una serata di festa con cena <strong>all'ODALYS di La Londe</strong>.</p>
        <p class="note">Maggiori informazioni a breve!</p>
      </div>
      <div class="info-card">
        <h3>🏨 Alloggio</h3>
        <p style="font-size:14px;line-height:1.6;margin-bottom:12px">Non organizziamo alloggi collettivi. Ecco le strutture con cui collaboriamo abitualmente, non esitate a contattarle:</p>
        <ul id="hebergements"></ul>
        <p style="font-size:14px;line-height:1.6;margin-top:14px">Preferite cercare da soli? L'ufficio turistico Provence Méditerranée elenca tutti gli hotel, campeggi, residence e affitti a Hyères e dintorni:</p>
        <p style="margin-top:10px"><a class="btn-cta secondary" href="https://www.provencemed.com/preparer-ma-venue/hebergements/" target="_blank" rel="noopener" style="font-size:15px;padding:10px 16px">🔎 Vedi gli alloggi a Hyères ↗</a></p>
      </div>`,
  p_contact: `<div><strong style="color:#fff">Una domanda?</strong> Lo staff organizzativo vi risponde.</div>
      <div class="contact-links">
        <a href="mailto:contact@volley83.fr">✉ contact@volley83.fr</a>
        <a href="tel:+33613303425">📞 +33 6 13 30 34 25</a>
        <a href="https://www.facebook.com/tournoi.international" target="_blank" rel="noopener">📷 Foto delle edizioni precedenti</a>
      </div>`,

  i_h: 'Iscrizioni',
  i_soon: `<strong>Le iscrizioni apriranno <span data-cfg="ouvertureInscriptionsTxt"></span>.</strong><br>
      Il modulo comparirà qui in quella data. I posti sono limitati: segnatevi la data!<br>
      Squadra di selezione o raggruppamento di club? La <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura delle selezioni</a> è già aperta.`,
  i_closed: `<strong>Le iscrizioni sono chiuse.</strong><br>Per entrare in lista d'attesa: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  i_steps: `<div class="step"><span class="step-n">1</span>Compilate tutto il modulo d'iscrizione qui sotto.</div>
      <div class="step"><span class="step-n">2</span>Pagate la quota (<span data-cfg="prixTxt"></span> per squadra) tramite il link indicato alla fine del modulo.</div>
      <div class="step"><span class="step-n">3</span>L'iscrizione è confermata alla ricezione del pagamento.</div>`,
  i_lead: `Fino al <strong data-cfg="dateLimiteClubs"></strong>, una sola squadra per sesso e per club. Selezioni o raggruppamenti di club: iscrivetevi qui anche voi, una volta accettata la vostra <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura</a>.`,
  i_gf1: 'Il modulo non si vede?', i_gf2: 'Apritelo in una nuova scheda ↗', i_gf3: 'Modulo già compilato?', i_gf4: 'Pagare la quota ↗',

  c_header: '<h2>Candidatura selezioni</h2><div class="section-badge">Selezioni o raggruppamenti di club</div><div class="section-line"></div>',
  c_warn: `<div class="cw-title">Modulo riservato alle selezioni e ai raggruppamenti di club</div>
          <p>Riguarda solo le squadre di un <b>comitato</b>, di una <b>regione</b>, di un <b>bacino territoriale</b> o di un <b>raggruppamento di più club</b>.</p>
          <p><b>Siete un club e iscrivete la vostra squadra?</b> Non compilate questo modulo: usate il <a href="#" onclick="showTab('inscription');return false">modulo d'iscrizione dei club</a>, aperto da <span data-cfg="ouvertureInscriptionsTxt"></span>.</p>`,
  c_deadline: `<strong>Scadenza delle candidature: <span data-cfg="dateLimiteCandidatures"></span></strong><br>
        Risposta <span data-cfg="dateReponseSelections"></span>, data di apertura delle iscrizioni.`,
  c_rules: `<h3>📋 Regolamento particolare</h3>
        <ul>
          <li>Riguarda le squadre di selezione (comitato, regione), di bacino territoriale o di raggruppamento di club.</li>
          <li><strong>Al massimo 4 squadre di questo tipo</strong> per tabellone (maschile e femminile).</li>
          <li><strong>Candidature da inviare entro il <span data-cfg="dateLimiteCandidatures"></span></strong>, con il modulo di candidatura.</li>
          <li>Club, comitati o regioni presentano la richiesta con il modulo di candidatura. Dopo l'esame delle candidature e delle motivazioni, <strong>la risposta viene comunicata <span data-cfg="dateReponseSelections"></span></strong>, data di apertura delle iscrizioni.</li>
          <li>Ricevuta la risposta, occorre compilare il <a href="#" onclick="showTab('inscription');return false" style="color:var(--accent)">modulo d'iscrizione normale</a> e pagare la quota per confermare la partecipazione.</li>
          <li>Un club i cui tesserati giocano in una selezione o in un raggruppamento di club non può iscriversi nello stesso tabellone (maschile / femminile).</li>
        </ul>`,
  c_closed: `<strong>Le candidature sono chiuse.</strong><br>Per qualsiasi domanda: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  c_lg1: 'La struttura', c_lg2: 'Squadre richieste', c_lg3: 'Contatto', c_lg4: 'Motivazioni',
  c_l_type: 'Tipo di struttura <span class="req">*</span>',
  c_o0: 'Scegliere…', c_o1: 'Comitato territoriale / provinciale', c_o2: 'Comitato regionale', c_o3: 'Bacino territoriale', c_o4: 'Raggruppamento di club', c_o5: 'Altro',
  c_l_struct: 'Nome (comitato, club…) <span class="req">*</span>', c_ph_struct: 'es. Comitato Liguria Ponente',
  c_l_clubs: 'Club coinvolti <span class="hint" style="display:inline">(obbligatorio per un raggruppamento o un bacino)</span>',
  c_ph_clubs: 'Per un raggruppamento: elenco dei club',
  c_h_clubs: 'Promemoria: questi club non potranno iscrivere una propria squadra nello stesso tabellone.',
  c_th1: 'Numero di squadre richieste', c_th2: 'Numero di giocatori (circa)', c_boys: 'Maschi', c_girls: 'Femmine',
  c_l_nom: 'Nome del referente <span class="req">*</span>', c_l_tel: 'Cellulare <span class="req">*</span>', c_ph_tel: '+39 333 123 4567', c_l_mail: 'E-mail <span class="req">*</span>',
  c_l_motiv: 'Le vostre motivazioni per iscrivere una squadra di selezione o di raggruppamento di club <span class="req">*</span>',
  c_ph_motiv: 'Le vostre attività durante l\'anno, la preparazione, le altre squadre iscritte da questo raggruppamento…',
  c_ok: 'Ho preso visione del regolamento particolare delle selezioni. <span class="req" style="color:var(--accent)">*</span>',
  c_submit: 'Invia la candidatura',

  js_edition: '{n}ª edizione',
  js_cta_insc_open: '📝 Iscriviti', js_cta_insc_soon: '📅 Iscrizioni dal ', js_cta_insc_closed: '🔒 Iscrizioni chiuse',
  js_tab_insc: '📝 Iscrizioni', js_tab_insc_soon: '📝 Iscrizioni (apertura il {d})',
  js_cta_cand: '🤝 Candidatura selezioni · entro il {d}', js_cta_cand_closed: '🤝 Selezioni: candidature chiuse',
  js_tab_cand: '🤝 Candidatura selezioni (entro il {d})', js_tab_cand_plain: '🤝 Candidatura selezioni',
  js_gf_open: '📝 Apri il modulo d\'iscrizione ↗', js_gf_soon: 'Il modulo d\'iscrizione sarà presto disponibile.',
  js_c_err_fields: 'Compilate i campi in rosso.',
  js_c_err_team: 'Indicate almeno una squadra (maschile o femminile).',
  js_c_err_ok: 'Spuntate la casella di presa visione del regolamento particolare.',
  i_rules: `<h3>📋 Da sapere</h3>
          <ul>
            <li>Una squadra = 2 giocatori + 2 riserve al massimo, nati nel <strong data-cfg="naissance"></strong> o dopo, e 1 allenatore.</li>
            <li>Fino al <strong data-cfg="dateLimiteClubs"></strong>, <strong>una sola squadra per club e per torneo</strong> (femminile / maschile). Una 2ª squadra viene messa in lista d'attesa.</li>
            <li>Quota d'iscrizione: <strong data-cfg="prixTxt"></strong> per squadra. <strong>L'iscrizione è confermata al ricevimento del pagamento.</strong></li>
            <li>I posti sono limitati: una squadra che si iscrive a torneo completo va in lista d'attesa.</li>
          </ul>`,
  i_lg1: 'Il club', i_l_type: 'Iscrivete <span class="req">*</span>', i_o_club: 'Una squadra di club', i_o_sel: 'Una selezione o un raggruppamento di club (candidatura accettata)',
  i_l_club: 'Nome completo del club <span class="req">*</span>', i_ph_club: 'es. Pallavolo Sanremo', i_l_ville: 'Città <span class="req">*</span>', i_l_pays: 'Paese <span class="req">*</span>', i_l_mail: 'E-mail del club <span class="req">*</span>',
  i_lg_f: 'Torneo femminile', i_lg_m: 'Torneo maschile', i_l_eq_f: 'Numero di squadre <span class="req">*</span>', i_l_eq_m: 'Numero di squadre <span class="req">*</span>',
  i_h_eq: 'Fino al <b data-cfg="dateLimiteClubs"></b>, <b>la 2ª squadra viene messa in lista d\'attesa</b>. Sarà confermata se restano posti liberi dopo questa data: non pagatela prima della nostra conferma.', i_o_2: '2 (la 2ª in lista d\'attesa)', i_l_candmail: 'E-mail indicata nella candidatura <span class="req">*</span>', i_h_candmail: 'Riservato alle selezioni e ai raggruppamenti la cui candidatura è stata accettata dal Comitato. Usate l\'e-mail del referente della candidatura.', js_i_sel_ko: 'Iscrizione rifiutata: nessuna candidatura accettata corrisponde a questa e-mail. Solo le selezioni e i raggruppamenti approvati dal Comitato possono iscriversi. Verificate l\'e-mail usata per la candidatura, oppure iscrivete una squadra di club.', js_i_sel_trop: 'Il numero di squadre supera quello della candidatura accettata. Per aggiungerne, scriveteci a contact@volley83.fr.',
  i_l_joueurs_f: 'Numero di giocatrici (circa)', i_l_joueurs_m: 'Numero di giocatori (circa)',
  i_l_ent: 'Nome e cognome dell\'allenatore <span class="req">*</span>', i_l_entm: 'E-mail dell\'allenatore <span class="req">*</span>', i_l_entt: 'Cellulare dell\'allenatore <span class="req">*</span>',
  i_h_ent: 'Tutte le informazioni del torneo (orari, gironi, risultati) gli saranno inviate.',
  i_lg_com: 'Commento', i_l_com: 'Una precisazione? (facoltativo)',
  i_ok: 'Ho preso nota che l\'iscrizione è confermata solo al ricevimento del pagamento della quota (<span data-cfg="prixTxt"></span> per squadra). <span class="req" style="color:var(--accent)">*</span>',
  i_submit: 'Invia l\'iscrizione',
  js_i_tab_f: 'Torneo femminile', js_i_tab_m: 'Torneo maschile', js_i_rest: '{n} posto/i disponibile/i', js_i_full: 'completo, iscrizione in lista d\'attesa',
  js_i_err_team: 'Indicate almeno una squadra (torneo femminile o maschile).', js_i_err_ok: 'Selezionate la casella relativa al pagamento.',
  js_i_fail: 'L\'invio non è riuscito. Riprovate tra un momento o scriveteci a contact@volley83.fr.', js_i_submit: 'Invia l\'iscrizione',
  js_i_st_ok: 'Iscritta · in attesa del pagamento', js_i_st_wait: 'Lista d\'attesa', js_i_ok_h: '✓ Iscrizione ricevuta, grazie!', js_i_team_n: 'squadra {n}',
  js_i_ok_pay: 'Per confermare l\'iscrizione, pagate la quota: <b>{prix} per squadra</b>, cioè <b>{total}</b>.', js_i_pay: '💳 Pagare la quota online ↗',
  js_i_ok_wait: 'Le squadre in lista d\'attesa non devono pagare ora: se si libera un posto, vi invieremo il link di pagamento.', js_i_closed: 'Le iscrizioni sono chiuse. Per qualsiasi richiesta scriveteci a contact@volley83.fr.', js_i_ok_mail: 'Per qualsiasi domanda: contact@volley83.fr', js_i_again: 'Iscrivere un altro club',
  le_h: 'Squadre iscritte', le_lead: 'Le squadre sono elencate nell\'ordine di conferma dell\'iscrizione (al ricevimento del pagamento). Le iscrizioni in attesa di pagamento entrano nella lista man mano: una squadra che tarda a pagare può essere superata.', le_ok: '✓ Confermata', le_att: 'In attesa', le_list: 'Lista d\'attesa', le_sep_att: 'In attesa di conferma (pagamento)', le_sep_liste: 'Lista d\'attesa', le_limite: 'Limite di {n} posti', le_count: '{v} confermate · {a} in attesa · {p} posti', le_vide: 'Ancora nessuna squadra.',
  js_c_sending: 'Invio in corso…', js_c_submit: 'Invia la candidatura',
  js_c_ok: '✓ Candidatura ricevuta, grazie! Esaminiamo tutte le richieste e risponderemo {date} all\'indirizzo {mail}.',
  js_c_fail: 'L\'invio non è riuscito. Riprovate tra poco o scriveteci a contact@volley83.fr.',
},

// ---------------------------------------------------------------- ESPAÑOL
es: {
  n_pres: '🏐 Presentación', n_home: '🏆 Inicio', n_arch: '🏆 Palmarés',
  n_terr: '🏟 Orden de los partidos',
  n_t1m: 'Fase 1 – Masculino', n_t1f: 'Fase 1 – Femenino', n_t2m: 'Fase 2 – Masculino', n_t2f: 'Fase 2 – Femenino',
  n_fm: '🏅 Fase final – Masculino', n_ff: '🏅 Fase final – Femenino', n_cl: 'Clasificación general', n_search: '🧭 Mi equipo',

  p_place: '📍 <b>Hyères (Var, Francia)</b> · Pabellones Golf-Hôtel y Costebelle',
  p_teams: '🏐 <b>40 equipos femeninos</b> y <b>40 equipos masculinos</b>',
  p_dossier: '⬇ Dossier completo (PDF, en francés)',
  p_alert: `<strong id="alert-title">Las plazas son limitadas: ¡no esperen para completar su inscripción!</strong><br>
      <span id="alert-open-soon">Las inscripciones se abrirán en esta web el <b data-cfg="ouvertureInscriptionsTxt"></b>. Selecciones o agrupaciones de clubes: candidatura antes del <b data-cfg="dateLimiteCandidatures"></b>. </span>Rellenen el formulario de inscripción y paguen la cuota con el enlace indicado al final del formulario. Hasta el <b data-cfg="dateLimiteClubs"></b>, un solo equipo por sexo y por club. Después, las plazas libres se asignan a los equipos de la lista de espera.`,
  p_intro: `<p>Cada año, al final de la temporada, el Comité du Var organiza un gran torneo para la categoría sub-11, <strong>bajo el sol del Mediterráneo</strong>. Reúne habitualmente <strong>40 equipos femeninos y 40 equipos masculinos</strong> de toda Francia y de países vecinos (Italia, Suiza, España…), <strong>¡e incluso del otro lado del mundo: La Reunión, Mayotte, Guadalupe!</strong> Desde 2009, el torneo está reconocido por la Confederación Europea de Voleibol (CEV).</p>
      <p>Los niños viven un fin de semana como una auténtica fase final nacional, con <strong>muchos premios para todos los participantes</strong>: camiseta, cantimplora, vaso, silbato, medalla y un regalo (en 2026, una riñonera), sin olvidar los trofeos del podio y los premios especiales. Con tantos equipos, cada uno juega a su nivel: los mejores luchan por el podio (<strong>ideal para preparar las finales de fin de temporada</strong>), otros ganan experiencia y los principiantes lo dan todo por una victoria que les llena de alegría.</p>`,
  p_keyfacts: `<div class="keyfact"><div class="val">80</div><div class="lbl">equipos<br>40 femeninos · 40 masculinos</div></div>
      <div class="keyfact"><div class="val">2 días</div><div class="lbl">de competición<br>en 10 pistas</div></div>
      <div class="keyfact"><div class="val">8 a 9</div><div class="lbl">partidos jugados<br>por cada equipo</div></div>
      <div class="keyfact"><div class="val" data-cfg="prixTxt"></div><div class="lbl">por equipo<br>lote incluido</div></div>`,
  p_h_reglement: 'Reglamento',
  p_rules: `<div class="info-card">
        <h3>👥 Equipos e inscripciones</h3>
        <ul>
          <li>Abierto a jugadores y jugadoras <strong>nacidos en <span data-cfg="naissance"></span> o después</strong>, con licencia de su federación nacional.</li>
          <li><strong>1 equipo por sexo y por club</strong> hasta el <span data-cfg="dateLimiteClubs"></span>. Después, las plazas libres van a la lista de espera.</li>
          <li>Equipos de <strong>2 jugadores + 2 suplentes como máximo</strong>, y 1 entrenador por equipo.</li>
          <li>Equipos de selección (provincial, autonómica), de zona de práctica o de agrupación de clubes aceptados según el <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">reglamento particular</a>, previa candidatura antes del <span data-cfg="dateLimiteCandidatures"></span>.</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>🎁 Cuota y lote de bienvenida</h3>
        <ul>
          <li>Cuota de inscripción: <strong><span data-cfg="prixTxt"></span> por equipo</strong>.</li>
          <li>A la llegada: 1 camiseta por niño y entrenador, 1 balón por equipo, 1 vaso por niño y entrenador, 1 cantimplora por niño, 1 bolsa por equipo.</li>
          <li>Al final del torneo, para <strong>todos</strong> los equipos: medallas, regalos para los niños, regalo para el entrenador…</li>
        </ul>
        <h3 style="margin-top:18px">🏆 Premios especiales</h3>
        <ul>
          <li><strong>Podio</strong>: trofeos para los 6 equipos del podio (3 femeninos, 3 masculinos).</li>
          <li><strong>Premios individuales</strong>: equipo ideal, arbitraje, jugadores más jóvenes…</li>
        </ul>
      </div>
      <div class="info-card wide">
        <h3>🏐 Reglas de juego</h3>
        <ul>
          <li>Pista de <strong>5 m × 10 m</strong>, red a <strong>2 m</strong>, balones oficiales de la categoría facilitados por el Comité du Var.</li>
          <li>Saque golpeado con una mano. Máximo 3 saques seguidos por jugador, sin que el equipo pierda el saque.</li>
          <li>Sin tiempo muerto técnico: 1 tiempo muerto de 30 segundos por set y por entrenador. Cambios libres e ilimitados.</li>
          <li>Los partidos los arbitran los equipos que no juegan, según un calendario fijado de antemano. El entrenador del equipo que arbitra debe estar presente para ayudarle. En cada pabellón hay un formador de árbitros.</li>
        </ul>
        <p class="note">La organización se reserva el derecho de modificar este reglamento según el desarrollo del torneo.</p>
      </div>`,
  p_h_prog: 'Programa',
  p_prog: `<div class="timeline-days">
        <div class="tl-day">
          <h4 data-cfg="jour1"></h4>
          <div class="tl-row"><span class="tl-time">8:15 – 9:00</span><span>Control de licencias y entrega del lote de bienvenida<span class="tl-place">Pabellón del Golf-Hôtel · Allée Dussauge, 83400 Hyères-les-Palmiers</span></span></div>
          <div class="tl-row"><span class="tl-time">9:15</span><span>Discurso de apertura y explicación del desarrollo a los niños</span></div>
          <div class="tl-row"><span class="tl-time">9:30 – 17:00</span><span>Partidos de la 1.ª y la 2.ª fase, sin pausa a mediodía (comida in situ)<span class="tl-place">Pabellón del Golf-Hôtel + Pabellón de Costebelle · 150 bd Félix Descroix, 83400 Hyères</span></span></div>
        </div>
        <div class="tl-day">
          <h4 data-cfg="jour2"></h4>
          <div class="tl-row"><span class="tl-time">9:00</span><span>Reanudación de la competición (apertura del pabellón a las 8:00), sin pausa a mediodía</span></div>
          <div class="tl-row"><span class="tl-time">16:30</span><span>Finales</span></div>
          <div class="tl-row"><span class="tl-time">17:30</span><span>Discurso de clausura y entrega de premios</span></div>
          <div class="tl-row"><span class="tl-time">18:30</span><span>Salida de las delegaciones</span></div>
        </div>
      </div>
      <p class="note" style="margin-top:14px">Todos los equipos deben estar presentes como muy tarde el <span data-cfg="jour1min"></span> a las 9:00. Horarios orientativos, sobre todo para las finales y la ceremonia.</p>`,
  p_h_deroul: '<h2>Sistema de competición</h2><div class="section-badge">Masculino y femenino</div><div class="section-line"></div>',
  p_phases: `<div class="phase-list">
        <div class="phase"><div class="phase-name">1.ª fase<small><span data-cfg="jour1min"></span></small></div><div>Los 40 equipos se reparten en <strong>10 grupos de 4</strong> por sorteo con bombos: nunca 2 equipos de la misma zona en un grupo, buscando la mezcla geográfica.</div></div>
        <div class="phase"><div class="phase-name">2.ª fase<small><span data-cfg="jour1min"></span></small></div><div>Los 2 primeros de cada grupo y los 4 mejores terceros pasan al <strong>cuadro principal</strong>: 24 equipos en 8 grupos de 3. Los 2 primeros van a octavos de final, los terceros juegan por los puestos 17 a 24.<br>Los otros 16 equipos juegan el <strong>cuadro secundario</strong> en 4 grupos de 4.</div></div>
        <div class="phase"><div class="phase-name">Fase final<small><span data-cfg="jour2min"></span></small></div><div><strong>Cuadro principal:</strong> octavos, cuartos, semifinales y finales, tanto para los ganadores como para los perdedores.<br><strong>Puestos 17 a 24:</strong> cuartos, semifinales y finales de clasificación.<br><strong>Puestos 25 a 40:</strong> semifinales y finales de clasificación en grupos de 4.</div></div>
      </div>
      <p class="note" style="margin-top:14px">Al final del torneo, todos los equipos habrán jugado 8 o 9 partidos en los 2 días.</p>`,
  p_h_soiree: 'Fiesta y alojamiento',
  p_evening: `<div class="info-card">
        <h3>🎉 Fiesta</h3>
        <p style="font-size:14px;line-height:1.6">El <strong>sábado por la noche</strong> se celebrará una fiesta con cena <strong>en ODALYS de La Londe</strong>.</p>
        <p class="note">¡Más información muy pronto!</p>
      </div>
      <div class="info-card">
        <h3>🏨 Alojamiento</h3>
        <p style="font-size:14px;line-height:1.6;margin-bottom:12px">No organizamos alojamiento colectivo. Estos son los establecimientos con los que solemos trabajar, no duden en contactarlos:</p>
        <ul id="hebergements"></ul>
        <p style="font-size:14px;line-height:1.6;margin-top:14px">¿Prefieren buscar por su cuenta? La oficina de turismo Provence Méditerranée reúne todos los hoteles, campings, residencias y alquileres de Hyères y alrededores:</p>
        <p style="margin-top:10px"><a class="btn-cta secondary" href="https://www.provencemed.com/preparer-ma-venue/hebergements/" target="_blank" rel="noopener" style="font-size:15px;padding:10px 16px">🔎 Ver alojamientos en Hyères ↗</a></p>
      </div>`,
  p_contact: `<div><strong style="color:#fff">¿Alguna pregunta?</strong> El equipo organizador les responde.</div>
      <div class="contact-links">
        <a href="mailto:contact@volley83.fr">✉ contact@volley83.fr</a>
        <a href="tel:+33613303425">📞 +33 6 13 30 34 25</a>
        <a href="https://www.facebook.com/tournoi.international" target="_blank" rel="noopener">📷 Fotos de ediciones anteriores</a>
      </div>`,

  i_h: 'Inscripciones',
  i_soon: `<strong>Las inscripciones se abrirán el <span data-cfg="ouvertureInscriptionsTxt"></span>.</strong><br>
      El formulario aparecerá aquí en esa fecha. Las plazas son limitadas: ¡apunten la fecha!<br>
      ¿Selección o agrupación de clubes? La <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura de selecciones</a> ya está abierta.`,
  i_closed: `<strong>Las inscripciones están cerradas.</strong><br>Para entrar en la lista de espera: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  i_steps: `<div class="step"><span class="step-n">1</span>Rellenen todo el formulario de inscripción de abajo.</div>
      <div class="step"><span class="step-n">2</span>Paguen la cuota (<span data-cfg="prixTxt"></span> por equipo) con el enlace indicado al final del formulario.</div>
      <div class="step"><span class="step-n">3</span>La inscripción queda validada al recibir el pago.</div>`,
  i_lead: `Hasta el <strong data-cfg="dateLimiteClubs"></strong>, un solo equipo por sexo y por club. Selecciones o agrupaciones de clubes: inscríbanse aquí también, una vez aceptada su <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura</a>.`,
  i_gf1: '¿No se ve el formulario?', i_gf2: 'Ábranlo en una pestaña nueva ↗', i_gf3: '¿Formulario ya rellenado?', i_gf4: 'Pagar la cuota ↗',

  c_header: '<h2>Candidatura de selecciones</h2><div class="section-badge">Selecciones o agrupaciones de clubes</div><div class="section-line"></div>',
  c_warn: `<div class="cw-title">Formulario reservado a selecciones y agrupaciones de clubes</div>
          <p>Solo concierne a los equipos de una <b>federación provincial o autonómica</b>, de una <b>zona de práctica</b> o de una <b>agrupación de varios clubes</b>.</p>
          <p><b>¿Son un club e inscriben a su propio equipo?</b> No rellenen este formulario: utilicen el <a href="#" onclick="showTab('inscription');return false">formulario de inscripción de clubes</a>, abierto a partir del <span data-cfg="ouvertureInscriptionsTxt"></span>.</p>`,
  c_deadline: `<strong>Fecha límite de las candidaturas: <span data-cfg="dateLimiteCandidatures"></span></strong><br>
        Respuesta <span data-cfg="dateReponseSelections"></span>, fecha de apertura de las inscripciones.`,
  c_rules: `<h3>📋 Reglamento particular</h3>
        <ul>
          <li>Concierne a los equipos de selección (provincial, autonómica), de zona de práctica o de agrupación de clubes.</li>
          <li><strong>Como máximo 4 equipos de este tipo</strong> por cuadro (masculino y femenino).</li>
          <li><strong>Candidaturas que deben enviarse antes del <span data-cfg="dateLimiteCandidatures"></span></strong>, con el formulario de candidatura.</li>
          <li>Los clubes o federaciones presentan su solicitud con el formulario de candidatura. Tras estudiar las candidaturas y las motivaciones, <strong>la respuesta se comunica <span data-cfg="dateReponseSelections"></span></strong>, fecha de apertura de las inscripciones.</li>
          <li>Una vez recibida la respuesta, hay que rellenar el <a href="#" onclick="showTab('inscription');return false" style="color:var(--accent)">formulario de inscripción normal</a> y pagar la cuota para validar la participación.</li>
          <li>Un club cuyos jugadores juegan en una selección o una agrupación de clubes no puede inscribirse en el mismo cuadro (masculino / femenino).</li>
        </ul>`,
  c_closed: `<strong>Las candidaturas están cerradas.</strong><br>Para cualquier pregunta: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  c_lg1: 'La entidad', c_lg2: 'Equipos solicitados', c_lg3: 'Contacto', c_lg4: 'Motivaciones',
  c_l_type: 'Tipo de entidad <span class="req">*</span>',
  c_o0: 'Elegir…', c_o1: 'Federación o delegación provincial', c_o2: 'Federación autonómica', c_o3: 'Zona de práctica', c_o4: 'Agrupación de clubes', c_o5: 'Otro',
  c_l_struct: 'Nombre (federación, clubes…) <span class="req">*</span>', c_ph_struct: 'p. ej. Federació Catalana de Voleibol',
  c_l_clubs: 'Clubes implicados <span class="hint" style="display:inline">(obligatorio para una agrupación o una zona)</span>',
  c_ph_clubs: 'Para una agrupación: lista de clubes',
  c_h_clubs: 'Recordatorio: estos clubes no podrán inscribir un equipo propio en el mismo cuadro.',
  c_th1: 'Número de equipos solicitados', c_th2: 'Número de jugadores (aprox.)', c_boys: 'Chicos', c_girls: 'Chicas',
  c_l_nom: 'Nombre del contacto <span class="req">*</span>', c_l_tel: 'Móvil <span class="req">*</span>', c_ph_tel: '+34 612 34 56 78', c_l_mail: 'Correo electrónico <span class="req">*</span>',
  c_l_motiv: 'Sus motivaciones para inscribir un equipo de selección o de agrupación de clubes <span class="req">*</span>',
  c_ph_motiv: 'Sus actividades durante el año, la preparación, los otros equipos inscritos por esta agrupación…',
  c_ok: 'He leído el reglamento particular de las selecciones. <span class="req" style="color:var(--accent)">*</span>',
  c_submit: 'Enviar la candidatura',

  js_edition: '{n}.ª edición',
  js_cta_insc_open: '📝 Inscribirse', js_cta_insc_soon: '📅 Inscripciones desde el ', js_cta_insc_closed: '🔒 Inscripciones cerradas',
  js_tab_insc: '📝 Inscripciones', js_tab_insc_soon: '📝 Inscripciones (apertura {d})',
  js_cta_cand: '🤝 Candidatura selecciones · antes del {d}', js_cta_cand_closed: '🤝 Selecciones: candidaturas cerradas',
  js_tab_cand: '🤝 Candidatura selecciones (antes del {d})', js_tab_cand_plain: '🤝 Candidatura selecciones',
  js_gf_open: '📝 Abrir el formulario de inscripción ↗', js_gf_soon: 'El formulario de inscripción estará disponible próximamente.',
  js_c_err_fields: 'Rellenen los campos en rojo.',
  js_c_err_team: 'Indiquen al menos un equipo (masculino o femenino).',
  js_c_err_ok: 'Marquen la casilla para confirmar que han leído el reglamento particular.',
  i_rules: `<h3>📋 A tener en cuenta</h3>
          <ul>
            <li>Un equipo = 2 jugadores + 2 suplentes como máximo, nacidos en <strong data-cfg="naissance"></strong> o después, y 1 entrenador.</li>
            <li>Hasta el <strong data-cfg="dateLimiteClubs"></strong>, <strong>un solo equipo por club y por torneo</strong> (femenino / masculino). Un 2.º equipo queda en lista de espera.</li>
            <li>Cuota de inscripción: <strong data-cfg="prixTxt"></strong> por equipo. <strong>La inscripción se confirma al recibir el pago.</strong></li>
            <li>Las plazas son limitadas: un equipo que se inscribe con el torneo completo pasa a la lista de espera.</li>
          </ul>`,
  i_lg1: 'El club', i_l_type: 'Inscriben <span class="req">*</span>', i_o_club: 'Un equipo de club', i_o_sel: 'Una selección o agrupación de clubes (candidatura aceptada)',
  i_l_club: 'Nombre completo del club <span class="req">*</span>', i_ph_club: 'ej. Club Voleibol Girona', i_l_ville: 'Ciudad <span class="req">*</span>', i_l_pays: 'País <span class="req">*</span>', i_l_mail: 'Correo electrónico del club <span class="req">*</span>',
  i_lg_f: 'Torneo femenino', i_lg_m: 'Torneo masculino', i_l_eq_f: 'Número de equipos <span class="req">*</span>', i_l_eq_m: 'Número de equipos <span class="req">*</span>',
  i_h_eq: 'Hasta el <b data-cfg="dateLimiteClubs"></b>, <b>el 2.º equipo queda en lista de espera</b>. Se confirmará si quedan plazas libres después de esa fecha: no lo paguen antes de nuestra confirmación.', i_o_2: '2 (el 2.º en lista de espera)', i_l_candmail: 'Correo indicado en su candidatura <span class="req">*</span>', i_h_candmail: 'Reservado a las selecciones y agrupaciones cuya candidatura ha sido aceptada por el Comité. Usen el correo del contacto de la candidatura.', js_i_sel_ko: 'Inscripción rechazada: ninguna candidatura aceptada corresponde a este correo. Solo las selecciones y agrupaciones validadas por el Comité pueden inscribirse. Comprueben el correo usado en la candidatura, o inscriban un equipo de club.', js_i_sel_trop: 'El número de equipos supera el de su candidatura aceptada. Para añadir más, escriban a contact@volley83.fr.',
  i_l_joueurs_f: 'Número de jugadoras (aprox.)', i_l_joueurs_m: 'Número de jugadores (aprox.)',
  i_l_ent: 'Nombre y apellidos del entrenador <span class="req">*</span>', i_l_entm: 'Correo del entrenador <span class="req">*</span>', i_l_entt: 'Móvil del entrenador <span class="req">*</span>',
  i_h_ent: 'Toda la información del torneo (horarios, grupos, resultados) se le enviará.',
  i_lg_com: 'Comentario', i_l_com: '¿Alguna precisión? (opcional)',
  i_ok: 'Entiendo que la inscripción solo se confirma al recibir el pago de la cuota (<span data-cfg="prixTxt"></span> por equipo). <span class="req" style="color:var(--accent)">*</span>',
  i_submit: 'Enviar la inscripción',
  js_i_tab_f: 'Torneo femenino', js_i_tab_m: 'Torneo masculino', js_i_rest: '{n} plaza(s) disponible(s)', js_i_full: 'completo, inscripción en lista de espera',
  js_i_err_team: 'Indiquen al menos un equipo (torneo femenino o masculino).', js_i_err_ok: 'Marquen la casilla sobre el pago.',
  js_i_fail: 'El envío no ha funcionado. Inténtenlo de nuevo en un momento o escriban a contact@volley83.fr.', js_i_submit: 'Enviar la inscripción',
  js_i_st_ok: 'Inscrito · pendiente de pago', js_i_st_wait: 'Lista de espera', js_i_ok_h: '✓ ¡Inscripción recibida, gracias!', js_i_team_n: 'equipo {n}',
  js_i_ok_pay: 'Para confirmar la inscripción, paguen la cuota: <b>{prix} por equipo</b>, es decir <b>{total}</b>.', js_i_pay: '💳 Pagar la cuota en línea ↗',
  js_i_ok_wait: 'Los equipos en lista de espera no deben pagar ahora: si queda una plaza libre, les enviaremos el enlace de pago.', js_i_closed: 'Las inscripciones están cerradas. Para cualquier consulta, escriban a contact@volley83.fr.', js_i_ok_mail: 'Cualquier pregunta: contact@volley83.fr', js_i_again: 'Inscribir otro club',
  le_h: 'Equipos inscritos', le_lead: 'Los equipos aparecen en el orden de validación de su inscripción (al recibir el pago). Las inscripciones pendientes de pago se incorporan a la lista a medida que se validan: un equipo que tarde en pagar puede ser adelantado.', le_ok: '✓ Validado', le_att: 'Pendiente', le_list: 'Lista de espera', le_sep_att: 'Pendientes de validación (pago)', le_sep_liste: 'Lista de espera', le_limite: 'Límite de {n} plazas', le_count: '{v} validado(s) · {a} pendiente(s) · {p} plazas', le_vide: 'Todavía no hay equipos.',
  js_c_sending: 'Enviando…', js_c_submit: 'Enviar la candidatura',
  js_c_ok: '✓ ¡Candidatura recibida, gracias! Estudiamos todas las solicitudes y responderemos {date} a la dirección {mail}.',
  js_c_fail: 'El envío no ha funcionado. Vuelvan a intentarlo en un momento o escríbannos a contact@volley83.fr.',
},

// ---------------------------------------------------------------- PORTUGUÊS
pt: {
  n_pres: '🏐 Apresentação', n_home: '🏆 Início', n_arch: '🏆 Palmarés',
  n_terr: '🏟 Ordem dos jogos',
  n_t1m: 'Fase 1 – Masculino', n_t1f: 'Fase 1 – Feminino', n_t2m: 'Fase 2 – Masculino', n_t2f: 'Fase 2 – Feminino',
  n_fm: '🏅 Fase final – Masculino', n_ff: '🏅 Fase final – Feminino', n_cl: 'Classificação geral', n_search: '🧭 A minha equipa',

  p_place: '📍 <b>Hyères (Var, França)</b> · Pavilhões Golf-Hôtel e Costebelle',
  p_teams: '🏐 <b>40 equipas femininas</b> e <b>40 equipas masculinas</b>',
  p_dossier: '⬇ Dossiê completo (PDF, em francês)',
  p_alert: `<strong id="alert-title">As vagas são limitadas: não esperem para concluir a inscrição!</strong><br>
      <span id="alert-open-soon">As inscrições abrem neste site na <b data-cfg="ouvertureInscriptionsTxt"></b>. Seleções ou agrupamentos de clubes: candidatura até <b data-cfg="dateLimiteCandidatures"></b>. </span>Preencham o formulário de inscrição e paguem a taxa através da ligação indicada no fim do formulário. Até <b data-cfg="dateLimiteClubs"></b>, uma única equipa por género e por clube. Depois, as vagas livres são atribuídas às equipas em lista de espera.`,
  p_intro: `<p>Todos os anos, no final da época, o Comité du Var organiza um grande torneio para o escalão sub-11, <strong>sob o sol do Mediterrâneo</strong>. Reúne habitualmente <strong>40 equipas femininas e 40 equipas masculinas</strong> de toda a França e de países vizinhos (Itália, Suíça, Espanha…), <strong>e até do outro lado do mundo: Reunião, Maiote, Guadalupe!</strong> Desde 2009, o torneio é reconhecido pela Confederação Europeia de Voleibol (CEV).</p>
      <p>As crianças vivem um fim de semana como uma verdadeira fase final nacional, com <strong>muitos prémios para todos os participantes</strong>: t-shirt, garrafa, copo, apito, medalha e um presente (em 2026, uma bolsa de cintura), sem esquecer os troféus do pódio e os prémios especiais. Com tantas equipas, cada um joga ao seu nível: os melhores lutam pelo pódio (<strong>ideal para preparar as finais de fim de época</strong>), outros ganham experiência e os principiantes dão tudo por uma vitória que os enche de alegria!</p>`,
  p_keyfacts: `<div class="keyfact"><div class="val">80</div><div class="lbl">equipas<br>40 femininas · 40 masculinas</div></div>
      <div class="keyfact"><div class="val">2 dias</div><div class="lbl">de competição<br>em 10 campos</div></div>
      <div class="keyfact"><div class="val">8 a 9</div><div class="lbl">jogos disputados<br>por cada equipa</div></div>
      <div class="keyfact"><div class="val" data-cfg="prixTxt"></div><div class="lbl">por equipa<br>kit incluído</div></div>`,
  p_h_reglement: 'Regulamento',
  p_rules: `<div class="info-card">
        <h3>👥 Equipas e inscrições</h3>
        <ul>
          <li>Aberto a jogadores e jogadoras <strong>nascidos em <span data-cfg="naissance"></span> ou depois</strong>, filiados na sua federação nacional.</li>
          <li><strong>1 equipa por género e por clube</strong> até <span data-cfg="dateLimiteClubs"></span>. Depois, as vagas livres vão para a lista de espera.</li>
          <li>Equipas de <strong>2 jogadores + 2 suplentes no máximo</strong>, e 1 treinador por equipa.</li>
          <li>Equipas de seleção (distrital, regional), de zona de prática ou de agrupamento de clubes aceites segundo o <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">regulamento particular</a>, mediante candidatura até <span data-cfg="dateLimiteCandidatures"></span>.</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>🎁 Taxa e kit de boas-vindas</h3>
        <ul>
          <li>Taxa de inscrição: <strong><span data-cfg="prixTxt"></span> por equipa</strong>.</li>
          <li>À chegada: 1 t-shirt por criança e treinador, 1 bola por equipa, 1 copo por criança e treinador, 1 garrafa por criança, 1 saco por equipa.</li>
          <li>No final do torneio, para <strong>todas</strong> as equipas: medalhas, presentes para as crianças, presente para o treinador…</li>
        </ul>
        <h3 style="margin-top:18px">🏆 Prémios especiais</h3>
        <ul>
          <li><strong>Pódio</strong>: troféus para as 6 equipas do pódio (3 femininas, 3 masculinas).</li>
          <li><strong>Prémios individuais</strong>: equipa ideal, arbitragem, jogadores mais novos…</li>
        </ul>
      </div>
      <div class="info-card wide">
        <h3>🏐 Regras de jogo</h3>
        <ul>
          <li>Campo de <strong>5 m × 10 m</strong>, rede a <strong>2 m</strong>, bolas oficiais do escalão fornecidas pelo Comité du Var.</li>
          <li>Serviço batido com uma mão. Máximo de 3 serviços seguidos por jogador, sem a equipa perder o serviço.</li>
          <li>Sem tempo técnico: 1 desconto de tempo de 30 segundos por set e por treinador. Substituições livres e ilimitadas.</li>
          <li>Os jogos são arbitrados pelas equipas que não estão a jogar, segundo um calendário definido com antecedência. O treinador da equipa que arbitra deve estar presente para a ajudar. Em cada pavilhão está presente um formador de árbitros.</li>
        </ul>
        <p class="note">A organização reserva-se o direito de alterar este regulamento consoante o decorrer do torneio.</p>
      </div>`,
  p_h_prog: 'Programa',
  p_prog: `<div class="timeline-days">
        <div class="tl-day">
          <h4 data-cfg="jour1"></h4>
          <div class="tl-row"><span class="tl-time">8h15 – 9h</span><span>Verificação das licenças e entrega do kit<span class="tl-place">Pavilhão do Golf-Hôtel · Allée Dussauge, 83400 Hyères-les-Palmiers</span></span></div>
          <div class="tl-row"><span class="tl-time">9h15</span><span>Discurso de abertura e explicação do torneio às crianças</span></div>
          <div class="tl-row"><span class="tl-time">9h30 – 17h</span><span>Jogos da 1.ª e da 2.ª fase, sem pausa ao almoço (refeições no local)<span class="tl-place">Pavilhão do Golf-Hôtel + Pavilhão de Costebelle · 150 bd Félix Descroix, 83400 Hyères</span></span></div>
        </div>
        <div class="tl-day">
          <h4 data-cfg="jour2"></h4>
          <div class="tl-row"><span class="tl-time">9h</span><span>Retoma da competição (abertura do pavilhão às 8h), sem pausa ao almoço</span></div>
          <div class="tl-row"><span class="tl-time">16h30</span><span>Finais</span></div>
          <div class="tl-row"><span class="tl-time">17h30</span><span>Discurso de encerramento e entrega de prémios</span></div>
          <div class="tl-row"><span class="tl-time">18h30</span><span>Partida das delegações</span></div>
        </div>
      </div>
      <p class="note" style="margin-top:14px">Todas as equipas devem estar presentes, o mais tardar, no <span data-cfg="jour1min"></span> às 9h. Horários indicativos, sobretudo para as finais e a cerimónia.</p>`,
  p_h_deroul: '<h2>Formato do torneio</h2><div class="section-badge">Masculino e feminino</div><div class="section-line"></div>',
  p_phases: `<div class="phase-list">
        <div class="phase"><div class="phase-name">1.ª fase<small><span data-cfg="jour1min"></span></small></div><div>As 40 equipas são divididas em <strong>10 grupos de 4</strong> por sorteio com potes: nunca 2 equipas da mesma zona no mesmo grupo, procurando a maior mistura geográfica.</div></div>
        <div class="phase"><div class="phase-name">2.ª fase<small><span data-cfg="jour1min"></span></small></div><div>Os 2 primeiros de cada grupo e os 4 melhores terceiros passam ao <strong>quadro principal</strong>: 24 equipas em 8 grupos de 3. Os 2 primeiros seguem para os oitavos de final, os terceiros disputam os lugares 17 a 24.<br>As outras 16 equipas jogam o <strong>quadro secundário</strong> em 4 grupos de 4.</div></div>
        <div class="phase"><div class="phase-name">Fase final<small><span data-cfg="jour2min"></span></small></div><div><strong>Quadro principal:</strong> oitavos, quartos, meias-finais e finais, tanto para os vencedores como para os vencidos.<br><strong>Lugares 17 a 24:</strong> quartos, meias-finais e finais de classificação.<br><strong>Lugares 25 a 40:</strong> meias-finais e finais de classificação em grupos de 4.</div></div>
      </div>
      <p class="note" style="margin-top:14px">No final do torneio, todas as equipas terão disputado 8 ou 9 jogos nos 2 dias.</p>`,
  p_h_soiree: 'Festa e alojamento',
  p_evening: `<div class="info-card">
        <h3>🎉 Noite de festa</h3>
        <p style="font-size:14px;line-height:1.6">No <strong>sábado à noite</strong> realiza-se uma festa com jantar <strong>no ODALYS de La Londe</strong>.</p>
        <p class="note">Mais informações em breve!</p>
      </div>
      <div class="info-card">
        <h3>🏨 Alojamento</h3>
        <p style="font-size:14px;line-height:1.6;margin-bottom:12px">Não organizamos alojamento coletivo. Estes são os alojamentos com que costumamos trabalhar, não hesitem em contactá-los:</p>
        <ul id="hebergements"></ul>
        <p style="font-size:14px;line-height:1.6;margin-top:14px">Preferem procurar por conta própria? O posto de turismo Provence Méditerranée reúne todos os hotéis, parques de campismo, residências e alugueres em Hyères e arredores:</p>
        <p style="margin-top:10px"><a class="btn-cta secondary" href="https://www.provencemed.com/preparer-ma-venue/hebergements/" target="_blank" rel="noopener" style="font-size:15px;padding:10px 16px">🔎 Ver alojamentos em Hyères ↗</a></p>
      </div>`,
  p_contact: `<div><strong style="color:#fff">Alguma dúvida?</strong> A equipa organizadora responde.</div>
      <div class="contact-links">
        <a href="mailto:contact@volley83.fr">✉ contact@volley83.fr</a>
        <a href="tel:+33613303425">📞 +33 6 13 30 34 25</a>
        <a href="https://www.facebook.com/tournoi.international" target="_blank" rel="noopener">📷 Fotos das edições anteriores</a>
      </div>`,

  i_h: 'Inscrições',
  i_soon: `<strong>As inscrições abrem na <span data-cfg="ouvertureInscriptionsTxt"></span>.</strong><br>
      O formulário aparecerá aqui nessa data. As vagas são limitadas: tomem nota da data!<br>
      Seleção ou agrupamento de clubes? A <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura das seleções</a> já está aberta.`,
  i_closed: `<strong>As inscrições estão encerradas.</strong><br>Para entrar na lista de espera: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  i_steps: `<div class="step"><span class="step-n">1</span>Preencham todo o formulário de inscrição abaixo.</div>
      <div class="step"><span class="step-n">2</span>Paguem a taxa (<span data-cfg="prixTxt"></span> por equipa) através da ligação indicada no fim do formulário.</div>
      <div class="step"><span class="step-n">3</span>A inscrição fica validada após a receção do pagamento.</div>`,
  i_lead: `Até <strong data-cfg="dateLimiteClubs"></strong>, uma única equipa por género e por clube. Seleções ou agrupamentos de clubes: inscrevam-se também aqui, depois de aceite a vossa <a href="#" onclick="showTab('candidature');return false" style="color:var(--accent)">candidatura</a>.`,
  i_gf1: 'O formulário não aparece?', i_gf2: 'Abram-no num novo separador ↗', i_gf3: 'Formulário já preenchido?', i_gf4: 'Pagar a taxa ↗',

  c_header: '<h2>Candidatura de seleções</h2><div class="section-badge">Seleções ou agrupamentos de clubes</div><div class="section-line"></div>',
  c_warn: `<div class="cw-title">Formulário reservado a seleções e agrupamentos de clubes</div>
          <p>Diz respeito apenas às equipas de uma <b>associação distrital ou regional</b>, de uma <b>zona de prática</b> ou de um <b>agrupamento de vários clubes</b>.</p>
          <p><b>São um clube e inscrevem a vossa própria equipa?</b> Não preencham este formulário: usem o <a href="#" onclick="showTab('inscription');return false">formulário de inscrição dos clubes</a>, aberto a partir de <span data-cfg="ouvertureInscriptionsTxt"></span>.</p>`,
  c_deadline: `<strong>Prazo das candidaturas: <span data-cfg="dateLimiteCandidatures"></span></strong><br>
        Resposta <span data-cfg="dateReponseSelections"></span>, data de abertura das inscrições.`,
  c_rules: `<h3>📋 Regulamento particular</h3>
        <ul>
          <li>Diz respeito às equipas de seleção (distrital, regional), de zona de prática ou de agrupamento de clubes.</li>
          <li><strong>No máximo 4 equipas deste tipo</strong> por quadro (masculino e feminino).</li>
          <li><strong>Candidaturas a enviar até <span data-cfg="dateLimiteCandidatures"></span></strong>, com o formulário de candidatura.</li>
          <li>Os clubes ou associações apresentam o pedido com o formulário de candidatura. Após a análise das candidaturas e das motivações, <strong>a resposta é comunicada <span data-cfg="dateReponseSelections"></span></strong>, data de abertura das inscrições.</li>
          <li>Recebida a resposta, é preciso preencher o <a href="#" onclick="showTab('inscription');return false" style="color:var(--accent)">formulário de inscrição normal</a> e pagar a taxa para validar a participação.</li>
          <li>Um clube cujos atletas jogam numa seleção ou num agrupamento de clubes não pode inscrever-se no mesmo quadro (masculino / feminino).</li>
        </ul>`,
  c_closed: `<strong>As candidaturas estão encerradas.</strong><br>Para qualquer questão: <a href="mailto:contact@volley83.fr" style="color:var(--accent)">contact@volley83.fr</a>`,
  c_lg1: 'A entidade', c_lg2: 'Equipas pretendidas', c_lg3: 'Contacto', c_lg4: 'Motivações',
  c_l_type: 'Tipo de entidade <span class="req">*</span>',
  c_o0: 'Escolher…', c_o1: 'Associação distrital', c_o2: 'Associação ou federação regional', c_o3: 'Zona de prática', c_o4: 'Agrupamento de clubes', c_o5: 'Outro',
  c_l_struct: 'Nome (associação, clubes…) <span class="req">*</span>', c_ph_struct: 'ex.: Associação de Voleibol de Lisboa',
  c_l_clubs: 'Clubes envolvidos <span class="hint" style="display:inline">(obrigatório para um agrupamento ou uma zona)</span>',
  c_ph_clubs: 'Para um agrupamento: lista dos clubes',
  c_h_clubs: 'Lembrete: estes clubes não poderão inscrever uma equipa própria no mesmo quadro.',
  c_th1: 'Número de equipas pretendidas', c_th2: 'Número de jogadores (aprox.)', c_boys: 'Rapazes', c_girls: 'Raparigas',
  c_l_nom: 'Nome do contacto <span class="req">*</span>', c_l_tel: 'Telemóvel <span class="req">*</span>', c_ph_tel: '+351 912 345 678', c_l_mail: 'E-mail <span class="req">*</span>',
  c_l_motiv: 'As vossas motivações para inscrever uma equipa de seleção ou de agrupamento de clubes <span class="req">*</span>',
  c_ph_motiv: 'As vossas atividades durante o ano, a preparação, as outras equipas inscritas por este agrupamento…',
  c_ok: 'Li o regulamento particular das seleções. <span class="req" style="color:var(--accent)">*</span>',
  c_submit: 'Enviar a candidatura',

  js_edition: '{n}.ª edição',
  js_cta_insc_open: '📝 Inscrever-se', js_cta_insc_soon: '📅 Inscrições a partir de ', js_cta_insc_closed: '🔒 Inscrições encerradas',
  js_tab_insc: '📝 Inscrições', js_tab_insc_soon: '📝 Inscrições (abertura {d})',
  js_cta_cand: '🤝 Candidatura seleções · até {d}', js_cta_cand_closed: '🤝 Seleções: candidaturas encerradas',
  js_tab_cand: '🤝 Candidatura seleções (até {d})', js_tab_cand_plain: '🤝 Candidatura seleções',
  js_gf_open: '📝 Abrir o formulário de inscrição ↗', js_gf_soon: 'O formulário de inscrição estará disponível em breve.',
  js_c_err_fields: 'Preencham os campos a vermelho.',
  js_c_err_team: 'Indiquem pelo menos uma equipa (masculina ou feminina).',
  js_c_err_ok: 'Assinalem a caixa para confirmar que leram o regulamento particular.',
  i_rules: `<h3>📋 Bom saber</h3>
          <ul>
            <li>Uma equipa = 2 jogadores + 2 suplentes no máximo, nascidos em <strong data-cfg="naissance"></strong> ou depois, e 1 treinador.</li>
            <li>Até <strong data-cfg="dateLimiteClubs"></strong>, <strong>uma única equipa por clube e por torneio</strong> (feminino / masculino). Uma 2.ª equipa fica em lista de espera.</li>
            <li>Taxa de inscrição: <strong data-cfg="prixTxt"></strong> por equipa. <strong>A inscrição é confirmada após receção do pagamento.</strong></li>
            <li>As vagas são limitadas: uma equipa que se inscreve com o torneio completo fica em lista de espera.</li>
          </ul>`,
  i_lg1: 'O clube', i_l_type: 'Inscrevem <span class="req">*</span>', i_o_club: 'Uma equipa de clube', i_o_sel: 'Uma seleção ou agrupamento de clubes (candidatura aceite)',
  i_l_club: 'Nome completo do clube <span class="req">*</span>', i_ph_club: 'ex. Clube de Voleibol do Porto', i_l_ville: 'Cidade <span class="req">*</span>', i_l_pays: 'País <span class="req">*</span>', i_l_mail: 'E-mail do clube <span class="req">*</span>',
  i_lg_f: 'Torneio feminino', i_lg_m: 'Torneio masculino', i_l_eq_f: 'Número de equipas <span class="req">*</span>', i_l_eq_m: 'Número de equipas <span class="req">*</span>',
  i_h_eq: 'Até <b data-cfg="dateLimiteClubs"></b>, <b>a 2.ª equipa fica em lista de espera</b>. Será confirmada se restarem vagas após essa data: não a paguem antes da nossa confirmação.', i_o_2: '2 (a 2.ª em lista de espera)', i_l_candmail: 'E-mail indicado na candidatura <span class="req">*</span>', i_h_candmail: 'Reservado às seleções e agrupamentos cuja candidatura foi aceite pelo Comité. Usem o e-mail do contacto da candidatura.', js_i_sel_ko: 'Inscrição recusada: nenhuma candidatura aceite corresponde a este e-mail. Só as seleções e agrupamentos validados pelo Comité se podem inscrever. Verifiquem o e-mail usado na candidatura, ou inscrevam uma equipa de clube.', js_i_sel_trop: 'O número de equipas excede o da vossa candidatura aceite. Para acrescentar, escrevam para contact@volley83.fr.',
  i_l_joueurs_f: 'Número de jogadoras (aprox.)', i_l_joueurs_m: 'Número de jogadores (aprox.)',
  i_l_ent: 'Nome completo do treinador <span class="req">*</span>', i_l_entm: 'E-mail do treinador <span class="req">*</span>', i_l_entt: 'Telemóvel do treinador <span class="req">*</span>',
  i_h_ent: 'Todas as informações do torneio (horários, grupos, resultados) ser-lhe-ão enviadas.',
  i_lg_com: 'Comentário', i_l_com: 'Alguma precisão? (facultativo)',
  i_ok: 'Tomei nota de que a inscrição só é confirmada após o pagamento da taxa (<span data-cfg="prixTxt"></span> por equipa). <span class="req" style="color:var(--accent)">*</span>',
  i_submit: 'Enviar a inscrição',
  js_i_tab_f: 'Torneio feminino', js_i_tab_m: 'Torneio masculino', js_i_rest: '{n} vaga(s) disponível(eis)', js_i_full: 'completo, inscrição em lista de espera',
  js_i_err_team: 'Indiquem pelo menos uma equipa (torneio feminino ou masculino).', js_i_err_ok: 'Assinalem a caixa relativa ao pagamento.',
  js_i_fail: 'O envio não funcionou. Tentem novamente dentro de momentos ou escrevam para contact@volley83.fr.', js_i_submit: 'Enviar a inscrição',
  js_i_st_ok: 'Inscrita · a aguardar pagamento', js_i_st_wait: 'Lista de espera', js_i_ok_h: '✓ Inscrição recebida, obrigado!', js_i_team_n: 'equipa {n}',
  js_i_ok_pay: 'Para confirmar a inscrição, paguem a taxa: <b>{prix} por equipa</b>, ou seja <b>{total}</b>.', js_i_pay: '💳 Pagar a taxa online ↗',
  js_i_ok_wait: 'As equipas em lista de espera não devem pagar agora: se houver uma vaga, enviaremos o link de pagamento.', js_i_closed: 'As inscrições estão encerradas. Para qualquer pedido, escrevam para contact@volley83.fr.', js_i_ok_mail: 'Qualquer questão: contact@volley83.fr', js_i_again: 'Inscrever outro clube',
  le_h: 'Equipas inscritas', le_lead: 'As equipas aparecem pela ordem de validação da inscrição (após receção do pagamento). As inscrições a aguardar pagamento entram na lista à medida que são validadas: uma equipa que demore a pagar pode ser ultrapassada.', le_ok: '✓ Validada', le_att: 'Pendente', le_list: 'Lista de espera', le_sep_att: 'A aguardar validação (pagamento)', le_sep_liste: 'Lista de espera', le_limite: 'Limite de {n} vagas', le_count: '{v} validada(s) · {a} pendente(s) · {p} vagas', le_vide: 'Ainda nenhuma equipa.',
  js_c_sending: 'A enviar…', js_c_submit: 'Enviar a candidatura',
  js_c_ok: '✓ Candidatura recebida, obrigado! Analisamos todos os pedidos e responderemos {date} para o endereço {mail}.',
  js_c_fail: 'O envio falhou. Tentem novamente dentro de momentos ou escrevam-nos para contact@volley83.fr.',
},
};

// ======================== MOTEUR ========================
let LANG = (function detectLang() {
  const ok = c => I18N_LANGS.some(l => l.code === c);
  try { const p = new URLSearchParams(location.search).get('lang'); if (p && ok(p.toLowerCase())) return p.toLowerCase(); } catch(e) {}
  try { const s = localStorage.getItem('tip-lang'); if (s && ok(s)) return s; } catch(e) {}
  // Visiteur dont le navigateur est en italien, espagnol ou portugais : sa langue d'office
  const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'fr').slice(0, 2).toLowerCase();
  return ['it', 'es', 'pt'].includes(nav) ? nav : 'fr';
})();

// Texte traduit, ou le français fourni ; {x} remplacés par vars.x
function t(key, fr, vars) {
  let s = (LANG !== 'fr' && I18N[LANG] && I18N[LANG][key] != null) ? I18N[LANG][key] : fr;
  if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}

// « 33ème édition » dans la langue choisie
function editionLabel(n) {
  if (LANG === 'fr') return n + 'ème édition';
  const ord = (n % 100 >= 11 && n % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
  return t('js_edition', n + 'ème édition', { n: n, ord: ord });
}

// Traduit une date écrite en français (« Samedi 22 et dimanche 23 mai 2027 », « avant le 15 janvier 2027 »…)
function locDate(s) {
  if (LANG === 'fr' || typeof s !== 'string') return s;
  const fr = I18N_DATE_WORDS.fr, to = I18N_DATE_WORDS[LANG];
  if (!to) return s;
  let lead = '';
  s = s.replace(/^avant le\s+/i, () => { lead = to.before + ' '; return ''; });
  const out = [];
  const words = s.split(/\s+/);
  words.forEach((w, i) => {
    const low = w.toLowerCase(), cap = w[0] !== low[0];
    const up = x => cap ? x[0].toUpperCase() + x.slice(1) : x;
    let d = fr.days.indexOf(low), m = fr.months.indexOf(low);
    if (d >= 0) out.push(up(to.days[d]));
    else if (m >= 0) { if (to.de) out.push('de'); out.push(to.months[m]); }
    else if (low === 'et') out.push(to.and);
    else if (/^\d{4}$/.test(w) && to.de && fr.months.includes((words[i - 1] || '').toLowerCase())) { out.push('de'); out.push(w); }
    else out.push(w);
  });
  return lead + out.join(' ');
}

// Applique la langue à toute la page (le français d'origine est gardé pour revenir en arrière)
function applyI18n() {
  document.documentElement.lang = LANG;
  const dict = I18N[LANG] || {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.i18nFr === undefined) el.dataset.i18nFr = el.innerHTML;
    const v = dict[el.dataset.i18n];
    el.innerHTML = (LANG !== 'fr' && v != null) ? v : el.dataset.i18nFr;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    if (el.dataset.i18nPhFr === undefined) el.dataset.i18nPhFr = el.getAttribute('placeholder') || '';
    const v = dict[el.dataset.i18nPh];
    el.setAttribute('placeholder', (LANG !== 'fr' && v != null) ? v : el.dataset.i18nPhFr);
  });
  document.querySelectorAll('.lang-switch button').forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function renderLangSwitch() {
  const box = document.getElementById('lang-switch');
  if (!box) return;
  box.innerHTML = I18N_LANGS.map(l => `<button type="button" data-lang="${l.code}" title="${l.name}" lang="${l.code}" onclick="setLang('${l.code}')">${l.label}</button>`).join('');
}

function setLang(code) {
  if (!I18N_LANGS.some(l => l.code === code) || code === LANG) return;
  LANG = code;
  try { localStorage.setItem('tip-lang', code); } catch(e) {}
  try {
    const u = new URL(location.href);
    if (code === 'fr') u.searchParams.delete('lang'); else u.searchParams.set('lang', code);
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  } catch(e) {}
  applyI18n();
  if (typeof gformMounted !== 'undefined') gformMounted = '';
  if (typeof applyConfig === 'function') applyConfig();
  if (typeof applyMode === 'function') applyMode();
  if (typeof renderListeEquipes === 'function') renderListeEquipes();
}
