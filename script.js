function confirmEnding(s, t) {
  if (s.slice(-t.length) === t) {
    return true;
  } else {
    return false;
  }
}