const React = require("react");

function MockImage({ src, alt, width, height, priority, className, ...props }) {
  return React.createElement("img", {
    src,
    alt,
    width,
    height,
    className,
    "data-priority": priority ? "true" : undefined,
    ...props,
  });
}

module.exports = MockImage;
module.exports.default = MockImage;
