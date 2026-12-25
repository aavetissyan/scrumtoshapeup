const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-background focus:text-foreground focus:px-4 focus:py-2 focus:border focus:border-border focus:shadow-md"
    >
      Skip to content
    </a>
  );
};

export default SkipToContent;
