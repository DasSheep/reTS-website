import React from 'react';
import status from '@site/src/data/status.json';
import ra2Work from '@site/src/data/ra2-work.json';
import styles from './Status.module.css';

const STATE_LABEL = { done: 'Done', open: 'To do', partial: 'Partly done', runs: 'Runs' };

// Tiberian Sun and Firestorm are milestones M1 to M4; Red Alert 2 and Yuri's Revenge are the parts of M5.
const M5 = status.milestones.find((m) => m.id === 'M5');
const TSFS_MILESTONES = status.milestones.filter((m) => m !== M5);
const done = (list) => list.filter((m) => m.state === 'done').length;

function Bar({ value }) {
  return (
    <div className={styles.bar} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={styles.fill} style={{ width: `${value}%` }} />
    </div>
  );
}

function Family({ title, percent, children }) {
  return (
    <div className={styles.family}>
      <h3>{title}</h3>
      <div className={styles.big}>{percent}%</div>
      <div className={styles.caption}>of the engine code ported</div>
      <Bar value={percent} />
      <ul>{children}</ul>
    </div>
  );
}

export function Headline() {
  return (
    <div className={styles.headline}>
      <Family title="Tiberian Sun and Firestorm" percent={status.tsfs.percent}>
        <li>{done(TSFS_MILESTONES)} of {TSFS_MILESTONES.length} milestones done</li>
        <li>{status.framesMatched.toLocaleString('en-US')} game frames checked identical to the original</li>
      </Family>
      <Family title="Red Alert 2 and Yuri's Revenge" percent={status.ra2yr.percent}>
        <li>{done(M5.parts)} of {M5.parts.length} milestones done</li>
        <li>{status.ra2yr.partial.toLocaleString('en-US')} more routines ported in part</li>
      </Family>
    </div>
  );
}

export function Milestones({ game }) {
  // An open milestone with a note was done and is being checked again; any
  // other open milestone is being worked on.
  const list = game === 'ra2yr' ? M5.parts : TSFS_MILESTONES;
  return (
    <ol className={styles.milestones}>
      {list.map((m) => {
        const state = m.state === 'done' ? 'done' : 'current';
        return (
          <li key={m.id} className={styles[state]}>
            <div className={styles.mhead}>
              <span className={styles.mid}>{m.id}</span>
              <strong>{m.title}</strong>
              <span className={styles.badge}>
                {state === 'done' ? 'Done' : m.note ? 'Rechecking' : 'In progress'}
              </span>
            </div>
            <p>{m.blurb}</p>
            {m.note && <p className={styles.small}>{m.note}</p>}
            {m.percent !== null && m.percent < 100 && m.state !== 'done' && (
              <div className={styles.mbar}>
                <Bar value={m.percent} /> <span>{m.percent}% of its engine code ported</span>
              </div>
            )}
            {m.retailChecks.total > 0 && (
              <p className={styles.small}>
                {m.retailChecks.exact} of {m.retailChecks.total} comparisons with the original game match exactly.
              </p>
            )}
            {m.waitingOn && m.waitingOn.map((w) => (
              <p key={w} className={styles.small}>Waiting on: {w}</p>
            ))}
          </li>
        );
      })}
    </ol>
  );
}

export function CurrentWork({ game }) {
  const items = game === 'ra2yr' ? ra2Work.items : status.m4Items;
  return (
    <table className={styles.items}>
      <tbody>
        {items.map((i) => (
          <tr key={i.item}>
            <td>{i.item}{i.left && <span className={styles.left}>Still missing: {i.left}</span>}</td>
            <td className={styles[`s_${i.state}`]}>{STATE_LABEL[i.state]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Ra2AsOf() {
  return <>{ra2Work.asOf}</>;
}

export function AsOf() {
  return <>{status.asOf}</>;
}
