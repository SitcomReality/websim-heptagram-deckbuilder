import { MAGIC_TYPES, getBeatenTypes } from './magic.js';

export function createDiagram() {
  const canvas = document.getElementById('diagram-canvas');
  const ctx = canvas.getContext('2d');
  
  const size = Math.min(window.innerWidth - 40, 400);
  canvas.width = size;
  canvas.height = size;
  
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size * 0.35;
  
  // Clear
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, size, size);
  
  // Calculate positions
  const positions = [];
  for (let i = 0; i < 7; i++) {
    const angle = (i * 2 * Math.PI / 7) - Math.PI / 2;
    positions.push({
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    });
  }
  
  // Draw arrows
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#333';
  
  for (let i = 0; i < 7; i++) {
    const beaten = getBeatenTypes(i);
    beaten.forEach(j => {
      drawArrow(ctx, positions[i].x, positions[i].y, positions[j].x, positions[j].y);
    });
  }
  
  // Draw nodes
  MAGIC_TYPES.forEach((type, i) => {
    const pos = positions[i];
    
    // Node circle
    ctx.fillStyle = type.color;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    // Border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Label
    ctx.fillStyle = '#fff';
    ctx.font = '11px Space Mono';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const labelAngle = (i * 2 * Math.PI / 7) - Math.PI / 2;
    const labelDist = radius + 35;
    const labelX = centerX + labelDist * Math.cos(labelAngle);
    const labelY = centerY + labelDist * Math.sin(labelAngle);
    
    ctx.fillText(type.name, labelX, labelY);
  });
}

function drawArrow(ctx, x1, y1, x2, y2) {
  // Shorten line to not overlap circles
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  const startDist = 28;
  const endDist = 28;
  
  const startX = x1 + startDist * Math.cos(angle);
  const startY = y1 + startDist * Math.sin(angle);
  const endX = x2 - endDist * Math.cos(angle);
  const endY = y2 - endDist * Math.sin(angle);
  
  // Draw line
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  
  // Draw arrowhead
  const headLength = 8;
  ctx.beginPath();
  ctx.moveTo(endX, endY);
  ctx.lineTo(
    endX - headLength * Math.cos(angle - Math.PI / 6),
    endY - headLength * Math.sin(angle - Math.PI / 6)
  );
  ctx.moveTo(endX, endY);
  ctx.lineTo(
    endX - headLength * Math.cos(angle + Math.PI / 6),
    endY - headLength * Math.sin(angle + Math.PI / 6)
  );
  ctx.stroke();
}