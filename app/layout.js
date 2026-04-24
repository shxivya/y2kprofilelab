import './globals.css';
import CursorTrail from '@/components/CursorTrail';
import FakeDialogs from '@/components/FakeDialogs';
import ContextMenu from '@/components/ContextMenu';

export const metadata = {
  title: 'Y2K Profile Lab ✦',
  description: 'Build your dreamy internet identity — a nostalgic Y2K profile card generator.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <CursorTrail />
        <FakeDialogs />
        <ContextMenu />
      </body>
    </html>
  );
}
