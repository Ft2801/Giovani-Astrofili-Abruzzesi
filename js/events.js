/**
 * events.js
 * Elenco centralizzato degli eventi del gruppo.
 *
 * Per aggiungere un evento basta aggiungere un oggetto all'array EVENTS:
 * le pagine "Attività" (4 eventi più recenti) e "Eventi" (elenco completo)
 * si aggiornano da sole, ordinate dalla data più recente.
 *
 * - date: data di inizio dell'evento nel formato YYYY-MM-DD (usata per l'ordine)
 * - label: data mostrata sulla card
 * - desc: breve descrizione dell'evento
 */
(function () {
  'use strict';

  var EVENTS = [
    {
      date: '2026-12-19',
      label: '19 dicembre 2026',
      desc: 'Open Night al Liceo Classico D\'Annunzio di Pescara: osservazione ai telescopi con i soci del GASPRA e stand informativo.'
    },
    {
      date: '2026-12-18',
      label: '18 dicembre 2026',
      desc: 'Corso di astronomia al Liceo Classico D\'Annunzio di Pescara con osservazione all\'aperto ai telescopi, in collaborazione con il GASPRA.'
    },
    {
      date: '2026-12-12',
      label: '12 dicembre 2026',
      desc: 'Open Day al Liceo Scientifico Galilei di Pescara: osservazioni al telescopio di Saturno e di altri oggetti celesti con il GASPRA.'
    },
    {
      date: '2026-12-05',
      label: '5 dicembre 2026',
      desc: 'Pescara ad Astra all\'Aurum di Pescara: rassegna astronomica con conferenze, osservazione in terrazza e mostra, promossa da GASPRA e ScienzAperta.'
    },
    {
      date: '2026-10-17',
      label: '17 ottobre 2026',
      desc: 'Escursione in montagna in collaborazione con Cieli Limpidi, per una serata di osservazione astronomica sul campo.'
    },
    {
      date: '2026-10-17',
      label: '17 ottobre 2026',
      desc: 'Passeggiata per Pescara centrale tra i ragazzi del gruppo per accogliere i nuovi membri e condividere idee e passioni comuni.'
    },
    {
      date: '2026-10-10',
      label: '10 ottobre 2026',
      desc: 'Passeggiata per Pescara centrale tra i ragazzi del gruppo per accogliere i nuovi membri e condividere idee e passioni comuni.'
    },
    {
      date: '2026-10-03',
      label: '3 ottobre 2026',
      desc: 'Passeggiata per Pescara centrale tra i ragazzi del gruppo per accogliere i nuovi membri e condividere idee e passioni comuni.'
    },
    {
      date: '2026-09-26',
      label: '26 settembre 2026',
      desc: 'Passeggiata per Pescara centrale tra i ragazzi del gruppo per accogliere i nuovi membri e condividere idee e passioni comuni.'
    },
    {
      date: '2026-09-12',
      label: '12 settembre 2026',
      desc: 'Star party in collaborazione con Gaspra e Cieli Limpidi Abruzzo presso località Maielletta.'
    },
    {
      date: '2026-08-28',
      label: '28 \u2013 29 \u2013 30 agosto 2026',
      desc: 'Partecipazione a "La citt\u00e0 e le stelle" presso Lanciano, su gentile invito del gruppo Astrofili Frentani.'
    },
    {
      date: '2026-08-12',
      label: '12 agosto 2026',
      desc: "Escursione in montagna presso località Maielletta, dedicata all'osservazione e alla fotografia dell'eclissi solare."
    },
    {
      date: '2026-08-02',
      label: '2 agosto 2026',
      desc: 'Prima uscita conoscitiva del gruppo: un incontro informale per fare conoscenza e condividere le prime idee comuni.'
    },
    {
      date: '2026-07-25',
      label: '25 luglio 2026',
      desc: 'Fondazione ufficiale del gruppo Giovani Astrofili Abruzzesi: nasce una rete di giovani appassionati di astronomia in Abruzzo.'
    }
  ];

  // Ordina dalla data più recente alla meno recente
  function sortByDateDesc(events) {
    return events.slice().sort(function (a, b) {
      if (a.date < b.date) return 1;
      if (a.date > b.date) return -1;
      return 0;
    });
  }

  function renderEvents(container, limit) {
    if (!container) return;

    var events = sortByDateDesc(EVENTS);
    if (typeof limit === 'number' && limit > 0) {
      events = events.slice(0, limit);
    }

    var html = '';
    events.forEach(function (ev) {
      html += '<article class="event-item" data-reveal>'
        + '<p class="event-date">' + ev.label + '</p>'
        + '<p class="event-desc">' + ev.desc + '</p>'
        + '</article>';
    });

    container.innerHTML = html;
  }

  // Render immediato: gli script successivi (main.js) così vedono anche
  // le card appena generate per l'animazione di reveal.
  renderEvents(document.getElementById('event-list-preview'), 4);
  renderEvents(document.getElementById('event-list-full'));
})();
