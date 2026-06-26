function createFontMock(fontName) {
  return function (options) {
    return {
      variable: options?.variable || `--font-${fontName.toLowerCase()}`,
      className: `mock-${fontName.toLowerCase()}`,
      style: { fontFamily: fontName },
    };
  };
}

module.exports = {
  Geist: createFontMock("Geist"),
  Geist_Mono: createFontMock("Geist-Mono"),
};
