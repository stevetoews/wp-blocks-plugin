import {
	useBlockProps,
	InspectorControls,
	URLInput,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ToggleControl,
	SelectControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const {
		primaryLabel,
		primaryUrl,
		primaryOpenInNewTab,
		showSecondary,
		secondaryLabel,
		secondaryUrl,
		secondaryOpenInNewTab,
		alignment,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `wp-block-wp-blocks-buttons buttons-align-${ alignment }`,
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'wp-blocks-plugin' ) }>
					<SelectControl
						label={ __( 'Alignment', 'wp-blocks-plugin' ) }
						value={ alignment }
						options={ [
							{ label: __( 'Left', 'wp-blocks-plugin' ), value: 'left' },
							{ label: __( 'Centre', 'wp-blocks-plugin' ), value: 'center' },
							{ label: __( 'Right', 'wp-blocks-plugin' ), value: 'right' },
						] }
						onChange={ ( value ) => setAttributes( { alignment: value } ) }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Primary button', 'wp-blocks-plugin' ) }>
					<TextControl
						label={ __( 'Label', 'wp-blocks-plugin' ) }
						value={ primaryLabel }
						onChange={ ( value ) => setAttributes( { primaryLabel: value } ) }
						placeholder={ __( 'Get started', 'wp-blocks-plugin' ) }
					/>
					<div style={ { marginBottom: '16px' } }>
						<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
							{ __( 'URL', 'wp-blocks-plugin' ) }
						</label>
						<URLInput
							value={ primaryUrl }
							onChange={ ( value ) => setAttributes( { primaryUrl: value } ) }
						/>
					</div>
					<ToggleControl
						label={ __( 'Open in new tab', 'wp-blocks-plugin' ) }
						checked={ primaryOpenInNewTab }
						onChange={ ( value ) => setAttributes( { primaryOpenInNewTab: value } ) }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Secondary button', 'wp-blocks-plugin' ) } initialOpen={ false }>
					<ToggleControl
						label={ __( 'Show secondary button', 'wp-blocks-plugin' ) }
						checked={ showSecondary }
						onChange={ ( value ) => setAttributes( { showSecondary: value } ) }
					/>
					{ showSecondary && (
						<>
							<TextControl
								label={ __( 'Label', 'wp-blocks-plugin' ) }
								value={ secondaryLabel }
								onChange={ ( value ) => setAttributes( { secondaryLabel: value } ) }
								placeholder={ __( 'Learn more', 'wp-blocks-plugin' ) }
							/>
							<div style={ { marginBottom: '16px' } }>
								<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
									{ __( 'URL', 'wp-blocks-plugin' ) }
								</label>
								<URLInput
									value={ secondaryUrl }
									onChange={ ( value ) => setAttributes( { secondaryUrl: value } ) }
								/>
							</div>
							<ToggleControl
								label={ __( 'Open in new tab', 'wp-blocks-plugin' ) }
								checked={ secondaryOpenInNewTab }
								onChange={ ( value ) =>
									setAttributes( { secondaryOpenInNewTab: value } )
								}
							/>
						</>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="buttons-group">
					{ primaryLabel ? (
						<a href={ primaryUrl || '#' } className="btn-primary-custom">
							{ primaryLabel }
						</a>
					) : (
						<span className="btn-primary-custom btn-placeholder">
							{ __( 'Primary button label', 'wp-blocks-plugin' ) }
						</span>
					) }
					{ showSecondary && (
						secondaryLabel ? (
							<a href={ secondaryUrl || '#' } className="btn-secondary-custom">
								{ secondaryLabel }
							</a>
						) : (
							<span className="btn-secondary-custom btn-placeholder">
								{ __( 'Secondary button label', 'wp-blocks-plugin' ) }
							</span>
						)
					) }
				</div>
			</div>
		</>
	);
}
