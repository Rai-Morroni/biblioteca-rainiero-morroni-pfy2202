const transformImportMeta = ({ types: t }) => ({
  visitor: {
    MetaProperty(path) {
      if (
        t.isIdentifier(path.node.meta, { name: 'import' }) &&
        t.isIdentifier(path.node.property, { name: 'meta' })
      ) {
        path.replaceWith(
          t.objectExpression([
            t.objectProperty(t.identifier('hot'), t.booleanLiteral(false)),
            t.objectProperty(
              t.identifier('env'),
              t.objectExpression([
                t.objectProperty(t.identifier('BASE_URL'), t.stringLiteral('/')),
              ])
            ),
          ])
        );
      }
    },
  },
});

module.exports = (api) => {
  const isTest = api.env('test');

  return {
    presets: [
      [
        '@babel/preset-env',
        {
          targets: { node: 'current' },
          ...(isTest ? { modules: 'commonjs' } : {}),
        },
      ],
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
    plugins: isTest ? [transformImportMeta] : [],
  };
};