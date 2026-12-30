interface BrandLogoProps {
  showSuffix?: boolean;
  size?: 'sm' | 'md';
}

export function BrandLogo({ showSuffix = false, size = 'sm' }: BrandLogoProps) {
  const iconSize = size === 'md' ? 'w-9 h-9' : 'w-8 h-8';
  const textSize = size === 'md' ? 'text-xl' : 'text-[1.18rem]';

  return (
    <span className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0 transition-transform duration-200 ease-out group-hover:scale-105`}
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8.5"
          className="fill-[#12141A] stroke-[#2E3442] dark:stroke-[#323948]"
          strokeWidth="1.5"
        />
        <path
          d="M10.5 25V11"
          stroke="#F5F7FA"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M25.5 25V11"
          stroke="#F5F7FA"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M10.5 11L25.5 25"
          stroke="#A3FF12"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="10.5" cy="11" r="2.1" fill="#A3FF12" />
        <circle cx="25.5" cy="25" r="2.1" fill="#A3FF12" />
      </svg>
      <span
        className={`font-display ${textSize} font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA]`}
      >
        Nexon<span className="text-[#2D7A00] dark:text-[#A3FF12]">Tech</span>
        {showSuffix ? (
          <span className="font-medium text-[#525866] dark:text-[#9CA3AF]">
            {' '}
            Solutions
          </span>
        ) : null}
      </span>
    </span>
  );
}
