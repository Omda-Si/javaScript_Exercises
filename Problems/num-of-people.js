function number(busStops) {
  return busStops.reduce((total, [on, off]) => total + on - off, 0);
}