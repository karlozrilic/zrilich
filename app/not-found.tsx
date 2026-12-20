import type { Metadata } from 'next';
import FourOhFour from '@/app/src/sections/four_oh_four';

export const metadata: Metadata = {
    title: 'Page not found | ZrilicH',
};

export default function NotFound() {
    return <FourOhFour />;
}
