const MonacoWebpackPlugin = require("monaco-editor-webpack-plugin");

module.exports = {
  // CRA's dev server only allows the machine's private LAN IP as a host. When no
  // private IP is detected it passes [undefined] and the dev server refuses to start.
  // Fall back to localhost so the host check stays on.
  devServer: (devServerConfig) => {
    const hosts = Array.isArray(devServerConfig.allowedHosts)
      ? devServerConfig.allowedHosts.filter(Boolean)
      : devServerConfig.allowedHosts;
    return {
      ...devServerConfig,
      allowedHosts:
        Array.isArray(hosts) && hosts.length === 0 ? ["localhost", "127.0.0.1"] : hosts,
    };
  },
  webpack: {
    plugins: {
      add: [
        new MonacoWebpackPlugin({
          // Only the languages actually used in the editor (see SectionedEditorPanel/EditorPanel).
          languages: ["yaml"],
        }),
      ],
    },
  },
};
