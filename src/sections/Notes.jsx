import React from 'react';
import Icon from '../components/Icon.jsx';
import { ChapterMarker } from '../components/ui.jsx';

export default function Notes({ notes }) {
  return (
    <section id="edit" className="section notes" aria-labelledby="notes-title">
      <div className="container">
        <ChapterMarker num="08" label="The Grooming Edit" />
        <div className="notes__head">
          <h2 id="notes-title" className="display" data-reveal>Notes from the <em>house.</em></h2>
          <p className="lead notes__lead" data-reveal>
            Good hair is half craft, half know-how. Here’s what our barbers want you to know before you sit down.
          </p>
        </div>
        <div className="notes__grid">
          {notes.map((note) => (
            <article key={note.id} className={`note-card note-card--${note.accent}`} data-reveal>
              <div className="note-card__top">
                <span className="note-card__index">{note.index}</span>
                <span className="note-card__icon" aria-hidden="true"><Icon name={note.icon} size={42} strokeWidth={1.2} /></span>
                <span className="note-card__cat">{note.category}</span>
                <span className="note-card__shape" aria-hidden="true" />
              </div>
              <div className="note-card__body">
                <h3 className="note-card__title">{note.title}</h3>
                <p className="note-card__text">{note.body}</p>
                <p className="note-card__meta"><span className="comb-rule" aria-hidden="true" /> House note <span aria-hidden="true">·</span> Grooming</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
