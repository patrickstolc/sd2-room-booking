module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
  ],
  plugins: [
    function () {
      return {
        visitor: {
          MetaProperty(path) {
            if (
              path.node.meta.name === 'import' &&
              path.node.property.name === 'meta' &&
              path.parentPath.isMemberExpression() &&
              path.parentPath.node.property.name === 'env'
            ) {
              // Replace import.meta.env with a mock object
              path.parentPath.replaceWithSourceString(
                `({ VITE_TITLE: 'Vite + React + TS', VITE_API_URL: 'http://localhost:3000', VITE_MY_MODE: 'development' })`
              );
            }
          },
        },
      };
    },
  ],
};

