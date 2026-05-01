'use client';

import { useEffect } from 'react';
import { pushToDataLayer } from '@/lib/gtm';

export default function GtmTracker({ event, data }) {
  useEffect(() => {
    pushToDataLayer(event, data);
  }, [event, data]);

  return null;
}
