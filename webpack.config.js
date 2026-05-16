const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

module.exports = {
	...defaultConfig,
	entry: {
		'hero/index': path.resolve( __dirname, 'src/hero/index.js' ),
		'card/index': path.resolve( __dirname, 'src/card/index.js' ),
		'buttons/index': path.resolve( __dirname, 'src/buttons/index.js' ),
	},
	output: {
		...defaultConfig.output,
		filename: '[name].js',
		path: path.resolve( __dirname, 'build' ),
	},
};
