/**
 * Draws one line for a group and slides it to the item passed to the returned function.
 * A single element moved by transform, so a new target halfway through continues from where the line is.
 * The group must be positioned and have the `sliding-line` styles from `global.css`.
 */
export function slidingLine(group: HTMLElement, inset = 0): (item: HTMLElement | undefined) => void {
  const line = document.createElement('span');
  line.className = 'sliding-line';
  line.setAttribute('aria-hidden', 'true');
  group.append(line);

  let current: HTMLElement | undefined;

  const place = () => {
    if (!current) return;
    const width = Math.max(current.offsetWidth - inset * 2, 0);
    line.style.transform = `translateX(${current.offsetLeft + inset}px) scaleX(${width})`;
  };
  const placeAtOnce = () => {
    line.style.transition = 'none';
    place();
    line.getBoundingClientRect();
    line.style.transition = '';
  };

  // Fonts and breakpoints change the width of the items.
  new ResizeObserver(placeAtOnce).observe(group);

  return (item) => {
    const wasHidden = !current;
    current = item;
    // With no previous item there is nowhere to slide from: the line only fades in.
    if (wasHidden) placeAtOnce();
    else place();
    line.style.opacity = item ? '1' : '0';
  };
}
