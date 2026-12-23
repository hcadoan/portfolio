function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 320 320" fill="currentColor" stroke="currentColor" strokeLinejoin="round" aria-hidden="true">
      <path strokeWidth="36" d="M18 18h44v120h66V18h174v44H172v196h130v44H128V182H62v120H18z" />
      <path strokeWidth="16" fillRule="evenodd" d="M228 118h84v84h-14v-20h-56v20h-14zM242 132v36h56v-36z" />
    </svg>
  );
}

export default Logo;
