export interface TextChange {
  before: string;
  inserted: string;
  after: string;
}

/** Splits `next` around the part that is not in `previous`, as one continuous edit. */
export function textChange(previous: string, next: string): TextChange {
  const old = [...previous];
  const current = [...next];
  const shortest = Math.min(old.length, current.length);

  let start = 0;
  while (start < shortest && old[start] === current[start]) start++;

  let end = 0;
  while (end < shortest - start && old.at(-1 - end) === current.at(-1 - end)) end++;

  return {
    before: current.slice(0, start).join(''),
    inserted: current.slice(start, current.length - end).join(''),
    after: current.slice(current.length - end).join(''),
  };
}
