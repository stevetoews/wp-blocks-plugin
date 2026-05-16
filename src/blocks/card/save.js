import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		imageUrl,
		imageAlt,
		title,
		body,
		linkLabel,
		linkUrl,
		linkOpenInNewTab,
	} = attributes;

	const blockProps = useBlockProps.save( { className: 'wp-block-wp-blocks-card' } );

	return (
		<div { ...blockProps }>
			{ imageUrl && (
				<div className="card-image-wrap">
					<img src={ imageUrl } alt={ imageAlt } className="card-image" />
				</div>
			) }
			<div className="card-body">
				{ title && (
					<RichText.Content tagName="h3" className="card-title" value={ title } />
				) }
				{ body && (
					<RichText.Content tagName="p" className="card-text" value={ body } />
				) }
				{ linkLabel && linkUrl && (
					<a
						href={ linkUrl }
						className="card-link"
						{ ...( linkOpenInNewTab
							? { target: '_blank', rel: 'noreferrer noopener' }
							: {} ) }
					>
						{ linkLabel }
					</a>
				) }
			</div>
		</div>
	);
}
