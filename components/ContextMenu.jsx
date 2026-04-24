'use client';

import { useState, useEffect, useCallback } from 'react';

export default function ContextMenu() {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleContext = useCallback((e) => {
    e.preventDefault();

    setPos({
      x: e.clientX,
      y: e.clientY,
    });

    setVisible(true);
  }, []);

  const closeMenu = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    document.addEventListener('contextmenu', handleContext);
    document.addEventListener('click', closeMenu);

    return () => {
      document.removeEventListener('contextmenu', handleContext);
      document.removeEventListener('click', closeMenu);
    };
  }, [handleContext, closeMenu]);

  const menuItems = [
    {
      label: 'View Source',
      icon: '📄',
      action: () => {
        window.open(
          `view-source:${window.location.href}`,
          '_blank'
        );
      },
    },

    { type: 'separator' },

    {
      label: 'Add to Favorites ♥',
      icon: '⭐',
      action: () => {
        alert('press Ctrl + D to bookmark this page ♡');
      },
    },

    {
      label: 'Set as Wallpaper',
      icon: '🖼️',
      action: () => {
        alert('your computer said absolutely not');
      },
    },

    { type: 'separator' },

    {
      label: 'Select All',
      icon: '📋',
      action: () => {
        document.execCommand('selectAll');
      },
    },

    {
      label: 'Copy',
      icon: '📑',
      shortcut: 'Ctrl+C',
      action: async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);

          alert('link copied to clipboard ✦');
        } catch {
          alert('copy failed');
        }
      },
    },

    { type: 'separator' },

    {
      label: 'Properties',
      icon: '⚙️',
      action: () => {
        alert(`
Y2K Profile Lab ✦

url: ${window.location.href}
browser: ${navigator.userAgent}
resolution: ${window.innerWidth}x${window.innerHeight}
        `);
      },
    },

    {
      label: 'Refresh',
      icon: '🔄',
      shortcut: 'F5',
      action: () => {
        window.location.reload();
      },
    },
  ];

  if (!visible) return null;

  return (
    <div
      className="xp-context-menu fixed"
      style={{
        left: Math.min(pos.x, window.innerWidth - 220),
        top: Math.min(pos.y, window.innerHeight - 320),
        zIndex: 99999,
      }}
    >
      {menuItems.map((item, i) =>
        item.type === 'separator' ? (
          <div key={i} className="xp-context-separator" />
        ) : (
          <div
            key={i}
            className="xp-context-item"
            onClick={() => {
              item.action();
              closeMenu();
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '6px',
              }}
            >
              {item.icon}
            </span>

            <span>{item.label}</span>

            {item.shortcut && (
              <span
                style={{
                  float: 'right',
                  opacity: 0.5,
                  marginLeft: '20px',
                }}
              >
                {item.shortcut}
              </span>
            )}
          </div>
        )
      )}
    </div>
  );
}