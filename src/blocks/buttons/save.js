import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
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

	const blockProps = useBlockProps.save( {
		className: `wp-block-wp-blocks-buttons buttons-align-${ alignment }`,
	} );

	if ( ! primaryLabel ) {
		return null;
	}

	return (
		<div { ...blockProps }>
			<div className="buttons-group">
				<a
					href={ primaryUrl }
					className="btn-primary-custom"
					{ ...( primaryOpenInNewTab
						? { target: '_blank', rel: 'noreferrer noopener' }
						: {} ) }
				>
					{ primaryLabel }
				</a>
				{ showSecondary && secondaryLabel && secondaryUrl && (
					<a
						href={ secondaryUrl }
						className="btn-secondary-custom"
						{ ...( secondaryOpenInNewTab
							? { target: '_blank', rel: 'noreferrer noopener' }
							: {} ) }
					>
						{ secondaryLabel }
					</a>
				) }
			</div>
		</div>
	);
}
