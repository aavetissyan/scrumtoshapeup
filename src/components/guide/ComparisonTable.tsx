interface TableRow {
  aspect: string;
  scrum: string;
  shapeUp: string;
  whyMatters?: string;
}

interface ComparisonTableProps {
  rows: TableRow[];
  showWhyMatters?: boolean;
}

const ComparisonTable = ({ rows, showWhyMatters = false }: ComparisonTableProps) => {
  return (
    <div className="overflow-x-auto my-6 rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted">
            <th className="text-left font-semibold py-3 px-4 border-b border-border">
              Aspect
            </th>
            <th className="text-left font-semibold py-3 px-4 border-b border-border">
              Traditional Scrum
            </th>
            <th className="text-left font-semibold py-3 px-4 border-b border-border">
              Shape Up
            </th>
            {showWhyMatters && (
              <th className="text-left font-semibold py-3 px-4 border-b border-border">
                Why It Matters
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="hover:bg-muted/50 transition-colors"
            >
              <td className="py-3 px-4 border-b border-border font-medium text-foreground">
                {row.aspect}
              </td>
              <td className="py-3 px-4 border-b border-border text-foreground/80">
                {row.scrum}
              </td>
              <td className="py-3 px-4 border-b border-border text-foreground/80">
                {row.shapeUp}
              </td>
              {showWhyMatters && row.whyMatters && (
                <td className="py-3 px-4 border-b border-border text-muted-foreground">
                  {row.whyMatters}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;