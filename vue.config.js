const fs = require('fs');
const path = require('path');
const glob = require('glob');
const webpack = require('webpack');

// Every src/<component>/sample.json defines a component directory whose samples can open in a new window.
const sampleDirectories = glob.sync('./src/*/sample.json').map(function (file) {
    return JSON.parse(fs.readFileSync(file)).directory;
});

// The package's default "module" entry is unbundled source with a circular import
// (numbering/list-string <-> document/paragraph) that crashes at load; use its flat bundle.
const docxBundlePath = path.resolve(__dirname, 'node_modules/@syncfusion/ej2-docx/dist/es6/ej2-docx.es5.js');
const docxBundle = fs.existsSync(docxBundlePath) ? docxBundlePath : undefined;

module.exports = {
    runtimeCompiler: true,
    publicPath: '.',
    pages: {
        index: {
            entry: 'src/main.ts',
            template: 'public/index.html',
            filename: 'index.html'
        },
        // "Open in New Window": a standalone page that mounts a single sample.
        newwindow: {
            entry: 'src/newwindow.ts',
            template: 'src/newwindow.html',
            filename: 'newwindow.html'
        }
    },
    devServer: {
        historyApiFallback: {
            // /<component>/<sample>/ is the URL the "Open in New Window" button generates.
            rewrites: [{ from: new RegExp('^/(' + sampleDirectories.join('|') + ')/[^/.]+/?$'), to: '/newwindow.html' }]
        }
    },
    configureWebpack: {
      resolve: {
        alias: docxBundle ? { '@syncfusion/ej2-docx$': docxBundle } : {}
      },
      performance: {
        hints: false
      },
      optimization: {
        splitChunks: {
          chunks: 'async',
          minSize: 20000,
          maxSize: 0,
          minChunks: 1,
          maxAsyncRequests: 30,
          maxInitialRequests: 30,
          enforceSizeThreshold: 50000,
          cacheGroups: {
            defaultVendors: {
              test: /[\\/]node_modules[\\/]/,
              priority: -10,
              reuseExistingChunk: true,
            },
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
          },
        }
      },
      plugins: [
        new webpack.DefinePlugin({
          '__VUE_PROD_HYDRATION_MISMATCH_DETAILS__': JSON.stringify(false), 
        })
      ]
    }
  }
