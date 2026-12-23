function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 320 320" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M0 0h80v120h30V0h210v80H190v160h130v80H110V200H80v120H0zM220 110h100v100h-30v-20h-40v20h-30zM250 140v20h40v-20z"
      />
    </svg>
  );
}

export default Logo;
