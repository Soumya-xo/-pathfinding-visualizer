export function Cell({ node, onPointerDown, onPointerEnter }) {
  const classes = [
    "node",
    node.isWall && "node-wall",
    node.isVisited && "node-visited",
    node.isFrontier && "node-frontier",
    node.isPath && "node-path",
    node.isStart && "node-start",
    node.isEnd && "node-end",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      role="button"
      tabIndex={-1}
      aria-label={`Row ${node.row}, Column ${node.col}`}
      className={classes}
      onMouseDown={onPointerDown}
      onMouseEnter={onPointerEnter}
      onTouchStart={(event) => {
        event.preventDefault();
        onPointerDown();
      }}
      onTouchMove={(event) => {
        const touch = event.touches[0];
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        target?.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      }}
    />
  );
}
