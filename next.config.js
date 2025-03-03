/** @type {import('next').NextConfig} */

const withLess = require('next-with-less');
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "antd",
    "rc-util",
    // "@babel/runtime",
    "@ant-design/icons",
    "@ant-design/icons-svg",
    "rc-pagination",
    "rc-notification",
    "rc-tooltip",
    "rc-picker",
    "rc-tree",
    "rc-table",
  ],
  experimental: {
  },
  compiler: {
    styledComponents: true,
  }
}

module.exports = withLess(nextConfig)


