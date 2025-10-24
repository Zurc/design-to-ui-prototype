module.exports = {
  source: ['src/tokens/tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/tokens/',
      files: [
        {
          destination: 'partnerA.css',
          format: 'css/variables',
          filter: (token) => token.path.includes('partnerA'),
          options: {
            outputReferences: true
          }
        },
        {
          destination: 'partnerB.css',
          format: 'css/variables',
          filter: (token) => token.path.includes('partnerB'),
          options: {
            outputReferences: true
          }
        }
      ]
    },
    js: {
      transformGroup: 'js',
      buildPath: 'src/tokens/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/es6',
          filter: (token) => token.type === 'color'
        }
      ]
    }
  }
};
