'use client'

import { useActionState, useRef } from 'react'
import { submitRsvp } from '@/app/actions'
import { invite } from '@/content/invite'
import { MAX_GUESTS, MAX_NAME_LENGTH, type RsvpState } from '@/lib/rsvp'
import styles from './rsvp-dialog.module.css'

const initialState: RsvpState = { status: 'idle' }

export function RsvpDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, action, pending] = useActionState(submitRsvp, initialState)

  return (
    <>
      <button type="button" className={`pill ${styles.open}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>RSVP</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="rsvp-title">
        {state.status === 'saved' ? (
          <div className={styles.form} role="status">
            <h2 id="rsvp-title">Thank you, {state.rsvp.name}</h2>
            <p>{state.rsvp.attending ? 'Your reply is saved. We look forward to celebrating with you.' : 'Your reply is saved. You will be missed.'}</p>
            {invite.whatsapp && (
              <a className="pill" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${invite.whatsapp}?text=${encodeURIComponent(`RSVP from ${state.rsvp.name}: ${state.rsvp.attending ? `attending, ${state.rsvp.guests} guest(s)` : 'unable to attend'}`)}`}>
                Tell us on WhatsApp
              </a>
            )}
          </div>
        ) : (
          <form action={action} className={styles.form}>
            <h2 id="rsvp-title">Your RSVP</h2>
            <label>
              Your name
              <input name="name" required maxLength={MAX_NAME_LENGTH} autoComplete="name" defaultValue={state.values?.name} />
            </label>
            <fieldset>
              <legend>Will you attend?</legend>
              <label><input type="radio" name="attending" value="yes" defaultChecked={state.values?.attending !== 'no'} /> Yes, with joy</label>
              <label><input type="radio" name="attending" value="no" defaultChecked={state.values?.attending === 'no'} /> Unable to attend</label>
            </fieldset>
            <label>
              Number of guests, including you
              <input name="guests" type="number" inputMode="numeric" min={1} max={MAX_GUESTS} required defaultValue={state.values?.guests ?? 1} />
            </label>
            {state.status === 'error' && <p className={styles.error} role="alert">{state.message}</p>}
            <button className="pill" disabled={pending}>{pending ? 'Sending…' : 'Send reply'}</button>
          </form>
        )}
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
    </>
  )
}
