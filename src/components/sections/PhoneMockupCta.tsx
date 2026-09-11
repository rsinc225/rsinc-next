export default function PhoneMockupCta() {
  return (
    <button
      type="button"
      className="mt-3 w-full min-h-[32px] py-1.5 bg-primary hover:bg-primary-dark text-white text-[10px] font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
    >
      Voir le site
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M3 9L9 3M9 3H4.5M9 3V7.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
