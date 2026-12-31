if (!Object.hasOwn) {
  Object.hasOwn = (target, key) =>
    Object.prototype.hasOwnProperty.call(target, key);
}

if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    configurable: true,
    writable: true,
    value: function at<T>(this: T[], index: number) {
      const offset = Math.trunc(index) || 0;
      return this[offset < 0 ? this.length + offset : offset];
    },
  });
}
