const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:bg-background focus-visible:text-foreground focus-visible:px-4 focus-visible:py-2 focus-visible:border focus-visible:border-border focus-visible:shadow-md"
    >
      Skip to content
    </a>
  );
};

export default SkipToContent;
