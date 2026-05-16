<?php
/**
 * Plugin Name:       WP Blocks Plugin
 * Plugin URI:        https://github.com/stevetoews/wp-blocks-plugin
 * Description:       Custom Gutenberg blocks — Hero, Card, Buttons. Foundation for all client projects.
 * Requires at least: 6.4
 * Requires PHP:      8.1
 * Version:           1.0.0
 * Author:            Steve Toews
 * Author URI:        https://stevetoews.com
 * License:           Proprietary
 * Text Domain:       wp-blocks-plugin
 *
 * @package WpBlocksPlugin
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'WP_BLOCKS_PLUGIN_VERSION', '1.0.0' );
define( 'WP_BLOCKS_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'WP_BLOCKS_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

function wp_blocks_plugin_register_blocks(): void {
	$blocks = [
		'hero',
		'card',
		'buttons',
	];

	foreach ( $blocks as $block ) {
		register_block_type( WP_BLOCKS_PLUGIN_DIR . 'build/blocks/' . $block );
	}
}
add_action( 'init', 'wp_blocks_plugin_register_blocks' );
