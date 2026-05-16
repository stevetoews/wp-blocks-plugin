import {
	useBlockProps,
	InspectorControls,
	RichText,
	MediaUpload,
	MediaUploadCheck,
	URLInput,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	Button,
	ToggleControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const {
		imageId,
		imageUrl,
		imageAlt,
		title,
		body,
		linkLabel,
		linkUrl,
		linkOpenInNewTab,
	} = attributes;

	const blockProps = useBlockProps( { className: 'wp-block-wp-blocks-card' } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Link', 'wp-blocks-plugin' ) }>
					<TextControl
						label={ __( 'Link label', 'wp-blocks-plugin' ) }
						value={ linkLabel }
						onChange={ ( value ) => setAttributes( { linkLabel: value } ) }
						placeholder={ __( 'Learn more', 'wp-blocks-plugin' ) }
					/>
					<div style={ { marginBottom: '16px' } }>
						<label style={ { display: 'block', marginBottom: '4px', fontSize: '11px', fontWeight: '500', textTransform: 'uppercase' } }>
							{ __( 'Link URL', 'wp-blocks-plugin' ) }
						</label>
						<URLInput
							value={ linkUrl }
							onChange={ ( value ) => setAttributes( { linkUrl: value } ) }
						/>
					</div>
					<ToggleControl
						label={ __( 'Open in new tab', 'wp-blocks-plugin' ) }
						checked={ linkOpenInNewTab }
						onChange={ ( value ) => setAttributes( { linkOpenInNewTab: value } ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="card-image-wrap">
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ ( media ) =>
								setAttributes( {
									imageId: media.id,
									imageUrl: media.url,
									imageAlt: media.alt,
								} )
							}
							allowedTypes={ [ 'image' ] }
							value={ imageId }
							render={ ( { open } ) =>
								imageUrl ? (
									<div className="card-image-editor">
										<img src={ imageUrl } alt={ imageAlt } className="card-image" />
										<div className="card-image-actions">
											<Button variant="secondary" onClick={ open } size="small">
												{ __( 'Replace', 'wp-blocks-plugin' ) }
											</Button>
											<Button
												variant="secondary"
												isDestructive
												onClick={ () =>
													setAttributes( { imageId: 0, imageUrl: '', imageAlt: '' } )
												}
												size="small"
											>
												{ __( 'Remove', 'wp-blocks-plugin' ) }
											</Button>
										</div>
									</div>
								) : (
									<Button
										variant="secondary"
										onClick={ open }
										className="card-image-placeholder"
									>
										{ __( '+ Add image', 'wp-blocks-plugin' ) }
									</Button>
								)
							}
						/>
					</MediaUploadCheck>
				</div>

				<div className="card-body">
					<RichText
						tagName="h3"
						className="card-title"
						value={ title }
						onChange={ ( value ) => setAttributes( { title: value } ) }
						placeholder={ __( 'Card title', 'wp-blocks-plugin' ) }
						allowedFormats={ [] }
					/>
					<RichText
						tagName="p"
						className="card-text"
						value={ body }
						onChange={ ( value ) => setAttributes( { body: value } ) }
						placeholder={ __( 'Card description goes here.', 'wp-blocks-plugin' ) }
						allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
					/>
					{ linkLabel && linkUrl && (
						<a href={ linkUrl } className="card-link">
							{ linkLabel }
						</a>
					) }
				</div>
			</div>
		</>
	);
}
