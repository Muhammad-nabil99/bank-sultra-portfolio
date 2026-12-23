import { Code2, Coffee, HardDrive, Network, Server } from 'lucide-react';
import {
  siApple,
  siCloudflare,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siLaravel,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSpring,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siUbuntu,
  type SimpleIcon,
} from 'simple-icons';

interface TechIconProps {
  name: string;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { icon: SimpleIcon; color?: string }> = {
  javascript: { icon: siJavascript, color: '#EAB308' },
  typescript: { icon: siTypescript },
  'react.js': { icon: siReact, color: '#087EA4' },
  react: { icon: siReact, color: '#087EA4' },
  'react native': { icon: siReact, color: '#087EA4' },
  'next.js': { icon: siNextdotjs },
  tailwindcss: { icon: siTailwindcss },
  'three js': { icon: siThreedotjs },
  'three.js': { icon: siThreedotjs },
  php: { icon: siPhp },
  laravel: { icon: siLaravel },
  spring: { icon: siSpring },
  'node.js': { icon: siNodedotjs },
  nestjs: { icon: siNestjs },
  'express.js': { icon: siExpress },
  mysql: { icon: siMysql },
  postgresql: { icon: siPostgresql },
  mongodb: { icon: siMongodb },
  nginx: { icon: siNginx },
  docker: { icon: siDocker },
  cloudflare: { icon: siCloudflare },
  figma: { icon: siFigma },
  git: { icon: siGit },
  github: { icon: siGithub },
  'linux (ubuntu)': { icon: siUbuntu },
  ios: { icon: siApple },
};

export function TechIcon({ name, className = 'w-3.5 h-3.5' }: TechIconProps) {
  const key = name.trim().toLowerCase();

  if (key === 'redis') {
    return (
      <img
        src="/assets/redis.webp"
        alt=""
        aria-hidden="true"
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  if (key === 'java') {
    return (
      <Coffee
        className={`${className} text-[#E76F00] shrink-0`}
        aria-hidden="true"
      />
    );
  }

  if (key === 'windows') {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`${className} shrink-0`}
        fill="#0078D4"
      >
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
      </svg>
    );
  }

  if (key === 'vps deployment') {
    return (
      <Server
        className={`${className} text-brand-orange shrink-0`}
        aria-hidden="true"
      />
    );
  }

  if (key === 'shared hosting') {
    return (
      <HardDrive
        className={`${className} text-light-on-surface-variant shrink-0`}
        aria-hidden="true"
      />
    );
  }

  if (key === 'basic networking') {
    return (
      <Network
        className={`${className} text-light-on-surface-variant shrink-0`}
        aria-hidden="true"
      />
    );
  }

  const entry = SIMPLE_ICON_MAP[key];
  if (entry) {
    const fillColor = entry.color ?? `#${entry.icon.hex}`;
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`${className} shrink-0`}
        fill={fillColor}
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  return (
    <Code2
      className={`${className} text-light-on-surface-variant shrink-0`}
      aria-hidden="true"
    />
  );
}
