if (process.env.NODE_ENV === 'development') {
        webpackConfig.devtool = 'eval-source-map';
      }

      // Optimize bundle splitting
      webpackConfig.optimization = {
        ...webpackConfig.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              priority: 10
            },
            common: {
              name: 'common',
              minChunks: 2,
              chunks: 'all',
              priority: 5,
              reuseExistingChunk: true
            }
          }
        }
      };

      // Configure module resolution
      webpackConfig.resolve.extensions = [
        '.js', '.jsx', '.ts', '.tsx', '.json', '.css', '.scss', '.sass'
      ];

      // Handle SVG imports
      const fileLoaderRule = webpackConfig.module.rules.find(rule => rule.test && rule.test.test('.svg'));
      if (fileLoaderRule) {
        fileLoaderRule.exclude = /\.svg$/;
      }

      webpackConfig.module.rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack']
      });

      return webpackConfig;
    }
  },
  devServer: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: 'all',
    historyApiFallback: true,
    hot: true,
    open: false,
    proxy: {
      '/api': {
        target: process.env.REACT_APP_API_URL || 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        logLevel: 'debug'
      }
    },
    client: {
      overlay: {
        errors: true,
        warnings: false
      },
      progress: true
    }
  },
  eslint: {
    enable: true,
    mode: 'extends'
  },
  typescript: {
    enableTypeChecking: false
  },
  babel: {
    plugins: [
      [
        'babel-plugin-import',
        {
          libraryName: 'antd',
          libraryDirectory: 'es',
          style: 'css'
        }
      ]
    ],
    presets: [
      [
        '@babel/preset-env',
        {
          targets: {
            browsers: ['> 1%', 'last 2 versions', 'not ie <= 8']
          },
          modules: false,
          useBuiltIns: 'usage',
          corejs: 3
        }
      ],
      '@babel/preset-react'
    ]
  },
  style: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer')
      ]
    }
  },
  plugins: [
    {
      plugin: {
        overrideWebpackConfig: ({ webpackConfig }) => {
          // Add performance hints
          webpackConfig.performance = {
            hints: process.env.NODE_ENV === 'production' ? 'warning' : false,
            maxEntrypointSize: 512000,
            maxAssetSize: 512000
          };

          // Configure stats for cleaner output
          webpackConfig.stats = {
            colors: true,
            chunks: false,
            chunkModules: false,
            modules: false,
            assets: false,
            entrypoints: false,
            hash: false,
            version: false,
            builtAt: false,
            timings: false
          };

          return webpackConfig;
        }
      }
    }
  ]
};