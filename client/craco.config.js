module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Find the babel-loader rule
      const babelRule = webpackConfig.module.rules.find(rule => 
        rule.oneOf && rule.oneOf.some(oneOf => 
          oneOf.test && oneOf.test.toString().includes('js|mjs|jsx|ts|tsx')
        )
      );
      
      if (babelRule && babelRule.oneOf) {
        babelRule.oneOf.forEach(oneOf => {
          if (oneOf.test && oneOf.test.toString().includes('js|mjs|jsx|ts|tsx')) {
            // Include arwes modules for transpilation
            if (oneOf.exclude) {
              oneOf.exclude = [
                oneOf.exclude,
                /node_modules\/(?!@arwes|arwes)/
              ];
            } else {
              oneOf.exclude = /node_modules\/(?!@arwes|arwes)/;
            }
          }
        });
      }
      
      return webpackConfig;
    }
  }
};
