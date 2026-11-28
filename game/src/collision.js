// Pardon Run — collision: one AABB test shared by every obstacle, pickup and
// the farmer's grab. One job: overlap, nothing else.
export function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function turkeyHitbox(turkey) {
  const shrink = turkey.hiding ? 0.4 : 1;
  return {
    x: turkey.x - (turkey.width / 2) * shrink,
    y: turkey.y - turkey.height,
    w: turkey.width * shrink,
    h: turkey.height,
  };
}

export function circleHitsTurkey(cx, cy, radius, turkey) {
  const box = turkeyHitbox(turkey);
  const nearestX = Math.max(box.x, Math.min(cx, box.x + box.w));
  const nearestY = Math.max(box.y, Math.min(cy, box.y + box.h));
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy < radius * radius;
}
