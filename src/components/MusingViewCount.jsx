import { useEffect, useState } from 'react';

const namespace = 'yuridumaran.github.io-yudevfolio';
const requests = new Map();

function visitorStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function loadCount(id) {
  if (requests.has(id)) return requests.get(id);

  const key = `musing-${id}`;
  const marker = `${namespace}:${key}`;
  const update = async () => {
    const storage = visitorStorage();
    const firstVisit = storage && !storage.getItem(marker);
    const action = firstVisit ? 'hit' : 'get';
    const response = await fetch(`https://abacus.jasoncameron.dev/${action}/${namespace}/${encodeURIComponent(key)}`, {
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
    });
    if (!response.ok) throw new Error('View count unavailable');

    const { value } = await response.json();
    if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid view count');

    if (firstVisit) {
      try {
        storage.setItem(marker, '1');
      } catch {
        // Keep the count visible if the browser cannot save the marker.
      }
    }
    return value;
  };

  // Recheck the marker under a lock when multiple tabs open the same post.
  const request = navigator.locks ? navigator.locks.request(marker, update) : update();
  const pending = request.finally(() => requests.delete(id));
  requests.set(id, pending);
  return pending;
}

export default function MusingViewCount({ id }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!id || window.location.hostname !== 'yuridumaran.github.io') return;

    let active = true;
    loadCount(id).then(value => {
      if (active) setCount(value);
    }).catch(() => {
      // The article is still readable when the counter is unavailable.
    });
    return () => { active = false; };
  }, [id]);

  if (count === null) return null;
  return <span className="musing-view-count">{count.toLocaleString()} {count === 1 ? 'view' : 'views'}</span>;
}
