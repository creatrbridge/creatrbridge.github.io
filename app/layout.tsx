import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'CreatorBridge | Creator Marketing & Brand Collaborations',
 description: 'CreatorBridge connects forward-thinking brands with independent creators for authentic content, creator campaigns and UGC collaborations.',
 openGraph: { title: 'CreatorBridge — Brands meet creators.', description: 'Creative connections. Real collaboration.', type: 'website' },
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
