interface BlockquoteProps {
  quote: string;
  author?: string;
  source?: string;
}

const Blockquote = ({ quote, author, source }: BlockquoteProps) => {
  return (
    <blockquote className="border-l-4 border-primary/40 pl-6 py-4 my-6 bg-muted/30 rounded-r-lg">
      <p className="text-lg italic text-foreground/80 mb-2">&ldquo;{quote}&rdquo;</p>
      {(author || source) && (
        <footer className="text-sm text-muted-foreground">
          {author && <span className="font-medium">- {author}</span>}
          {source && <span>, {source}</span>}
        </footer>
      )}
    </blockquote>
  );
};

export default Blockquote;