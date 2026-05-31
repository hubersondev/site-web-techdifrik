type GridBackgroundProps = {
  opacity?: number;
  cellSize?: number;
  color?: string;
};

export function GridBackground({
  opacity = 0.2,
  cellSize = 50,
  color = "#155A36",
}: GridBackgroundProps) {
  return (
    <div className="absolute inset-0" style={{ opacity }} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      />
    </div>
  );
}
