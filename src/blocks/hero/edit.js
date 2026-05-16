import {
	useBlockProps,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	URLInput,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	SelectControl,
	Button,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const {
		heading,
		subheading,
		buttonLabel,
		buttonUrl,
		buttonOpenInNewTab,
		backgroundColor,
		textColor,
		backgroundImageId,
		backgroundImageUrl,
		backgroundImageAlt,
		layout,
		minHeight,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `wp-block-wp-blocks-hero hero-layout-${ layout }`,
		style: {
			backgroundColor: backgroundImageUrl ? undefined : backgroundColor,
			color: textColor,
			minHeight,
			backgroundImage: backgroundImageUrl
				? `url(${ backgroundImageUrl })`
				: undefined,
			backgroundSize: 'cover',
			backgroundPosition: 'center',
		},
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'wp-blocks-plugin' ) }>
					<SelectControl
						label={ __( 'Content alignment', 'wp-blocks-plugin' ) }
						value={ layout }
						options={ [
							{ label: __( 'Centered', 'wp-blocks-plugin' ), value: 'centered' },
							{ label: __( 'Left-aligned', 'wp-blocks-plugin' ), value: 'left-aligned' },
						] }
						onChange={ ( value ) => setAttributes( { layout: value } ) }
					/>
					<UnitControl
						label={ __( 'Minimum height', 'wp-blocks-plugin' ) }
						value={ minHeight }
						onChange={ ( value ) => setAttributes( { minHeight: value } ) }
						units={ [
							{ value: 'px', label: 'px', default: 480 },
							{ value: 'vh', label: 'vh', default: 60 },
							{ value: 'rem', label: 'rem', default: 30 },
						] }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Background', 'wp-blocks-plugin' ) }>
					<div style={ { marginBottom: '16px' } }>
						<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
							{ __( 'Background colour', 'wp-blocks-plugin' ) }
						</label>
						<input
							type="color"
							value={ backgroundColor }
							onChange={ ( e ) => setAttributes( { backgroundColor: e.target.value } ) }
							style={ { width: '100%', height: '36px', cursor: 'pointer' } }
						/>
					</div>

					<MediaUploadCheck>
						<MediaUpload
							onSelect={ ( media ) =>
								setAttributes( {
									backgroundImageId: media.id,
									backgroundImageUrl: media.url,
									backgroundImageAlt: media.alt,
								} )
							}
							allowedTypes={ [ 'image' ] }
							value={ backgroundImageId }
							render={ ( { open } ) => (
								<div>
									{ backgroundImageUrl ? (
										<>
											<img
												src={ backgroundImageUrl }
												alt={ backgroundImageAlt }
												style={ { width: '100%', marginBottom: '8px', objectFit: 'cover', height: '80px' } }
											/>
											<Button
												variant="secondary"
												isDestructive
												onClick={ () =>
													setAttributes( {
														backgroundImageId: 0,
														backgroundImageUrl: '',
														backgroundImageAlt: '',
													} )
												}
												style={ { marginBottom: '8px', width: '100%' } }
											>
												{ __( 'Remove image', 'wp-blocks-plugin' ) }
											</Button>
										</>
									) : null }
									<Button variant="secondary" onClick={ open } style={ { width: '100%' } }>
										{ backgroundImageUrl
											? __( 'Replace image', 'wp-blocks-plugin' )
											: __( 'Set background image', 'wp-blocks-plugin' ) }
									</Button>
								</div>
							) }
						/>
					</MediaUploadCheck>
				</PanelBody>

				<PanelBody title={ __( 'Text colour', 'wp-blocks-plugin' ) } initialOpen={ false }>
					<div>
						<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
							{ __( 'Text colour', 'wp-blocks-plugin' ) }
						</label>
						<input
							type="color"
							value={ textColor }
							onChange={ ( e ) => setAttributes( { textColor: e.target.value } ) }
							style={ { width: '100%', height: '36px', cursor: 'pointer' } }
						/>
					</div>
				</PanelBody>

				<PanelBody title={ __( 'CTA Button', 'wp-blocks-plugin' ) } initialOpen={ false }>
					<TextControl
						label={ __( 'Button label', 'wp-blocks-plugin' ) }
						value={ buttonLabel }
						onChange={ ( value ) => setAttributes( { buttonLabel: value } ) }
					/>
					<div style={ { marginBottom: '16px' } }>
						<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
							{ __( 'Button URL', 'wp-blocks-plugin' ) }
						</label>
						<URLInput
							value={ buttonUrl }
							onChange={ ( value ) => setAttributes( { buttonUrl: value } ) }
						/>
					</div>
					<ToggleControl
						label={ __( 'Open in new tab', 'wp-blocks-plugin' ) }
						checked={ buttonOpenInNewTab }
						onChange={ ( value ) => setAttributes( { buttonOpenInNewTab: value } ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ backgroundImageUrl && (
					<div
						className="hero-overlay"
						style={ { backgroundColor: backgroundColor + 'aa' } }
					/>
				) }
				<div className="hero-content">
					<div
						className="hero-heading"
						contentEditable
						suppressContentEditableWarning
						onBlur={ ( e ) => setAttributes( { heading: e.currentTarget.textContent } ) }
						style={ { outline: 'none' } }
					>
						{ heading || __( 'Your headline here', 'wp-blocks-plugin' ) }
					</div>
					<div
						className="hero-subheading"
						contentEditable
						suppressContentEditableWarning
						onBlur={ ( e ) => setAttributes( { subheading: e.currentTarget.textContent } ) }
						style={ { outline: 'none' } }
					>
						{ subheading || __( 'Supporting text goes here.', 'wp-blocks-plugin' ) }
					</div>
					{ ( buttonLabel || buttonUrl ) && (
						<a
							href={ buttonUrl || '#' }
							className="hero-button"
							rel={ buttonOpenInNewTab ? 'noreferrer' : undefined }
						>
							{ buttonLabel || __( 'Click here', 'wp-blocks-plugin' ) }
						</a>
					) }
				</div>
			</div>
		</>
	);
}
